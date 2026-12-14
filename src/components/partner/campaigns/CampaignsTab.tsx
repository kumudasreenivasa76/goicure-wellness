import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ArrowLeft, Check, Copy, Download, Link2, Loader2, Mail, MessageCircle, Plus, Search, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { draftCampaign } from "@/lib/partnerWriter";
import { downloadCsv } from "@/lib/download";
import {
  BUSINESS_NAME, CARD, FIELD, GREEN_BUTTON, HEADING, LABEL, RETREATS, copyText, firstName, formatDate, mailtoLink,
  stageOf, today, useGuestContacts, whatsappLink, type GuestContact, type GuestStage,
} from "./shared";
import { loadBrochureLink } from "./BrochureUpload";

type Channel = "email" | "whatsapp";
type Status = "draft" | "scheduled" | "sent";

interface Results { sent: number; opened?: number; clicked?: number; replies?: number; bookings: number }

interface Campaign {
  id: string;
  name: string;
  channel: Channel;
  goal: string;
  audience: string;
  retreat: string;
  offer: string;
  link: string;
  message: string;
  status: Status;
  sendOn: string;
  results?: Results;
  /** Guests already messaged while sending one by one. */
  doneFor?: string[];
}

const STORAGE_KEY = "goiretreat-campaigns";

const GOALS = [
  "Fill the last places on a retreat",
  "Announce new dates",
  "Invite past guests back",
  "Follow up with people who asked but didn't book",
  "Share some news",
];

const AUDIENCES: { name: string; note: string; match: (stage: GuestStage) => boolean }[] = [
  { name: "Everyone on your list", note: "Every guest in your guest list", match: () => true },
  { name: "Past guests", note: "Guests who have checked out", match: (s) => s === "left" },
  { name: "Guests arriving soon", note: "Booked and not arrived yet", match: (s) => s === "upcoming" || s === "arriving" },
  { name: "Guests staying now", note: "Checked in and still with you", match: (s) => s === "staying" || s === "leaving" },
];

const peopleIn = (audience: string, contacts: GuestContact[]) => {
  const group = AUDIENCES.find((a) => a.name === audience) ?? AUDIENCES[0];
  return contacts.filter((g) => group.match(stageOf(g)));
};

const IDEAS: { title: string; note: string; goal: string; channel: Channel; audience: string; message: string }[] = [
  {
    title: "Last places", note: "A few places left on a retreat", goal: GOALS[0], channel: "email", audience: "Past guests",
    message: `Subject: A few places left on our {retreat}\n\nHi {first name},\n\nWe have a few places left on our {retreat}. As you've stayed with us before, we wanted you to hear first.\n\nReply to this email if you'd like us to hold a place for you.\n\n${BUSINESS_NAME}`,
  },
  {
    title: "New dates", note: "Tell everyone new dates are open", goal: GOALS[1], channel: "email", audience: "Everyone on your list",
    message: `Subject: New dates for our {retreat}\n\nHi {first name},\n\nNew dates for our {retreat} are now open for booking. Places are limited, so reply to this email if you'd like the details.\n\n${BUSINESS_NAME}`,
  },
  {
    title: "Come back", note: "A short note to past guests", goal: GOALS[2], channel: "whatsapp", audience: "Past guests",
    message: `Hi {first name}, it's been a while since you stayed with us. Our next {retreat} dates are up if you'd like to come back. ${BUSINESS_NAME}`,
  },
  {
    title: "Bring a friend", note: "Ask guests to pass it on", goal: GOALS[4], channel: "whatsapp", audience: "Past guests",
    message: `Hi {first name}, if you know someone who would enjoy our {retreat}, feel free to pass this message on. We'd love to welcome them. ${BUSINESS_NAME}`,
  },
  {
    title: "Before you arrive", note: "A note to guests coming soon", goal: GOALS[4], channel: "email", audience: "Guests arriving soon",
    message: `Subject: Looking forward to seeing you\n\nHi {first name},\n\nYour stay with us is coming up. If you have any questions about travel, food or what to bring, just reply to this email.\n\n${BUSINESS_NAME}`,
  },
];

// Sample campaigns so the page isn't empty the first time.
const SAMPLE_CAMPAIGNS: Campaign[] = [
  {
    id: "C-3", name: "Last places, Bali in January", channel: "email", goal: GOALS[0], audience: "Past guests", retreat: "Bali Yoga Retreat",
    offer: "Four places left for 12 January", link: "", status: "draft", sendOn: "",
    message: `Subject: Four places left in Bali this January\n\nHi {first name},\n\nWe have four places left on our Bali Yoga Retreat starting 12 January. As you've stayed with us before, we wanted you to hear first.\n\nReply to this email if you'd like us to hold a place for you.\n\n${BUSINESS_NAME}`,
  },
  {
    id: "C-2", name: "New spring dates", channel: "email", goal: GOALS[1], audience: "Everyone on your list", retreat: "Ayurvedic Detox",
    offer: "Spring dates now open", link: "", status: "sent", sendOn: "2026-11-18",
    message: `Subject: Spring dates are open\n\nHi {first name},\n\nOur spring dates for the Ayurvedic Detox are now open for booking.\n\n${BUSINESS_NAME}`,
    results: { sent: 64, replies: 9, bookings: 3 },
  },
  {
    id: "C-1", name: "Welcome back note", channel: "whatsapp", goal: GOALS[2], audience: "Past guests", retreat: "Meditation Camp",
    offer: "", link: "", status: "sent", sendOn: "2026-10-06",
    message: `Hi {first name}, it's been a while since you stayed with us. Our autumn Meditation Camp dates are up if you'd like to come back. ${BUSINESS_NAME}`,
    results: { sent: 41, replies: 12, bookings: 1 },
  },
];

const emptyCampaign = (): Campaign => ({
  id: `C-${Date.now()}`, name: "", channel: "email", goal: GOALS[0], audience: AUDIENCES[0].name,
  retreat: RETREATS[0], offer: "", link: "", message: "", status: "draft", sendOn: "",
});

const loadCampaigns = (): Campaign[] => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    return Array.isArray(saved) ? saved : SAMPLE_CAMPAIGNS;
  } catch {
    return SAMPLE_CAMPAIGNS;
  }
};

const STATUS: Record<Status, { text: string; className: string }> = {
  draft: { text: "Draft", className: "bg-neutral-100 text-neutral-700" },
  scheduled: { text: "Scheduled", className: "bg-amber-50 text-amber-800" },
  sent: { text: "Sent", className: "bg-[#E8F1ED] text-[#174D3A]" },
};

const splitEmail = (message: string) => {
  const match = message.match(/^Subject:\s*(.*)\r?\n+([\s\S]*)$/i);
  return match ? { subject: match[1].trim(), body: match[2] } : { subject: "", body: message };
};

const personalise = (message: string, name: string) => message.replace(/\{first name\}/gi, name);

/** Things worth fixing before a message goes out. */
const checkMessage = (c: Campaign) => {
  const notes: string[] = [];
  const text = c.message.trim();
  if (text.length < 20) notes.push("The message is empty or very short.");
  const left = (text.replace(/\{first name\}/gi, "").match(/\{[^}]*\}/g) ?? []).filter((v, i, all) => all.indexOf(v) === i);
  if (left.length) notes.push(`These gaps still need filling in: ${left.join(", ")}`);
  if (c.channel === "email") {
    const { subject } = splitEmail(text);
    if (!subject) notes.push("There's no subject. Start the message with a line like \"Subject: New dates are open\".");
    else if (subject.length > 60) notes.push(`The subject is ${subject.length} characters. Under 60 shows in full on most phones.`);
  } else if (text.length > 600) {
    notes.push(`The message is ${text.length} characters. WhatsApp messages under 600 are more likely to be read to the end.`);
  }
  if (c.link && !/^https?:\/\//i.test(c.link.trim())) notes.push("The booking link should start with https://");
  if (c.link && /^https?:\/\//i.test(c.link.trim()) && !text.includes(c.link.trim())) notes.push("You added a booking link but it isn't in the message.");
  return notes;
};

const isDue = (c: Campaign) => c.status === "scheduled" && !!c.sendOn && c.sendOn <= today();

/** Write, plan, send and keep track of messages to groups of guests. */
export function CampaignsTab() {
  const [contacts] = useGuestContacts();
  const [campaigns, setCampaigns] = useState<Campaign[]>(loadCampaigns);
  const [editing, setEditing] = useState<Campaign | null>(null);
  const [sendingId, setSendingId] = useState<string | null>(null);
  const [resultsFor, setResultsFor] = useState<Campaign | null>(null);
  const [resultsDraft, setResultsDraft] = useState({ replies: "", bookings: "" });
  const [filter, setFilter] = useState<"all" | Status>("all");
  const [query, setQuery] = useState("");
  const [notes, setNotes] = useState("");
  const [drafting, setDrafting] = useState(false);
  const [draftNote, setDraftNote] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(campaigns)); } catch { /* not saved this time */ }
  }, [campaigns]);

  const sending = campaigns.find((c) => c.id === sendingId) ?? null;
  const update = (id: string, changes: Partial<Campaign>) => setCampaigns((prev) => prev.map((c) => (c.id === id ? { ...c, ...changes } : c)));

  const sent = campaigns.filter((c) => c.status === "sent" && c.results);
  const totalSent = sent.reduce((sum, c) => sum + (c.results?.sent ?? 0), 0);
  const totalBookings = sent.reduce((sum, c) => sum + (c.results?.bookings ?? 0), 0);
  const waiting = campaigns.filter((c) => c.status !== "sent").length;
  const due = campaigns.filter(isDue);

  const shown = campaigns.filter((c) =>
    (filter === "all" || c.status === filter) && (!query.trim() || `${c.name} ${c.audience} ${c.retreat}`.toLowerCase().includes(query.trim().toLowerCase())));

  const set = (changes: Partial<Campaign>) => setEditing((prev) => (prev ? { ...prev, ...changes } : prev));
  const openEditor = (campaign: Campaign) => { setEditing(campaign); setNotes(""); setDraftNote(""); setErrors([]); };
  const closeEditor = () => setEditing(null);

  const startFromIdea = (idea: (typeof IDEAS)[number]) => {
    openEditor({
      ...emptyCampaign(), name: idea.title, goal: idea.goal, channel: idea.channel, audience: idea.audience,
      message: idea.message.replace(/\{retreat\}/g, RETREATS[0]),
    });
  };

  const writeDraft = async () => {
    if (!editing) return;
    setDrafting(true);
    setDraftNote("");
    const draft = await draftCampaign({
      channel: editing.channel, goal: editing.goal, retreat: editing.retreat, offer: editing.offer,
      link: editing.link, audience: editing.audience, notes, businessName: BUSINESS_NAME,
    });
    set({ message: draft.text });
    setDraftNote(draft.source === "ai"
      ? "Drafted by AI from the details on the left. Read it through and make it sound like you."
      : "The AI helper isn't connected on this account yet, so this is a basic starting draft built from your details.");
    setDrafting(false);
  };

  const addToMessage = (text: string) => set({ message: `${(editing?.message ?? "").trimEnd()}\n\n${text}`.trimStart() });

  const addBrochureLink = () => {
    const brochure = loadBrochureLink();
    if (!brochure) return void toast.message("No brochure link yet. Open the Brochure tab, upload your brochure and press \"Make a link\".");
    addToMessage(`Our brochure: ${brochure.url}`);
  };

  const store = (status: Status) => {
    if (!editing) return null;
    const missing: string[] = [];
    if (!editing.name.trim()) missing.push("Give the campaign a name so you can find it later.");
    if (status === "scheduled") {
      if (editing.message.trim().length < 20) missing.push("Write the message, or use the AI draft button.");
      if (!editing.sendOn) missing.push("Pick the day you want to send it.");
    }
    setErrors(missing);
    if (missing.length) return null;
    const saved = { ...editing, name: editing.name.trim(), status };
    setCampaigns((prev) => (prev.some((c) => c.id === saved.id) ? prev.map((c) => (c.id === saved.id ? saved : c)) : [saved, ...prev]));
    return saved;
  };

  const save = (status: Status) => {
    const saved = store(status);
    if (!saved) return;
    toast.success(status === "scheduled" ? `Planned for ${formatDate(saved.sendOn)}` : "Draft saved");
    closeEditor();
  };

  const saveAndSend = () => {
    if (!editing) return;
    if (editing.message.trim().length < 20) return void setErrors(["Write the message first, or use the AI draft button."]);
    const saved = store(editing.status === "scheduled" ? "scheduled" : "draft");
    if (!saved) return;
    closeEditor();
    setSendingId(saved.id);
  };

  const duplicate = (campaign: Campaign) =>
    openEditor({ ...campaign, id: `C-${Date.now()}`, name: `${campaign.name} (copy)`, status: "draft", sendOn: "", results: undefined, doneFor: undefined });

  const remove = (campaign: Campaign) => {
    setCampaigns((prev) => prev.filter((c) => c.id !== campaign.id));
    toast.success(`"${campaign.name}" deleted`);
  };

  const copyMessage = async (message: string) => {
    if (await copyText(message)) toast.success("Message copied"); else toast.error("Couldn't copy. Select the text and copy it yourself.");
  };

  const downloadList = () =>
    downloadCsv("campaigns.csv", ["Name", "Status", "Sent by", "Sent to", "Date", "People", "Replies", "Bookings"],
      campaigns.map((c) => [c.name, STATUS[c.status].text, c.channel === "email" ? "Email" : "WhatsApp", c.audience, c.sendOn, c.results?.sent ?? "", c.results?.replies ?? "", c.results?.bookings ?? ""]));

  const openResults = (c: Campaign) => {
    setResultsFor(c);
    setResultsDraft({ replies: String(c.results?.replies ?? ""), bookings: String(c.results?.bookings ?? "") });
  };

  const saveResults = () => {
    if (!resultsFor) return;
    const replies = Math.max(0, parseInt(resultsDraft.replies, 10) || 0);
    const bookings = Math.max(0, parseInt(resultsDraft.bookings, 10) || 0);
    update(resultsFor.id, { results: { ...(resultsFor.results ?? { sent: 0 }), replies, bookings } });
    setResultsFor(null);
    toast.success("Results saved");
  };

  // ---- Sending one by one ----
  if (sending) {
    const people = peopleIn(sending.audience, contacts);
    const reachable = people.filter((g) => (sending.channel === "email" ? g.email : g.phone));
    const done = sending.doneFor ?? [];
    const doneCount = reachable.filter((g) => done.includes(g.id)).length;
    const problems = checkMessage(sending);
    const { subject, body } = sending.channel === "email" ? splitEmail(sending.message) : { subject: "", body: sending.message };
    const toggleDone = (id: string, on: boolean) => update(sending.id, { doneFor: on ? [...new Set([...done, id])] : done.filter((x) => x !== id) });
    const linkFor = (g: GuestContact) => {
      const text = personalise(body, firstName(g.name));
      return sending.channel === "email" ? mailtoLink(g.email, personalise(subject, firstName(g.name)), text) : whatsappLink(g.phone, text);
    };
    const everyone = `mailto:?bcc=${encodeURIComponent(reachable.map((g) => g.email).join(","))}&subject=${encodeURIComponent(personalise(subject, "there"))}&body=${encodeURIComponent(personalise(body, "there"))}`;
    const finish = () => {
      update(sending.id, { status: "sent", sendOn: today(), results: { sent: doneCount || reachable.length, replies: 0, bookings: 0 } });
      setSendingId(null);
      toast.success("Marked as sent. Add replies and bookings later to see how it did.");
    };

    return (
      <>
        <button type="button" onClick={() => setSendingId(null)} className="flex items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-neutral-900">
          <ArrowLeft className="h-4 w-4" /> Back to campaigns
        </button>

        <section className={cn(CARD, "p-5")}>
          <h2 className={HEADING}>Send "{sending.name}"</h2>
          <p className="text-[13px] text-neutral-500">
            By {sending.channel === "email" ? "email" : "WhatsApp"} to "{sending.audience}". Each button opens the message in your own app with the guest's name filled in. You press send there.
          </p>

          {problems.length > 0 && (
            <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
              <p className="text-sm font-medium text-amber-900">Worth checking first</p>
              <ul className="mt-1 list-disc pl-5">{problems.map((p) => <li key={p} className="text-sm text-amber-900">{p}</li>)}</ul>
              <button type="button" onClick={() => { setSendingId(null); openEditor(sending); }} className="mt-1.5 text-[13px] font-medium text-amber-900 underline underline-offset-2">Edit the message</button>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {sending.channel === "email" && reachable.length > 0 && (
              <a href={everyone} className="flex h-9 items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 text-sm font-medium text-neutral-800 hover:bg-neutral-50"><Mail className="h-4 w-4" /> One email to everyone</a>
            )}
            <Button variant="outline" className="h-9 rounded-lg bg-white text-sm" onClick={() => copyMessage(sending.message)}><Copy className="mr-1.5 h-4 w-4" /> Copy message</Button>
            <Button variant="outline" className="h-9 rounded-lg bg-white text-sm" onClick={() => downloadCsv("campaign-recipients.csv", ["Name", "Email", "Phone", "Retreat"], people.map((g) => [g.name, g.email, g.phone, g.retreat]))}><Download className="mr-1.5 h-4 w-4" /> Download this list</Button>
          </div>
          {sending.channel === "email" && <p className="mt-1.5 text-xs text-neutral-500">"One email to everyone" hides the addresses from each other (bcc) and starts with "Hi there" instead of each name.</p>}
        </section>

        <section className={CARD}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-5 py-4">
            <div>
              <h2 className={HEADING}>{doneCount} of {reachable.length} done</h2>
              <p className="text-[13px] text-neutral-500">Tick people off as you go. You can stop and come back later.</p>
            </div>
            <Button className={cn("h-9 rounded-lg text-sm", GREEN_BUTTON)} disabled={reachable.length === 0} onClick={finish}>Mark campaign as sent</Button>
          </div>
          <ul className="divide-y divide-neutral-100">
            {people.map((g) => {
              const contact = sending.channel === "email" ? g.email : g.phone;
              const isDone = done.includes(g.id);
              return (
                <li key={g.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
                  <div className="min-w-0">
                    <p className={cn("font-medium", isDone ? "text-neutral-500" : "text-neutral-900")}>{g.name}</p>
                    <p className="truncate text-xs text-neutral-500">{contact || (sending.channel === "email" ? "No email saved" : "No phone number saved")} · {g.retreat}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {isDone && <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F1ED] px-2.5 py-0.5 text-xs font-medium text-[#174D3A]"><Check className="h-3 w-3" /> Done</span>}
                    {isDone && <button type="button" onClick={() => toggleDone(g.id, false)} className="text-[13px] font-medium text-neutral-600 underline underline-offset-2">Undo</button>}
                    {contact && (
                      <a href={linkFor(g)} target={sending.channel === "whatsapp" ? "_blank" : undefined} rel="noreferrer" onClick={() => toggleDone(g.id, true)}
                        className="flex h-8 items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 text-[13px] font-medium text-neutral-800 hover:bg-neutral-50">
                        {sending.channel === "email" ? <Mail className="h-3.5 w-3.5" /> : <MessageCircle className="h-3.5 w-3.5" />} {isDone ? "Open again" : sending.channel === "email" ? "Open email" : "Open WhatsApp"}
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
          {people.length === 0 && <p className="px-5 py-12 text-center text-sm text-neutral-600">Nobody in your guest list fits "{sending.audience}" right now. Add or import guests in the "Guests and check-in" tab, or pick a different group.</p>}
        </section>
      </>
    );
  }

  // ---- Writing or editing ----
  if (editing) {
    const people = peopleIn(editing.audience, contacts);
    const preview = personalise(editing.message, "Sarah");
    const previewParts = editing.channel === "email" ? splitEmail(preview) : { subject: "", body: preview };
    const problems = editing.message.trim() ? checkMessage(editing) : [];

    return (
      <>
        <button type="button" onClick={closeEditor} className="flex items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-neutral-900">
          <ArrowLeft className="h-4 w-4" /> Back to campaigns
        </button>

        {errors.length > 0 && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3">
            <p className="text-sm font-medium text-red-800">Before you continue:</p>
            <ul className="mt-1 list-disc pl-5">{errors.map((error) => <li key={error} className="text-sm text-red-800">{error}</li>)}</ul>
          </div>
        )}

        <div className="grid gap-5 lg:grid-cols-2">
          <section className={cn(CARD, "space-y-4 p-5")}>
            <div>
              <h2 className={HEADING}>1. The basics</h2>
              <p className="text-[13px] text-neutral-500">Who it's for and what it's about.</p>
            </div>
            <div>
              <label htmlFor="c-name" className={LABEL}>Campaign name</label>
              <Input id="c-name" value={editing.name} onChange={(e) => set({ name: e.target.value })} placeholder="Only you see this, e.g. January last places" className={FIELD} />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={LABEL}>Send by</label>
                <Select value={editing.channel} onValueChange={(v) => set({ channel: v as Channel })}>
                  <SelectTrigger className={FIELD}><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="email" className="text-sm">Email</SelectItem>
                    <SelectItem value="whatsapp" className="text-sm">WhatsApp</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className={LABEL}>Send to</label>
                <Select value={AUDIENCES.some((a) => a.name === editing.audience) ? editing.audience : AUDIENCES[0].name} onValueChange={(v) => set({ audience: v })}>
                  <SelectTrigger className={FIELD}><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {AUDIENCES.map((a) => <SelectItem key={a.name} value={a.name} className="text-sm">{a.name} ({peopleIn(a.name, contacts).length})</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <label className={LABEL}>What is it for?</label>
              <Select value={editing.goal} onValueChange={(v) => set({ goal: v })}>
                <SelectTrigger className={FIELD}><SelectValue /></SelectTrigger>
                <SelectContent>{GOALS.map((g) => <SelectItem key={g} value={g} className="text-sm">{g}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <label className={LABEL}>Which retreat?</label>
              <Select value={editing.retreat} onValueChange={(v) => set({ retreat: v })}>
                <SelectTrigger className={FIELD}><SelectValue /></SelectTrigger>
                <SelectContent>{RETREATS.map((r) => <SelectItem key={r} value={r} className="text-sm">{r}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <label htmlFor="c-offer" className={LABEL}>Offer or news (optional)</label>
              <Input id="c-offer" value={editing.offer} onChange={(e) => set({ offer: e.target.value })} placeholder="e.g. Four places left for 12 January" className={FIELD} />
            </div>
            <div>
              <label htmlFor="c-link" className={LABEL}>Booking link (optional)</label>
              <Input id="c-link" value={editing.link} onChange={(e) => set({ link: e.target.value })} placeholder="https://" className={FIELD} />
            </div>
            <div>
              <label htmlFor="c-notes" className={LABEL}>Anything else the message should mention (optional)</label>
              <Textarea id="c-notes" value={notes} onChange={(e) => setNotes(e.target.value)} className="mt-1.5 min-h-[70px] rounded-lg text-sm" placeholder="e.g. airport pickup is included this time" />
            </div>
          </section>

          <div className="space-y-5">
            <section className={cn(CARD, "p-5")}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className={HEADING}>2. The message</h2>
                  <p className="text-[13px] text-neutral-500">Write it yourself or start from a draft.</p>
                </div>
                <Button variant="outline" className="h-9 rounded-lg text-sm" disabled={drafting} onClick={writeDraft}>
                  {drafting ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> : <Sparkles className="mr-1.5 h-4 w-4" />}
                  {drafting ? "Writing…" : editing.message ? "Write another draft" : "Draft with AI"}
                </Button>
              </div>
              <Textarea
                value={editing.message}
                onChange={(e) => set({ message: e.target.value })}
                className="mt-3 min-h-[200px] rounded-lg text-sm leading-relaxed"
                placeholder={editing.channel === "email" ? "Subject: ...\n\nHi {first name},\n\n..." : "Hi {first name}, ..."}
              />
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" onClick={() => set({ message: `${editing.message}{first name}` })} className="rounded-full border border-neutral-200 px-2.5 py-1 text-xs font-medium text-neutral-700 hover:bg-neutral-50">Add guest's first name</button>
                <button type="button" disabled={!/^https?:\/\//i.test(editing.link.trim())} onClick={() => addToMessage(`Book here: ${editing.link.trim()}`)} className="inline-flex items-center gap-1 rounded-full border border-neutral-200 px-2.5 py-1 text-xs font-medium text-neutral-700 hover:bg-neutral-50 disabled:opacity-50"><Link2 className="h-3 w-3" /> Add booking link</button>
                <button type="button" onClick={addBrochureLink} className="inline-flex items-center gap-1 rounded-full border border-neutral-200 px-2.5 py-1 text-xs font-medium text-neutral-700 hover:bg-neutral-50"><Link2 className="h-3 w-3" /> Add brochure link</button>
              </div>
              <p className="mt-2 text-xs text-neutral-500">
                {"{first name}"} is swapped for each person's name. {editing.channel === "email" ? "The first line starting with Subject: becomes the email subject." : `${editing.message.length} characters. Short WhatsApp messages get read more.`}
              </p>
              {draftNote && <p className="mt-1.5 text-xs text-neutral-500">{draftNote}</p>}
              {problems.length > 0 && (
                <ul className="mt-3 list-disc rounded-lg bg-amber-50 py-2.5 pl-8 pr-3">{problems.map((p) => <li key={p} className="text-[13px] text-amber-900">{p}</li>)}</ul>
              )}
            </section>

            <section className={cn(CARD, "p-5")}>
              <h2 className={HEADING}>How it will look</h2>
              <p className="text-[13px] text-neutral-500">Shown for a guest called Sarah.</p>
              {preview.trim() ? (
                <div className={cn("mt-3 rounded-lg border border-neutral-200 p-4", editing.channel === "whatsapp" && "max-w-xs bg-[#E7F6E1]")}>
                  {previewParts.subject && <p className="mb-2 border-b border-neutral-100 pb-2 text-sm font-medium text-neutral-900">{previewParts.subject}</p>}
                  <p className="whitespace-pre-line break-words text-sm leading-relaxed text-neutral-800">{previewParts.body}</p>
                </div>
              ) : (
                <p className="mt-3 text-sm text-neutral-500">Your message will show here as you write it.</p>
              )}
            </section>

            <section className={cn(CARD, "p-5")}>
              <h2 className={HEADING}>3. Send it</h2>
              <p className="text-[13px] text-neutral-500">
                Goes to {people.length} {people.length === 1 ? "person" : "people"} in "{editing.audience}". Tuesday to Thursday mornings tend to get the most opens.
              </p>
              <div className="mt-3 flex flex-wrap items-end gap-2">
                <Button className={cn("h-9 rounded-lg text-sm", GREEN_BUTTON)} onClick={saveAndSend}>Send now</Button>
                <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => save("draft")}>Save as draft</Button>
              </div>
              <div className="mt-4 border-t border-neutral-100 pt-4">
                <label htmlFor="c-date" className={LABEL}>Or plan it for a later day</label>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <Input id="c-date" type="date" min={today()} value={editing.sendOn} onChange={(e) => set({ sendOn: e.target.value })} className="h-9 w-[180px] rounded-lg text-sm" />
                  <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => save("scheduled")}>Plan for this day</Button>
                </div>
                <p className="mt-1.5 text-xs text-neutral-500">On that day it shows at the top of this page as due. It isn't sent on its own.</p>
              </div>
            </section>
          </div>
        </div>
      </>
    );
  }

  // ---- The list ----
  return (
    <>
      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
        <p className="text-sm text-amber-900">
          Sending straight from GoiRetreat isn't switched on yet. You write the message here, then "Send now" opens it in your own email or WhatsApp for each guest, with their name filled in.
        </p>
      </div>

      {due.length > 0 && (
        <section className={CARD}>
          <div className="border-b border-neutral-200 px-5 py-4">
            <h2 className={HEADING}>Due to send</h2>
            <p className="text-[13px] text-neutral-500">You planned these for today or earlier.</p>
          </div>
          <ul className="divide-y divide-neutral-100">
            {due.map((c) => (
              <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
                <p className="font-medium text-neutral-900">{c.name} <span className="font-normal text-neutral-500">· planned for {formatDate(c.sendOn)}</span></p>
                <Button className={cn("h-8 rounded-lg text-[13px]", GREEN_BUTTON)} onClick={() => setSendingId(c.id)}>Send now</Button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: "People you can write to", value: String(contacts.length), hint: "From your guest list" },
          { label: "Waiting to go out", value: String(waiting), hint: "Drafts and planned campaigns" },
          { label: "Messages sent", value: totalSent.toLocaleString("en-US"), hint: `In ${sent.length} ${sent.length === 1 ? "campaign" : "campaigns"}` },
          { label: "Bookings that followed", value: String(totalBookings), hint: "As recorded by you" },
        ].map((item) => (
          <div key={item.label} className={cn(CARD, "p-4")}>
            <p className="text-[13px] text-neutral-500">{item.label}</p>
            <p className="mt-1 font-outfit text-2xl font-semibold text-[#0F2F25]">{item.value}</p>
            <p className="mt-0.5 text-xs text-neutral-500">{item.hint}</p>
          </div>
        ))}
      </div>

      <section className={cn(CARD, "p-5")}>
        <h2 className={HEADING}>Start from an idea</h2>
        <p className="text-[13px] text-neutral-500">Ready-written messages you can change before sending.</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {IDEAS.map((idea) => (
            <button key={idea.title} type="button" onClick={() => startFromIdea(idea)} className="rounded-lg border border-neutral-200 p-3 text-left transition-colors hover:border-[#174D3A] hover:bg-[#F3F8F5]">
              <span className="block text-sm font-medium text-neutral-900">{idea.title}</span>
              <span className="mt-0.5 block text-xs text-neutral-500">{idea.note}</span>
              <span className="mt-2 block text-xs text-neutral-500">{idea.channel === "email" ? "Email" : "WhatsApp"}</span>
            </button>
          ))}
        </div>
      </section>

      <section className={CARD}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-5 py-4">
          <div>
            <h2 className={HEADING}>Your campaigns</h2>
            <p className="text-[13px] text-neutral-500">A campaign is one message sent to a group of people.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" aria-label="Search campaigns" className="h-9 w-[160px] rounded-lg pl-8 text-sm" />
            </div>
            <Select value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
              <SelectTrigger className="h-9 w-[130px] rounded-lg text-sm"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all" className="text-sm">All</SelectItem>
                <SelectItem value="draft" className="text-sm">Drafts</SelectItem>
                <SelectItem value="scheduled" className="text-sm">Planned</SelectItem>
                <SelectItem value="sent" className="text-sm">Sent</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={downloadList} disabled={campaigns.length === 0}><Download className="mr-1.5 h-4 w-4" /> Download</Button>
            <Button className={cn("h-9 rounded-lg text-sm", GREEN_BUTTON)} onClick={() => openEditor(emptyCampaign())}><Plus className="mr-1.5 h-4 w-4" /> New campaign</Button>
          </div>
        </div>

        <ul className="divide-y divide-neutral-100">
          {shown.map((c) => (
            <li key={c.id} className="px-5 py-4 text-sm">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium text-neutral-900">{c.name}</p>
                    <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium", STATUS[c.status].className)}>{isDue(c) ? "Due" : c.status === "scheduled" ? "Planned" : STATUS[c.status].text}</span>
                  </div>
                  <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-neutral-500">
                    {c.channel === "email" ? <Mail className="h-3.5 w-3.5" /> : <MessageCircle className="h-3.5 w-3.5" />}
                    {c.channel === "email" ? "Email" : "WhatsApp"} · {c.audience}
                    {c.sendOn && ` · ${c.status === "sent" ? "sent" : "planned for"} ${formatDate(c.sendOn)}`}
                    {c.status !== "sent" && (c.doneFor?.length ?? 0) > 0 && ` · ${c.doneFor?.length} already messaged`}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {c.status !== "sent" && <Button className={cn("h-8 rounded-lg text-[13px]", GREEN_BUTTON)} onClick={() => setSendingId(c.id)}>Send</Button>}
                  {c.status !== "sent" && <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => openEditor(c)}>Edit</Button>}
                  {c.status === "sent" && <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => openResults(c)}>Update results</Button>}
                  <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => copyMessage(c.message)}>Copy message</Button>
                  <Button variant="ghost" className="h-8 rounded-lg text-[13px] text-neutral-600" onClick={() => duplicate(c)}>Use again</Button>
                  <Button variant="ghost" className="h-8 rounded-lg text-[13px] text-red-700 hover:bg-red-50 hover:text-red-800" onClick={() => remove(c)}>Delete</Button>
                </div>
              </div>

              {c.results && (
                <div className="mt-3 rounded-lg bg-neutral-50 px-3 py-2.5">
                  <div className="flex flex-wrap gap-x-8 gap-y-1">
                    {[["Sent to", `${c.results.sent} people`], ["Replies", String(c.results.replies ?? 0)], ["Booked", String(c.results.bookings)]].map(([label, value]) => (
                      <p key={label} className="text-[13px] text-neutral-600">{label}: <span className="text-[13px] font-medium text-neutral-900">{value}</span></p>
                    ))}
                  </div>
                  <p className="mt-1.5 text-[13px] text-neutral-600">
                    {c.results.bookings > 0 && c.results.sent > 0
                      ? `In short: about 1 in ${Math.max(1, Math.round(c.results.sent / c.results.bookings))} people who got this went on to book.`
                      : (c.results.replies ?? 0) > 0
                        ? "In short: people replied but nobody has booked yet. A follow-up with a booking link may help."
                        : "In short: no replies or bookings recorded yet. Press \"Update results\" when they come in."}
                  </p>
                </div>
              )}
            </li>
          ))}
        </ul>

        {shown.length === 0 && (
          <p className="px-5 py-14 text-center text-sm text-neutral-600">{campaigns.length === 0 ? "No campaigns yet. Start with one of the ideas above." : "No campaigns match that search."}</p>
        )}
      </section>

      <section className={cn(CARD, "p-5")}>
        <h2 className={HEADING}>Who you can write to</h2>
        <p className="text-[13px] text-neutral-500">These groups come from your guest list in the "Guests and check-in" tab. Only write to people who agreed to hear from you.</p>
        <ul className="mt-3 divide-y divide-neutral-100">
          {AUDIENCES.map((a) => {
            const count = peopleIn(a.name, contacts).length;
            return (
              <li key={a.name} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                <div><p className="font-medium text-neutral-900">{a.name}</p><p className="text-xs text-neutral-500">{a.note}</p></div>
                <p className="text-sm text-neutral-700">{count} {count === 1 ? "person" : "people"}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <Dialog open={!!resultsFor} onOpenChange={(open) => !open && setResultsFor(null)}>
        <DialogContent className="font-jakarta text-sm sm:max-w-md">
          <DialogHeader><DialogTitle className="font-outfit text-lg text-[#0F2F25]">How did "{resultsFor?.name}" do?</DialogTitle></DialogHeader>
          <p className="text-[13px] text-neutral-500">Type in what you've seen so far. You can change these any time.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div><label htmlFor="r-replies" className={LABEL}>People who replied</label><Input id="r-replies" type="number" min={0} value={resultsDraft.replies} onChange={(e) => setResultsDraft((p) => ({ ...p, replies: e.target.value }))} className={FIELD} /></div>
            <div><label htmlFor="r-bookings" className={LABEL}>Bookings that followed</label><Input id="r-bookings" type="number" min={0} value={resultsDraft.bookings} onChange={(e) => setResultsDraft((p) => ({ ...p, bookings: e.target.value }))} className={FIELD} /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => setResultsFor(null)}>Cancel</Button>
            <Button className={cn("h-9 rounded-lg text-sm", GREEN_BUTTON)} onClick={saveResults}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
