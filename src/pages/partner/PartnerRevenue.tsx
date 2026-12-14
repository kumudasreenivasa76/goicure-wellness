import { useMemo, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { DashboardHeader } from "@/components/partner/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download, Search } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { downloadCsv, money } from "@/lib/download";

const FEE_RATE = 0.05;

// Sample figures. Real numbers replace these once bookings come in.
const MONTHS = [
  { month: "January", revenue: 12400, bookings: 6, refunds: 800 },
  { month: "February", revenue: 15200, bookings: 7, refunds: 600 },
  { month: "March", revenue: 18900, bookings: 9, refunds: 1200 },
  { month: "April", revenue: 16800, bookings: 8, refunds: 400 },
  { month: "May", revenue: 22100, bookings: 10, refunds: 900 },
  { month: "June", revenue: 25600, bookings: 12, refunds: 700 },
  { month: "July", revenue: 28900, bookings: 14, refunds: 1100 },
  { month: "August", revenue: 32400, bookings: 15, refunds: 800 },
  { month: "September", revenue: 29100, bookings: 14, refunds: 1500 },
  { month: "October", revenue: 34200, bookings: 16, refunds: 600 },
  { month: "November", revenue: 38500, bookings: 18, refunds: 900 },
  { month: "December", revenue: 42580, bookings: 20, refunds: 1200 },
];

const BY_RETREAT = [
  { name: "Bali Yoga Retreat", income: 18500, bookings: 8 },
  { name: "Ayurvedic Detox", income: 12300, bookings: 6 },
  { name: "Mountain Silent Retreat", income: 8900, bookings: 3 },
  { name: "Meditation Camp", income: 2880, bookings: 3 },
];

type PaymentStatus = "received" | "processing" | "refunded";

const PAYMENTS: { id: string; guest: string; retreat: string; kind: string; amount: number; status: PaymentStatus; date: string }[] = [
  { id: "PAY-2291", guest: "Priya Nair", retreat: "Mountain Silent Retreat", kind: "Full payment", amount: 3200, status: "processing", date: "2026-12-13" },
  { id: "PAY-2290", guest: "Michael Chen", retreat: "Ayurvedic Detox", kind: "Deposit", amount: 567, status: "received", date: "2026-12-12" },
  { id: "PAY-2288", guest: "Lisa Anderson", retreat: "Bali Yoga Retreat", kind: "Full payment", amount: 2450, status: "received", date: "2026-12-10" },
  { id: "PAY-2285", guest: "David Brown", retreat: "Meditation Camp", kind: "Full payment", amount: 890, status: "refunded", date: "2026-12-08" },
  { id: "PAY-2281", guest: "Emma Williams", retreat: "Mountain Silent Retreat", kind: "Deposit", amount: 480, status: "received", date: "2026-12-05" },
  { id: "PAY-2279", guest: "Sarah Johnson", retreat: "Bali Yoga Retreat", kind: "Full payment", amount: 2450, status: "received", date: "2026-12-03" },
  { id: "PAY-2274", guest: "James Wilson", retreat: "Ayurvedic Detox", kind: "Full payment", amount: 1890, status: "received", date: "2026-11-28" },
];

const NEXT_PAYOUT = { amount: 8420, date: "2026-12-15" };

const PAYOUTS = [
  { id: "PO-118", date: "2026-12-01", amount: 11240, status: "Sent" },
  { id: "PO-117", date: "2026-11-15", amount: 12350, status: "Sent" },
  { id: "PO-116", date: "2026-11-01", amount: 9800, status: "Sent" },
  { id: "PO-115", date: "2026-10-15", amount: 10900, status: "Sent" },
  { id: "PO-114", date: "2026-10-01", amount: 8650, status: "Sent" },
];

const WORDS = [
  ["Guests paid", "Everything guests paid for your retreats, before anything is taken off."],
  ["Refund", "Money sent back to a guest, usually after a cancellation."],
  ["Platform fee", "Our 5% charge for listing your retreat and handling payments. It is taken from each booking, after refunds."],
  ["You keep", "What is left for you after refunds and the platform fee."],
  ["Payout", "A transfer of your money to your bank account. We send one on the 1st and the 15th of each month."],
  ["Processing", "The guest has paid, but their bank has not finished the transfer yet. This usually takes 2 to 3 working days."],
];

const CARD = "rounded-xl border border-neutral-200 bg-white";
const HEADING = "font-outfit text-[15px] font-semibold text-[#0F2F25]";
const TH = "px-4 py-2.5 text-left text-xs font-medium text-neutral-500";
const TD = "px-4 py-3 text-sm text-neutral-800";

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

const totals = (rows: typeof MONTHS) => {
  const guestsPaid = rows.reduce((sum, r) => sum + r.revenue, 0);
  const refunds = rows.reduce((sum, r) => sum + r.refunds, 0);
  const fee = Math.round((guestsPaid - refunds) * FEE_RATE);
  return { guestsPaid, refunds, fee, keep: guestsPaid - refunds - fee, bookings: rows.reduce((sum, r) => sum + r.bookings, 0) };
};

type Period = "month" | "quarter" | "year";
type TabId = "overview" | "payments" | "payouts" | "calculator";

const PERIODS: Record<Period, { label: string; count: number; name: string; previous: string }> = {
  month: { label: "This month", count: 1, name: "December", previous: "November" },
  quarter: { label: "Last 3 months", count: 3, name: "the last 3 months", previous: "the 3 months before" },
  year: { label: "This year", count: 12, name: "this year", previous: "" },
};

const STATUS: Record<PaymentStatus, { text: string; className: string }> = {
  received: { text: "Received", className: "bg-[#E8F1ED] text-[#174D3A]" },
  processing: { text: "Processing", className: "bg-amber-50 text-amber-800" },
  refunded: { text: "Refunded", className: "bg-neutral-100 text-neutral-600" },
};

const PartnerRevenue = () => {
  const [tab, setTab] = useState<TabId>("overview");
  const [period, setPeriod] = useState<Period>("month");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [price, setPrice] = useState("1200");
  const [guests, setGuests] = useState("2");
  const [target, setTarget] = useState("1000");

  const info = PERIODS[period];
  const rows = MONTHS.slice(-info.count);
  const now = totals(rows);
  const previousRows = period === "year" ? [] : MONTHS.slice(-info.count * 2, -info.count);
  const before = previousRows.length ? totals(previousRows) : null;
  const change = before ? now.keep - before.keep : 0;
  const changePercent = before ? Math.round((Math.abs(change) / before.keep) * 100) : 0;

  const insights = useMemo(() => {
    const list: { title: string; text: string; link?: { to: string; label: string } }[] = [];
    const month = MONTHS[MONTHS.length - 1];
    const top = [...BY_RETREAT].sort((a, b) => b.income - a.income)[0];
    const topShare = Math.round((top.income / month.revenue) * 100);
    list.push({
      title: `${top.name} is your biggest earner`,
      text: `It brought in ${money(top.income)} this month, about ${topShare}% of everything guests paid. Adding another date for it is the surest way to earn more.`,
      link: { to: "/partner/retreats", label: "Go to retreats" },
    });

    const average = now.guestsPaid / now.bookings;
    list.push({
      title: `A typical booking is worth ${money(average)}`,
      text: `One extra booking a month would add roughly ${money(average * 12 * (1 - FEE_RATE))} to what you keep over a year.`,
    });

    const refundShare = (now.refunds / now.guestsPaid) * 100;
    list.push({
      title: `Refunds were ${refundShare.toFixed(1)}% of what guests paid`,
      text: refundShare < 5
        ? "That is low. Most guests who book end up coming, so there is nothing you need to change."
        : "That is on the high side. It may be worth looking at your cancellation terms or asking for a larger deposit.",
    });

    const quietest = [...MONTHS].sort((a, b) => a.revenue - b.revenue)[0];
    const busiest = [...MONTHS].sort((a, b) => b.revenue - a.revenue)[0];
    list.push({
      title: `${busiest.month} was your best month, ${quietest.month} your quietest`,
      text: `Guests paid ${money(busiest.revenue)} in ${busiest.month} and ${money(quietest.revenue)} in ${quietest.month}. An early-booking offer for the quiet months can even things out.`,
    });

    const processing = PAYMENTS.filter((p) => p.status === "processing");
    if (processing.length) {
      list.push({
        title: `${money(processing.reduce((sum, p) => sum + p.amount, 0))} is still on its way`,
        text: `${processing.length === 1 ? "One payment is" : `${processing.length} payments are`} being processed by the guest's bank. You don't need to do anything. It joins your next payout once it clears.`,
        link: { to: "/partner/bookings", label: "See bookings" },
      });
    }
    return list;
  }, [now.guestsPaid, now.bookings, now.refunds]);

  const payments = PAYMENTS.filter((p) => {
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || [p.guest, p.retreat, p.id].some((v) => v.toLowerCase().includes(query));
    return matchesSearch && (statusFilter === "all" || p.status === statusFilter);
  });

  const exportPayments = () => {
    if (!payments.length) { toast.error("There are no payments to download"); return; }
    downloadCsv("payments.csv",
      ["Payment", "Date", "Guest", "Retreat", "Type", "Status", "Guest paid", "Platform fee", "You receive"],
      payments.map((p) => {
        const counts = p.status !== "refunded";
        return [p.id, p.date, p.guest, p.retreat, p.kind, STATUS[p.status].text, p.amount, counts ? Math.round(p.amount * FEE_RATE) : 0, counts ? Math.round(p.amount * (1 - FEE_RATE)) : 0];
      }));
    toast.success(`Saved ${payments.length} payments to payments.csv`);
  };

  const exportStatement = () => {
    downloadCsv("income-statement.csv",
      ["Month", "Bookings", "Guests paid", "Refunds", "Platform fee", "You keep"],
      rows.map((r) => { const t = totals([r]); return [r.month, r.bookings, t.guestsPaid, t.refunds, t.fee, t.keep]; }));
    toast.success("Saved income-statement.csv");
  };

  const exportPayouts = () => {
    downloadCsv("payouts.csv", ["Payout", "Date", "Amount", "Status"], PAYOUTS.map((p) => [p.id, p.date, p.amount, p.status]));
    toast.success("Saved payouts.csv");
  };

  const priceNumber = Math.max(Number(price) || 0, 0);
  const guestsNumber = Math.max(Math.floor(Number(guests) || 0), 0);
  const bookingTotal = priceNumber * guestsNumber;
  const targetNumber = Math.max(Number(target) || 0, 0);

  const tabs: { id: TabId; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "payments", label: "Payments from guests" },
    { id: "payouts", label: "Payouts to you" },
    { id: "calculator", label: "Price calculator" },
  ];

  return (
    <SidebarProvider>
      <div
        className="min-h-screen flex w-full bg-neutral-50 font-jakarta text-sm"
        style={{ "--primary": "159 54% 20%", "--ring": "159 54% 20%" } as CSSProperties}
      >
        <PartnerSidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <DashboardHeader title="Revenue" subtitle="What you've earned and when it reaches your bank" />

          <main className="flex-1 overflow-auto p-6">
            <div className="mx-auto max-w-6xl space-y-5">
              <div className="flex gap-6 overflow-x-auto border-b border-neutral-200">
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={cn(
                      "-mb-px whitespace-nowrap border-b-2 pb-3 pt-1 text-sm font-medium transition-colors",
                      tab === t.id ? "border-[#174D3A] text-neutral-900" : "border-transparent text-neutral-500 hover:text-neutral-800",
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {tab === "overview" && (
                <>
                  <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
                    {/* The money, in plain words */}
                    <section className={cn(CARD, "p-5")}>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h2 className={HEADING}>Your earnings</h2>
                        <div className="flex items-center gap-2">
                          <Select value={period} onValueChange={(v) => setPeriod(v as Period)}>
                            <SelectTrigger className="h-9 w-[150px] rounded-lg text-sm"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              {(Object.keys(PERIODS) as Period[]).map((p) => (
                                <SelectItem key={p} value={p} className="text-sm">{PERIODS[p].label}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={exportStatement}>
                            <Download className="mr-2 h-4 w-4" /> Statement
                          </Button>
                        </div>
                      </div>

                      <p className="mt-4 text-[13px] text-neutral-500">You keep, for {info.name}</p>
                      <p className="font-outfit text-[34px] font-semibold leading-tight text-[#0F2F25]">{money(now.keep)}</p>
                      {before && (
                        <p className="mt-1 text-sm text-neutral-600">
                          {change >= 0
                            ? `${money(change)} more than ${info.previous} (up ${changePercent}%).`
                            : `${money(-change)} less than ${info.previous} (down ${changePercent}%).`}
                        </p>
                      )}

                      <h3 className="mt-6 text-[13px] font-medium text-neutral-800">How we got to that number</h3>
                      <dl className="mt-2 divide-y divide-neutral-100 rounded-lg border border-neutral-200 text-sm">
                        <div className="flex justify-between px-4 py-2.5">
                          <dt className="text-neutral-600">Guests paid ({now.bookings} bookings)</dt>
                          <dd className="text-neutral-900">{money(now.guestsPaid)}</dd>
                        </div>
                        <div className="flex justify-between px-4 py-2.5">
                          <dt className="text-neutral-600">Refunds sent back to guests</dt>
                          <dd className="text-neutral-900">− {money(now.refunds)}</dd>
                        </div>
                        <div className="flex justify-between px-4 py-2.5">
                          <dt className="text-neutral-600">Platform fee (5%)</dt>
                          <dd className="text-neutral-900">− {money(now.fee)}</dd>
                        </div>
                        <div className="flex justify-between bg-neutral-50 px-4 py-2.5">
                          <dt className="font-medium text-neutral-900">You keep</dt>
                          <dd className="font-medium text-neutral-900">{money(now.keep)}</dd>
                        </div>
                      </dl>
                    </section>

                    {/* Next payout */}
                    <aside className="space-y-5">
                      <section className={cn(CARD, "p-5")}>
                        <h2 className={HEADING}>Next payout</h2>
                        <p className="mt-3 font-outfit text-2xl font-semibold text-[#0F2F25]">{money(NEXT_PAYOUT.amount)}</p>
                        <p className="mt-1 text-sm text-neutral-600">
                          Sent to your bank on {formatDate(NEXT_PAYOUT.date)}. It usually arrives within 2 to 3 working days.
                        </p>
                        <Link to="/partner/profile" className="mt-3 inline-block text-[13px] font-medium text-[#174D3A] underline underline-offset-2">
                          Check your bank details
                        </Link>
                      </section>
                      <section className={cn(CARD, "p-5")}>
                        <h2 className={HEADING}>Already paid to you</h2>
                        <p className="mt-3 font-outfit text-2xl font-semibold text-[#0F2F25]">{money(PAYOUTS.reduce((sum, p) => sum + p.amount, 0))}</p>
                        <p className="mt-1 text-sm text-neutral-600">In {PAYOUTS.length} payouts since {formatDate(PAYOUTS[PAYOUTS.length - 1].date)}.</p>
                        <button type="button" onClick={() => setTab("payouts")} className="mt-3 text-[13px] font-medium text-[#174D3A] underline underline-offset-2">
                          See every payout
                        </button>
                      </section>
                    </aside>
                  </div>

                  {/* Insights */}
                  <section className={cn(CARD, "p-5")}>
                    <h2 className={HEADING}>What this means for you</h2>
                    <p className="text-[13px] text-neutral-500">Worked out from your own numbers.</p>
                    <ul className="mt-4 grid gap-x-8 gap-y-5 md:grid-cols-2">
                      {insights.map((item) => (
                        <li key={item.title} className="border-l-2 border-[#174D3A]/30 pl-4 text-sm">
                          <p className="font-medium text-neutral-900">{item.title}</p>
                          <p className="mt-1 leading-relaxed text-neutral-600">{item.text}</p>
                          {item.link && (
                            <Link to={item.link.to} className="mt-1.5 inline-block text-[13px] font-medium text-[#174D3A] underline underline-offset-2">
                              {item.link.label}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </section>

                  <div className="grid gap-5 lg:grid-cols-2">
                    <section className={cn(CARD, "overflow-hidden")}>
                      <div className="p-5 pb-3">
                        <h2 className={HEADING}>By retreat</h2>
                        <p className="text-[13px] text-neutral-500">What guests paid for each retreat this month.</p>
                      </div>
                      <table className="w-full">
                        <thead className="border-y border-neutral-200 bg-neutral-50">
                          <tr><th className={TH}>Retreat</th><th className={cn(TH, "text-right")}>Bookings</th><th className={cn(TH, "text-right")}>Guests paid</th><th className={cn(TH, "text-right")}>Share</th></tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100">
                          {BY_RETREAT.map((r) => (
                            <tr key={r.name}>
                              <td className={TD}>{r.name}</td>
                              <td className={cn(TD, "text-right")}>{r.bookings}</td>
                              <td className={cn(TD, "text-right")}>{money(r.income)}</td>
                              <td className={cn(TD, "text-right text-neutral-500")}>{Math.round((r.income / MONTHS[MONTHS.length - 1].revenue) * 100)}%</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </section>

                    <section className={cn(CARD, "overflow-hidden")}>
                      <div className="p-5 pb-3">
                        <h2 className={HEADING}>Month by month</h2>
                        <p className="text-[13px] text-neutral-500">The last six months, newest first.</p>
                      </div>
                      <table className="w-full">
                        <thead className="border-y border-neutral-200 bg-neutral-50">
                          <tr><th className={TH}>Month</th><th className={cn(TH, "text-right")}>Bookings</th><th className={cn(TH, "text-right")}>You kept</th><th className={cn(TH, "text-right")}>Change</th></tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100">
                          {MONTHS.slice(-6).reverse().map((r) => {
                            const index = MONTHS.indexOf(r);
                            const kept = totals([r]).keep;
                            const diff = kept - totals([MONTHS[index - 1]]).keep;
                            return (
                              <tr key={r.month}>
                                <td className={TD}>{r.month}</td>
                                <td className={cn(TD, "text-right")}>{r.bookings}</td>
                                <td className={cn(TD, "text-right")}>{money(kept)}</td>
                                <td className={cn(TD, "text-right", diff >= 0 ? "text-[#174D3A]" : "text-red-700")}>{diff >= 0 ? "+" : "−"} {money(Math.abs(diff))}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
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
                </>
              )}

              {tab === "payments" && (
                <section className={cn(CARD, "overflow-hidden")}>
                  <div className="flex flex-wrap items-center gap-2 p-4">
                    <div className="relative min-w-[200px] flex-1">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                      <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by guest, retreat or payment number" className="h-9 rounded-lg pl-9 text-sm" />
                    </div>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="h-9 w-[160px] rounded-lg text-sm"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all" className="text-sm">All payments</SelectItem>
                        <SelectItem value="received" className="text-sm">Received</SelectItem>
                        <SelectItem value="processing" className="text-sm">Processing</SelectItem>
                        <SelectItem value="refunded" className="text-sm">Refunded</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={exportPayments}>
                      <Download className="mr-2 h-4 w-4" /> Download
                    </Button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[720px]">
                      <thead className="border-y border-neutral-200 bg-neutral-50">
                        <tr>
                          <th className={TH}>Date</th><th className={TH}>Guest</th><th className={TH}>Retreat</th><th className={TH}>Status</th>
                          <th className={cn(TH, "text-right")}>Guest paid</th><th className={cn(TH, "text-right")}>Fee</th><th className={cn(TH, "text-right")}>You receive</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-100">
                        {payments.map((p) => {
                          const counts = p.status !== "refunded";
                          return (
                            <tr key={p.id}>
                              <td className={cn(TD, "whitespace-nowrap text-neutral-600")}>{formatDate(p.date)}</td>
                              <td className={TD}><p className="font-medium text-neutral-900">{p.guest}</p><p className="text-xs text-neutral-500">{p.id} · {p.kind}</p></td>
                              <td className={TD}>{p.retreat}</td>
                              <td className={TD}><span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium", STATUS[p.status].className)}>{STATUS[p.status].text}</span></td>
                              <td className={cn(TD, "text-right")}>{money(p.amount)}</td>
                              <td className={cn(TD, "text-right text-neutral-500")}>{counts ? `− ${money(p.amount * FEE_RATE)}` : "–"}</td>
                              <td className={cn(TD, "text-right font-medium text-neutral-900")}>{counts ? money(p.amount * (1 - FEE_RATE)) : money(0)}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                  {payments.length === 0 && <p className="px-4 py-12 text-center text-sm text-neutral-600">No payments match your search.</p>}
                </section>
              )}

              {tab === "payouts" && (
                <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
                  <section className={cn(CARD, "overflow-hidden")}>
                    <div className="flex items-center justify-between p-5 pb-3">
                      <div>
                        <h2 className={HEADING}>Payouts to your bank</h2>
                        <p className="text-[13px] text-neutral-500">Next one: {money(NEXT_PAYOUT.amount)} on {formatDate(NEXT_PAYOUT.date)}.</p>
                      </div>
                      <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={exportPayouts}>
                        <Download className="mr-2 h-4 w-4" /> Download
                      </Button>
                    </div>
                    <table className="w-full">
                      <thead className="border-y border-neutral-200 bg-neutral-50">
                        <tr><th className={TH}>Date</th><th className={TH}>Payout</th><th className={TH}>Status</th><th className={cn(TH, "text-right")}>Amount</th></tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-100">
                        <tr>
                          <td className={TD}>{formatDate(NEXT_PAYOUT.date)}</td>
                          <td className={cn(TD, "text-neutral-500")}>Next payout</td>
                          <td className={TD}><span className="inline-flex rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800">Scheduled</span></td>
                          <td className={cn(TD, "text-right font-medium text-neutral-900")}>{money(NEXT_PAYOUT.amount)}</td>
                        </tr>
                        {PAYOUTS.map((p) => (
                          <tr key={p.id}>
                            <td className={TD}>{formatDate(p.date)}</td>
                            <td className={cn(TD, "text-neutral-500")}>{p.id}</td>
                            <td className={TD}><span className="inline-flex rounded-full bg-[#E8F1ED] px-2.5 py-0.5 text-xs font-medium text-[#174D3A]">{p.status}</span></td>
                            <td className={cn(TD, "text-right font-medium text-neutral-900")}>{money(p.amount)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </section>

                  <aside className={cn(CARD, "h-fit p-5")}>
                    <h2 className={HEADING}>How payouts work</h2>
                    <ol className="mt-3 space-y-3">
                      {[
                        "A guest books and pays. We hold the money safely.",
                        "We take off any refunds and the 5% platform fee.",
                        "On the 1st and 15th of each month we send what's left to your bank.",
                        "It usually shows in your account within 2 to 3 working days.",
                      ].map((step, index) => (
                        <li key={step} className="flex gap-3 text-sm text-neutral-700">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E8F1ED] text-xs font-medium text-[#174D3A]">{index + 1}</span>
                          <span className="text-sm">{step}</span>
                        </li>
                      ))}
                    </ol>
                    <Link to="/partner/profile" className="mt-4 inline-block text-[13px] font-medium text-[#174D3A] underline underline-offset-2">
                      Change where payouts are sent
                    </Link>
                  </aside>
                </div>
              )}

              {tab === "calculator" && (
                <div className="grid gap-5 lg:grid-cols-2">
                  <section className={cn(CARD, "p-5")}>
                    <h2 className={HEADING}>What will I receive?</h2>
                    <p className="text-[13px] text-neutral-500">Enter your price to see what reaches you after the fee.</p>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="calc-price" className="text-[13px] font-medium text-neutral-800">Price per guest ($)</label>
                        <Input id="calc-price" type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} className="mt-1.5 h-10 rounded-lg text-sm" />
                      </div>
                      <div>
                        <label htmlFor="calc-guests" className="text-[13px] font-medium text-neutral-800">Number of guests</label>
                        <Input id="calc-guests" type="number" min="1" value={guests} onChange={(e) => setGuests(e.target.value)} className="mt-1.5 h-10 rounded-lg text-sm" />
                      </div>
                    </div>
                    <dl className="mt-4 divide-y divide-neutral-100 rounded-lg border border-neutral-200 text-sm">
                      <div className="flex justify-between px-4 py-2.5"><dt className="text-neutral-600">Guests pay</dt><dd className="text-neutral-900">{money(bookingTotal)}</dd></div>
                      <div className="flex justify-between px-4 py-2.5"><dt className="text-neutral-600">Platform fee (5%)</dt><dd className="text-neutral-900">− {money(bookingTotal * FEE_RATE)}</dd></div>
                      <div className="flex justify-between bg-neutral-50 px-4 py-2.5"><dt className="font-medium text-neutral-900">You receive</dt><dd className="font-medium text-neutral-900">{money(bookingTotal * (1 - FEE_RATE))}</dd></div>
                    </dl>
                  </section>

                  <section className={cn(CARD, "p-5")}>
                    <h2 className={HEADING}>What should I charge?</h2>
                    <p className="text-[13px] text-neutral-500">Enter what you want to receive per guest and we'll work out the price.</p>
                    <div className="mt-4">
                      <label htmlFor="calc-target" className="text-[13px] font-medium text-neutral-800">I want to receive per guest ($)</label>
                      <Input id="calc-target" type="number" min="0" value={target} onChange={(e) => setTarget(e.target.value)} className="mt-1.5 h-10 rounded-lg text-sm" />
                    </div>
                    <dl className="mt-4 divide-y divide-neutral-100 rounded-lg border border-neutral-200 text-sm">
                      <div className="flex justify-between bg-neutral-50 px-4 py-2.5"><dt className="font-medium text-neutral-900">Set your price at</dt><dd className="font-medium text-neutral-900">{money(Math.ceil(targetNumber / (1 - FEE_RATE)))}</dd></div>
                      <div className="flex justify-between px-4 py-2.5"><dt className="text-neutral-600">Platform fee (5%)</dt><dd className="text-neutral-900">− {money(Math.ceil(targetNumber / (1 - FEE_RATE)) - targetNumber)}</dd></div>
                      <div className="flex justify-between px-4 py-2.5"><dt className="text-neutral-600">You receive</dt><dd className="text-neutral-900">{money(targetNumber)}</dd></div>
                    </dl>
                  </section>
                </div>
              )}

              <p className="text-xs text-neutral-500">
                These are sample figures so you can see how the page works. Your real numbers will show here once guests start booking.
              </p>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default PartnerRevenue;
