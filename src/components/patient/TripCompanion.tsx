import { useEffect, useMemo, useState } from 'react';
import { Bell, Check, ChevronRight, Plus, Sparkles, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

// The "before you go" helper: a to-do list for the weeks before a retreat, and a companion
// that turns whatever is still open into reminders. Everything is worked out from the booking
// and the list itself, and ticks are saved in this browser.

const CARD = 'rounded-xl border border-neutral-200 bg-white';
const HEADING = 'font-outfit text-[15px] font-semibold text-[#0F2F25]';

type Section = 'travel' | 'payments' | 'documents' | 'messages' | 'bookings' | 'waiver';

interface Task {
  id: string;
  text: string;
  /** Days before arrival by which this should be done. */
  daysBefore: number;
  /** Set when the dashboard already knows the answer, so the traveler cannot tick it by hand. */
  auto?: boolean;
  done: boolean;
  to?: Section;
  action?: string;
  custom?: boolean;
}

interface Props {
  retreatTitle: string;
  place: string;
  hostName: string;
  daysLeft: number;
  balance: number;
  balanceText: string;
  travelDone: boolean;
  waiverSigned: boolean;
  packedCount: number;
  packingTotal: number;
  onGo: (section: Section) => void;
}

function useSaved<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : initial; } catch { return initial; }
  });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage blocked */ } }, [key, value]);
  return [value, setValue] as const;
}

const dueLabel = (daysToDue: number) => {
  if (daysToDue < 0) return { text: `${Math.abs(daysToDue)} ${Math.abs(daysToDue) === 1 ? 'day' : 'days'} late`, tone: 'bg-red-50 text-red-700' };
  if (daysToDue === 0) return { text: 'Do today', tone: 'bg-amber-50 text-amber-700' };
  if (daysToDue <= 7) return { text: `In ${daysToDue} ${daysToDue === 1 ? 'day' : 'days'}`, tone: 'bg-amber-50 text-amber-700' };
  return { text: `In ${daysToDue} days`, tone: 'bg-neutral-100 text-neutral-600' };
};

export const TripCompanion = ({ retreatTitle, place, hostName, daysLeft, balance, balanceText, travelDone, waiverSigned, packedCount, packingTotal, onGo }: Props) => {
  const [ticked, setTicked] = useSaved<string[]>('goiretreat-todo-done', []);
  const [custom, setCustom] = useSaved<{ id: string; text: string }[]>('goiretreat-todo-custom', []);
  const [draft, setDraft] = useState('');
  const [showDone, setShowDone] = useState(false);

  const tasks = useMemo<Task[]>(() => {
    const manual = (id: string, text: string, daysBefore: number, to?: Section, action?: string): Task => ({ id, text, daysBefore, done: ticked.includes(id), to, action });
    return [
      manual('passport', 'Check your passport and whether you need a visa', 28),
      manual('insurance', 'Buy travel insurance', 21),
      manual('transport', 'Book your flights or other transport', 21),
      { id: 'balance', text: balance > 0 ? `Pay the remaining ${balanceText}` : 'Pay for your booking', daysBefore: 21, auto: true, done: balance <= 0, to: 'payments', action: 'See payments' },
      { id: 'travel', text: 'Fill in your travel details and emergency contact', daysBefore: 14, auto: true, done: travelDone, to: 'travel', action: 'Fill in' },
      { id: 'waiver', text: 'Sign the retreat waiver', daysBefore: 21, auto: true, done: waiverSigned, to: 'waiver', action: 'Sign' },
      manual('diet', `Tell ${hostName} about your diet and any health needs`, 14, 'messages', 'Message host'),
      manual('transfer', `Arrange how you will get to ${place} from the airport`, 5),
      { id: 'packing', text: `Finish packing (${packedCount} of ${packingTotal} ticked)`, daysBefore: 2, auto: true, done: packedCount >= packingTotal, to: 'travel', action: 'Open list' },
      manual('pass', 'Save your booking confirmation and QR guest pass on your phone', 1, 'bookings', 'Open pass'),
      ...custom.map((c) => ({ id: c.id, text: c.text, daysBefore: 1, done: ticked.includes(c.id), custom: true })),
    ];
  }, [ticked, custom, balance, balanceText, travelDone, waiverSigned, packedCount, packingTotal, hostName, place]);

  const open = tasks.filter((t) => !t.done).sort((a, b) => b.daysBefore - a.daysBefore);
  const done = tasks.filter((t) => t.done);
  const percent = Math.round((done.length / tasks.length) * 100);
  const reminders = open.slice(0, 4);
  const late = open.filter((t) => daysLeft - t.daysBefore < 0).length;

  const toggle = (id: string) => setTicked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const addTask = () => {
    const text = draft.trim();
    if (!text) return;
    setCustom((prev) => [...prev, { id: `own-${Date.now()}`, text }]);
    setDraft('');
  };

  const greeting = open.length === 0
    ? `You are ready for ${retreatTitle}. Nothing left to do but look forward to it.`
    : late > 0
      ? `${daysLeft} days to go. ${late === 1 ? 'One thing is' : `${late} things are`} running late, so start there.`
      : `${daysLeft} days to go and you are on track. Here is what comes next.`;

  const row = (task: Task) => {
    const due = dueLabel(daysLeft - task.daysBefore);
    return (
      <li key={task.id} className="flex items-center gap-3 px-5 py-3">
        <button
          type="button"
          disabled={task.auto}
          aria-pressed={task.done}
          aria-label={task.done ? `Mark as not done: ${task.text}` : `Mark as done: ${task.text}`}
          onClick={() => toggle(task.id)}
          className={cn('flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors', task.done ? 'border-[#174D3A] bg-[#174D3A] text-white' : 'border-neutral-300 bg-white hover:border-[#174D3A]', task.auto && 'cursor-default')}
        >
          {task.done && <Check className="h-3 w-3" />}
        </button>
        <div className="min-w-0 flex-1">
          <p className={cn('text-sm', task.done ? 'text-neutral-400 line-through' : 'text-neutral-800')}>{task.text}</p>
          {task.auto && !task.done && <p className="text-xs text-neutral-500">Ticks itself when it is done</p>}
        </div>
        {!task.done && <span className={cn('hidden shrink-0 rounded-full px-2 py-0.5 text-xs font-medium sm:inline-flex', due.tone)}>{due.text}</span>}
        {!task.done && task.to && (
          <button type="button" onClick={() => onGo(task.to as Section)} className="flex shrink-0 items-center gap-0.5 text-[13px] font-medium text-[#174D3A]">{task.action} <ChevronRight className="h-4 w-4" /></button>
        )}
        {task.custom && (
          <button type="button" aria-label={`Remove: ${task.text}`} onClick={() => { setCustom((prev) => prev.filter((c) => c.id !== task.id)); setTicked((prev) => prev.filter((x) => x !== task.id)); }} className="shrink-0 text-neutral-400 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
        )}
      </li>
    );
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
      {/* To-do list */}
      <section className={CARD}>
        <div className="border-b border-neutral-200 px-5 py-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className={HEADING}>To do before you go</h2>
            <p className="text-[13px] text-neutral-500">{done.length} of {tasks.length} done</p>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-neutral-100"><div className="h-full rounded-full bg-[#174D3A] transition-all" style={{ width: `${percent}%` }} /></div>
        </div>
        <ul className="divide-y divide-neutral-100">
          {open.length === 0 && <li className="px-5 py-6 text-center text-sm text-neutral-600">Everything is done. Enjoy your retreat.</li>}
          {open.map(row)}
        </ul>
        <form onSubmit={(e) => { e.preventDefault(); addTask(); }} className="flex items-center gap-2 border-t border-neutral-200 px-5 py-3">
          <Plus className="h-4 w-4 shrink-0 text-neutral-400" />
          <input value={draft} onChange={(e) => setDraft(e.target.value)} aria-label="Add your own task" placeholder="Add your own task, for example: book a pet sitter" className="h-9 min-w-0 flex-1 bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400" />
          <button type="submit" disabled={!draft.trim()} className="h-8 shrink-0 rounded-lg bg-[#174D3A] px-3 text-[13px] font-medium text-white hover:bg-[#123E2F] disabled:opacity-40">Add</button>
        </form>
        {done.length > 0 && (
          <div className="border-t border-neutral-200">
            <button type="button" onClick={() => setShowDone(!showDone)} className="flex w-full items-center justify-between px-5 py-3 text-left text-[13px] font-medium text-neutral-600 hover:bg-neutral-50">
              {showDone ? 'Hide' : 'Show'} what is done ({done.length})
              <ChevronRight className={cn('h-4 w-4 transition-transform', showDone && 'rotate-90')} />
            </button>
            {showDone && <ul className="divide-y divide-neutral-100 border-t border-neutral-100">{done.map(row)}</ul>}
          </div>
        )}
      </section>

      {/* Companion reminders */}
      <section className="self-start overflow-hidden rounded-xl border border-[#CFE3D6] bg-[#F4F8F5]">
        <div className="flex items-center gap-3 border-b border-[#CFE3D6] px-5 py-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#174D3A] text-[0px]"><Sparkles className="h-4 w-4 text-white" /></span>
          <div>
            <h2 className={HEADING}>Your companion</h2>
            <p className="text-xs text-neutral-500">Reminds you what is next</p>
          </div>
        </div>
        <div className="space-y-3 p-5">
          <p className="rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-sm leading-relaxed text-neutral-800 shadow-sm">{greeting}</p>
          {reminders.map((task) => {
            const due = dueLabel(daysLeft - task.daysBefore);
            return (
              <div key={task.id} className="rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm">
                <p className="flex items-center gap-1.5 text-xs font-medium text-neutral-500"><Bell className="h-3.5 w-3.5" /> Reminder <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium', due.tone)}>{due.text}</span></p>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-800">{task.text}.</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {task.to && <button type="button" onClick={() => onGo(task.to as Section)} className="rounded-full bg-[#174D3A] px-3 py-1 text-[13px] font-medium text-white hover:bg-[#123E2F]">{task.action}</button>}
                  {!task.auto && <button type="button" onClick={() => toggle(task.id)} className="rounded-full border border-neutral-300 bg-white px-3 py-1 text-[13px] font-medium text-neutral-700 hover:border-[#174D3A]">Mark as done</button>}
                </div>
              </div>
            );
          })}
          {open.length > reminders.length && <p className="text-xs text-neutral-500">{open.length - reminders.length} more on your list.</p>}
          <p className="text-xs leading-relaxed text-neutral-500">Reminders come from your booking and your list, and show here when you open your dashboard.</p>
        </div>
      </section>
    </div>
  );
};

export default TripCompanion;
