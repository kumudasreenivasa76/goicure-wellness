import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { TEMPLATES, fill } from "./GuestMessages";
import {
  CARD, GREEN_BUTTON, HEADING, digitsOnly, formatDate, isoInDays, mailtoLink, smsLink, today,
  useGuestContacts, useStayDetails, whatsappLink, type GuestContact,
} from "./shared";

type Channel = "whatsapp" | "email" | "sms";

interface Rule {
  id: string;
  enabled: boolean;
  channel: Channel;
  /** Days before arrival ("before") or after leaving ("after"). Unused by the others. */
  days: number;
}

const RULE_INFO: Record<string, { when: (days: number) => string; hasDays: boolean }> = {
  before: { when: (d) => `${d} ${d === 1 ? "day" : "days"} before a guest arrives`, hasDays: true },
  checkin: { when: () => "When you check a guest in", hasDays: false },
  during: { when: () => "Halfway through a guest's stay", hasDays: false },
  checkout: { when: () => "The day before a guest leaves", hasDays: false },
  after: { when: (d) => `${d} ${d === 1 ? "day" : "days"} after a guest leaves`, hasDays: true },
};

const DEFAULT_RULES: Rule[] = [
  { id: "before", enabled: true, channel: "whatsapp", days: 3 },
  { id: "checkin", enabled: true, channel: "whatsapp", days: 0 },
  { id: "during", enabled: false, channel: "whatsapp", days: 0 },
  { id: "checkout", enabled: true, channel: "whatsapp", days: 0 },
  { id: "after", enabled: true, channel: "email", days: 1 },
];

const RULES_KEY = "goiretreat-message-rules";
const DONE_KEY = "goiretreat-message-done";

const load = <T,>(key: string, fallback: T): T => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
};

const addDays = (iso: string, days: number) => {
  const date = new Date(`${iso}T00:00:00`);
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};
const nights = (guest: GuestContact) =>
  Math.round((new Date(`${guest.leave}T00:00:00`).getTime() - new Date(`${guest.arrive}T00:00:00`).getTime()) / 86400000);

/** Is this rule's message due for this guest today? Returns a short reason, or null. */
const dueReason = (rule: Rule, guest: GuestContact): string | null => {
  const now = today();
  switch (rule.id) {
    case "before":
      return !guest.checkedInAt && now >= addDays(guest.arrive, -rule.days) && now < guest.arrive ? `Arrives ${formatDate(guest.arrive)}` : null;
    case "checkin":
      return guest.checkedInAt && !guest.checkedOutAt && guest.checkedInAt.slice(0, 10) >= isoInDays(-1) ? "Checked in" : null;
    case "during": {
      const middle = addDays(guest.arrive, Math.floor(nights(guest) / 2));
      return guest.checkedInAt && !guest.checkedOutAt && nights(guest) >= 3 && now >= middle && now < addDays(guest.leave, -1) ? "Halfway through their stay" : null;
    }
    case "checkout":
      return guest.checkedInAt && !guest.checkedOutAt && now >= addDays(guest.leave, -1) && now <= guest.leave ? `Leaves ${formatDate(guest.leave)}` : null;
    case "after":
      return now >= addDays(guest.leave, rule.days) && now <= addDays(guest.leave, rule.days + 14) && (guest.checkedOutAt || guest.leave < now) ? `Left ${formatDate(guest.leave)}` : null;
    default:
      return null;
  }
};

const CHANNEL_NAME: Record<Channel, string> = { whatsapp: "WhatsApp", email: "Email", sms: "Text message" };

/** Rules for which message goes out at each point of a stay, and today's list of messages to send. */
export function MessageAutomation({ onEdit }: { onEdit: (guestId: string, templateId: string) => void }) {
  const [contacts, setContacts] = useGuestContacts();
  const [stay] = useStayDetails();
  const [rules, setRules] = useState<Rule[]>(() => {
    const saved = load<Rule[]>(RULES_KEY, []);
    return DEFAULT_RULES.map((rule) => ({ ...rule, ...(saved.find((s) => s.id === rule.id) ?? {}) }));
  });
  const [done, setDone] = useState<Record<string, string>>(() => load(DONE_KEY, {}));

  useEffect(() => { localStorage.setItem(RULES_KEY, JSON.stringify(rules)); }, [rules]);
  useEffect(() => { localStorage.setItem(DONE_KEY, JSON.stringify(done)); }, [done]);

  const setRule = (id: string, changes: Partial<Rule>) => setRules((prev) => prev.map((r) => (r.id === id ? { ...r, ...changes } : r)));

  const queue = rules
    .filter((rule) => rule.enabled)
    .flatMap((rule) => contacts.map((guest) => ({ rule, guest, reason: dueReason(rule, guest) })))
    .filter((item): item is { rule: Rule; guest: GuestContact; reason: string } => !!item.reason && !done[`${item.guest.id}:${item.rule.id}`]);

  const sentToday = Object.values(done).filter((date) => date === today()).length;

  const markDone = (guest: GuestContact, rule: Rule, via: string) => {
    const template = TEMPLATES.find((t) => t.id === rule.id)!;
    setDone((prev) => ({ ...prev, [`${guest.id}:${rule.id}`]: today() }));
    if (via !== "skipped") {
      setContacts((prev) => prev.map((c) => (c.id === guest.id ? { ...c, lastMessage: { title: template.title, via, date: today() } } : c)));
    }
  };

  const sendLink = (guest: GuestContact, rule: Rule): { href: string; via: string } | null => {
    const template = TEMPLATES.find((t) => t.id === rule.id)!;
    const body = fill(template.body, guest, stay);
    const subject = fill(template.subject, guest, stay);
    const hasPhone = digitsOnly(guest.phone).length >= 7;
    if (rule.channel === "email" && guest.email) return { href: mailtoLink(guest.email, subject, body), via: "email" };
    if (rule.channel === "sms" && hasPhone) return { href: smsLink(guest.phone, body), via: "text message" };
    if (hasPhone) return { href: whatsappLink(guest.phone, body), via: "WhatsApp" };
    if (guest.email) return { href: mailtoLink(guest.email, subject, body), via: "email" };
    return null;
  };

  return (
    <>
      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
        <p className="text-sm text-amber-900">
          Sending by itself in the background isn't switched on yet. Until then, your rules build the list below each day, and one click opens each message already written and addressed, ready for you to press send.
        </p>
      </div>

      <section className={CARD}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-5 py-4">
          <div>
            <h2 className={HEADING}>To send today</h2>
            <p className="text-[13px] text-neutral-500">{queue.length ? `${queue.length} ${queue.length === 1 ? "message is" : "messages are"} due.` : "Nothing is due right now."} {sentToday > 0 && `${sentToday} done today.`}</p>
          </div>
        </div>
        <ul className="divide-y divide-neutral-100">
          {queue.map(({ rule, guest, reason }) => {
            const template = TEMPLATES.find((t) => t.id === rule.id)!;
            const link = sendLink(guest, rule);
            return (
              <li key={`${guest.id}:${rule.id}`} className="flex flex-col gap-3 px-5 py-3.5 text-sm lg:flex-row lg:items-center">
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-neutral-900">{template.title} for {guest.name}</p>
                  <p className="truncate text-xs text-neutral-500">{reason} · {guest.retreat} · {guest.phone || guest.email}</p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {link ? (
                    <a href={link.href} target={link.via === "WhatsApp" ? "_blank" : undefined} rel="noreferrer"
                      onClick={() => { markDone(guest, rule, link.via); toast.success(`Opened in ${link.via}. Press send there.`); }}
                      className={cn("flex h-8 items-center rounded-lg px-3 text-[13px] font-medium", GREEN_BUTTON)}>
                      Send by {link.via}
                    </a>
                  ) : (
                    <p className="text-xs text-amber-700">No phone or email saved</p>
                  )}
                  <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => onEdit(guest.id, rule.id)}>Edit first</Button>
                  <Button variant="ghost" className="h-8 rounded-lg text-[13px] text-neutral-600" onClick={() => markDone(guest, rule, "skipped")}>Skip</Button>
                </div>
              </li>
            );
          })}
        </ul>
        {queue.length === 0 && <p className="px-5 py-12 text-center text-sm text-neutral-600">You're up to date. New messages appear here as guests arrive, stay and leave.</p>}
      </section>

      <section className={CARD}>
        <div className="border-b border-neutral-200 px-5 py-4">
          <h2 className={HEADING}>Your rules</h2>
          <p className="text-[13px] text-neutral-500">Choose which messages you want and how each one is sent. The wording comes from "Guest messages".</p>
        </div>
        <ul className="divide-y divide-neutral-100">
          {rules.map((rule) => {
            const template = TEMPLATES.find((t) => t.id === rule.id)!;
            const info = RULE_INFO[rule.id];
            return (
              <li key={rule.id} className="flex flex-col gap-3 px-5 py-4 text-sm lg:flex-row lg:items-center">
                <Switch checked={rule.enabled} onCheckedChange={(checked) => setRule(rule.id, { enabled: checked })} aria-label={`Turn ${template.title} on or off`} />
                <div className={cn("min-w-0 flex-1", !rule.enabled && "opacity-50")}>
                  <p className="font-medium text-neutral-900">{template.title}</p>
                  <p className="text-[13px] text-neutral-600">{info.when(rule.days)}</p>
                </div>
                <div className={cn("flex flex-wrap items-center gap-2", !rule.enabled && "pointer-events-none opacity-50")}>
                  {info.hasDays && (
                    <div className="flex items-center gap-1.5">
                      <Input type="number" min="1" max="30" value={rule.days} aria-label="Days"
                        onChange={(e) => setRule(rule.id, { days: Math.min(Math.max(parseInt(e.target.value, 10) || 1, 1), 30) })}
                        className="h-9 w-16 rounded-lg text-sm" />
                      <p className="text-[13px] text-neutral-600">days</p>
                    </div>
                  )}
                  <Select value={rule.channel} onValueChange={(v) => setRule(rule.id, { channel: v as Channel })}>
                    <SelectTrigger className="h-9 w-[150px] rounded-lg text-sm"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {(Object.keys(CHANNEL_NAME) as Channel[]).map((c) => <SelectItem key={c} value={c} className="text-sm">{CHANNEL_NAME[c]}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-100 px-5 py-3">
          <p className="text-xs text-neutral-500">If a guest has no number for the way you chose, the message opens by email instead.</p>
          <button type="button" onClick={() => { setDone({}); toast.success("List reset"); }} className="text-xs font-medium text-neutral-600 underline underline-offset-2">Show skipped and sent messages again</button>
        </div>
      </section>
    </>
  );
}
