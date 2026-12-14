import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { DashboardHeader } from "@/components/partner/DashboardHeader";
import { Check, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Sample figures, matching the Bookings, Revenue, Reviews and Analytics pages.
const TODO = [
  { count: 2, text: "booking requests are waiting for your answer", to: "/partner/bookings", action: "Reply" },
  { count: 2, text: "guests are due to check in today", to: "/partner/campaigns?tab=guests", action: "Check in" },
  { count: 2, text: "guest messages are due to be sent", to: "/partner/campaigns?tab=automation", action: "Send" },
  { count: 4, text: "reviews have no reply yet", to: "/partner/reviews", action: "Reply" },
];

const NUMBERS = [
  { label: "You keep this month", value: "$39,311", hint: "$3,591 more than last month", to: "/partner/revenue" },
  { label: "Bookings this month", value: "20", hint: "3 more than last month", to: "/partner/bookings" },
  { label: "Next payout", value: "$8,420", hint: "Sent to your bank on Dec 15", to: "/partner/revenue" },
  { label: "Guest rating", value: "4.0", hint: "From 7 reviews", to: "/partner/reviews" },
];

const ARRIVALS = [
  { name: "Sarah Johnson", detail: "Bali Yoga Retreat · 2 guests", when: "Today" },
  { name: "Lisa Anderson", detail: "Bali Yoga Retreat · 2 guests", when: "Today" },
  { name: "Michael Chen", detail: "Ayurvedic Detox · 1 guest", when: "In 3 days" },
  { name: "Priya Nair", detail: "Mountain Silent Retreat · 2 guests", when: "In 3 weeks" },
];

const SETUP = [
  { id: "account", title: "Fill in your account details", note: "Your name, phone number and business address.", to: "/partner/profile" },
  { id: "payout", title: "Add your bank details", note: "So we know where to send your payouts.", to: "/partner/profile" },
  { id: "retreat", title: "List your first retreat", note: "Name, photos, dates and price. About 15 minutes.", to: "/partner/retreats" },
  { id: "minisite", title: "Set up your mini site", note: "One link to share, with a booking button and an AI helper.", to: "/partner/mini-site" },
  { id: "messages", title: "Add your check-in details", note: "Used in the messages you send to guests.", to: "/partner/campaigns?tab=messages" },
  { id: "team", title: "Add your team", note: "Optional. Give others their own sign-in.", to: "/partner/team" },
];

const SHORTCUTS = [
  { title: "Add a retreat", to: "/partner/retreats" },
  { title: "Message a guest", to: "/partner/campaigns?tab=messages" },
  { title: "Make a brochure", to: "/partner/campaigns?tab=brochure" },
  { title: "See how your pages are doing", to: "/partner/analytics" },
  { title: "Get help", to: "/partner/help" },
];

const SETUP_KEY = "goiretreat-setup-done";
const CARD = "rounded-xl border border-neutral-200 bg-white";
const HEADING = "font-outfit text-[15px] font-semibold text-[#0F2F25]";

const PartnerDashboard = () => {
  const [done, setDone] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(SETUP_KEY) ?? "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(SETUP_KEY, JSON.stringify(done));
  }, [done]);

  const toggle = (id: string) => setDone((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const setupLeft = SETUP.filter((step) => !done.includes(step.id)).length;
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  return (
    <SidebarProvider>
      <div
        className="min-h-screen flex w-full bg-neutral-50 font-jakarta text-sm"
        style={{ "--primary": "159 54% 20%", "--ring": "159 54% 20%" } as CSSProperties}
      >
        <PartnerSidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <DashboardHeader title="Dashboard" subtitle={today} />

          <main className="flex-1 overflow-auto p-6">
            <div className="mx-auto max-w-5xl space-y-5">
              <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
                {/* What needs doing */}
                <section className={CARD}>
                  <div className="border-b border-neutral-200 px-5 py-4">
                    <h2 className={HEADING}>Needs your attention</h2>
                    <p className="text-[13px] text-neutral-500">The things to deal with today, most urgent first.</p>
                  </div>
                  <ul className="divide-y divide-neutral-100">
                    {TODO.map((item) => (
                      <li key={item.text}>
                        <Link to={item.to} className="flex items-center gap-4 px-5 py-3.5 text-sm hover:bg-neutral-50">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-50 text-sm font-semibold text-amber-800">{item.count}</span>
                          <span className="min-w-0 flex-1 text-sm text-neutral-800">{item.text}</span>
                          <span className="flex shrink-0 items-center gap-0.5 text-[13px] font-medium text-[#174D3A]">{item.action} <ChevronRight className="h-4 w-4" /></span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Arrivals */}
                <section className={CARD}>
                  <div className="border-b border-neutral-200 px-5 py-4">
                    <h2 className={HEADING}>Arriving next</h2>
                  </div>
                  <ul className="divide-y divide-neutral-100">
                    {ARRIVALS.map((guest) => (
                      <li key={guest.name} className="flex items-center justify-between gap-3 px-5 py-3">
                        <div className="min-w-0">
                          <p className="truncate font-medium text-neutral-900">{guest.name}</p>
                          <p className="truncate text-xs text-neutral-500">{guest.detail}</p>
                        </div>
                        <p className={cn("shrink-0 text-[13px]", guest.when === "Today" ? "font-medium text-amber-800" : "text-neutral-600")}>{guest.when}</p>
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-neutral-100 px-5 py-3">
                    <Link to="/partner/campaigns?tab=guests" className="text-[13px] font-medium text-[#174D3A] underline underline-offset-2">See all guests</Link>
                  </div>
                </section>
              </div>

              {/* Numbers */}
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {NUMBERS.map((item) => (
                  <Link key={item.label} to={item.to} className={cn(CARD, "p-4 transition-colors hover:border-neutral-300")}>
                    <p className="text-[13px] text-neutral-500">{item.label}</p>
                    <p className="mt-1 font-outfit text-2xl font-semibold text-[#0F2F25]">{item.value}</p>
                    <p className="mt-0.5 text-xs text-neutral-500">{item.hint}</p>
                  </Link>
                ))}
              </div>

              <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
                {/* Setup */}
                <section className={CARD}>
                  <div className="border-b border-neutral-200 px-5 py-4">
                    <h2 className={HEADING}>Getting set up</h2>
                    <p className="text-[13px] text-neutral-500">
                      {setupLeft === 0 ? "All done. You can untick a step to come back to it." : `${SETUP.length - setupLeft} of ${SETUP.length} done. Tick each step off as you finish it.`}
                    </p>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-neutral-100">
                      <div className="h-full rounded-full bg-[#174D3A] transition-all" style={{ width: `${((SETUP.length - setupLeft) / SETUP.length) * 100}%` }} />
                    </div>
                  </div>
                  <ul className="divide-y divide-neutral-100">
                    {SETUP.map((step) => {
                      const finished = done.includes(step.id);
                      return (
                        <li key={step.id} className="flex items-center gap-3 px-5 py-3">
                          <button
                            type="button"
                            onClick={() => toggle(step.id)}
                            aria-pressed={finished}
                            aria-label={finished ? `Mark "${step.title}" as not done` : `Mark "${step.title}" as done`}
                            className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors", finished ? "border-[#174D3A] bg-[#174D3A] text-white" : "border-neutral-300 hover:border-[#174D3A]")}
                          >
                            {finished && <Check className="h-3 w-3" />}
                          </button>
                          <div className="min-w-0 flex-1">
                            <p className={cn("font-medium", finished ? "text-neutral-500 line-through" : "text-neutral-900")}>{step.title}</p>
                            <p className="text-xs text-neutral-500">{step.note}</p>
                          </div>
                          <Link to={step.to} className="flex shrink-0 items-center gap-0.5 text-[13px] font-medium text-[#174D3A]">Open <ChevronRight className="h-4 w-4" /></Link>
                        </li>
                      );
                    })}
                  </ul>
                </section>

                {/* Shortcuts */}
                <section className={cn(CARD, "h-fit")}>
                  <div className="border-b border-neutral-200 px-5 py-4">
                    <h2 className={HEADING}>Shortcuts</h2>
                  </div>
                  <ul className="divide-y divide-neutral-100">
                    {SHORTCUTS.map((item) => (
                      <li key={item.title}>
                        <Link to={item.to} className="flex items-center justify-between gap-3 px-5 py-3 text-sm text-neutral-800 hover:bg-neutral-50">
                          {item.title} <ChevronRight className="h-4 w-4 text-neutral-400" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <p className="text-xs text-neutral-500">The numbers and guests shown are samples so you can see how the page works. Your own will appear once guests start booking.</p>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default PartnerDashboard;
