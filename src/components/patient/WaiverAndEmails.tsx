import { useEffect, useRef, useState } from 'react';
import { Check, Clock, Download, Eraser, Mail, PenLine } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { downloadFile } from '@/lib/download';

// Two traveler tools: signing the retreat waiver, and seeing the emails that go with a booking.
// Preview: the waiver wording is a sample, the signature is saved in this browser only, and
// no email is really sent yet.

const CARD = 'rounded-xl border border-neutral-200 bg-white';
const HEADING = 'font-outfit text-[15px] font-semibold text-[#0F2F25]';
const NOTE = 'rounded-xl border border-amber-200 bg-amber-50 px-5 py-3 text-[13px] leading-relaxed text-amber-900';

export const WAIVER_KEY = 'goiretreat-waivers';
export interface SignedWaiver { ref: string; name: string; signedAt: string; signature: string }

export const readWaivers = (): Record<string, SignedWaiver> => {
  try { return JSON.parse(localStorage.getItem(WAIVER_KEY) || '{}'); } catch { return {}; }
};

const WAIVER_POINTS = [
  'I am taking part in this retreat by my own choice.',
  'I understand that yoga, movement, walks, spa treatments and other activities carry some risk of injury, and I will take part within my own limits.',
  'I have told the host about any health condition, injury, pregnancy, allergy or medication that could affect my stay, and I will tell them if anything changes.',
  'I understand that the retreat is not medical treatment and does not replace advice from my own doctor.',
  'I am responsible for my own belongings and for having travel insurance that covers my trip.',
  'I agree to follow the safety instructions and house rules given by the host.',
  'I allow the host to contact my emergency contact and to arrange medical help for me if it is needed.',
];

interface WaiverProps { bookingRef: string; retreatTitle: string; hostName: string; guestName: string; onSigned?: () => void }

export const WaiverSection = ({ bookingRef, retreatTitle, hostName, guestName, onSigned }: WaiverProps) => {
  const [waivers, setWaivers] = useState<Record<string, SignedWaiver>>(readWaivers);
  const [name, setName] = useState(guestName);
  const [agree, setAgree] = useState(false);
  const [hasInk, setHasInk] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const signed = waivers[bookingRef];

  useEffect(() => { try { localStorage.setItem(WAIVER_KEY, JSON.stringify(waivers)); } catch { /* storage blocked */ } }, [waivers]);

  const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = e.currentTarget;
    const box = canvas.getBoundingClientRect();
    return { x: ((e.clientX - box.left) / box.width) * canvas.width, y: ((e.clientY - box.top) / box.height) * canvas.height };
  };
  const start = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = e.currentTarget.getContext('2d');
    if (!ctx) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    const p = point(e);
    ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#0F2F25';
    ctx.beginPath(); ctx.moveTo(p.x, p.y);
  };
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const ctx = e.currentTarget.getContext('2d');
    if (!ctx) return;
    const p = point(e);
    ctx.lineTo(p.x, p.y); ctx.stroke();
    setHasInk(true);
  };
  const stop = () => { drawing.current = false; };
  const clear = () => {
    const canvas = canvasRef.current;
    canvas?.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
    setHasInk(false);
  };

  const sign = () => {
    if (!name.trim()) { toast.error('Type your full name'); return; }
    if (!hasInk) { toast.error('Draw your signature in the box'); return; }
    if (!agree) { toast.error('Tick the box to say you have read and agree'); return; }
    const signature = canvasRef.current?.toDataURL('image/png') || '';
    setWaivers((prev) => ({ ...prev, [bookingRef]: { ref: bookingRef, name: name.trim(), signedAt: new Date().toISOString(), signature } }));
    toast.success('Waiver signed');
    onSigned?.();
  };

  const copyText = (w: SignedWaiver) => [
    `Retreat waiver`, `Booking: ${w.ref}`, `Retreat: ${retreatTitle}`, `Host: ${hostName}`, '',
    ...WAIVER_POINTS.map((line, i) => `${i + 1}. ${line}`), '',
    `Signed by: ${w.name}`, `Signed on: ${new Date(w.signedAt).toLocaleString('en-GB')}`,
  ].join('\r\n');

  return (
    <>
      <p className={NOTE}>Preview: this waiver wording is a sample and should be checked by a lawyer before real guests sign it. Your signature is saved on this device and is not sent to the host yet.</p>
      <section className={CARD}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-5 py-4">
          <div>
            <h2 className={HEADING}>Retreat waiver</h2>
            <p className="text-[13px] text-neutral-500">{retreatTitle} · {hostName} · booking {bookingRef}</p>
          </div>
          <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium', signed ? 'bg-[#EAF2EA] text-[#174D3A]' : 'bg-amber-50 text-amber-700')}>
            {signed ? <><Check className="h-3.5 w-3.5" /> Signed</> : <><Clock className="h-3.5 w-3.5" /> Waiting for your signature</>}
          </span>
        </div>
        <ol className="space-y-2.5 px-5 py-4">
          {WAIVER_POINTS.map((line, index) => (
            <li key={line} className="flex gap-3 text-sm leading-relaxed text-neutral-700"><span className="w-4 shrink-0 text-sm font-medium text-neutral-400">{index + 1}</span>{line}</li>
          ))}
        </ol>

        {signed ? (
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-neutral-200 px-5 py-4">
            <div>
              <img src={signed.signature} alt={`Signature of ${signed.name}`} className="h-20 rounded-lg border border-neutral-200 bg-white" />
              <p className="mt-2 text-sm font-medium text-neutral-900">{signed.name}</p>
              <p className="text-xs text-neutral-500">Signed on {new Date(signed.signedAt).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => downloadFile(`${bookingRef}-waiver.txt`, copyText(signed))} className="flex h-9 items-center gap-1.5 rounded-lg border border-neutral-200 px-3 text-[13px] font-medium text-neutral-800 hover:bg-neutral-50"><Download className="h-3.5 w-3.5" /> Download a copy</button>
              <button type="button" onClick={() => { setWaivers((prev) => { const copy = { ...prev }; delete copy[bookingRef]; return copy; }); setAgree(false); setHasInk(false); }} className="h-9 rounded-lg px-3 text-[13px] font-medium text-neutral-600 hover:bg-neutral-50">Sign again</button>
            </div>
          </div>
        ) : (
          <div className="grid gap-5 border-t border-neutral-200 px-5 py-4 md:grid-cols-2">
            <div>
              <label htmlFor="waiver-name" className="text-[13px] font-medium text-neutral-800">Full name</label>
              <input id="waiver-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="As it appears on your passport" className="mt-1.5 h-10 w-full rounded-lg border border-neutral-200 px-3 text-sm text-neutral-900 outline-none focus:border-[#174D3A]" />
              <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-sm leading-relaxed text-neutral-700">
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 h-4 w-4 accent-[#174D3A]" />
                I have read the waiver above and I agree to it.
              </label>
              <button type="button" onClick={sign} className="mt-4 flex h-10 items-center gap-2 rounded-lg bg-[#174D3A] px-4 text-sm font-medium text-white hover:bg-[#123E2F]"><PenLine className="h-4 w-4" /> Sign waiver</button>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <p className="text-[13px] font-medium text-neutral-800">Signature</p>
                <button type="button" onClick={clear} className="flex items-center gap-1 text-[13px] font-medium text-neutral-600 hover:text-neutral-900"><Eraser className="h-3.5 w-3.5" /> Clear</button>
              </div>
              <canvas ref={canvasRef} width={560} height={200} onPointerDown={start} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop}
                aria-label="Draw your signature here" className="mt-1.5 h-[130px] w-full touch-none cursor-crosshair rounded-lg border border-dashed border-neutral-300 bg-neutral-50" />
              <p className="mt-1 text-xs text-neutral-500">Draw with your mouse or finger.</p>
            </div>
          </div>
        )}
      </section>
    </>
  );
};

interface EmailItem { id: string; subject: string; when: string; state: 'Sent' | 'Scheduled'; body: string[] }
interface EmailsProps { guestName: string; email: string; bookingRef: string; retreatTitle: string; hostName: string; place: string; startText: string; depositText: string; balanceText: string; hasBalance: boolean; waiverSigned: boolean }

const PREFS = [
  { id: 'trip', label: 'Booking and trip reminders', hint: 'Confirmations, what to pack, arrival details' },
  { id: 'host', label: 'Messages from your host', hint: 'A copy of new messages by email' },
  { id: 'offers', label: 'Offers and new retreats', hint: 'No more than twice a month' },
];

export const EmailsSection = ({ guestName, email, bookingRef, retreatTitle, hostName, place, startText, depositText, balanceText, hasBalance, waiverSigned }: EmailsProps) => {
  const hello = `Hello ${guestName},`;
  const emails: EmailItem[] = [
    { id: 'confirm', subject: `Booking confirmed: ${retreatTitle}`, when: 'When you booked', state: 'Sent', body: [hello, `Your place at ${retreatTitle} is confirmed. Your booking code is ${bookingRef} and you arrive on ${startText}.`, 'Your QR guest pass is in your dashboard under My bookings. Show it when you arrive.', `See you in ${place}.`] },
    { id: 'receipt', subject: `Payment receipt: ${depositText}`, when: 'When you booked', state: 'Sent', body: [hello, `We have received your payment of ${depositText} for booking ${bookingRef}.`, hasBalance ? `The remaining ${balanceText} is due before you arrive.` : 'Your booking is paid in full.'] },
    { id: 'waiver', subject: waiverSigned ? 'Your signed waiver' : 'Please sign your retreat waiver', when: waiverSigned ? 'After you signed' : '3 weeks before arrival', state: waiverSigned ? 'Sent' : 'Scheduled', body: [hello, waiverSigned ? `Thank you for signing the waiver for ${retreatTitle}. You can download a copy from your dashboard.` : `${hostName} asks every guest to sign a short waiver before arriving. It takes about two minutes in your dashboard under Waiver.`] },
    ...(hasBalance ? [{ id: 'balance', subject: `Reminder: ${balanceText} still to pay`, when: '3 weeks before arrival', state: 'Scheduled' as const, body: [hello, `This is a reminder that ${balanceText} is still to pay for booking ${bookingRef}.`, 'You can pay from your dashboard under Payments.'] }] : []),
    { id: 'ready', subject: 'One week to go: getting ready', when: '7 days before arrival', state: 'Scheduled', body: [hello, `Your retreat starts in a week. Here is what to pack and how to get to ${place}.`, 'Your to-do list in the Retreat companion shows anything still open.'] },
    { id: 'welcome', subject: `Welcome to ${retreatTitle}`, when: 'Morning of arrival', state: 'Scheduled', body: [hello, `Today is the day. Check-in details and your QR guest pass are in your dashboard.`, `${hostName} is looking forward to meeting you.`] },
    { id: 'thanks', subject: 'Thank you for staying', when: '2 days after your stay', state: 'Scheduled', body: [hello, `We hope ${retreatTitle} gave you what you were looking for.`, 'When you have a moment, a short review helps other travelers and earns you reward points.'] },
  ];

  const [openId, setOpenId] = useState(emails[0].id);
  const [prefs, setPrefs] = useState<Record<string, boolean>>(() => {
    try { return JSON.parse(localStorage.getItem('goiretreat-email-prefs') || '') ; } catch { return { trip: true, host: true, offers: false }; }
  });
  useEffect(() => { try { localStorage.setItem('goiretreat-email-prefs', JSON.stringify(prefs)); } catch { /* storage blocked */ } }, [prefs]);
  const open = emails.find((e) => e.id === openId) || emails[0];

  return (
    <>
      <p className={NOTE}>Preview: these are examples of the emails that go with a booking. No email is really sent yet.</p>
      <section className={cn(CARD, 'overflow-hidden')}>
        <div className="border-b border-neutral-200 px-5 py-4">
          <h2 className={HEADING}>Emails for booking {bookingRef}</h2>
          <p className="text-[13px] text-neutral-500">Sent to {email || 'your email address'}</p>
        </div>
        <div className="grid md:grid-cols-[320px_minmax(0,1fr)]">
          <ul className="divide-y divide-neutral-100 border-b border-neutral-200 md:border-b-0 md:border-r">
            {emails.map((item) => (
              <li key={item.id}>
                <button type="button" onClick={() => setOpenId(item.id)} className={cn('flex w-full items-start gap-3 px-5 py-3 text-left transition-colors', openId === item.id ? 'bg-[#F4F8F5]' : 'hover:bg-neutral-50')}>
                  <span className={cn('mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[0px]', item.state === 'Sent' ? 'bg-[#EAF2EA]' : 'bg-amber-50')}>
                    {item.state === 'Sent' ? <Check className="h-3.5 w-3.5 text-[#174D3A]" /> : <Clock className="h-3.5 w-3.5 text-amber-600" />}
                  </span>
                  <span className="min-w-0 flex-1 text-sm">
                    <span className="block truncate text-sm font-medium text-neutral-900">{item.subject}</span>
                    <span className="block text-xs text-neutral-500">{item.state} · {item.when}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="p-5">
            <p className="flex items-center gap-2 text-xs text-neutral-500"><Mail className="h-3.5 w-3.5" /> From GoiRetreat · {open.state === 'Sent' ? 'Sent' : 'Will be sent'} {open.when.toLowerCase()}</p>
            <h3 className="mt-2 font-outfit text-lg font-semibold text-[#0F2F25]">{open.subject}</h3>
            <div className="mt-4 space-y-3 rounded-xl border border-neutral-200 bg-neutral-50 p-5">
              {open.body.map((line) => <p key={line} className="text-sm leading-relaxed text-neutral-800">{line}</p>)}
              <p className="text-sm leading-relaxed text-neutral-800">The GoiRetreat team</p>
            </div>
          </div>
        </div>
      </section>

      <section className={CARD}>
        <div className="border-b border-neutral-200 px-5 py-4"><h2 className={HEADING}>Which emails you get</h2></div>
        <ul className="divide-y divide-neutral-100">
          {PREFS.map((pref) => (
            <li key={pref.id} className="flex items-center justify-between gap-4 px-5 py-3">
              <div><p className="text-sm font-medium text-neutral-900">{pref.label}</p><p className="text-xs text-neutral-500">{pref.hint}</p></div>
              <button type="button" role="switch" aria-checked={Boolean(prefs[pref.id])} aria-label={pref.label} onClick={() => setPrefs((prev) => ({ ...prev, [pref.id]: !prev[pref.id] }))}
                className={cn('relative h-6 w-11 shrink-0 rounded-full transition-colors', prefs[pref.id] ? 'bg-[#174D3A]' : 'bg-neutral-300')}>
                <span className={cn('absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all', prefs[pref.id] ? 'left-[22px]' : 'left-0.5')} />
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};
