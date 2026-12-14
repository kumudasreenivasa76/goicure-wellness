import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Copy, Mail, MessageCircle, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  BUSINESS_NAME, CARD, FIELD, HEADING, LABEL, copyText, digitsOnly, firstName, formatDate, mailtoLink,
  smsLink, stageOf, today, useGuestContacts, useStayDetails, whatsappLink, type GuestContact, type StayDetails,
} from "./shared";

export interface Template {
  id: string;
  title: string;
  when: string;
  subject: string;
  body: string;
}

// Ready-made messages for each moment of a guest's stay. Words in {curly brackets}
// are filled in from the guest and from "Your stay details".
export const TEMPLATES: Template[] = [
  {
    id: "confirmed", title: "Booking confirmed", when: "Right after they book",
    subject: "Your place at {retreat} is confirmed",
    body: "Hi {first name},\n\nYour place at {retreat} is confirmed, from {arrival date} to {leaving date}.\n\nWe'll write again a few days before you arrive with directions and check-in details. If you have any questions before then, reply here or call us on {phone}.\n\n{business}",
  },
  {
    id: "before", title: "Before arrival", when: "3 days before check-in",
    subject: "Getting ready for {retreat}",
    body: "Hi {first name},\n\nWe're looking forward to welcoming you on {arrival date}.\n\nCheck-in is from {check-in time}.\nAddress: {address}\nPlease bring: {bring}.\n\nIf your travel plans change or you'll arrive late, call or message us on {phone}.\n\n{business}",
  },
  {
    id: "checkin", title: "Check-in welcome", when: "On arrival day",
    subject: "Welcome to {retreat}",
    body: "Hi {first name},\n\nWelcome. You're checked in and we're glad you're here.\n\nIf you need anything during your stay, call or message {phone} at any time.\n\n{business}",
  },
  {
    id: "during", title: "How is your stay?", when: "Midway through",
    subject: "How is everything going?",
    body: "Hi {first name},\n\nJust checking in. Is everything as you hoped so far? If anything could be better, tell us now and we'll sort it out while you're still here.\n\n{business}",
  },
  {
    id: "checkout", title: "Check-out reminder", when: "The evening before they leave",
    subject: "Your check-out tomorrow",
    body: "Hi {first name},\n\nA quick note for tomorrow, {leaving date}. Check-out is by {check-out time}. If you need a taxi, luggage storage or a later check-out, let us know tonight on {phone}.\n\n{business}",
  },
  {
    id: "after", title: "Thank you and review", when: "1 or 2 days after they leave",
    subject: "Thank you for staying with us",
    body: "Hi {first name},\n\nThank you for joining us at {retreat}. We hope you got home safely.\n\nIf you have two minutes, a short review would mean a lot to us and helps other guests decide: {review link}\n\nWe'd love to welcome you back.\n\n{business}",
  },
];

const suggestedFor = (guest: GuestContact | undefined) => {
  if (!guest) return "before";
  const stage = stageOf(guest);
  if (stage === "left") return "after";
  if (stage === "leaving") return "checkout";
  if (stage === "staying") return "during";
  if (stage === "arriving") return "checkin";
  return "before";
};

export const fill = (text: string, guest: GuestContact | undefined, stay: StayDetails) => {
  const values: Record<string, string> = {
    "first name": guest ? firstName(guest.name) : "",
    retreat: guest?.retreat ?? "",
    "arrival date": guest ? formatDate(guest.arrive) : "",
    "leaving date": guest ? formatDate(guest.leave) : "",
    "check-in time": stay.checkInTime,
    "check-out time": stay.checkOutTime,
    address: stay.address,
    phone: stay.phone,
    bring: stay.bring,
    "review link": stay.reviewLink,
    business: BUSINESS_NAME,
  };
  // Anything still empty stays in {brackets} so it is easy to spot before sending.
  return text.replace(/\{([^}]+)\}/g, (whole, key: string) => values[key.toLowerCase()] || whole);
};

/** Messages for each moment of a stay, sent by email, WhatsApp or text. */
export function GuestMessages({ guestId, templateId: wantedTemplate, onGuestChange }: { guestId: string | null; templateId?: string | null; onGuestChange: (id: string) => void }) {
  const [contacts, setContacts] = useGuestContacts();
  const [stay, setStay] = useStayDetails();
  const guest = contacts.find((c) => c.id === guestId) ?? contacts[0];
  const [templateId, setTemplateId] = useState(() => wantedTemplate || suggestedFor(guest));
  const template = TEMPLATES.find((t) => t.id === templateId) ?? TEMPLATES[0];

  const filled = useMemo(
    () => ({ subject: fill(template.subject, guest, stay), body: fill(template.body, guest, stay) }),
    [template, guest, stay],
  );
  const [subject, setSubject] = useState(filled.subject);
  const [body, setBody] = useState(filled.body);

  useEffect(() => { setSubject(filled.subject); setBody(filled.body); }, [filled]);
  useEffect(() => { setTemplateId(wantedTemplate || suggestedFor(guest)); }, [guest?.id, wantedTemplate]); // eslint-disable-line react-hooks/exhaustive-deps

  const unfilled = Array.from(new Set(`${subject} ${body}`.match(/\{[^}]+\}/g) ?? []));
  const hasPhone = !!guest && digitsOnly(guest.phone).length >= 7;

  const record = (via: string) => {
    if (!guest) return;
    setContacts((prev) => prev.map((c) => (c.id === guest.id ? { ...c, lastMessage: { title: template.title, via, date: today() } } : c)));
  };

  const beforeSend = (via: string) => {
    if (unfilled.length) toast.warning(`Still to fill in: ${unfilled.join(", ")}`);
    record(via);
  };

  const copy = async () => {
    const ok = await copyText(body);
    if (ok) { toast.success("Message copied"); record("copied"); } else toast.error("Couldn't copy. Select the text and copy it yourself.");
  };

  const setDetail = (key: keyof StayDetails, value: string) => setStay((prev) => ({ ...prev, [key]: value }));

  if (!guest) {
    return <p className={cn(CARD, "px-5 py-14 text-center text-sm text-neutral-600")}>Add a guest under "Guests and check-in" first.</p>;
  }

  const linkButton = "flex h-9 items-center justify-center gap-1.5 rounded-lg border border-neutral-200 px-3 text-sm font-medium text-neutral-800 hover:bg-neutral-50";

  return (
    <div className="grid gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
      <div className="space-y-5">
        <section className={cn(CARD, "p-5")}>
          <h2 className={HEADING}>1. Who is it for?</h2>
          <Select value={guest.id} onValueChange={onGuestChange}>
            <SelectTrigger className={FIELD}><SelectValue /></SelectTrigger>
            <SelectContent>
              {contacts.map((c) => <SelectItem key={c.id} value={c.id} className="text-sm">{c.name}</SelectItem>)}
            </SelectContent>
          </Select>
          <dl className="mt-3 space-y-1 text-[13px]">
            <div className="flex justify-between gap-3"><dt className="text-neutral-500">Phone</dt><dd className="text-neutral-900">{guest.phone || "–"}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-neutral-500">Email</dt><dd className="truncate text-neutral-900">{guest.email || "–"}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-neutral-500">Stay</dt><dd className="text-neutral-900">{formatDate(guest.arrive)} – {formatDate(guest.leave)}</dd></div>
          </dl>
          {guest.lastMessage && (
            <p className="mt-3 rounded-lg bg-neutral-50 px-3 py-2 text-xs text-neutral-600">
              Last message: {guest.lastMessage.title}, {formatDate(guest.lastMessage.date)} ({guest.lastMessage.via})
            </p>
          )}
        </section>

        <section className={cn(CARD, "p-5")}>
          <h2 className={HEADING}>2. Which message?</h2>
          <p className="text-[13px] text-neutral-500">We've picked the one that fits where this guest is in their stay.</p>
          <div className="mt-3 space-y-1.5">
            {TEMPLATES.map((t) => (
              <button key={t.id} type="button" onClick={() => setTemplateId(t.id)} aria-pressed={t.id === templateId}
                className={cn("w-full rounded-lg border px-3 py-2 text-left transition-colors", t.id === templateId ? "border-[#174D3A] bg-[#F3F8F5]" : "border-neutral-200 hover:border-neutral-300")}>
                <span className="block text-sm font-medium text-neutral-900">{t.title}</span>
                <span className="block text-xs text-neutral-500">{t.when}</span>
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className="space-y-5">
        <section className={cn(CARD, "p-5")}>
          <h2 className={HEADING}>3. Check and send</h2>
          <p className="text-[13px] text-neutral-500">Change anything you like. It opens in your own email, WhatsApp or text app, ready to send.</p>
          <div className="mt-3">
            <label htmlFor="m-subject" className={LABEL}>Email subject</label>
            <Input id="m-subject" value={subject} onChange={(e) => setSubject(e.target.value)} className={FIELD} />
          </div>
          <div className="mt-3">
            <label htmlFor="m-body" className={LABEL}>Message</label>
            <Textarea id="m-body" value={body} onChange={(e) => setBody(e.target.value)} className="mt-1.5 min-h-[230px] rounded-lg text-sm leading-relaxed" />
          </div>
          {unfilled.length > 0 && (
            <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[13px] text-amber-900">
              Still to fill in: {unfilled.join(", ")}. Add them under "Your stay details" below, or type over them.
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            {guest.email && (
              <a href={mailtoLink(guest.email, subject, body)} onClick={() => beforeSend("email")} className={linkButton}><Mail className="h-4 w-4" /> Email</a>
            )}
            {hasPhone && (
              <>
                <a href={whatsappLink(guest.phone, body)} target="_blank" rel="noreferrer" onClick={() => beforeSend("WhatsApp")} className={linkButton}><MessageCircle className="h-4 w-4" /> WhatsApp</a>
                <a href={smsLink(guest.phone, body)} onClick={() => beforeSend("text message")} className={linkButton}><Smartphone className="h-4 w-4" /> Text message</a>
              </>
            )}
            <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={copy}><Copy className="mr-1.5 h-4 w-4" /> Copy</Button>
          </div>
          {!guest.email && !hasPhone && <p className="mt-2 text-[13px] text-neutral-500">This guest has no email or phone number saved, so you can only copy the message.</p>}
        </section>

        <section className={cn(CARD, "p-5")}>
          <h2 className={HEADING}>Your stay details</h2>
          <p className="text-[13px] text-neutral-500">Fill these in once. They are dropped into every message and saved on this device.</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div><label htmlFor="s-in" className={LABEL}>Check-in time</label><Input id="s-in" value={stay.checkInTime} onChange={(e) => setDetail("checkInTime", e.target.value)} className={FIELD} /></div>
            <div><label htmlFor="s-out" className={LABEL}>Check-out time</label><Input id="s-out" value={stay.checkOutTime} onChange={(e) => setDetail("checkOutTime", e.target.value)} className={FIELD} /></div>
            <div><label htmlFor="s-phone" className={LABEL}>Your phone number for guests</label><Input id="s-phone" type="tel" value={stay.phone} onChange={(e) => setDetail("phone", e.target.value)} placeholder="+91 98765 43210" className={FIELD} /></div>
            <div><label htmlFor="s-review" className={LABEL}>Link for leaving a review</label><Input id="s-review" value={stay.reviewLink} onChange={(e) => setDetail("reviewLink", e.target.value)} placeholder="https://" className={FIELD} /></div>
            <div className="sm:col-span-2"><label htmlFor="s-address" className={LABEL}>Address or directions</label><Input id="s-address" value={stay.address} onChange={(e) => setDetail("address", e.target.value)} className={FIELD} /></div>
            <div className="sm:col-span-2"><label htmlFor="s-bring" className={LABEL}>What to bring</label><Input id="s-bring" value={stay.bring} onChange={(e) => setDetail("bring", e.target.value)} className={FIELD} /></div>
          </div>
        </section>
      </div>
    </div>
  );
}
