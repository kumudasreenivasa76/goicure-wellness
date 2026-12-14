import { useEffect, useState, type CSSProperties } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { downloadCsv, downloadFile } from '@/lib/download';
import { getRetreatDetails, retreatDetails } from '@/data/retreatDetails';
import { Messenger, HelpSection } from '@/components/patient';
import { destinationFor } from '@/data/destinations';
import { TRAVELER_PROGRAM, awardOnce, useRewards } from '@/lib/rewards';
import { GuestPassCard } from "@/components/GuestPassCard";
import { readPassLog } from '@/lib/guestPass';
import { TripCompanion } from '@/components/patient/TripCompanion';
import { WaiverSection, EmailsSection, readWaivers } from '@/components/patient/WaiverAndEmails';
import { TravelerRewards } from '@/components/rewards/TravelerRewards';
import {
  BookOpen, CalendarDays, Check, Compass, ChevronRight, Copy, CreditCard, Download, FileText, Gift, Heart, HelpCircle, Home, LogOut,
  MessageCircle, Mail, PenLine, Plane, Search, Star, Ticket,
} from 'lucide-react';

// The traveler's own area: bookings, wishlist, payments, travel details,
// experiences, messages, reviews, documents and rewards.

const CARD = 'rounded-xl border border-neutral-200 bg-white';
const HEADING = 'font-outfit text-[15px] font-semibold text-[#0F2F25]';
const LABEL = 'text-[13px] font-medium text-neutral-800';
const FIELD = 'mt-1.5 h-10 rounded-lg text-sm';
const GREEN = 'bg-[#174D3A] text-white hover:bg-[#123E2F]';
const PILL = 'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium';

type SectionId = 'overview' | 'companion' | 'bookings' | 'wishlist' | 'payments' | 'travel' | 'experiences' | 'messages' | 'emails' | 'waiver' | 'reviews' | 'documents' | 'rewards' | 'passport' | 'help';

const NAV: { id: SectionId; label: string; icon: typeof Home }[] = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'companion', label: 'Retreat companion', icon: Compass },
  { id: 'bookings', label: 'My bookings', icon: CalendarDays },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'travel', label: 'Travel details', icon: Plane },
  { id: 'experiences', label: 'My experiences', icon: Ticket },
  { id: 'messages', label: 'Messages', icon: MessageCircle },
  { id: 'emails', label: 'Emails', icon: Mail },
  { id: 'waiver', label: 'Waiver', icon: PenLine },
  { id: 'reviews', label: 'Reviews', icon: Star },
  { id: 'documents', label: 'Documents', icon: FileText },
  { id: 'passport', label: 'Retreat passport', icon: BookOpen },
  { id: 'rewards', label: 'Rewards', icon: Gift },
  { id: 'help', label: 'Help', icon: HelpCircle },
];

const iso = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
};
const show = (date: string) => new Date(`${date}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const money = (amount: number) => `$${amount.toLocaleString('en-US')}`;
const daysUntil = (date: string) => Math.round((new Date(`${date}T00:00:00`).getTime() - new Date(`${iso(0)}T00:00:00`).getTime()) / 86400000);

interface Booking { ref: string; retreatId: number; room: string; start: string; end: string; guests: number; total: number; paid: number; status: 'confirmed' | 'completed' }

// Sample bookings, dated from today.
const BOOKINGS: Booking[] = [
  { ref: 'GR-48213', retreatId: 2, room: 'Private room', start: iso(29), end: iso(35), guests: 1, total: 1490, paid: 300, status: 'confirmed' },
  { ref: 'GR-39577', retreatId: 1, room: 'Shared twin room', start: iso(-96), end: iso(-94), guests: 1, total: 498, paid: 498, status: 'completed' },
  { ref: 'GR-31140', retreatId: 5, room: 'Double room', start: iso(-210), end: iso(-208), guests: 2, total: 1080, paid: 1080, status: 'completed' },
];

const PAYMENTS = [
  { id: 'P-1093', date: iso(-12), what: 'Deposit, booking GR-48213', amount: 300 },
  { id: 'P-0871', date: iso(-110), what: 'Balance, booking GR-39577', amount: 348 },
  { id: 'P-0854', date: iso(-131), what: 'Deposit, booking GR-39577', amount: 150 },
  { id: 'P-0562', date: iso(-240), what: 'Paid in full, booking GR-31140', amount: 1080 },
];

const EXPERIENCES = [
  { name: 'Balinese cooking class', when: iso(31), where: 'Ubud, Bali', price: 40, with: 'Booking GR-48213' },
  { name: 'Sunrise walk, Campuhan ridge', when: iso(30), where: 'Ubud, Bali', price: 0, with: 'Included in your retreat' },
];

// Passport: experiences finished on past retreats and notes hosts left afterwards (samples).
const COMPLETED_EXPERIENCES = [
  { name: 'Breathwork workshop', ref: 'GR-39577' },
  { name: 'Forest walk', ref: 'GR-39577' },
  { name: 'Thermal pools at night', ref: 'GR-31140' },
  { name: 'Morning stretch class', ref: 'GR-31140' },
];
const HOST_NOTES: Record<string, string> = {
  'GR-39577': 'A thoughtful, considerate guest who joined every session. Welcome back any time.',
  'GR-31140': 'Lovely guests, easy to host. We would be glad to see them again.',
};

const PACKING = ['Passport, valid for six months after you travel', 'Travel insurance details', 'Comfortable clothes for yoga', 'Walking shoes', 'Refillable water bottle', 'Any medication you need', 'Plug adapter'];

function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? (JSON.parse(saved) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* not saved this time */ }
  }, [key, value]);
  return [value, setValue] as const;
}

const Empty = ({ text, action, to }: { text: string; action: string; to: string }) => (
  <div className="px-5 py-12 text-center">
    <p className="text-sm text-neutral-600">{text}</p>
    <Link to={to} className="mt-3 inline-flex h-9 items-center rounded-lg bg-[#174D3A] px-4 text-sm font-medium text-white hover:bg-[#123E2F]">{action}</Link>
  </div>
);

const PatientDashboard = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [section, setSection] = useState<SectionId>(() => {
    const wanted = new URLSearchParams(window.location.search).get('tab');
    return NAV.some((n) => n.id === wanted) ? (wanted as SectionId) : 'overview';
  });
  const [wishlist, setWishlist] = useStored<number[]>('goiretreat-wishlist', []);
  const [travel, setTravel] = useStored('goiretreat-travel-details', { fullName: '', phone: '', passportCountry: '', arrival: '', flight: '', diet: '', emergencyName: '', emergencyPhone: '', notes: '' });
  const [packed, setPacked] = useStored<string[]>('goiretreat-packed', []);
  const [myReviews, setMyReviews] = useStored<Record<string, { rating: number; text: string }>>('goiretreat-my-reviews', {});
  const [memories, setMemories] = useStored<{ id: string; ref: string; date: string; text: string }[]>('goiretreat-memories', []);
  const [memory, setMemory] = useState({ ref: '', text: '' });
  const [phase, setPhase] = useState<'before' | 'during' | 'after'>('before');
  const [reviewing, setReviewing] = useState<string | null>(null);
  const [draft, setDraft] = useState({ rating: 5, text: '' });

  // Same text sizes as the partner pages.
  useEffect(() => {
    document.body.classList.add('partner-ui');
    return () => document.body.classList.remove('partner-ui');
  }, []);

  const name = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Guest';
  const initials = name.split(' ').map((part: string) => part[0]).join('').toUpperCase().slice(0, 2);
  const firstName = name.split(' ')[0];

  const upcoming = BOOKINGS.filter((b) => b.status === 'confirmed');
  const past = BOOKINGS.filter((b) => b.status === 'completed');
  const next = upcoming[0];
  const nextRetreat = next ? getRetreatDetails(String(next.retreatId)) : null;
  const toReview = past.filter((b) => !myReviews[b.ref]);
  const [waiverSigned, setWaiverSigned] = useState(() => Boolean(next && readWaivers()[next.ref]));
  const travelDone = Boolean(travel.fullName && travel.phone && travel.emergencyName && travel.emergencyPhone);

  const rewards = useRewards(TRAVELER_PROGRAM);
  const spent = PAYMENTS.reduce((sum, p) => sum + p.amount, 0);
  const points = rewards.available;
  const tier = rewards.tier;

  const signOutNow = async () => {
    await signOut();
    toast.success('Signed out');
    navigate('/wellness');
  };

  const copy = async (text: string, done: string) => {
    try { await navigator.clipboard.writeText(text); toast.success(done); } catch { toast.error("Couldn't copy. Select the text and copy it yourself."); }
  };

  const confirmationText = (b: Booking) => {
    const r = getRetreatDetails(String(b.retreatId));
    return [
      'BOOKING CONFIRMATION', `Reference: ${b.ref}`, '', r.title, `${r.place}, ${r.region}, ${r.country}`, `Host: ${r.host.name}`, '',
      `Dates: ${show(b.start)} to ${show(b.end)}`, `Room: ${b.room}`, `Guests: ${b.guests}`, '',
      `Total: ${money(b.total)}`, `Paid: ${money(b.paid)}`, `Still to pay: ${money(b.total - b.paid)}`, '',
      'Cancellation:', ...r.cancellation.map((line) => `- ${line}`), '', `Booked by: ${name}`, 'Sample booking shown in the GoiRetreat dashboard.',
    ].join('\n');
  };

  const calendarFile = (b: Booking) => {
    const r = getRetreatDetails(String(b.retreatId));
    const stamp = (date: string) => date.replace(/-/g, '');
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//GoiRetreat//EN', 'BEGIN:VEVENT', `UID:${b.ref}@goiretreat`, `DTSTART;VALUE=DATE:${stamp(b.start)}`, `DTEND;VALUE=DATE:${stamp(b.end)}`, `SUMMARY:${r.title}`, `LOCATION:${r.place}\\, ${r.country}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  };

  const saveReview = (ref: string) => {
    if (draft.text.trim().length < 20) return void toast.error('Write a sentence or two (at least 20 characters) so other travelers learn something.');
    setMyReviews((prev) => ({ ...prev, [ref]: { rating: draft.rating, text: draft.text.trim() } }));
    setReviewing(null);
    const awarded = awardOnce('traveler', `T-REVIEW-${ref}`, 200, `Verified review, ${ref}`);
    toast.success(awarded.ok ? 'Review saved. 200 points added.' : 'Review saved.');
  };

  const certificateText = (b: Booking) => {
    const r = getRetreatDetails(String(b.retreatId));
    return ['CERTIFICATE OF ATTENDANCE', '', `This records that ${name}`, `attended "${r.title}"`, `at ${r.host.name}, ${r.place}, ${r.country},`, `from ${show(b.start)} to ${show(b.end)}.`, '', `Booking reference: ${b.ref}`, '', 'Sample certificate shown in the GoiRetreat dashboard.'].join('\n');
  };

  const addMemory = () => {
    const ref = memory.ref || past[0]?.ref;
    if (!ref) return;
    if (memory.text.trim().length < 3) return void toast.error('Write a few words first.');
    setMemories((prev) => [{ id: String(Date.now()), ref, date: iso(0), text: memory.text.trim() }, ...prev]);
    setMemory({ ref, text: '' });
    toast.success('Memory added to your passport');
  };

  const passportText = () => [
    'RETREAT PASSPORT', name, '',
    ...past.flatMap((b) => {
      const r = getRetreatDetails(String(b.retreatId));
      return [`${r.title}`, `  ${r.place}, ${r.country} · ${show(b.start)} to ${show(b.end)}`,
        ...COMPLETED_EXPERIENCES.filter((x) => x.ref === b.ref).map((x) => `  Experience: ${x.name}`),
        ...(HOST_NOTES[b.ref] ? [`  From the host: ${HOST_NOTES[b.ref]}`] : []),
        ...memories.filter((m) => m.ref === b.ref).map((m) => `  Memory (${show(m.date)}): ${m.text}`), ''];
    }),
  ].join('\n');

  const BookingRow = ({ b }: { b: Booking }) => {
    const r = getRetreatDetails(String(b.retreatId));
    const owing = b.total - b.paid;
    return (
      <li className="flex flex-wrap items-center gap-4 px-5 py-4">
        <img src={r.images[0]} alt="" className="h-16 w-24 shrink-0 rounded-lg object-cover" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Link to={`/retreat/${r.id}`} className="font-medium text-neutral-900 hover:underline">{r.title}</Link>
            <span className={cn(PILL, b.status === 'confirmed' ? 'bg-[#E8F1ED] text-[#174D3A]' : 'bg-neutral-100 text-neutral-700')}>{b.status === 'confirmed' ? 'Confirmed' : 'Completed'}</span>
          </div>
          <p className="mt-0.5 text-xs text-neutral-500">{show(b.start)} to {show(b.end)} · {r.place}, {r.country} · {b.room} · {b.guests} {b.guests === 1 ? 'guest' : 'guests'} · {b.ref}</p>
          {owing > 0 && <p className="mt-0.5 text-xs text-amber-800">{money(owing)} still to pay, due 30 days before you arrive</p>}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {b.status === 'confirmed' && <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => downloadFile(`${b.ref}.ics`, calendarFile(b), 'text/calendar')}>Add to calendar</Button>}
          <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => downloadFile(`${b.ref}-confirmation.txt`, confirmationText(b))}>Confirmation</Button>
          <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => setSection('messages')}>Message host</Button>
          {b.status === 'completed' && !myReviews[b.ref] && <Button className={cn('h-8 rounded-lg text-[13px]', GREEN)} onClick={() => { setSection('reviews'); setReviewing(b.ref); setDraft({ rating: 5, text: '' }); }}>Write a review</Button>}
          {b.status === 'completed' && <Button variant="ghost" className="h-8 rounded-lg text-[13px] text-neutral-600" onClick={() => navigate(`/retreat/${r.id}`)}>Book again</Button>}
        </div>
      </li>
    );
  };

  const content = () => {
    switch (section) {
      case 'overview':
        return (
          <>
            {next && nextRetreat ? (
              <section className={cn(CARD, 'overflow-hidden md:flex')}>
                <img src={nextRetreat.images[0]} alt="" className="h-44 w-full object-cover md:h-auto md:w-72" />
                <div className="flex-1 p-5">
                  <p className="text-[13px] text-neutral-500">Your next retreat</p>
                  <h2 className="mt-0.5 font-outfit text-xl font-semibold text-[#0F2F25]">{nextRetreat.title}</h2>
                  <p className="mt-1 text-sm text-neutral-600">{show(next.start)} to {show(next.end)} · {nextRetreat.place}, {nextRetreat.country}</p>
                  <p className="mt-3 font-outfit text-2xl font-semibold text-[#0F2F25]">{daysUntil(next.start)} days to go</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button className={cn('h-9 rounded-lg text-sm', GREEN)} onClick={() => navigate(`/retreat/${nextRetreat.id}`)}>See the retreat</Button>
                    <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => setSection('travel')}>Travel details</Button>
                    <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => setSection('messages')}>Message host</Button>
                  </div>
                </div>
              </section>
            ) : (
              <section className={CARD}><Empty text="You have no retreats booked yet." action="Find a retreat" to="/search" /></section>
            )}

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                { label: 'Upcoming retreats', value: String(upcoming.length), hint: `${past.length} completed`, to: 'bookings' as SectionId },
                { label: 'Still to pay', value: money(upcoming.reduce((sum, b) => sum + b.total - b.paid, 0)), hint: 'Across upcoming bookings', to: 'payments' as SectionId },
                { label: 'Saved retreats', value: String(wishlist.length), hint: 'In your wishlist', to: 'wishlist' as SectionId },
                { label: 'Reward points', value: points.toLocaleString('en-US'), hint: `${tier.name} level`, to: 'rewards' as SectionId },
              ].map((item) => (
                <button key={item.label} type="button" onClick={() => setSection(item.to)} className={cn(CARD, 'p-4 text-left transition-colors hover:border-neutral-300')}>
                  <p className="text-[13px] text-neutral-500">{item.label}</p>
                  <p className="mt-1 font-outfit text-2xl font-semibold text-[#0F2F25]">{item.value}</p>
                  <p className="mt-0.5 text-xs text-neutral-500">{item.hint}</p>
                </button>
              ))}
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <section className={CARD}>
                <div className="border-b border-neutral-200 px-5 py-4"><h2 className={HEADING}>Things to do</h2></div>
                <ul className="divide-y divide-neutral-100">
                  {[
                    !travelDone && { text: 'Fill in your travel details so your host knows when you arrive', to: 'travel' as SectionId, action: 'Fill in' },
                    next && !waiverSigned && { text: 'Sign the waiver for your next retreat', to: 'waiver' as SectionId, action: 'Sign' },
                    next && next.total > next.paid && { text: `Pay the remaining ${money(next.total - next.paid)} for booking ${next.ref}`, to: 'payments' as SectionId, action: 'See payments' },
                    toReview.length > 0 && { text: `Review ${toReview.length === 1 ? 'the retreat' : `${toReview.length} retreats`} you stayed at and earn 200 points each`, to: 'reviews' as SectionId, action: 'Review' },
                    next && packed.length < PACKING.length && { text: `Packing list: ${packed.length} of ${PACKING.length} ticked`, to: 'travel' as SectionId, action: 'Open list' },
                  ].filter((item): item is { text: string; to: SectionId; action: string } => Boolean(item)).map((item) => (
                    <li key={item.text}>
                      <button type="button" onClick={() => setSection(item.to)} className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left hover:bg-neutral-50">
                        <span className="text-sm text-neutral-800">{item.text}</span>
                        <span className="flex shrink-0 items-center gap-0.5 text-[13px] font-medium text-[#174D3A]">{item.action} <ChevronRight className="h-4 w-4" /></span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>

              <section className={cn(CARD, 'p-5')}>
                <h2 className={HEADING}>Rewards</h2>
                <p className="text-[13px] text-neutral-500">{tier.name} member. {rewards.nextTier ? `${rewards.toNextTier.toLocaleString('en-US')} more qualifying points to reach ${rewards.nextTier.name}.` : 'You are at the highest level.'}</p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-neutral-100"><div className="h-full rounded-full bg-[#174D3A]" style={{ width: `${rewards.progress}%` }} /></div>
                <p className="mt-3 text-sm text-neutral-700">You have <span className="font-semibold text-neutral-900">{points.toLocaleString('en-US')} points</span> available and {rewards.pending.toLocaleString('en-US')} pending.</p>
                <Button variant="outline" className="mt-3 h-9 rounded-lg text-sm" onClick={() => setSection('rewards')}>See rewards</Button>
              </section>
            </div>
          </>
        );

      case 'bookings':
        return (
          <>
            <section className={CARD}>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-5 py-4">
                <div><h2 className={HEADING}>Upcoming</h2><p className="text-[13px] text-neutral-500">Retreats you have booked and not yet been on.</p></div>
                <Button className={cn('h-9 rounded-lg text-sm', GREEN)} onClick={() => navigate('/search')}><Search className="mr-1.5 h-4 w-4" /> Find a retreat</Button>
              </div>
              {upcoming.length ? <ul className="divide-y divide-neutral-100">{upcoming.map((b) => <BookingRow key={b.ref} b={b} />)}</ul> : <Empty text="Nothing booked at the moment." action="Find a retreat" to="/search" />}
            </section>
            {upcoming.length > 0 && (
              <section className={CARD}>
                <div className="border-b border-neutral-200 px-5 py-4"><h2 className={HEADING}>Your guest pass</h2><p className="text-[13px] text-neutral-500">The QR code your host scans when you arrive.</p></div>
                <div className="divide-y divide-neutral-100">
                  {upcoming.map((b) => { const r = getRetreatDetails(String(b.retreatId)); return <GuestPassCard key={b.ref} code={b.ref} retreat={r.title} dates={`${show(b.start)} to ${show(b.end)}`} room={b.room} />; })}
                </div>
              </section>
            )}
            <section className={CARD}>
              <div className="border-b border-neutral-200 px-5 py-4"><h2 className={HEADING}>Completed</h2></div>
              <ul className="divide-y divide-neutral-100">{past.map((b) => <BookingRow key={b.ref} b={b} />)}</ul>
            </section>
          </>
        );

      case 'wishlist': {
        const saved = retreatDetails.filter((r) => wishlist.includes(r.id));
        const ideas = retreatDetails.filter((r) => !wishlist.includes(r.id)).slice(0, 3);
        return (
          <>
            <section className={CARD}>
              <div className="border-b border-neutral-200 px-5 py-4"><h2 className={HEADING}>Saved retreats</h2><p className="text-[13px] text-neutral-500">Press "Save" on any retreat page to add it here.</p></div>
              {saved.length === 0 && <Empty text="You haven't saved any retreats yet." action="Browse retreats" to="/search" />}
              <ul className="divide-y divide-neutral-100">
                {saved.map((r) => (
                  <li key={r.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                    <img src={r.images[0]} alt="" className="h-16 w-24 shrink-0 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <Link to={`/retreat/${r.id}`} className="font-medium text-neutral-900 hover:underline">{r.title}</Link>
                      <p className="mt-0.5 text-xs text-neutral-500">{r.place}, {r.country} · {r.nights} nights · from {money(Math.min(...r.rooms.map((room) => room.price)))} · next date {show(r.dates[0].start)}</p>
                    </div>
                    <Button className={cn('h-8 rounded-lg text-[13px]', GREEN)} onClick={() => navigate(`/retreat/${r.id}`)}>View</Button>
                    <Button variant="ghost" className="h-8 rounded-lg text-[13px] text-red-700 hover:bg-red-50 hover:text-red-800" onClick={() => setWishlist((prev) => prev.filter((x) => x !== r.id))}>Remove</Button>
                  </li>
                ))}
              </ul>
            </section>
            <section className={cn(CARD, 'p-5')}>
              <h2 className={HEADING}>You might like</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {ideas.map((r) => (
                  <div key={r.id} className="overflow-hidden rounded-lg border border-neutral-200">
                    <img src={r.images[0]} alt="" className="h-28 w-full object-cover" />
                    <div className="p-3">
                      <Link to={`/retreat/${r.id}`} className="text-sm font-medium leading-snug text-neutral-900 hover:underline">{r.title}</Link>
                      <p className="mt-1 text-xs text-neutral-500">{r.place}, {r.country}</p>
                      <button type="button" onClick={() => setWishlist((prev) => [...prev, r.id])} className="mt-2 inline-flex items-center gap-1 text-[13px] font-medium text-[#174D3A]"><Heart className="h-3.5 w-3.5" /> Save</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        );
      }

      case 'payments':
        return (
          <>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
              {[
                { label: 'Paid so far', value: money(spent), hint: `${PAYMENTS.length} payments` },
                { label: 'Still to pay', value: money(upcoming.reduce((sum, b) => sum + b.total - b.paid, 0)), hint: next ? `Due by ${show(iso(daysUntil(next.start) - 30))}` : 'Nothing owing' },
                { label: 'Reward points available', value: points.toLocaleString('en-US'), hint: '100 points for every $100 spent' },
              ].map((item) => (
                <div key={item.label} className={cn(CARD, 'p-4')}>
                  <p className="text-[13px] text-neutral-500">{item.label}</p>
                  <p className="mt-1 font-outfit text-2xl font-semibold text-[#0F2F25]">{item.value}</p>
                  <p className="mt-0.5 text-xs text-neutral-500">{item.hint}</p>
                </div>
              ))}
            </div>
            <section className={CARD}>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-5 py-4">
                <div><h2 className={HEADING}>Payment history</h2><p className="text-[13px] text-neutral-500">Every payment you have made, newest first.</p></div>
                <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => downloadCsv('payments.csv', ['Payment', 'Date', 'For', 'Amount (USD)'], PAYMENTS.map((p) => [p.id, p.date, p.what, p.amount]))}><Download className="mr-1.5 h-4 w-4" /> Download</Button>
              </div>
              <ul className="divide-y divide-neutral-100">
                {PAYMENTS.map((p) => (
                  <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
                    <div><p className="font-medium text-neutral-900">{p.what}</p><p className="text-xs text-neutral-500">{show(p.date)} · {p.id}</p></div>
                    <div className="flex items-center gap-3">
                      <p className="text-sm font-medium text-neutral-900">{money(p.amount)}</p>
                      <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => downloadFile(`${p.id}-receipt.txt`, ['RECEIPT', `Payment: ${p.id}`, `Date: ${show(p.date)}`, `For: ${p.what}`, `Amount: ${money(p.amount)}`, `Paid by: ${name}`, '', 'Sample receipt shown in the GoiRetreat dashboard.'].join('\n'))}>Receipt</Button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </>
        );

      case 'travel':
        return (
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
            <section className={cn(CARD, 'space-y-4 p-5')}>
              <div><h2 className={HEADING}>Your travel details</h2><p className="text-[13px] text-neutral-500">Saved on this device as you type. Your host uses these to plan your arrival.</p></div>
              <div className="grid gap-3 sm:grid-cols-2">
                {([
                  ['fullName', 'Full name, as on your passport', 'text'], ['phone', 'Mobile number while travelling', 'tel'], ['passportCountry', 'Passport country', 'text'],
                  ['arrival', 'Arrival date and time', 'datetime-local'], ['flight', 'Flight or train number (optional)', 'text'], ['diet', 'Diet or allergies (optional)', 'text'],
                  ['emergencyName', 'Emergency contact name', 'text'], ['emergencyPhone', 'Emergency contact phone', 'tel'],
                ] as const).map(([key, label, type]) => (
                  <div key={key}>
                    <label htmlFor={`t-${key}`} className={LABEL}>{label}</label>
                    <Input id={`t-${key}`} type={type} value={travel[key]} onChange={(e) => setTravel((prev) => ({ ...prev, [key]: e.target.value }))} className={FIELD} />
                  </div>
                ))}
              </div>
              <div>
                <label htmlFor="t-notes" className={LABEL}>Anything else your host should know (optional)</label>
                <Textarea id="t-notes" value={travel.notes} onChange={(e) => setTravel((prev) => ({ ...prev, notes: e.target.value }))} className="mt-1.5 min-h-[80px] rounded-lg text-sm" />
              </div>
              <p className="text-xs text-neutral-500">{travelDone ? 'The essentials are filled in.' : 'Still needed: your name, mobile number and an emergency contact.'}</p>
            </section>

            <div className="space-y-5">
              <section className={CARD}>
                <div className="border-b border-neutral-200 px-5 py-4"><h2 className={HEADING}>Packing list</h2><p className="text-[13px] text-neutral-500">{packed.length} of {PACKING.length} ticked</p></div>
                <ul className="divide-y divide-neutral-100">
                  {PACKING.map((item) => {
                    const done = packed.includes(item);
                    return (
                      <li key={item}>
                        <button type="button" aria-pressed={done} onClick={() => setPacked((prev) => (done ? prev.filter((x) => x !== item) : [...prev, item]))} className="flex w-full items-center gap-3 px-5 py-2.5 text-left hover:bg-neutral-50">
                          <span className={cn('flex h-5 w-5 shrink-0 items-center justify-center rounded-full border', done ? 'border-[#174D3A] bg-[#174D3A] text-white' : 'border-neutral-300')}>{done && <Check className="h-3 w-3" />}</span>
                          <span className={cn('text-sm', done ? 'text-neutral-500 line-through' : 'text-neutral-800')}>{item}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
              {nextRetreat && (
                <section className={cn(CARD, 'p-5')}>
                  <h2 className={HEADING}>Getting to {nextRetreat.place}</h2>
                  <ul className="mt-2 space-y-1.5">{nextRetreat.gettingThere.map((line) => <li key={line} className="text-sm text-neutral-700">{line}</li>)}</ul>
                  <a href={`https://www.google.com/maps/dir/?api=1&destination=${nextRetreat.lat},${nextRetreat.lon}`} target="_blank" rel="noreferrer" className="mt-3 inline-block text-[13px] font-medium text-[#174D3A] underline underline-offset-2">Open directions</a>
                </section>
              )}
            </div>
          </div>
        );

      case 'experiences':
        return (
          <>
            <section className={CARD}>
              <div className="border-b border-neutral-200 px-5 py-4"><h2 className={HEADING}>Booked experiences</h2><p className="text-[13px] text-neutral-500">Activities added to your retreats.</p></div>
              <ul className="divide-y divide-neutral-100">
                {EXPERIENCES.map((x) => (
                  <li key={x.name} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
                    <div><p className="font-medium text-neutral-900">{x.name}</p><p className="text-xs text-neutral-500">{show(x.when)} · {x.where} · {x.with}</p></div>
                    <p className="text-sm text-neutral-800">{x.price ? money(x.price) : 'Included'}</p>
                  </li>
                ))}
              </ul>
            </section>
            {nextRetreat && nextRetreat.addOns.length > 0 && (
              <section className={cn(CARD, 'p-5')}>
                <h2 className={HEADING}>Add to your next retreat</h2>
                <p className="text-[13px] text-neutral-500">Extras offered by {nextRetreat.host.name}. Message the host to add one to your booking.</p>
                <ul className="mt-3 divide-y divide-neutral-100">
                  {nextRetreat.addOns.map((extra) => (
                    <li key={extra.name} className="flex items-center justify-between gap-3 py-2.5">
                      <p className="text-sm text-neutral-800">{extra.name}</p>
                      <div className="flex items-center gap-3"><p className="text-sm text-neutral-900">{money(extra.price)}</p><Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => setSection('messages')}>Ask host</Button></div>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        );

      case 'messages':
        return <Messenger />;

      case 'waiver':
        if (!next || !nextRetreat) return <section className={CARD}><Empty text="When you book a retreat, the waiver to sign will show here." action="Find a retreat" to="/search" /></section>;
        return <WaiverSection bookingRef={next.ref} retreatTitle={nextRetreat.title} hostName={nextRetreat.host.name} guestName={travel.fullName || ''} onSigned={() => setWaiverSigned(true)} />;

      case 'emails':
        if (!next || !nextRetreat) return <section className={CARD}><Empty text="When you book a retreat, the emails about it will show here." action="Find a retreat" to="/search" /></section>;
        return <EmailsSection guestName={firstName} email={user?.email || ''} bookingRef={next.ref} retreatTitle={nextRetreat.title} hostName={nextRetreat.host.name} place={nextRetreat.place} startText={show(next.start)} depositText={money(next.paid)} balanceText={money(next.total - next.paid)} hasBalance={next.total > next.paid} waiverSigned={waiverSigned} />;

      case 'reviews':
        return (
          <section className={CARD}>
            <div className="border-b border-neutral-200 px-5 py-4"><h2 className={HEADING}>Your reviews</h2><p className="text-[13px] text-neutral-500">You can review a retreat once you have stayed. Each review earns 200 points.</p></div>
            <ul className="divide-y divide-neutral-100">
              {past.map((b) => {
                const r = getRetreatDetails(String(b.retreatId));
                const mine = myReviews[b.ref];
                return (
                  <li key={b.ref} className="px-5 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div><p className="font-medium text-neutral-900">{r.title}</p><p className="text-xs text-neutral-500">Stayed {show(b.start)} to {show(b.end)}</p></div>
                      {!mine && reviewing !== b.ref && <Button className={cn('h-8 rounded-lg text-[13px]', GREEN)} onClick={() => { setReviewing(b.ref); setDraft({ rating: 5, text: '' }); }}>Write a review</Button>}
                      {mine && reviewing !== b.ref && <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => { setReviewing(b.ref); setDraft(mine); }}>Edit</Button>}
                    </div>
                    {mine && reviewing !== b.ref && (
                      <div className="mt-2 rounded-lg bg-neutral-50 px-3 py-2.5">
                        <div className="flex gap-0.5">{[1, 2, 3, 4, 5].map((n) => <Star key={n} className={cn('h-3.5 w-3.5', n <= mine.rating ? 'fill-amber-400 text-amber-400' : 'text-neutral-300')} />)}</div>
                        <p className="mt-1 text-sm text-neutral-700">{mine.text}</p>
                      </div>
                    )}
                    {reviewing === b.ref && (
                      <div className="mt-3 space-y-3">
                        <div className="flex items-center gap-1" role="radiogroup" aria-label="Your rating">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <button key={n} type="button" role="radio" aria-checked={draft.rating === n} aria-label={`${n} out of 5`} onClick={() => setDraft((prev) => ({ ...prev, rating: n }))}>
                              <Star className={cn('h-6 w-6', n <= draft.rating ? 'fill-amber-400 text-amber-400' : 'text-neutral-300')} />
                            </button>
                          ))}
                        </div>
                        <Textarea value={draft.text} onChange={(e) => setDraft((prev) => ({ ...prev, text: e.target.value }))} placeholder="What was it like? What would you tell a friend before they booked?" className="min-h-[100px] rounded-lg text-sm" />
                        <div className="flex gap-2">
                          <Button className={cn('h-9 rounded-lg text-sm', GREEN)} onClick={() => saveReview(b.ref)}>Save review</Button>
                          <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => setReviewing(null)}>Cancel</Button>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );

      case 'documents':
        return (
          <section className={CARD}>
            <div className="border-b border-neutral-200 px-5 py-4"><h2 className={HEADING}>Documents</h2><p className="text-[13px] text-neutral-500">Booking confirmations, calendar files and receipts to download.</p></div>
            <ul className="divide-y divide-neutral-100">
              {BOOKINGS.map((b) => (
                <li key={b.ref} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
                  <div className="flex items-center gap-3"><FileText className="h-4 w-4 text-neutral-500" /><div><p className="font-medium text-neutral-900">Booking confirmation {b.ref}</p><p className="text-xs text-neutral-500">{getRetreatDetails(String(b.retreatId)).title}</p></div></div>
                  <div className="flex gap-1.5">
                    <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => downloadFile(`${b.ref}-confirmation.txt`, confirmationText(b))}><Download className="mr-1.5 h-3.5 w-3.5" /> Download</Button>
                    {b.status === 'confirmed' && <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => downloadFile(`${b.ref}.ics`, calendarFile(b), 'text/calendar')}>Calendar file</Button>}
                  </div>
                </li>
              ))}
              <li className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
                <div className="flex items-center gap-3"><FileText className="h-4 w-4 text-neutral-500" /><div><p className="font-medium text-neutral-900">All payments</p><p className="text-xs text-neutral-500">A spreadsheet of every payment</p></div></div>
                <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => downloadCsv('payments.csv', ['Payment', 'Date', 'For', 'Amount (USD)'], PAYMENTS.map((p) => [p.id, p.date, p.what, p.amount]))}><Download className="mr-1.5 h-3.5 w-3.5" /> Download</Button>
              </li>
            </ul>
          </section>
        );

      case 'rewards':
        return (
          <TravelerRewards
            userId={user?.id ?? 'guest'}
            countries={[...new Set(past.map((b) => getRetreatDetails(String(b.retreatId)).country))]}
            retreatsAttended={past.length}
            experiencesDone={COMPLETED_EXPERIENCES.length}
          />
        );

      case 'companion': {
        const place = nextRetreat ? destinationFor(nextRetreat.place) : undefined;
        const ideas = retreatDetails.filter((r) => !BOOKINGS.some((b) => b.retreatId === r.id)).slice(0, 3);
        const prep = next ? [
          { text: 'Travel details filled in', done: travelDone, to: 'travel' as SectionId, action: 'Fill in' },
          { text: `Packing list (${packed.length} of ${PACKING.length} ticked)`, done: packed.length === PACKING.length, to: 'travel' as SectionId, action: 'Open list' },
          { text: next.total > next.paid ? `Balance of ${money(next.total - next.paid)} to pay` : 'Paid in full', done: next.total <= next.paid, to: 'payments' as SectionId, action: 'See payments' },
          { text: 'Booking confirmation saved', done: false, to: 'documents' as SectionId, action: 'Download' },
        ] : [];
        return (
          <>
            <div className="inline-flex rounded-lg border border-neutral-200 bg-white p-1">
              {([['before', 'Before you go'], ['during', 'While you are there'], ['after', 'After you are home']] as const).map(([id, label]) => (
                <button key={id} type="button" onClick={() => setPhase(id)} aria-pressed={phase === id} className={cn('rounded-md px-3 py-1.5 text-sm font-medium transition-colors', phase === id ? 'bg-[#174D3A] text-white' : 'text-neutral-600 hover:text-neutral-900')}>{label}</button>
              ))}
            </div>

            {phase !== 'after' && !nextRetreat && <section className={CARD}><Empty text="Book a retreat and your companion will guide you through it." action="Find a retreat" to="/search" /></section>}

            {phase === 'before' && next && nextRetreat && (
              <>
                <section className={cn(CARD, 'p-5')}>
                  <p className="text-[13px] text-neutral-500">{nextRetreat.title}</p>
                  <p className="font-outfit text-2xl font-semibold text-[#0F2F25]">{daysUntil(next.start)} days until you arrive</p>
                  <p className="text-sm text-neutral-600">{show(next.start)} · {nextRetreat.place}, {nextRetreat.country}</p>
                </section>
                <TripCompanion retreatTitle={nextRetreat.title} place={nextRetreat.place} hostName={nextRetreat.host.name} daysLeft={daysUntil(next.start)} balance={next.total - next.paid} balanceText={money(next.total - next.paid)} travelDone={travelDone} waiverSigned={waiverSigned} packedCount={packed.length} packingTotal={PACKING.length} onGo={(to) => setSection(to)} />
                <div className="grid gap-5 lg:grid-cols-2">
                  <section className={cn(CARD, 'p-5')}>
                    <h2 className={HEADING}>Getting there</h2>
                    <ul className="mt-2 space-y-1.5">{nextRetreat.gettingThere.map((line) => <li key={line} className="text-sm text-neutral-700">{line}</li>)}</ul>
                  </section>
                  {place && (
                    <section className={cn(CARD, 'p-5')}>
                      <h2 className={HEADING}>What to expect in {place.place}</h2>
                      <ul className="mt-2 space-y-1.5">{place.seasons.map((season) => <li key={season.name} className="text-sm text-neutral-700"><span className="font-medium text-neutral-900">{season.months}:</span> {season.weather}</li>)}</ul>
                      <Link to={`/destinations#${place.slug}`} className="mt-3 inline-block text-[13px] font-medium text-[#174D3A] underline underline-offset-2">More about {place.place}</Link>
                    </section>
                  )}
                </div>
              </>
            )}

            {phase === 'during' && nextRetreat && (
              <>
                {next && (() => {
                  const mine = readPassLog().filter((e) => e.code === next.ref);
                  return (
                    <section className={CARD}>
                      <div className="border-b border-neutral-200 px-5 py-4"><h2 className={HEADING}>Your stay so far</h2><p className="text-[13px] text-neutral-500">Each time your host scans your QR guest pass, it shows here.</p></div>
                      {mine.length === 0
                        ? <p className="px-5 py-5 text-sm text-neutral-600">Nothing yet. Show your guest pass when you arrive, at meals and at sessions.</p>
                        : <ul className="divide-y divide-neutral-100">{mine.slice(0, 12).map((e) => (
                            <li key={e.id} className="flex items-center justify-between gap-3 px-5 py-3">
                              <span className="flex items-center gap-3 text-sm text-neutral-800"><span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#174D3A] text-white"><Check className="h-3 w-3" /></span>{e.note ? `${e.note} (${e.use})` : e.use}</span>
                              <span className="shrink-0 text-xs text-neutral-500">{new Date(e.at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                            </li>
                          ))}</ul>}
                    </section>
                  );
                })()}
                <section className={cn(CARD, 'p-5')}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div><h2 className={HEADING}>Daily schedule</h2><p className="text-[13px] text-neutral-500">{nextRetreat.title}. Times can shift a little on the day.</p></div>
                    <Button className={cn('h-9 rounded-lg text-sm', GREEN)} onClick={() => setSection('messages')}><MessageCircle className="mr-1.5 h-4 w-4" /> Message your host</Button>
                  </div>
                  <div className="mt-3 grid gap-3 md:grid-cols-3">
                    {nextRetreat.schedule.map((part) => (
                      <div key={part.title} className="rounded-lg border border-neutral-200 p-3">
                        <p className="text-sm font-medium text-neutral-900">{part.title}</p>
                        <ul className="mt-1.5 space-y-1">{part.sessions.map(([time, what]) => <li key={time + what} className="flex gap-3 text-sm text-neutral-700"><span className="w-11 shrink-0 tabular-nums text-neutral-500">{time}</span>{what}</li>)}</ul>
                      </div>
                    ))}
                  </div>
                </section>
                <div className="grid gap-5 lg:grid-cols-2">
                  <section className={CARD}>
                    <div className="border-b border-neutral-200 px-5 py-4"><h2 className={HEADING}>Your activities</h2></div>
                    <ul className="divide-y divide-neutral-100">
                      {EXPERIENCES.map((x) => <li key={x.name} className="flex items-center justify-between gap-3 px-5 py-3"><div><p className="text-sm text-neutral-900">{x.name}</p><p className="text-xs text-neutral-500">{show(x.when)}</p></div><p className="text-[13px] text-neutral-600">{x.price ? money(x.price) : 'Included'}</p></li>)}
                    </ul>
                    <div className="border-t border-neutral-100 px-5 py-3"><button type="button" onClick={() => setSection('experiences')} className="text-[13px] font-medium text-[#174D3A] underline underline-offset-2">Add another activity</button></div>
                  </section>
                  {place && (
                    <section className={cn(CARD, 'p-5')}>
                      <h2 className={HEADING}>Nearby and worth seeing</h2>
                      <ul className="mt-2 space-y-1.5">{place.nearby.map((item) => <li key={item} className="text-sm text-neutral-700">{item}</li>)}</ul>
                      <h3 className="mt-4 text-sm font-medium text-neutral-900">Local traditions to try</h3>
                      <ul className="mt-1.5 space-y-1.5">{place.traditions.map((item) => <li key={item} className="text-sm text-neutral-700">{item}</li>)}</ul>
                    </section>
                  )}
                </div>
              </>
            )}

            {phase === 'after' && (
              <>
                <div className="grid gap-5 lg:grid-cols-2">
                  <section className={cn(CARD, 'p-5')}>
                    <h2 className={HEADING}>Keep the memories</h2>
                    <p className="mt-1 text-sm text-neutral-700">Your retreat passport holds each retreat you complete, with your certificate, what you did and your own notes. You have {memories.length} {memories.length === 1 ? 'memory' : 'memories'} saved.</p>
                    <Button variant="outline" className="mt-3 h-9 rounded-lg text-sm" onClick={() => setSection('passport')}>Open my passport</Button>
                  </section>
                  <section className={cn(CARD, 'p-5')}>
                    <h2 className={HEADING}>Tell others how it went</h2>
                    <p className="mt-1 text-sm text-neutral-700">{toReview.length > 0 ? `You have ${toReview.length} ${toReview.length === 1 ? 'retreat' : 'retreats'} to review. Each review earns 200 points and helps the next traveler choose.` : 'You have reviewed every retreat you stayed at. Thank you.'}</p>
                    {toReview.length > 0 && <Button className={cn('mt-3 h-9 rounded-lg text-sm', GREEN)} onClick={() => setSection('reviews')}>Write a review</Button>}
                  </section>
                </div>
                <section className={cn(CARD, 'p-5')}>
                  <h2 className={HEADING}>Where next?</h2>
                  <p className="text-[13px] text-neutral-500">Retreats you haven't tried yet.</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {ideas.map((r) => (
                      <Link key={r.id} to={`/retreat/${r.id}`} className="overflow-hidden rounded-lg border border-neutral-200 transition-colors hover:border-neutral-300">
                        <img src={r.images[0]} alt="" className="h-28 w-full object-cover" />
                        <span className="block p-3"><span className="block text-sm font-medium leading-snug text-neutral-900">{r.title}</span><span className="mt-1 block text-xs text-neutral-500">{r.place}, {r.country} · {r.category}</span></span>
                      </Link>
                    ))}
                  </div>
                </section>
              </>
            )}
          </>
        );
      }

      case 'passport': {
        const countries = [...new Set(past.map((b) => getRetreatDetails(String(b.retreatId)).country))];
        const nights = past.reduce((sum, b) => sum + daysUntil(b.end) - daysUntil(b.start), 0);
        return (
          <>
            <section className={cn(CARD, 'flex flex-wrap items-center justify-between gap-4 p-5')}>
              <div>
                <p className="text-[13px] text-neutral-500">Retreat passport</p>
                <h2 className="font-outfit text-xl font-semibold text-[#0F2F25]">{name}</h2>
                <p className="mt-0.5 text-sm text-neutral-600">A lasting record of the retreats you have been on. It grows each time you complete one.</p>
              </div>
              <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => downloadFile('retreat-passport.txt', passportText())}><Download className="mr-1.5 h-4 w-4" /> Download my passport</Button>
            </section>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                { label: 'Retreats attended', value: String(past.length), hint: `${nights} nights in total` },
                { label: 'Destinations explored', value: String(countries.length), hint: countries.join(', ') || 'None yet' },
                { label: 'Experiences completed', value: String(COMPLETED_EXPERIENCES.length), hint: 'Classes, walks and workshops' },
                { label: 'Certificates earned', value: String(past.length), hint: 'One for each completed retreat' },
              ].map((item) => (
                <div key={item.label} className={cn(CARD, 'p-4')}>
                  <p className="text-[13px] text-neutral-500">{item.label}</p>
                  <p className="mt-1 font-outfit text-2xl font-semibold text-[#0F2F25]">{item.value}</p>
                  <p className="mt-0.5 text-xs text-neutral-500">{item.hint}</p>
                </div>
              ))}
            </div>

            <section className={CARD}>
              <div className="border-b border-neutral-200 px-5 py-4"><h2 className={HEADING}>Your journeys</h2><p className="text-[13px] text-neutral-500">Newest first. Each one has its certificate, what you did there and what the host said.</p></div>
              {past.length === 0 && <Empty text="Your passport fills up after your first retreat." action="Find a retreat" to="/search" />}
              <ul className="divide-y divide-neutral-100">
                {past.map((b) => {
                  const r = getRetreatDetails(String(b.retreatId));
                  const done = COMPLETED_EXPERIENCES.filter((x) => x.ref === b.ref);
                  const notes = memories.filter((m) => m.ref === b.ref);
                  return (
                    <li key={b.ref} className="px-5 py-4">
                      <div className="flex flex-wrap items-start gap-4">
                        <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#174D3A] text-[#174D3A]">
                          <span className="text-[10px] font-semibold uppercase leading-none tracking-wide">{r.country.slice(0, 3)}</span>
                          <span className="mt-0.5 text-[11px] leading-none">{new Date(`${b.start}T00:00:00`).getFullYear()}</span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <Link to={`/retreat/${r.id}`} className="font-medium text-neutral-900 hover:underline">{r.title}</Link>
                          <p className="mt-0.5 text-xs text-neutral-500">{r.place}, {r.country} · {show(b.start)} to {show(b.end)} · hosted by {r.host.name}</p>
                          {done.length > 0 && <div className="mt-2 flex flex-wrap gap-1.5">{done.map((x) => <span key={x.name} className={cn(PILL, 'bg-neutral-100 text-neutral-700')}>{x.name}</span>)}</div>}
                          {HOST_NOTES[b.ref] && <p className="mt-2 border-l-2 border-neutral-200 pl-3 text-sm text-neutral-700">From the host: {HOST_NOTES[b.ref]}</p>}
                          {notes.map((m) => (
                            <div key={m.id} className="mt-2 flex items-start justify-between gap-3 rounded-lg bg-neutral-50 px-3 py-2">
                              <p className="text-sm text-neutral-700"><span className="text-xs text-neutral-500">{show(m.date)} · </span>{m.text}</p>
                              <button type="button" onClick={() => setMemories((prev) => prev.filter((x) => x.id !== m.id))} className="shrink-0 text-[13px] font-medium text-neutral-500 underline underline-offset-2">Remove</button>
                            </div>
                          ))}
                        </div>
                        <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => downloadFile(`${b.ref}-certificate.txt`, certificateText(b))}><Download className="mr-1.5 h-3.5 w-3.5" /> Certificate</Button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>

            {past.length > 0 && (
              <section className={cn(CARD, 'space-y-3 p-5')}>
                <div><h2 className={HEADING}>Add a memory</h2><p className="text-[13px] text-neutral-500">A private note about a retreat: something you learned, someone you met, a moment to remember. Only you see it.</p></div>
                <select aria-label="Which retreat" value={memory.ref || past[0].ref} onChange={(e) => setMemory((prev) => ({ ...prev, ref: e.target.value }))} className="h-10 w-full max-w-md rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-900">
                  {past.map((b) => <option key={b.ref} value={b.ref}>{getRetreatDetails(String(b.retreatId)).title}</option>)}
                </select>
                <Textarea value={memory.text} onChange={(e) => setMemory((prev) => ({ ...prev, text: e.target.value }))} maxLength={600} placeholder="What do you want to remember?" className="min-h-[90px] rounded-lg text-sm" />
                <Button className={cn('h-9 rounded-lg text-sm', GREEN)} onClick={addMemory}>Add to passport</Button>
              </section>
            )}
          </>
        );
      }

      case 'help':
        return <HelpSection />;
    }
  };

  const title = NAV.find((n) => n.id === section)?.label ?? 'Overview';

  return (
    <div className="flex min-h-screen w-full bg-neutral-50 font-jakarta text-sm" style={{ '--primary': '159 54% 20%', '--ring': '159 54% 20%' } as CSSProperties}>
      <aside className="hidden w-60 shrink-0 flex-col border-r border-neutral-200 bg-white lg:flex">
        <Link to="/wellness" className="px-5 py-5 font-outfit text-lg font-semibold text-[#174D3A]">GoiRetreat</Link>
        <nav className="flex-1 space-y-0.5 px-3" aria-label="Dashboard">
          {NAV.map((item) => (
            <button key={item.id} type="button" onClick={() => setSection(item.id)} aria-current={section === item.id ? 'page' : undefined}
              className={cn('flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors', section === item.id ? 'bg-[#174D3A] text-white' : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900')}>
              <item.icon className="h-4 w-4" /> {item.label}
              {item.id === 'reviews' && toReview.length > 0 && <span className={cn('ml-auto rounded-full px-1.5 text-xs', section === item.id ? 'bg-white/20' : 'bg-amber-50 text-amber-800')}>{toReview.length}</span>}
            </button>
          ))}
        </nav>
        <div className="border-t border-neutral-200 p-3">
          <button type="button" onClick={signOutNow} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100"><LogOut className="h-4 w-4" /> Sign out</button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 bg-white px-6 py-3.5">
          <div>
            <h1 className="font-outfit text-xl font-semibold text-[#0F2F25]">{section === 'overview' ? `Hello, ${firstName}` : title}</h1>
            <p className="text-[13px] text-neutral-500">{section === 'overview' ? 'Your retreats, payments and rewards in one place.' : 'My retreats'}</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => navigate('/search')}><Search className="mr-1.5 h-4 w-4" /> Find a retreat</Button>
            <button type="button" onClick={() => navigate('/profile')} aria-label="Your profile">
              <Avatar className="h-9 w-9"><AvatarImage src={user?.user_metadata?.avatar_url} alt="" /><AvatarFallback className="bg-[#E8F1ED] text-xs font-medium text-[#174D3A]">{initials}</AvatarFallback></Avatar>
            </button>
          </div>
        </header>

        <nav className="flex gap-5 overflow-x-auto border-b border-neutral-200 bg-white px-6 lg:hidden" aria-label="Dashboard sections">
          {NAV.map((item) => (
            <button key={item.id} type="button" onClick={() => setSection(item.id)} className={cn('-mb-px whitespace-nowrap border-b-2 py-3 text-sm font-medium', section === item.id ? 'border-[#174D3A] text-neutral-900' : 'border-transparent text-neutral-500')}>{item.label}</button>
          ))}
        </nav>

        <main className="flex-1 overflow-auto p-6">
          <div className="mx-auto max-w-5xl space-y-5">
            {content()}
            {section !== 'messages' && section !== 'help' && section !== 'rewards' && <p className="text-xs text-neutral-500">The bookings, payments and experiences shown are samples so you can see how the page works. Your wishlist, travel details, packing list, reviews and passport memories are saved on this device.</p>}
          </div>
        </main>
      </div>
    </div>
  );
};

export default PatientDashboard;
