import { useMemo, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { DashboardHeader } from "@/components/partner/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronDown, ChevronRight, Loader2, Mail, Phone, Search } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { isValidEmail } from "@/lib/passwordRules";

const SUPPORT_EMAIL = "hello@goiretreat.com";
const SUPPORT_PHONE = "+1 888 464 2873";

// Step-by-step guides. Each ends on the page where the job is done.
const GUIDES: { title: string; time: string; to: string; go: string; steps: string[] }[] = [
  {
    title: "List your first retreat", time: "About 15 minutes", to: "/partner/retreats", go: "Open Retreats",
    steps: [
      "Open Retreats and fill in the basics: name, type, number of days and group size.",
      "Add at least one main photo and a description.",
      "Give the venue name or address and tick the privacy acknowledgement.",
      "Open the Preview step to see the page as guests will. Anything missing is listed at the top.",
      "Press Submit for review.",
    ],
  },
  {
    title: "Reply to a booking request", time: "1 minute", to: "/partner/bookings", go: "Open Bookings",
    steps: [
      "Open Bookings. Requests waiting for you are under Needs your reply.",
      "Click a booking to see the guest, their dates, what they have paid and any requests.",
      "Press Confirm to accept, or open the booking and choose Cancel booking.",
    ],
  },
  {
    title: "Check a guest in and out", time: "Under a minute", to: "/partner/campaigns", go: "Open Campaigns",
    steps: [
      "Open Campaigns and choose the Guests and check-in tab.",
      "Find the guest by name or phone number and press Check in.",
      "When they leave, press Check out. You can undo either one.",
      "After each step you're offered a ready-written welcome or thank-you message.",
    ],
  },
  {
    title: "Send guests the right message at the right time", time: "5 minutes to set up", to: "/partner/campaigns", go: "Open Campaigns",
    steps: [
      "Open Campaigns, then Guest messages, and fill in Your stay details once: check-in time, address, your phone number.",
      "Open the Automation tab and switch on the messages you want, such as Before arrival and Thank you.",
      "Each day, To send today lists who is due a message. One click opens it in WhatsApp, email or text, ready to send.",
    ],
  },
  {
    title: "See what you've earned and when you're paid", time: "2 minutes", to: "/partner/revenue", go: "Open Revenue",
    steps: [
      "Open Revenue. The big number is what you keep after refunds and the 5% fee.",
      "Next payout shows the amount and the day it is sent to your bank.",
      "Payouts to you lists every transfer. Use Price calculator to work out what to charge.",
    ],
  },
  {
    title: "Reply to a review", time: "2 minutes", to: "/partner/reviews", go: "Open Reviews",
    steps: [
      "Open Reviews. Reviews without an answer are under Waiting for a reply.",
      "Press Reply, then write your own words or press Draft a reply with AI and edit it.",
      "Press Post reply. You can edit or remove it later.",
    ],
  },
  {
    title: "Add someone to your team", time: "2 minutes", to: "/partner/team", go: "Open Team",
    steps: [
      "Ask them to create their own GoiRetreat account first.",
      "Open Team and press Add a teammate. Enter their email and choose a role.",
      "Enter the owner's password to confirm. This is asked for every team change.",
    ],
  },
  {
    title: "Set up your mini site and AI helper", time: "10 minutes", to: "/partner/mini-site", go: "Open Mini site",
    steps: [
      "Open Mini site, choose a link name, a layout and a colour.",
      "Add your booking button, links and policies.",
      "Under Your AI helper pick a ready-made helper and add the questions guests ask most.",
      "Save, press Preview to check it, then switch on Published and share the link.",
    ],
  },
  {
    title: "Make a brochure", time: "5 minutes", to: "/partner/campaigns", go: "Open Campaigns",
    steps: [
      "Open Campaigns and choose the Brochure tab.",
      "Fill in the dates, price, what's included and your phone number.",
      "Press Print or save as PDF, or share the text by email or WhatsApp.",
    ],
  },
];

const FAQS: { topic: string; items: { q: string; a: string }[] }[] = [
  {
    topic: "Bookings",
    items: [
      { q: "What do the booking statuses mean?", a: "Waiting for you means a guest has asked to book and needs your answer. Confirmed means you accepted. Completed means the stay is over. Cancelled means the booking was called off." },
      { q: "What happens to the money if I cancel a booking?", a: "Anything the guest has already paid goes back to them. The Cancel window tells you the exact amount before you confirm." },
      { q: "A guest has only paid a deposit. How do I ask for the rest?", a: "Open the booking. Under Payment you'll see what is still due and a Send a payment reminder link, which opens an email to the guest that you can edit." },
      { q: "Can I download my bookings?", a: "Yes. On the Bookings page press Download. You can save the bookings on screen, every booking, or a guest list for arrivals. The file opens in Excel or Google Sheets." },
    ],
  },
  {
    topic: "Money",
    items: [
      { q: "What fee does GoiRetreat charge?", a: "5% of each booking, taken after any refunds. The Revenue page shows it line by line so you can see exactly how your total was reached." },
      { q: "When do I get paid?", a: "Payouts are sent on the 1st and the 15th of each month and usually reach your bank within 2 to 3 working days." },
      { q: "Where do I change my bank details?", a: "Open Profile and choose the Payout tab." },
      { q: "What does Processing mean on a payment?", a: "The guest has paid, but their bank hasn't finished the transfer. It normally takes 2 to 3 working days and you don't need to do anything." },
    ],
  },
  {
    topic: "Your listing",
    items: [
      { q: "Do I have to fill in every step when adding a retreat?", a: "No. Only the basics, one main photo, a description, the location and the privacy acknowledgement are needed. Steps marked Optional, such as rooms, team and extras, can be skipped or added later." },
      { q: "My photo won't upload. What should I check?", a: "Photos must be JPG, PNG or WebP and under 10 MB. If you're in the demo account, photos are shown as a preview only and aren't saved." },
      { q: "How do I see my page before guests do?", a: "The last step when adding a retreat is Preview. It shows the page as guests will see it and lists anything still missing." },
    ],
  },
  {
    topic: "Guests and messages",
    items: [
      { q: "Does GoiRetreat send messages to guests for me?", a: "Not by itself yet. The Campaigns page writes each message for you and opens it in your own email, WhatsApp or text app, so you only need to press send." },
      { q: "How do I add guests who booked with me directly?", a: "Open Campaigns, then Guests and check-in. Press Add a guest for one person, or Import to bring in a spreadsheet saved as CSV. There's a template to download on the same page." },
      { q: "Is the AI helper's answer always right?", a: "No. It answers from what you've written on your mini site and can still get things wrong, which is why the page tells guests that your written policies are the ones that apply. Keep your policies up to date." },
    ],
  },
  {
    topic: "Account and team",
    items: [
      { q: "Why am I asked for the owner's password?", a: "Adding a teammate, changing a role, pausing access or removing someone always needs the account owner's password. It stops anyone who borrows a signed-in device from changing who can get into your account." },
      { q: "I forgot my password.", a: "On the partner sign-in page press Forgot password, enter your email, and use the link we send. The link works for one hour." },
      { q: "What can each team role do?", a: "Open Team and choose What each role can do. It shows a table of every role and what it allows." },
    ],
  },
];

const TOPICS = ["Bookings", "Payments and payouts", "My retreat listing", "Guests and messages", "My account or team", "Something else"];

const CARD = "rounded-xl border border-neutral-200 bg-white";
const HEADING = "font-outfit text-[15px] font-semibold text-[#0F2F25]";
const LABEL = "text-[13px] font-medium text-neutral-800";
const FIELD = "mt-1.5 h-10 rounded-lg text-sm";

const PartnerHelp = () => {
  const [search, setSearch] = useState("");
  const [openGuide, setOpenGuide] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", topic: TOPICS[0], message: "" });
  const [errors, setErrors] = useState<string[]>([]);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const query = search.trim().toLowerCase();
  const guides = useMemo(
    () => GUIDES.filter((g) => !query || `${g.title} ${g.steps.join(" ")}`.toLowerCase().includes(query)),
    [query],
  );
  const faqs = useMemo(
    () => FAQS.map((group) => ({ ...group, items: group.items.filter((i) => !query || `${i.q} ${i.a}`.toLowerCase().includes(query)) })).filter((g) => g.items.length),
    [query],
  );
  const nothingFound = query !== "" && guides.length === 0 && faqs.length === 0;

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    const missing: string[] = [];
    if (!form.name.trim()) missing.push("Add your name.");
    if (!isValidEmail(form.email.trim())) missing.push("Add an email address we can reply to.");
    if (form.message.trim().length < 10) missing.push("Tell us a little more about what you need.");
    setErrors(missing);
    if (missing.length) return;

    setSending(true);
    try {
      const { error } = await supabase.from("contact_submissions").insert({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: `Partner help: ${form.topic}`,
        message: form.message.trim(),
        status: "pending",
      });
      if (error) throw error;
      setSent(true);
      setForm({ ...form, message: "" });
    } catch {
      toast.error(`We couldn't send that. Please email ${SUPPORT_EMAIL} instead.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <SidebarProvider>
      <div
        className="min-h-screen flex w-full bg-neutral-50 font-jakarta text-sm"
        style={{ "--primary": "159 54% 20%", "--ring": "159 54% 20%" } as CSSProperties}
      >
        <PartnerSidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <DashboardHeader title="Help" subtitle="Step-by-step guides, answers and a way to reach us" />

          <main className="flex-1 overflow-auto p-6">
            <div className="mx-auto max-w-5xl space-y-5">
              <section className={cn(CARD, "p-5")}>
                <h2 className="font-outfit text-xl font-semibold text-[#0F2F25]">What do you need help with?</h2>
                <div className="relative mt-3">
                  <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Type a word, such as payout, check in, photo or password" className="h-11 rounded-lg pl-10 text-sm" />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["payout", "check in", "refund", "photo", "password", "teammate", "brochure"].map((word) => (
                    <button key={word} type="button" onClick={() => setSearch(word)} className="rounded-full border border-neutral-200 px-3 py-1 text-[13px] text-neutral-700 hover:border-[#174D3A] hover:text-[#174D3A]">{word}</button>
                  ))}
                  {search && <button type="button" onClick={() => setSearch("")} className="px-2 py-1 text-[13px] font-medium text-[#174D3A] underline underline-offset-2">Clear</button>}
                </div>
              </section>

              {nothingFound && (
                <section className={cn(CARD, "px-5 py-10 text-center")}>
                  <p className="text-sm text-neutral-700">Nothing matches "{search}". Try a different word, or send us your question below.</p>
                </section>
              )}

              {guides.length > 0 && (
                <section className={CARD}>
                  <div className="border-b border-neutral-200 px-5 py-4">
                    <h2 className={HEADING}>How do I…</h2>
                    <p className="text-[13px] text-neutral-500">Short guides. Open one to see the steps.</p>
                  </div>
                  <ul className="divide-y divide-neutral-100">
                    {guides.map((guide) => {
                      const open = openGuide === guide.title || (query !== "" && guides.length <= 2);
                      return (
                        <li key={guide.title}>
                          <button type="button" onClick={() => setOpenGuide(open ? null : guide.title)} aria-expanded={open} className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left hover:bg-neutral-50">
                            <span className="min-w-0">
                              <span className="block text-sm font-medium text-neutral-900">{guide.title}</span>
                              <span className="block text-xs text-neutral-500">{guide.time} · {guide.steps.length} steps</span>
                            </span>
                            <ChevronDown className={cn("h-4 w-4 shrink-0 text-neutral-400 transition-transform", open && "rotate-180")} />
                          </button>
                          {open && (
                            <div className="px-5 pb-4">
                              <ol className="space-y-2.5">
                                {guide.steps.map((step, index) => (
                                  <li key={step} className="flex gap-3 text-sm text-neutral-700">
                                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E8F1ED] text-xs font-medium text-[#174D3A]">{index + 1}</span>
                                    <span className="text-sm leading-relaxed">{step}</span>
                                  </li>
                                ))}
                              </ol>
                              <Link to={guide.to} className="mt-3 inline-flex h-9 items-center gap-1 rounded-lg bg-[#174D3A] px-3.5 text-sm font-medium text-white hover:bg-[#123E2F]">
                                {guide.go} <ChevronRight className="h-4 w-4" />
                              </Link>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </section>
              )}

              {faqs.length > 0 && (
                <section className={CARD}>
                  <div className="border-b border-neutral-200 px-5 py-4">
                    <h2 className={HEADING}>Common questions</h2>
                  </div>
                  {faqs.map((group) => (
                    <div key={group.topic} className="border-b border-neutral-100 last:border-0">
                      <p className="px-5 pt-4 text-xs font-medium uppercase tracking-wide text-neutral-500">{group.topic}</p>
                      <ul className="pb-2">
                        {group.items.map((item) => {
                          const open = openFaq === item.q || (query !== "" && faqs.reduce((n, g) => n + g.items.length, 0) <= 3);
                          return (
                            <li key={item.q}>
                              <button type="button" onClick={() => setOpenFaq(open ? null : item.q)} aria-expanded={open} className="flex w-full items-center justify-between gap-4 px-5 py-2.5 text-left hover:bg-neutral-50">
                                <span className="text-sm font-medium text-neutral-900">{item.q}</span>
                                <ChevronDown className={cn("h-4 w-4 shrink-0 text-neutral-400 transition-transform", open && "rotate-180")} />
                              </button>
                              {open && <p className="px-5 pb-3 text-sm leading-relaxed text-neutral-700">{item.a}</p>}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </section>
              )}

              <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
                <section className={cn(CARD, "p-5")}>
                  <h2 className={HEADING}>Still stuck? Write to us</h2>
                  <p className="text-[13px] text-neutral-500">Tell us what you were trying to do and what happened. A real person reads every message.</p>

                  {sent ? (
                    <div className="mt-4 rounded-lg border border-[#174D3A]/20 bg-[#F3F8F5] px-4 py-4">
                      <p className="text-sm font-medium text-[#0F2F25]">Thank you, we've got your message.</p>
                      <p className="mt-1 text-sm text-neutral-700">We'll reply to {form.email} as soon as we can.</p>
                      <button type="button" onClick={() => setSent(false)} className="mt-2 text-[13px] font-medium text-[#174D3A] underline underline-offset-2">Send another message</button>
                    </div>
                  ) : (
                    <form onSubmit={send} className="mt-4 space-y-3" noValidate>
                      {errors.length > 0 && (
                        <ul className="list-disc rounded-lg border border-red-200 bg-red-50 py-2 pl-7 pr-3">
                          {errors.map((error) => <li key={error} className="text-[13px] text-red-800">{error}</li>)}
                        </ul>
                      )}
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div><label htmlFor="h-name" className={LABEL}>Your name</label><Input id="h-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={FIELD} /></div>
                        <div><label htmlFor="h-email" className={LABEL}>Email to reply to</label><Input id="h-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={FIELD} /></div>
                      </div>
                      <div>
                        <label className={LABEL}>What is it about?</label>
                        <Select value={form.topic} onValueChange={(v) => setForm({ ...form, topic: v })}>
                          <SelectTrigger className={FIELD}><SelectValue /></SelectTrigger>
                          <SelectContent>{TOPICS.map((t) => <SelectItem key={t} value={t} className="text-sm">{t}</SelectItem>)}</SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label htmlFor="h-message" className={LABEL}>Your question</label>
                        <Textarea id="h-message" value={form.message} maxLength={2000} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1.5 min-h-[120px] rounded-lg text-sm" placeholder="For example: I confirmed a booking by mistake and need to undo it." />
                      </div>
                      <Button type="submit" disabled={sending} className="h-10 rounded-lg bg-[#174D3A] px-5 text-sm text-white hover:bg-[#123E2F]">
                        {sending && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />} Send message
                      </Button>
                    </form>
                  )}
                </section>

                <aside className={cn(CARD, "h-fit p-5")}>
                  <h2 className={HEADING}>Other ways to reach us</h2>
                  <div className="mt-3 space-y-3">
                    <a href={`mailto:${SUPPORT_EMAIL}`} className="flex items-start gap-3 rounded-lg border border-neutral-200 p-3 hover:bg-neutral-50">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#174D3A]" />
                      <span className="min-w-0"><span className="block text-sm font-medium text-neutral-900">Email</span><span className="block truncate text-[13px] text-neutral-600">{SUPPORT_EMAIL}</span></span>
                    </a>
                    <a href={`tel:${SUPPORT_PHONE.replace(/\s/g, "")}`} className="flex items-start gap-3 rounded-lg border border-neutral-200 p-3 hover:bg-neutral-50">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#174D3A]" />
                      <span className="min-w-0"><span className="block text-sm font-medium text-neutral-900">Phone</span><span className="block text-[13px] text-neutral-600">{SUPPORT_PHONE}</span></span>
                    </a>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-neutral-500">
                    For a quick answer while you work, use the Need help? button at the bottom right of any page.
                  </p>
                </aside>
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default PartnerHelp;
