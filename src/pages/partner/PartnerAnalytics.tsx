import { useMemo, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { DashboardHeader } from "@/components/partner/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowDown, Download } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { downloadCsv } from "@/lib/download";

// Sample figures for the last 30 days. Real numbers replace these once your pages get visitors.
const BASE = {
  now: { searchViews: 18400, pageVisits: 3920, bookingStarts: 310, bookings: 20 },
  before: { searchViews: 16900, pageVisits: 3510, bookingStarts: 300, bookings: 17 },
};

const RETREATS = [
  { name: "Bali Yoga Retreat", visits: 1440, bookings: 8 },
  { name: "Ayurvedic Detox", visits: 1180, bookings: 6 },
  { name: "Meditation Camp", visits: 880, bookings: 3 },
  { name: "Mountain Silent Retreat", visits: 420, bookings: 3 },
];

const SOURCES = [
  { name: "GoiRetreat search", note: "People browsing retreats on our site", visits: 1840, bookings: 11 },
  { name: "Google", note: "People who searched on Google", visits: 940, bookings: 4 },
  { name: "Instagram", note: "Clicks from your Instagram", visits: 520, bookings: 1 },
  { name: "Your mini site link", note: "People who used your own link", visits: 380, bookings: 3 },
  { name: "Your campaigns", note: "Emails and WhatsApp messages you sent", visits: 240, bookings: 1 },
];

const COUNTRIES = [
  { name: "United States", visits: 1180 },
  { name: "United Kingdom", visits: 760 },
  { name: "Germany", visits: 510 },
  { name: "India", visits: 470 },
  { name: "Australia", visits: 390 },
  { name: "Everywhere else", visits: 610 },
];

const DEVICES = [
  { name: "Phone", visits: 2550 },
  { name: "Computer", visits: 1140 },
  { name: "Tablet", visits: 230 },
];

const WORDS = [
  ["Seen in search", "How many times one of your retreats showed up when someone was browsing or searching."],
  ["Page visits", "How many times someone opened one of your retreat pages to read more."],
  ["Started a booking", "They picked dates and pressed the booking button, but may not have finished."],
  ["Booked", "They finished and paid, in full or with a deposit."],
  ["Booking rate", "Out of everyone who visited your page, the share who booked. Between 0.5% and 1% is normal for retreats, because people compare for weeks before deciding."],
];

type PeriodId = "7" | "30" | "90";
const PERIODS: Record<PeriodId, { label: string; factor: number; words: string }> = {
  "7": { label: "Last 7 days", factor: 7 / 30, words: "the last 7 days" },
  "30": { label: "Last 30 days", factor: 1, words: "the last 30 days" },
  "90": { label: "Last 90 days", factor: 2.9, words: "the last 90 days" },
};

const GOAL_KEY = "goiretreat-bookings-goal";
const CARD = "rounded-xl border border-neutral-200 bg-white";
const HEADING = "font-outfit text-[15px] font-semibold text-[#0F2F25]";
const TH = "px-4 py-2.5 text-left text-xs font-medium text-neutral-500";
const TD = "px-4 py-3 text-sm text-neutral-800";

const count = (n: number) => Math.round(n).toLocaleString("en-US");
const rate = (bookings: number, visits: number) => (visits ? (bookings / visits) * 100 : 0);
const percent = (value: number) => `${value.toFixed(value < 1 ? 2 : value < 10 ? 1 : 0)}%`;

const PartnerAnalytics = () => {
  const [period, setPeriod] = useState<PeriodId>("30");
  const [goal, setGoal] = useState(() => localStorage.getItem(GOAL_KEY) ?? "25");

  const info = PERIODS[period];
  const scale = (n: number) => Math.max(Math.round(n * info.factor), n > 0 ? 1 : 0);
  const scaleAll = <T extends Record<string, number>>(o: T) =>
    Object.fromEntries(Object.entries(o).map(([key, value]) => [key, scale(value)])) as T;

  const now = scaleAll(BASE.now);
  const before = scaleAll(BASE.before);
  const retreats = RETREATS.map((r) => ({ ...r, visits: scale(r.visits), bookings: scale(r.bookings) }));
  const sources = SOURCES.map((s) => ({ ...s, visits: scale(s.visits), bookings: scale(s.bookings) }));
  const overallRate = rate(now.bookings, now.pageVisits);

  const steps = [
    { label: "Seen in search", value: now.searchViews, previous: before.searchViews, help: "Your retreats appeared in front of someone." },
    { label: "Page visits", value: now.pageVisits, previous: before.pageVisits, help: "They opened your page to read more." },
    { label: "Started a booking", value: now.bookingStarts, previous: before.bookingStarts, help: "They chose dates and pressed the booking button." },
    { label: "Booked", value: now.bookings, previous: before.bookings, help: "They finished and paid." },
  ];

  const insights = useMemo(() => {
    const list: { title: string; text: string; link?: { to: string; label: string } }[] = [];
    const oneIn = Math.round(now.pageVisits / Math.max(now.bookings, 1));
    list.push({
      title: `About 1 in every ${oneIn} visitors books`,
      text: `That is a booking rate of ${percent(overallRate)}. ${overallRate >= 0.5 ? "This is normal for retreats. People usually look several times before they decide." : "This is a little low. Clear prices, more photos and recent reviews usually help."}`,
    });

    const dropped = now.bookingStarts - now.bookings;
    list.push({
      title: `${count(dropped)} people started a booking and stopped`,
      text: "This is the biggest gap on the page. People usually stop here because of the total price, the deposit, or no dates that suit them. Adding more start dates or a smaller deposit is the easiest thing to try.",
      link: { to: "/partner/retreats", label: "Check dates and deposit" },
    });

    const weakest = [...retreats].sort((a, b) => rate(a.bookings, a.visits) - rate(b.bookings, b.visits))[0];
    if (rate(weakest.bookings, weakest.visits) < overallRate * 0.8) {
      list.push({
        title: `${weakest.name} gets looked at but rarely booked`,
        text: `${count(weakest.visits)} visits led to ${weakest.bookings} ${weakest.bookings === 1 ? "booking" : "bookings"}. People are interested, so something on the page is putting them off. Look at the first photo, the price and what is included.`,
        link: { to: "/partner/retreats", label: "Edit this retreat" },
      });
    }

    const bestSource = [...sources].sort((a, b) => rate(b.bookings, b.visits) - rate(a.bookings, a.visits))[0];
    list.push({
      title: `Visitors from "${bestSource.name}" book most often`,
      text: `${percent(rate(bestSource.bookings, bestSource.visits))} of them booked, compared with ${percent(overallRate)} overall. Sending more people this way should bring more bookings.`,
      link: bestSource.name.includes("mini site") ? { to: "/partner/mini-site", label: "Open your mini site" } : undefined,
    });

    const phoneShare = Math.round((DEVICES[0].visits / DEVICES.reduce((sum, d) => sum + d.visits, 0)) * 100);
    list.push({
      title: `${phoneShare}% of visitors are on a phone`,
      text: "Open your retreat page on your own phone. If the first photo is dark or the price is hard to find, most of your visitors are seeing that too.",
    });
    return list;
  }, [now.pageVisits, now.bookings, now.bookingStarts, overallRate, retreats, sources]);

  const verdict = (bookings: number, visits: number) => {
    const value = rate(bookings, visits);
    if (value >= overallRate * 1.1) return { text: "Doing well", className: "bg-[#E8F1ED] text-[#174D3A]" };
    if (value <= overallRate * 0.8) return { text: "Many look, few book", className: "bg-amber-50 text-amber-800" };
    return { text: "About average", className: "bg-neutral-100 text-neutral-700" };
  };

  const goalNumber = Math.max(Math.floor(Number(goal) || 0), 0);
  const monthBookings = BASE.now.bookings;
  const toGo = Math.max(goalNumber - monthBookings, 0);
  const saveGoal = (value: string) => { setGoal(value); localStorage.setItem(GOAL_KEY, value); };

  const exportReport = () => {
    downloadCsv(`analytics-${period}-days.csv`, ["Section", "Name", "Visits", "Bookings", "Booking rate %"], [
      ...steps.map((s) => ["Overview", s.label, s.value, "", ""]),
      ...retreats.map((r) => ["Retreat", r.name, r.visits, r.bookings, rate(r.bookings, r.visits).toFixed(2)]),
      ...sources.map((s) => ["Where visitors came from", s.name, s.visits, s.bookings, rate(s.bookings, s.visits).toFixed(2)]),
      ...COUNTRIES.map((c) => ["Country", c.name, scale(c.visits), "", ""]),
      ...DEVICES.map((d) => ["Device", d.name, scale(d.visits), "", ""]),
    ]);
    toast.success("Report saved");
  };

  const totalCountryVisits = COUNTRIES.reduce((sum, c) => sum + c.visits, 0);
  const totalDeviceVisits = DEVICES.reduce((sum, d) => sum + d.visits, 0);

  return (
    <SidebarProvider>
      <div
        className="min-h-screen flex w-full bg-neutral-50 font-jakarta text-sm"
        style={{ "--primary": "159 54% 20%", "--ring": "159 54% 20%" } as CSSProperties}
      >
        <PartnerSidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <DashboardHeader title="Analytics" subtitle="How people find your retreats, and how many go on to book" />

          <main className="flex-1 overflow-auto p-6">
            <div className="mx-auto max-w-6xl space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-neutral-600">Showing {info.words}, compared with the same number of days before.</p>
                <div className="flex items-center gap-2">
                  <Select value={period} onValueChange={(v) => setPeriod(v as PeriodId)}>
                    <SelectTrigger className="h-9 w-[150px] rounded-lg bg-white text-sm"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {(Object.keys(PERIODS) as PeriodId[]).map((p) => <SelectItem key={p} value={p} className="text-sm">{PERIODS[p].label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <Button variant="outline" className="h-9 rounded-lg bg-white text-sm" onClick={exportReport}>
                    <Download className="mr-2 h-4 w-4" /> Download report
                  </Button>
                </div>
              </div>

              <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
                {/* From seeing to booking */}
                <section className={cn(CARD, "p-5")}>
                  <h2 className={HEADING}>From first look to booking</h2>
                  <p className="text-[13px] text-neutral-500">Each step is smaller than the one before. That's normal. The arrows show how many carried on.</p>
                  <div className="mt-4">
                    {steps.map((step, index) => {
                      const diff = step.value - step.previous;
                      const next = steps[index + 1];
                      return (
                        <div key={step.label}>
                          <div className="flex items-center justify-between gap-4 rounded-lg border border-neutral-200 px-4 py-3">
                            <div>
                              <p className="text-sm font-medium text-neutral-900">{step.label}</p>
                              <p className="text-xs text-neutral-500">{step.help}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-outfit text-xl font-semibold text-[#0F2F25]">{count(step.value)}</p>
                              <p className={cn("text-xs", diff >= 0 ? "text-[#174D3A]" : "text-red-700")}>
                                {diff >= 0 ? "+" : "−"}{count(Math.abs(diff))} vs before
                              </p>
                            </div>
                          </div>
                          {next && (
                            <p className="flex items-center gap-1.5 py-1.5 pl-4 text-xs text-neutral-500">
                              <ArrowDown className="h-3.5 w-3.5" /> {percent((next.value / step.value) * 100)} carried on
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>

                <aside className="space-y-5">
                  <section className={cn(CARD, "p-5")}>
                    <h2 className={HEADING}>Booking rate</h2>
                    <p className="mt-3 font-outfit text-[34px] font-semibold leading-tight text-[#0F2F25]">{percent(overallRate)}</p>
                    <p className="mt-1 text-sm text-neutral-600">of people who visit one of your pages go on to book. Before, it was {percent(rate(before.bookings, before.pageVisits))}.</p>
                  </section>

                  <section className={cn(CARD, "p-5")}>
                    <h2 className={HEADING}>Your monthly goal</h2>
                    <p className="text-[13px] text-neutral-500">Set a number of bookings to aim for each month.</p>
                    <div className="mt-3 flex items-center gap-2">
                      <Input type="number" min="1" value={goal} onChange={(e) => saveGoal(e.target.value)} aria-label="Bookings goal" className="h-10 w-24 rounded-lg text-sm" />
                      <p className="text-sm text-neutral-600">bookings a month</p>
                    </div>
                    {goalNumber > 0 && (
                      <>
                        <div className="mt-3 h-2 overflow-hidden rounded-full bg-neutral-100">
                          <div className="h-full rounded-full bg-[#174D3A]" style={{ width: `${Math.min((monthBookings / goalNumber) * 100, 100)}%` }} />
                        </div>
                        <p className="mt-2 text-sm text-neutral-700">
                          {monthBookings} of {goalNumber} in the last 30 days.{" "}
                          {toGo > 0 ? `${toGo} to go.` : "Goal reached."}
                        </p>
                      </>
                    )}
                  </section>
                </aside>
              </div>

              {/* Insights */}
              <section className={cn(CARD, "p-5")}>
                <h2 className={HEADING}>What to do next</h2>
                <p className="text-[13px] text-neutral-500">Worked out from the numbers on this page.</p>
                <ul className="mt-4 grid gap-x-8 gap-y-5 md:grid-cols-2">
                  {insights.map((item) => (
                    <li key={item.title} className="border-l-2 border-[#174D3A]/30 pl-4 text-sm">
                      <p className="font-medium text-neutral-900">{item.title}</p>
                      <p className="mt-1 leading-relaxed text-neutral-600">{item.text}</p>
                      {item.link && (
                        <Link to={item.link.to} className="mt-1.5 inline-block text-[13px] font-medium text-[#174D3A] underline underline-offset-2">{item.link.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </section>

              <section className={cn(CARD, "overflow-hidden")}>
                <div className="p-5 pb-3">
                  <h2 className={HEADING}>How each retreat is doing</h2>
                  <p className="text-[13px] text-neutral-500">A retreat with many visits and few bookings is the one to work on first.</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px]">
                    <thead className="border-y border-neutral-200 bg-neutral-50">
                      <tr><th className={TH}>Retreat</th><th className={cn(TH, "text-right")}>Page visits</th><th className={cn(TH, "text-right")}>Booked</th><th className={cn(TH, "text-right")}>Booking rate</th><th className={TH}>In short</th></tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {retreats.map((r) => {
                        const v = verdict(r.bookings, r.visits);
                        return (
                          <tr key={r.name}>
                            <td className={cn(TD, "font-medium text-neutral-900")}>{r.name}</td>
                            <td className={cn(TD, "text-right")}>{count(r.visits)}</td>
                            <td className={cn(TD, "text-right")}>{r.bookings}</td>
                            <td className={cn(TD, "text-right")}>{percent(rate(r.bookings, r.visits))}</td>
                            <td className={TD}><span className={cn("inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium", v.className)}>{v.text}</span></td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className={cn(CARD, "overflow-hidden")}>
                <div className="flex flex-wrap items-start justify-between gap-3 p-5 pb-3">
                  <div>
                    <h2 className={HEADING}>Where visitors came from</h2>
                    <p className="text-[13px] text-neutral-500">The places that sent people to your retreat pages.</p>
                  </div>
                  <Link to="/partner/campaigns" className="text-[13px] font-medium text-[#174D3A] underline underline-offset-2">Send a campaign</Link>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px]">
                    <thead className="border-y border-neutral-200 bg-neutral-50">
                      <tr><th className={TH}>From</th><th className={cn(TH, "text-right")}>Page visits</th><th className={cn(TH, "text-right")}>Booked</th><th className={cn(TH, "text-right")}>Booking rate</th></tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {sources.map((s) => (
                        <tr key={s.name}>
                          <td className={TD}><p className="font-medium text-neutral-900">{s.name}</p><p className="text-xs text-neutral-500">{s.note}</p></td>
                          <td className={cn(TD, "text-right")}>{count(s.visits)}</td>
                          <td className={cn(TD, "text-right")}>{s.bookings}</td>
                          <td className={cn(TD, "text-right")}>{percent(rate(s.bookings, s.visits))}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <div className="grid gap-5 lg:grid-cols-2">
                <section className={cn(CARD, "p-5")}>
                  <h2 className={HEADING}>Countries</h2>
                  <p className="text-[13px] text-neutral-500">Where your visitors live.</p>
                  <ul className="mt-3 divide-y divide-neutral-100">
                    {COUNTRIES.map((c) => (
                      <li key={c.name} className="flex justify-between py-2 text-sm text-neutral-800">
                        <span className="text-sm">{c.name}</span>
                        <span className="text-sm text-neutral-500">{count(scale(c.visits))} · {Math.round((c.visits / totalCountryVisits) * 100)}%</span>
                      </li>
                    ))}
                  </ul>
                </section>
                <section className={cn(CARD, "h-fit p-5")}>
                  <h2 className={HEADING}>Devices</h2>
                  <p className="text-[13px] text-neutral-500">What people use to look at your pages.</p>
                  <ul className="mt-3 divide-y divide-neutral-100">
                    {DEVICES.map((d) => (
                      <li key={d.name} className="flex justify-between py-2 text-sm text-neutral-800">
                        <span className="text-sm">{d.name}</span>
                        <span className="text-sm text-neutral-500">{count(scale(d.visits))} · {Math.round((d.visits / totalDeviceVisits) * 100)}%</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <section className={cn(CARD, "p-5")}>
                <h2 className={HEADING}>Words on this page</h2>
                <dl className="mt-3 grid gap-x-8 gap-y-3 md:grid-cols-2">
                  {WORDS.map(([word, meaning]) => (
                    <div key={word} className="text-sm">
                      <dt className="font-medium text-neutral-900">{word}</dt>
                      <dd className="text-neutral-600">{meaning}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <p className="text-xs text-neutral-500">These are sample figures so you can see how the page works. Your real numbers will show here once your pages get visitors.</p>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default PartnerAnalytics;
