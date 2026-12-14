import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, Check, ChevronLeft, ChevronRight, Clock, Mail, MessageCircle, Megaphone, QrCode, ScanLine, Smartphone, Users, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

// A scrollable walk-through of the automation and marketing tools on the partner page.
// Every screen here is a drawn example with sample content, not live data.

const WRAP = "mx-auto w-full max-w-[1180px] px-5 md:px-8";
const EYEBROW = "text-[13px] font-semibold uppercase tracking-[0.14em] text-[#7FD1AE]";
const PANEL = "rounded-2xl border border-neutral-200 bg-white p-4 shadow-[0_24px_50px_-26px_rgba(0,0,0,0.55)]";

const AUTOMATIONS = [
  { when: "Right after booking", what: "Booking confirmation with QR guest pass", state: "Sent" },
  { when: "7 days before arrival", what: "What to pack and how to get here", state: "Sent" },
  { when: "Morning of arrival", what: "Welcome note and check-in time", state: "Scheduled" },
  { when: "2 days after the stay", what: "Thank you and a request for a review", state: "Scheduled" },
];

const SEGMENTS = ["Past guests", "Arriving this month", "Stayed more than once", "Asked but did not book"];
const CHANNELS = [
  { label: "Email", icon: Mail },
  { label: "WhatsApp", icon: MessageCircle },
  { label: "Text", icon: Smartphone },
];
const THEMES = ["#174D3A", "#8A5A2B", "#1F4E79", "#7A3E5C"];

const SCANS = [
  { time: "14:05", what: "Check-in", note: "Room key handed over" },
  { time: "19:30", what: "Meal", note: "Dinner, vegetarian" },
  { time: "07:00", what: "Session", note: "Morning yoga" },
  { time: "11:00", what: "Activity", note: "Forest walk" },
  { time: "15:30", what: "Spa appointment", note: "Massage, 60 minutes" },
  { time: "10:00", what: "Check-out", note: "Stay complete" },
];

const SLIDES = [
  {
    icon: QrCode,
    title: "QR scan and tracking",
    text: "One code per guest. Scan it at the door, at meals, at sessions and at the spa, and every scan is recorded for you.",
    points: ["Check-in and check-out in one scan", "Meals, sessions, activities and spa visits tracked", "A full activity list you can download"],
    link: "/partner/check-in",
    linkLabel: "Open the check-in tool",
  },
  {
    icon: Zap,
    title: "Messages that send themselves",
    text: "Set them up once. Every guest then gets the right message at the right time, before, during and after their stay.",
    points: ["Confirmation, reminders and thank you notes", "You write the words, or start from our templates", "Switch any message on or off at any time"],
  },
  {
    icon: Megaphone,
    title: "Campaigns in a few clicks",
    text: "Tell past and future guests about new dates or an offer, by email, WhatsApp or text.",
    points: ["Pick who gets it", "Write once, send on any channel", "See who opened and who booked"],
  },
  {
    icon: Users,
    title: "Guest lists made for you",
    text: "Your guests are grouped for you, so you can speak to the right people without building lists by hand.",
    points: ["Groups update as bookings come in", "Add your own contacts", "Download your list whenever you like"],
  },
  {
    icon: BookOpen,
    title: "A brochure with your own look",
    text: "Make a brochure from your photos and details, choose a colour theme, and share it as a link or a PDF.",
    points: ["Uses your listing photos and text", "Several themes to choose from", "Or upload a brochure you already have"],
  },
];

const Demo = ({ index: slideIndex }: { index: number }) => {
  const index = slideIndex - 1;
  if (index === -1) {
    return (
      <div className={PANEL}>
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-neutral-500">Guest activity</p>
          <span className="flex items-center gap-1.5 rounded-full bg-[#174D3A] px-3 py-1 text-xs font-medium text-white"><ScanLine className="h-3.5 w-3.5" /> Scan a code</span>
        </div>
        <p className="mt-2 text-sm font-medium text-[#0F2F25]">Maya, booking GR-00000</p>
        <ol className="mt-3 space-y-1.5">
          {SCANS.map((scan) => (
            <li key={scan.what} className="flex items-center gap-3 rounded-xl border border-neutral-100 bg-[#F6F8F5] px-3 py-2 text-sm">
              <span className="w-10 flex-shrink-0 text-xs text-neutral-500">{scan.time}</span>
              <span className="min-w-0 flex-1 text-sm">
                <span className="block text-sm font-medium text-[#0F2F25]">{scan.what}</span>
                <span className="block truncate text-xs text-neutral-500">{scan.note}</span>
              </span>
              <Check className="h-4 w-4 flex-shrink-0 text-[#174D3A]" />
            </li>
          ))}
        </ol>
      </div>
    );
  }
  if (index === 0) {
    return (
      <div className={PANEL}>
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-neutral-500">Automatic messages</p>
        <ol className="mt-3 space-y-2.5">
          {AUTOMATIONS.map((a) => (
            <li key={a.when} className="flex items-center gap-3 rounded-xl border border-neutral-100 bg-[#F6F8F5] px-3 py-2.5 text-sm">
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-white text-[0px]">
                {a.state === "Sent" ? <Check className="h-4 w-4 text-[#174D3A]" /> : <Clock className="h-4 w-4 text-amber-600" />}
              </span>
              <span className="min-w-0 flex-1 text-sm">
                <span className="block text-xs text-neutral-500">{a.when}</span>
                <span className="block truncate text-sm font-medium text-[#0F2F25]">{a.what}</span>
              </span>
              <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", a.state === "Sent" ? "bg-[#EAF2EA] text-[#174D3A]" : "bg-amber-50 text-amber-700")}>{a.state}</span>
            </li>
          ))}
        </ol>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className={PANEL}>
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-neutral-500">New campaign</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {CHANNELS.map((c, i) => (
            <span key={c.label} className={cn("flex items-center gap-1.5 rounded-full border px-3 py-1 text-[13px] font-medium", i === 1 ? "border-[#174D3A] bg-[#EAF2EA] text-[#174D3A]" : "border-neutral-200 text-neutral-600")}>
              <c.icon className="h-3.5 w-3.5" /> {c.label}
            </span>
          ))}
        </div>
        <p className="mt-3 text-xs text-neutral-500">To</p>
        <p className="mt-1 rounded-lg border border-neutral-200 px-3 py-2 text-sm text-[#0F2F25]">Past guests</p>
        <p className="mt-3 text-xs text-neutral-500">Message</p>
        <p className="mt-1 rounded-2xl rounded-tl-sm bg-[#E7F6E1] px-3.5 py-2.5 text-sm leading-relaxed text-neutral-800">
          Hello Maya, our spring dates are open. As a returning guest you can book three days before everyone else.
        </p>
        <div className="mt-3 flex justify-end">
          <span className="flex items-center gap-1.5 rounded-full bg-[#174D3A] px-4 py-1.5 text-[13px] font-medium text-white">Send <ArrowRight className="h-3.5 w-3.5" /></span>
        </div>
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className={PANEL}>
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-neutral-500">Guest groups</p>
        <ul className="mt-3 space-y-2">
          {SEGMENTS.map((label, i) => (
            <li key={label} className="rounded-xl border border-neutral-100 bg-[#F6F8F5] px-3 py-2.5 text-sm">
              <span className="flex items-center justify-between text-sm">
                <span className="text-sm font-medium text-[#0F2F25]">{label}</span>
                <span className="text-xs text-neutral-500">Updates by itself</span>
              </span>
              <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-white text-[0px]">
                <span className="block h-full rounded-full bg-[#2F7A5C] text-[0px]" style={{ width: `${[78, 34, 46, 22][i]}%` }} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return (
    <div className={PANEL}>
      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-neutral-500">Brochure maker</p>
      <div className="mt-3 grid grid-cols-[1fr_auto] gap-4">
        <div className="overflow-hidden rounded-xl border border-neutral-200">
          <div className="flex h-24 items-end bg-gradient-to-br from-[#174D3A] to-[#2F7A5C] p-3">
            <p className="font-outfit text-base font-semibold text-white">Your Retreat Name</p>
          </div>
          <div className="space-y-1.5 p-3">
            <span className="block h-2 w-4/5 rounded-full bg-neutral-200 text-[0px]" />
            <span className="block h-2 w-3/5 rounded-full bg-neutral-200 text-[0px]" />
            <span className="block h-2 w-2/3 rounded-full bg-neutral-200 text-[0px]" />
            <div className="grid grid-cols-3 gap-1.5 pt-1.5">
              <span className="block h-9 rounded-md bg-[#EAF2EA] text-[0px]" />
              <span className="block h-9 rounded-md bg-[#EAF2EA] text-[0px]" />
              <span className="block h-9 rounded-md bg-[#EAF2EA] text-[0px]" />
            </div>
          </div>
        </div>
        <div>
          <p className="text-xs text-neutral-500">Theme</p>
          <div className="mt-2 grid gap-2">
            {THEMES.map((color, i) => (
              <span key={color} className={cn("block h-7 w-7 rounded-full text-[0px]", i === 0 && "ring-2 ring-[#174D3A] ring-offset-2")} style={{ backgroundColor: color }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const AutomationDemo = () => {
  const navigate = useNavigate();
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const next = (index + SLIDES.length) % SLIDES.length;
    track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
  };

  // Plays like a demo: moves to the next screen every few seconds until the visitor hovers or touches it.
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => go(active + 1), 5000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, paused]);

  return (
    <section className="relative overflow-hidden bg-[#0F2F25] py-16 md:py-20">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#1F6B50]/40 blur-3xl" />
      <div className={cn(WRAP, "relative")}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className={EYEBROW}>Automation, tracking and marketing</p>
            <h2 className="mt-2 font-outfit text-[28px] font-semibold leading-tight text-white md:text-[36px]">Fill Your Retreat Without the Extra Work</h2>
            <p className="mt-3 text-base leading-relaxed text-white/75">A short demo of the tools that check guests in, track their stay, keep them informed and bring them back. Scroll or use the arrows.</p>
          </div>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous" onClick={() => go(active - 1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"><ChevronLeft className="h-5 w-5" /></button>
            <button type="button" aria-label="Next" onClick={() => go(active + 1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {SLIDES.map((slide, index) => (
            <button key={slide.title} type="button" onClick={() => go(index)} aria-pressed={active === index}
              className={cn("flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors", active === index ? "border-white bg-white text-[#0F2F25]" : "border-white/25 bg-white/10 text-white/85 hover:bg-white/20")}>
              <slide.icon className="h-4 w-4" /> {slide.title}
            </button>
          ))}
        </div>

        <div
          ref={trackRef}
          onScroll={(e) => { const t = e.currentTarget; setActive(Math.round(t.scrollLeft / Math.max(1, t.clientWidth))); }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          className="mt-6 flex snap-x snap-mandatory overflow-x-auto rounded-[24px] border border-white/15 bg-white/[0.07] backdrop-blur-md [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SLIDES.map((slide, index) => (
            <div key={slide.title} className="grid w-full flex-shrink-0 snap-center items-center gap-8 p-6 md:grid-cols-2 md:p-10">
              <div>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-[0px]"><slide.icon className="h-5 w-5 text-white" /></span>
                <h3 className="mt-5 font-outfit text-2xl font-semibold text-white">{slide.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/75">{slide.text}</p>
                <ul className="mt-5 space-y-2.5">
                  {slide.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-white/90"><Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#7FD1AE]" /> {point}</li>
                  ))}
                </ul>
                {"link" in slide && slide.link && (
                  <button type="button" onClick={() => navigate(slide.link)} className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#0F2F25] hover:bg-white/90">
                    {slide.linkLabel} <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
              <div>
                <Demo index={index} />
                <p className="mt-3 text-center text-xs text-white/50">Example screen with sample content</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-1.5">
            {SLIDES.map((slide, index) => (
              <button key={slide.title} type="button" aria-label={`Show ${slide.title}`} onClick={() => go(index)} className={cn("h-1.5 rounded-full transition-all", active === index ? "w-8 bg-white" : "w-3 bg-white/30")} />
            ))}
          </div>
          <button type="button" onClick={() => navigate("/partner/campaigns")} className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#0F2F25] hover:bg-white/90">
            Try the marketing tools <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default AutomationDemo;
