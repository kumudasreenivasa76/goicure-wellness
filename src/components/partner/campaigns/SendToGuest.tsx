import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, MessageCircle, Smartphone } from "lucide-react";
import { LABEL, firstName, mailtoLink, smsLink, useGuestContacts, whatsappLink } from "./shared";

const LINK = "flex h-9 items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 text-sm font-medium text-neutral-800 hover:bg-neutral-50";
const OFF = "pointer-events-none opacity-50";

/** Pick one guest from the guest list and open a ready-written message to them. */
export function SendToGuest({ subject, text }: { subject: string; text: string }) {
  const [contacts] = useGuestContacts();
  const [guestId, setGuestId] = useState("");
  const guest = contacts.find((g) => g.id === guestId);
  const message = guest ? `Hi ${firstName(guest.name)},\n\n${text}` : text;

  return (
    <div>
      <p className={LABEL}>Send to one guest</p>
      <div className="mt-1.5 flex flex-wrap items-center gap-2">
        <Select value={guestId} onValueChange={setGuestId}>
          <SelectTrigger className="h-9 w-[220px] rounded-lg bg-white text-sm"><SelectValue placeholder="Choose a guest" /></SelectTrigger>
          <SelectContent>
            {contacts.map((g) => <SelectItem key={g.id} value={g.id} className="text-sm">{g.name}</SelectItem>)}
          </SelectContent>
        </Select>
        <a href={guest?.email ? mailtoLink(guest.email, subject, message) : undefined} aria-disabled={!guest?.email} className={`${LINK} ${guest?.email ? "" : OFF}`}><Mail className="h-4 w-4" /> Email</a>
        <a href={guest?.phone ? whatsappLink(guest.phone, message) : undefined} target="_blank" rel="noreferrer" aria-disabled={!guest?.phone} className={`${LINK} ${guest?.phone ? "" : OFF}`}><MessageCircle className="h-4 w-4" /> WhatsApp</a>
        <a href={guest?.phone ? smsLink(guest.phone, message) : undefined} aria-disabled={!guest?.phone} className={`${LINK} ${guest?.phone ? "" : OFF}`}><Smartphone className="h-4 w-4" /> Text</a>
      </div>
      {guest && !guest.phone && <p className="mt-1.5 text-xs text-neutral-500">No phone number saved for {firstName(guest.name)}, so only email is available.</p>}
    </div>
  );
}
