import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Check, MessageCircle, Search, Send, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { retreatDetails } from '@/data/retreatDetails';

// Messages between a traveler and their retreat hosts, plus the GoiRetreat team.
// Preview: the starting messages are samples and anything written here is saved in this
// browser only. Nothing is delivered to a host yet.

interface Message { id: string; from: 'me' | 'them'; text: string; at: number }
interface Thread { id: string; name: string; about: string; image?: string; replyTime: string; unread: boolean; messages: Message[] }

const HOUR = 3600000;
const DAY = 24 * HOUR;
const STORE_KEY = 'goiretreat-messages';
const READ_KEY = 'goiretreat-messages-read';

const QUICK_REPLIES = ['What time can I check in?', 'I have a dietary need to tell you about', 'How do I get there from the airport?', 'Can I arrive a day early?'];

const hostThread = (retreatId: number, unread: boolean, messages: [Message['from'], string, number][]): Thread | null => {
  const retreat = retreatDetails.find((r) => r.id === retreatId);
  if (!retreat) return null;
  return {
    id: `retreat-${retreatId}`, name: retreat.host.name, about: retreat.title, image: retreat.images[0], replyTime: retreat.host.replyTime, unread,
    messages: messages.map(([from, text, ago], index) => ({ id: `s${retreatId}-${index}`, from, text, at: Date.now() - ago })),
  };
};

const buildThreads = (): Thread[] => [
  hostThread(2, true, [
    ['them', 'Welcome, and thank you for booking with us. Is there anything you would like to focus on during your week?', 3 * DAY],
    ['me', 'Thank you. I would like to rest properly and learn a little meditation.', 2 * DAY],
    ['them', 'That suits the week well. We have a quiet morning sit every day at sunrise, and you are welcome to join.', 5 * HOUR],
    ['them', 'One more thing: please send your arrival time when you have it, so we can arrange your pickup.', 2 * HOUR],
  ]),
  hostThread(1, false, [
    ['them', 'Thank you for staying with us. We hope the weekend gave you some rest.', 90 * DAY],
    ['me', 'It did. Thank you for looking after me so well.', 89 * DAY],
  ]),
  {
    id: 'support', name: 'GoiRetreat team', about: 'Help with bookings and payments', replyTime: 'Usually replies within a day', unread: false,
    messages: [{ id: 'sup-0', from: 'them', text: 'Hello. If you need help with a booking, a payment or anything else, write to us here.', at: Date.now() - 30 * DAY }],
  },
].filter((t): t is Thread => Boolean(t));

const timeOf = (at: number) => new Date(at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
const dayOf = (at: number) => {
  const date = new Date(at);
  const today = new Date();
  const yesterday = new Date(Date.now() - DAY);
  if (date.toDateString() === today.toDateString()) return 'Today';
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
};
const initials = (name: string) => name.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase();

const read = <T,>(key: string, fallback: T): T => {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
};

interface MessengerProps { isFullScreen?: boolean; onClose?: () => void; initialConversationId?: string }

export const Messenger = ({ isFullScreen = false, onClose, initialConversationId }: MessengerProps) => {
  const base = useMemo(buildThreads, []);
  const [mine, setMine] = useState<Record<string, Message[]>>(() => read(STORE_KEY, {}));
  const [seen, setSeen] = useState<string[]>(() => read(READ_KEY, []));
  const [activeId, setActiveId] = useState<string | null>(initialConversationId ?? base[0]?.id ?? null);
  const [openOnPhone, setOpenOnPhone] = useState(Boolean(initialConversationId));
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { try { localStorage.setItem(STORE_KEY, JSON.stringify(mine)); } catch { /* storage blocked */ } }, [mine]);
  useEffect(() => { try { localStorage.setItem(READ_KEY, JSON.stringify(seen)); } catch { /* storage blocked */ } }, [seen]);

  const threads = useMemo(
    () => base.map((t) => ({ ...t, messages: [...t.messages, ...(mine[t.id] || [])], unread: t.unread && !seen.includes(t.id) })),
    [base, mine, seen],
  );
  const shown = threads.filter((t) => `${t.name} ${t.about}`.toLowerCase().includes(query.toLowerCase()));
  const active = threads.find((t) => t.id === activeId) || null;

  useEffect(() => {
    if (activeId && !seen.includes(activeId)) setSeen((prev) => [...prev, activeId]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId]);
  useEffect(() => { endRef.current?.scrollIntoView({ block: 'nearest' }); }, [activeId, active?.messages.length]);

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean || !active) return;
    setMine((prev) => ({ ...prev, [active.id]: [...(prev[active.id] || []), { id: `m-${Date.now()}`, from: 'me', text: clean, at: Date.now() }] }));
    setDraft('');
  };

  const avatar = (thread: Thread, size: string) => thread.image
    ? <img src={thread.image} alt="" className={cn('shrink-0 rounded-full object-cover', size)} />
    : <span className={cn('flex shrink-0 items-center justify-center rounded-full bg-[#174D3A] text-xs font-semibold text-white', size)}>{initials(thread.name)}</span>;

  return (
    <div className={cn('overflow-hidden rounded-xl border border-neutral-200 bg-white', isFullScreen && 'fixed inset-4 z-50 shadow-2xl')}>
      <div className="flex items-center justify-between gap-3 border-b border-amber-200 bg-amber-50 px-5 py-2.5">
        <p className="text-[13px] leading-relaxed text-amber-900">Preview: these are sample conversations. What you write is saved on this device and is not sent to the host yet.</p>
        {onClose && <button type="button" aria-label="Close messages" onClick={onClose} className="shrink-0 text-amber-900"><X className="h-4 w-4" /></button>}
      </div>

      <div className={cn('flex', isFullScreen ? 'h-[calc(100%-45px)]' : 'h-[600px]')}>
        {/* Conversations */}
        <div className={cn('w-full shrink-0 flex-col border-r border-neutral-200 md:flex md:w-[300px]', openOnPhone ? 'hidden' : 'flex')}>
          <div className="border-b border-neutral-200 p-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search conversations" placeholder="Search by host or retreat" className="h-10 w-full rounded-lg border border-neutral-200 bg-neutral-50 pl-9 pr-3 text-sm text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-[#174D3A] focus:bg-white" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {shown.length === 0 && <p className="px-4 py-8 text-center text-sm text-neutral-500">No conversations match that search.</p>}
            {shown.map((thread) => {
              const last = thread.messages[thread.messages.length - 1];
              return (
                <button key={thread.id} type="button" onClick={() => { setActiveId(thread.id); setOpenOnPhone(true); }}
                  className={cn('flex w-full items-center gap-3 border-b border-neutral-100 px-4 py-3 text-left transition-colors', activeId === thread.id ? 'bg-[#F4F8F5]' : 'hover:bg-neutral-50')}>
                  {avatar(thread, 'h-11 w-11')}
                  <span className="min-w-0 flex-1 text-sm">
                    <span className="flex items-center justify-between gap-2 text-sm">
                      <span className="truncate text-sm font-semibold text-[#0F2F25]">{thread.name}</span>
                      {last && <span className="shrink-0 text-xs text-neutral-500">{dayOf(last.at)}</span>}
                    </span>
                    <span className="block truncate text-xs text-neutral-500">{thread.about}</span>
                    {last && <span className={cn('mt-0.5 block truncate text-[13px]', thread.unread ? 'font-semibold text-neutral-900' : 'text-neutral-600')}>{last.from === 'me' ? 'You: ' : ''}{last.text}</span>}
                  </span>
                  {thread.unread && <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#174D3A] text-[0px]" aria-label="Unread" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Open conversation */}
        {active ? (
          <div className={cn('min-w-0 flex-1 flex-col md:flex', openOnPhone ? 'flex' : 'hidden')}>
            <div className="flex items-center gap-3 border-b border-neutral-200 px-4 py-3">
              <button type="button" aria-label="Back to conversations" onClick={() => setOpenOnPhone(false)} className="text-neutral-600 md:hidden"><ArrowLeft className="h-5 w-5" /></button>
              {avatar(active, 'h-10 w-10')}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-[#0F2F25]">{active.name}</p>
                <p className="truncate text-xs text-neutral-500">{active.about} · {active.replyTime}</p>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto bg-[#FAFBFA] px-4 py-4">
              {active.messages.map((message, index) => {
                const isMine = message.from === 'me';
                const newDay = index === 0 || dayOf(active.messages[index - 1].at) !== dayOf(message.at);
                return (
                  <div key={message.id}>
                    {newDay && <p className="my-3 text-center text-xs text-neutral-500">{dayOf(message.at)}</p>}
                    <div className={cn('flex', isMine && 'justify-end')}>
                      <div className={cn('max-w-[78%] rounded-2xl px-4 py-2.5', isMine ? 'rounded-br-sm bg-[#174D3A]' : 'rounded-bl-sm border border-neutral-200 bg-white')}>
                        <p className={cn('whitespace-pre-wrap text-sm leading-relaxed', isMine ? 'text-white' : 'text-neutral-800')}>{message.text}</p>
                        <p className={cn('mt-1 flex items-center gap-1 text-[11px]', isMine ? 'justify-end text-white/70' : 'text-neutral-500')}>
                          {timeOf(message.at)} {isMine && <><Check className="h-3 w-3" /> Saved</>}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={endRef} />
            </div>

            <div className="border-t border-neutral-200 bg-white px-4 py-3">
              {active.id !== 'support' && (
                <div className="mb-2.5 flex gap-1.5 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {QUICK_REPLIES.map((reply) => (
                    <button key={reply} type="button" onClick={() => setDraft(reply)} className="shrink-0 rounded-full border border-neutral-200 bg-white px-3 py-1 text-[13px] text-neutral-700 hover:border-[#174D3A] hover:text-[#174D3A]">{reply}</button>
                  ))}
                </div>
              )}
              <form onSubmit={(e) => { e.preventDefault(); send(draft); }} className="flex items-end gap-2">
                <textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(draft); } }}
                  rows={1}
                  aria-label={`Message to ${active.name}`}
                  placeholder={`Write to ${active.name}`}
                  className="max-h-28 min-h-[42px] flex-1 resize-none rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-[#174D3A] focus:bg-white"
                />
                <button type="submit" disabled={!draft.trim()} className="flex h-[42px] shrink-0 items-center gap-1.5 rounded-xl bg-[#174D3A] px-4 text-sm font-medium text-white hover:bg-[#123E2F] disabled:opacity-40">
                  <Send className="h-4 w-4" /> Send
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="hidden flex-1 items-center justify-center md:flex">
            <div className="text-center">
              <MessageCircle className="mx-auto h-10 w-10 text-neutral-300" />
              <p className="mt-3 text-sm font-medium text-neutral-700">Choose a conversation</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messenger;
