import { useMemo, useState, type CSSProperties } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { DashboardHeader } from "@/components/partner/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { CalendarDays, Check, ChevronDown, ChevronRight, Download, Mail, MessageCircle, Phone, Search, X } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { downloadCsv, downloadFile, money } from "@/lib/download";

import testimonialSarah from "@/assets/testimonial-sarah.jpg";
import testimonialMichael from "@/assets/testimonial-michael.jpg";
import testimonialEmma from "@/assets/testimonial-emma.jpg";
import testimonialDavid from "@/assets/testimonial-david.jpg";

type BookingStatus = "pending" | "confirmed" | "cancelled";

interface Booking {
  id: string;
  guest: { name: string; email: string; phone: string; avatar?: string };
  retreat: string;
  location: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  room: string;
  amount: number;
  paid: number;
  refunded: boolean;
  status: BookingStatus;
  bookedOn: string;
  specialRequests: string;
  note: string;
}

const PLATFORM_FEE = 0.05;

// Sample dates are counted from today so the list always has upcoming and past stays.
const isoInDays = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

const sample = (
  id: string, name: string, email: string, phone: string, avatar: string | undefined,
  retreat: string, location: string, startsIn: number, nights: number, guests: number, room: string,
  amount: number, paid: number, status: BookingStatus, bookedDaysAgo: number, specialRequests = "",
): Booking => ({
  id, guest: { name, email, phone, avatar }, retreat, location,
  checkIn: isoInDays(startsIn), checkOut: isoInDays(startsIn + nights),
  guests, room, amount, paid, refunded: status === "cancelled" && paid > 0,
  status, bookedOn: isoInDays(-bookedDaysAgo), specialRequests, note: "",
});

const SAMPLE_BOOKINGS: Booking[] = [
  sample("BK-1048", "Priya Nair", "priya.nair@example.com", "+44 7700 900118", undefined, "Mountain Silent Retreat", "Swiss Alps", 41, 5, 2, "Twin room", 3200, 0, "pending", 1, "Both of us are vegan."),
  sample("BK-1047", "Michael Chen", "michael.chen@example.com", "+1 555 0124", testimonialMichael, "Ayurvedic Detox", "Kerala, India", 23, 7, 1, "Private cottage", 1890, 567, "pending", 2, "Airport pickup needed."),
  sample("BK-1044", "Lisa Anderson", "lisa.anderson@example.com", "+1 555 0127", undefined, "Bali Yoga Retreat", "Ubud, Bali", 9, 7, 2, "Double room", 2450, 2450, "confirmed", 12, "A quiet room if possible."),
  sample("BK-1042", "Sarah Johnson", "sarah.johnson@example.com", "+1 555 0123", testimonialSarah, "Bali Yoga Retreat", "Ubud, Bali", 9, 7, 2, "Garden twin room", 2450, 2450, "confirmed", 34, "Vegetarian meals, early check-in requested."),
  sample("BK-1039", "Emma Williams", "emma.williams@example.com", "+44 7700 900125", testimonialEmma, "Mountain Silent Retreat", "Swiss Alps", 41, 5, 1, "Single room", 1600, 480, "confirmed", 20),
  sample("BK-1031", "David Brown", "david.brown@example.com", "+1 555 0126", testimonialDavid, "Meditation Camp", "Rishikesh, India", 16, 5, 1, "Shared dorm", 890, 890, "cancelled", 40),
  sample("BK-1012", "James Wilson", "james.wilson@example.com", "+61 491 570 156", undefined, "Ayurvedic Detox", "Kerala, India", -30, 7, 1, "Private cottage", 1890, 1890, "confirmed", 95),
  sample("BK-1008", "Anna Kowalski", "anna.kowalski@example.com", "+48 501 555 019", undefined, "Meditation Camp", "Rishikesh, India", -62, 5, 2, "Twin room", 1780, 1780, "confirmed", 120, "Gluten-free meals."),
];

const TODAY = isoInDays(0);
const toDate = (iso: string) => new Date(`${iso}T00:00:00`);
const formatDate = (iso: string) => toDate(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
const formatShort = (iso: string) => toDate(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
const daysBetween = (from: string, to: string) => Math.round((toDate(to).getTime() - toDate(from).getTime()) / 86400000);
const initials = (name: string) => name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();

const isPast = (b: Booking) => b.status !== "cancelled" && b.checkOut < TODAY;
const isUpcoming = (b: Booking) => b.status !== "cancelled" && b.checkOut >= TODAY;
const needsReply = (b: Booking) => b.status === "pending" && b.checkOut >= TODAY;
const balanceDue = (b: Booking) => (b.status === "cancelled" ? 0 : Math.max(b.amount - b.paid, 0));

const statusLabel = (b: Booking) => {
  if (b.status === "cancelled") return { text: "Cancelled", className: "bg-neutral-100 text-neutral-600" };
  if (isPast(b)) return { text: "Completed", className: "bg-neutral-100 text-neutral-700" };
  if (b.status === "pending") return { text: "Waiting for you", className: "bg-amber-50 text-amber-800" };
  return { text: "Confirmed", className: "bg-[#E8F1ED] text-[#174D3A]" };
};

const paymentLabel = (b: Booking) => {
  if (b.status === "cancelled") return b.refunded ? "Refunded" : "Nothing was paid";
  if (b.paid >= b.amount) return "Paid in full";
  if (b.paid > 0) return `Deposit paid · ${money(balanceDue(b))} still due`;
  return "Not paid yet";
};

const arrivalText = (b: Booking) => {
  const days = daysBetween(TODAY, b.checkIn);
  if (b.status === "cancelled" || isPast(b)) return "";
  if (days < 0) return "Staying now";
  if (days === 0) return "Arrives today";
  if (days === 1) return "Arrives tomorrow";
  return `Arrives in ${days} days`;
};

type TabId = "needs" | "upcoming" | "past" | "cancelled" | "all";
type SortId = "arrival" | "newest" | "amount";

const CARD = "rounded-xl border border-neutral-200 bg-white";
const GREEN_BUTTON = "bg-[#174D3A] text-white hover:bg-[#123E2F]";

const Pill = ({ text, className }: { text: string; className: string }) => (
  <span className={cn("inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium", className)}>{text}</span>
);

const PartnerBookings = () => {
  const [bookings, setBookings] = useState<Booking[]>(SAMPLE_BOOKINGS);
  const [tab, setTab] = useState<TabId>("needs");
  const [search, setSearch] = useState("");
  const [retreatFilter, setRetreatFilter] = useState("all");
  const [paymentFilter, setPaymentFilter] = useState("all");
  const [sort, setSort] = useState<SortId>("arrival");
  const [selected, setSelected] = useState<string[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);
  const [confirmIds, setConfirmIds] = useState<string[]>([]);
  const [cancelId, setCancelId] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState("");

  const open = bookings.find((b) => b.id === openId) ?? null;
  const cancelTarget = bookings.find((b) => b.id === cancelId) ?? null;
  const retreats = useMemo(() => Array.from(new Set(bookings.map((b) => b.retreat))).sort(), [bookings]);

  const counts: Record<TabId, number> = {
    needs: bookings.filter(needsReply).length,
    upcoming: bookings.filter(isUpcoming).length,
    past: bookings.filter(isPast).length,
    cancelled: bookings.filter((b) => b.status === "cancelled").length,
    all: bookings.length,
  };

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = bookings.filter((b) => {
      const inTab =
        tab === "all" ? true :
        tab === "needs" ? needsReply(b) :
        tab === "upcoming" ? isUpcoming(b) :
        tab === "past" ? isPast(b) : b.status === "cancelled";
      const matchesSearch = !query || [b.guest.name, b.guest.email, b.retreat, b.id].some((v) => v.toLowerCase().includes(query));
      const matchesRetreat = retreatFilter === "all" || b.retreat === retreatFilter;
      const matchesPayment =
        paymentFilter === "all" ? true :
        paymentFilter === "paid" ? b.status !== "cancelled" && b.paid >= b.amount :
        paymentFilter === "due" ? balanceDue(b) > 0 : b.refunded;
      return inTab && matchesSearch && matchesRetreat && matchesPayment;
    });
    return [...list].sort((a, b) =>
      sort === "amount" ? b.amount - a.amount :
      sort === "newest" ? b.bookedOn.localeCompare(a.bookedOn) :
      tab === "past" ? b.checkIn.localeCompare(a.checkIn) : a.checkIn.localeCompare(b.checkIn));
  }, [bookings, tab, search, retreatFilter, paymentFilter, sort]);

  const arrivingSoon = bookings.filter((b) => b.status === "confirmed" && b.checkIn >= TODAY && daysBetween(TODAY, b.checkIn) <= 30);
  const stillToCollect = bookings.filter(isUpcoming).reduce((sum, b) => sum + balanceDue(b), 0);
  const filtersOn = search !== "" || retreatFilter !== "all" || paymentFilter !== "all";
  const selectedBookings = bookings.filter((b) => selected.includes(b.id));
  const allVisibleSelected = visible.length > 0 && visible.every((b) => selected.includes(b.id));

  const update = (id: string, changes: Partial<Booking>) =>
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, ...changes } : b)));

  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const toggleAllVisible = () =>
    setSelected(allVisibleSelected ? selected.filter((id) => !visible.some((b) => b.id === id)) : Array.from(new Set([...selected, ...visible.map((b) => b.id)])));

  const clearFilters = () => { setSearch(""); setRetreatFilter("all"); setPaymentFilter("all"); };

  const confirmBookings = () => {
    setBookings((prev) => prev.map((b) => (confirmIds.includes(b.id) ? { ...b, status: "confirmed" } : b)));
    toast.success(confirmIds.length === 1 ? `Booking ${confirmIds[0]} confirmed` : `${confirmIds.length} bookings confirmed`);
    setSelected((prev) => prev.filter((id) => !confirmIds.includes(id)));
    setConfirmIds([]);
  };

  const cancelBooking = () => {
    if (!cancelTarget) return;
    const reasonNote = cancelReason.trim() ? `Cancelled: ${cancelReason.trim()}` : "";
    update(cancelTarget.id, {
      status: "cancelled",
      refunded: cancelTarget.paid > 0,
      note: [cancelTarget.note, reasonNote].filter(Boolean).join("\n"),
    });
    toast.success(cancelTarget.paid > 0
      ? `Booking ${cancelTarget.id} cancelled. ${money(cancelTarget.paid)} goes back to the guest.`
      : `Booking ${cancelTarget.id} cancelled`);
    setCancelId(null);
    setCancelReason("");
  };

  const exportRows = (list: Booking[], filename: string) => {
    if (list.length === 0) { toast.error("There are no bookings to export"); return; }
    downloadCsv(filename,
      ["Booking", "Guest", "Email", "Phone", "Retreat", "Location", "Arrives", "Leaves", "Guests", "Room", "Status", "Total", "Paid", "Still due", "Booked on", "Requests", "Your note"],
      list.map((b) => [b.id, b.guest.name, b.guest.email, b.guest.phone, b.retreat, b.location, b.checkIn, b.checkOut, b.guests, b.room, statusLabel(b).text, b.amount, b.paid, balanceDue(b), b.bookedOn, b.specialRequests, b.note]));
    toast.success(`Saved ${list.length} ${list.length === 1 ? "booking" : "bookings"} to ${filename}`);
  };

  const exportGuestList = () => {
    const list = bookings.filter((b) => b.status === "confirmed" && b.checkOut >= TODAY).sort((a, b) => a.checkIn.localeCompare(b.checkIn));
    if (list.length === 0) { toast.error("No confirmed guests are arriving yet"); return; }
    downloadCsv("guest-list.csv",
      ["Retreat", "Arrives", "Leaves", "Guest", "People", "Room", "Phone", "Requests"],
      list.map((b) => [b.retreat, b.checkIn, b.checkOut, b.guest.name, b.guests, b.room, b.guest.phone, b.specialRequests]));
    toast.success(`Guest list saved (${list.length} bookings)`);
  };

  const downloadReceipt = (b: Booking) => {
    const lines = [
      `Receipt for booking ${b.id}`, "",
      `Guest: ${b.guest.name} (${b.guest.email})`,
      `Retreat: ${b.retreat}, ${b.location}`,
      `Dates: ${formatDate(b.checkIn)} to ${formatDate(b.checkOut)}`,
      `Guests: ${b.guests}`, `Room: ${b.room}`, "",
      `Total: ${money(b.amount)}`, `Paid: ${money(b.paid)}`, `Still due: ${money(balanceDue(b))}`,
      `Status: ${statusLabel(b).text}`,
    ];
    downloadFile(`receipt-${b.id}.txt`, lines.join("\r\n"));
    toast.success(`Receipt for ${b.id} saved`);
  };

  const emailLink = (b: Booking, subject: string, body = "") =>
    `mailto:${b.guest.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

  const reminderLink = (b: Booking) =>
    emailLink(b, `Balance due for ${b.retreat}`,
      `Hi ${b.guest.name.split(" ")[0]},\n\nA quick reminder that ${money(balanceDue(b))} is still due for your stay from ${formatDate(b.checkIn)}.\n\nThank you,`);

  const emailSelected = () => {
    const addresses = selectedBookings.map((b) => b.guest.email).join(",");
    window.location.href = `mailto:?bcc=${encodeURIComponent(addresses)}`;
  };

  const tabs: { id: TabId; label: string }[] = [
    { id: "needs", label: "Needs your reply" },
    { id: "upcoming", label: "Upcoming" },
    { id: "past", label: "Past" },
    { id: "cancelled", label: "Cancelled" },
    { id: "all", label: "All" },
  ];

  const emptyText: Record<TabId, string> = {
    needs: "You're all caught up. New booking requests will show here.",
    upcoming: "No upcoming stays yet.",
    past: "No past stays yet.",
    cancelled: "No cancelled bookings.",
    all: "No bookings yet.",
  };

  const selectedPending = selectedBookings.filter(needsReply);

  return (
    <SidebarProvider>
      <div
        className="min-h-screen flex w-full bg-neutral-50 font-jakarta text-sm"
        style={{ "--primary": "159 54% 20%", "--ring": "159 54% 20%" } as CSSProperties}
      >
        <PartnerSidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <DashboardHeader title="Bookings" subtitle="Reply to requests and keep track of who is arriving" />

          <main className="flex-1 overflow-auto p-6">
            <div className="mx-auto max-w-6xl space-y-5">
              {/* Summary */}
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                  { label: "Needs your reply", value: String(counts.needs), hint: counts.needs ? "Guests are waiting to hear back" : "Nothing waiting", onClick: () => setTab("needs") },
                  { label: "Arriving in the next 30 days", value: String(arrivingSoon.length), hint: `${arrivingSoon.reduce((n, b) => n + b.guests, 0)} guests in total`, onClick: () => setTab("upcoming") },
                  { label: "Still to collect", value: money(stillToCollect), hint: "Balances due on upcoming stays", onClick: () => { setTab("upcoming"); setPaymentFilter("due"); } },
                  { label: "Completed stays", value: String(counts.past), hint: "Guests who have already visited", onClick: () => setTab("past") },
                ].map((item) => (
                  <button key={item.label} type="button" onClick={item.onClick} className={cn(CARD, "p-4 text-left transition-colors hover:border-neutral-300")}>
                    <p className="text-[13px] text-neutral-500">{item.label}</p>
                    <p className="mt-1 font-outfit text-2xl font-semibold text-[#0F2F25]">{item.value}</p>
                    <p className="mt-0.5 text-xs text-neutral-500">{item.hint}</p>
                  </button>
                ))}
              </div>

              <div className={CARD}>
                {/* Tabs */}
                <div className="flex gap-6 overflow-x-auto border-b border-neutral-200 px-5 pt-3">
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
                      <span className={cn("ml-1.5 rounded-full px-1.5 py-0.5 text-xs", t.id === "needs" && counts.needs > 0 ? "bg-amber-100 text-amber-800" : "bg-neutral-100 text-neutral-600")}>
                        {counts[t.id]}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Tools */}
                <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 px-5 py-3">
                  <div className="relative min-w-[200px] flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                    <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by guest, email or booking number" className="h-9 rounded-lg pl-9 text-sm" />
                  </div>
                  <Select value={retreatFilter} onValueChange={setRetreatFilter}>
                    <SelectTrigger className="h-9 w-[190px] rounded-lg text-sm"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all" className="text-sm">All retreats</SelectItem>
                      {retreats.map((r) => <SelectItem key={r} value={r} className="text-sm">{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <Select value={paymentFilter} onValueChange={setPaymentFilter}>
                    <SelectTrigger className="h-9 w-[160px] rounded-lg text-sm"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all" className="text-sm">Any payment</SelectItem>
                      <SelectItem value="paid" className="text-sm">Paid in full</SelectItem>
                      <SelectItem value="due" className="text-sm">Money still due</SelectItem>
                      <SelectItem value="refunded" className="text-sm">Refunded</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={sort} onValueChange={(v) => setSort(v as SortId)}>
                    <SelectTrigger className="h-9 w-[170px] rounded-lg text-sm"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="arrival" className="text-sm">Sort by arrival date</SelectItem>
                      <SelectItem value="newest" className="text-sm">Newest bookings first</SelectItem>
                      <SelectItem value="amount" className="text-sm">Highest amount first</SelectItem>
                    </SelectContent>
                  </Select>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="h-9 rounded-lg text-sm">
                        <Download className="mr-2 h-4 w-4" /> Download <ChevronDown className="ml-1.5 h-3.5 w-3.5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-64">
                      <DropdownMenuItem className="text-sm" onClick={() => exportRows(visible, "bookings.csv")}>Bookings shown here (spreadsheet)</DropdownMenuItem>
                      <DropdownMenuItem className="text-sm" onClick={() => exportRows(bookings, "all-bookings.csv")}>Every booking (spreadsheet)</DropdownMenuItem>
                      <DropdownMenuItem className="text-sm" onClick={exportGuestList}>Guest list for arrivals</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                {/* Bulk actions */}
                {selected.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 bg-[#F3F8F5] px-5 py-2.5">
                    <p className="mr-2 text-sm font-medium text-[#0F2F25]">{selected.length} selected</p>
                    {selectedPending.length > 0 && (
                      <Button className={cn("h-8 rounded-lg text-[13px]", GREEN_BUTTON)} onClick={() => setConfirmIds(selectedPending.map((b) => b.id))}>
                        Confirm {selectedPending.length}
                      </Button>
                    )}
                    <Button variant="outline" className="h-8 rounded-lg bg-white text-[13px]" onClick={emailSelected}>Email guests</Button>
                    <Button variant="outline" className="h-8 rounded-lg bg-white text-[13px]" onClick={() => exportRows(selectedBookings, "selected-bookings.csv")}>Download</Button>
                    <Button variant="ghost" className="h-8 rounded-lg text-[13px] text-neutral-600" onClick={() => setSelected([])}>Clear</Button>
                  </div>
                )}

                {/* List */}
                {visible.length > 0 && (
                  <div className="flex items-center gap-3 border-b border-neutral-100 px-5 py-2">
                    <Checkbox checked={allVisibleSelected} onCheckedChange={toggleAllVisible} aria-label="Select all shown" />
                    <p className="text-xs text-neutral-500">{visible.length} {visible.length === 1 ? "booking" : "bookings"}</p>
                  </div>
                )}

                <ul className="divide-y divide-neutral-100">
                  {visible.map((b) => {
                    const status = statusLabel(b);
                    const arrival = arrivalText(b);
                    return (
                      <li key={b.id} className={cn("flex items-center gap-3 px-5 py-3.5 text-sm transition-colors hover:bg-neutral-50", b.status === "cancelled" && "opacity-70")}>
                        <Checkbox checked={selected.includes(b.id)} onCheckedChange={() => toggle(b.id)} aria-label={`Select ${b.id}`} />
                        <button type="button" onClick={() => setOpenId(b.id)} className="flex min-w-0 flex-1 flex-col gap-3 text-left text-sm lg:flex-row lg:items-center">
                          <div className="flex min-w-0 items-center gap-3 lg:w-[30%]">
                            <Avatar className="h-9 w-9 shrink-0">
                              <AvatarImage src={b.guest.avatar} />
                              <AvatarFallback className="bg-[#E8F1ED] text-xs font-medium text-[#174D3A]">{initials(b.guest.name)}</AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                              <p className="truncate font-medium text-neutral-900">{b.guest.name}</p>
                              <p className="truncate text-xs text-neutral-500">{b.id} · {b.guests} {b.guests === 1 ? "guest" : "guests"}</p>
                            </div>
                          </div>
                          <div className="min-w-0 lg:w-[32%]">
                            <p className="truncate text-neutral-900">{b.retreat}</p>
                            <p className="truncate text-xs text-neutral-500">
                              {formatShort(b.checkIn)} – {formatDate(b.checkOut)}{arrival && ` · ${arrival}`}
                            </p>
                          </div>
                          <div className="min-w-0 lg:w-[24%]">
                            <p className="font-medium text-neutral-900">{money(b.amount)}</p>
                            <p className={cn("truncate text-xs", balanceDue(b) > 0 ? "text-amber-700" : "text-neutral-500")}>{paymentLabel(b)}</p>
                          </div>
                          <div className="lg:w-[14%]"><Pill {...status} /></div>
                        </button>
                        {needsReply(b) ? (
                          <Button className={cn("h-8 shrink-0 rounded-lg text-[13px]", GREEN_BUTTON)} onClick={() => setConfirmIds([b.id])}>Confirm</Button>
                        ) : (
                          <button type="button" onClick={() => setOpenId(b.id)} aria-label={`Open ${b.id}`} className="shrink-0 rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700">
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>

                {visible.length === 0 && (
                  <div className="px-5 py-14 text-center">
                    <p className="text-sm text-neutral-600">{filtersOn ? "No bookings match your search or filters." : emptyText[tab]}</p>
                    {filtersOn && (
                      <Button variant="outline" className="mt-3 h-9 rounded-lg text-sm" onClick={clearFilters}>Clear filters</Button>
                    )}
                  </div>
                )}
              </div>

              <p className="text-xs text-neutral-500">
                These are sample bookings so you can try the page. Real bookings will appear here once guests book your retreats.
              </p>
            </div>
          </main>
        </div>
      </div>

      {/* Booking details */}
      <Sheet open={!!open} onOpenChange={(isOpen) => !isOpen && setOpenId(null)}>
        <SheetContent className="w-full overflow-y-auto font-jakarta text-sm sm:max-w-md">
          {open && (
            <div className="space-y-6">
              <SheetHeader className="text-left">
                <SheetTitle className="font-outfit text-lg font-semibold text-[#0F2F25]">{open.guest.name}</SheetTitle>
                <SheetDescription className="text-[13px] text-neutral-500">
                  Booking {open.id} · made {formatDate(open.bookedOn)}
                </SheetDescription>
                <div className="pt-1"><Pill {...statusLabel(open)} /></div>
              </SheetHeader>

              <div className="grid grid-cols-3 gap-2">
                <a href={emailLink(open, `Your booking for ${open.retreat}`)} className="flex items-center justify-center gap-1.5 rounded-lg border border-neutral-200 py-2 text-[13px] font-medium text-neutral-800 hover:bg-neutral-50">
                  <Mail className="h-3.5 w-3.5" /> Email
                </a>
                <a href={`tel:${open.guest.phone.replace(/\s/g, "")}`} className="flex items-center justify-center gap-1.5 rounded-lg border border-neutral-200 py-2 text-[13px] font-medium text-neutral-800 hover:bg-neutral-50">
                  <Phone className="h-3.5 w-3.5" /> Call
                </a>
                <a href={`https://wa.me/${open.guest.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1.5 rounded-lg border border-neutral-200 py-2 text-[13px] font-medium text-neutral-800 hover:bg-neutral-50">
                  <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                </a>
              </div>
              <p className="-mt-3 text-xs text-neutral-500">{open.guest.email} · {open.guest.phone}</p>

              <section>
                <h3 className="font-outfit text-sm font-semibold text-[#0F2F25]">Stay</h3>
                <dl className="mt-2 divide-y divide-neutral-100 rounded-lg border border-neutral-200 text-sm">
                  {[
                    ["Retreat", open.retreat],
                    ["Where", open.location],
                    ["Arrives", formatDate(open.checkIn)],
                    ["Leaves", `${formatDate(open.checkOut)} (${daysBetween(open.checkIn, open.checkOut)} nights)`],
                    ["Guests", String(open.guests)],
                    ["Room", open.room],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4 px-3 py-2">
                      <dt className="text-neutral-500">{label}</dt>
                      <dd className="text-right text-neutral-900">{value}</dd>
                    </div>
                  ))}
                </dl>
                {arrivalText(open) && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-neutral-500"><CalendarDays className="h-3.5 w-3.5" /> {arrivalText(open)}</p>
                )}
              </section>

              <section>
                <h3 className="font-outfit text-sm font-semibold text-[#0F2F25]">Payment</h3>
                <dl className="mt-2 divide-y divide-neutral-100 rounded-lg border border-neutral-200 text-sm">
                  <div className="flex justify-between px-3 py-2"><dt className="text-neutral-500">Booking total</dt><dd className="text-neutral-900">{money(open.amount)}</dd></div>
                  <div className="flex justify-between px-3 py-2"><dt className="text-neutral-500">{open.refunded ? "Paid, then refunded" : "Paid so far"}</dt><dd className="text-neutral-900">{money(open.paid)}</dd></div>
                  {open.status !== "cancelled" && (
                    <>
                      <div className="flex justify-between px-3 py-2">
                        <dt className="text-neutral-500">Still due from guest</dt>
                        <dd className={cn("font-medium", balanceDue(open) > 0 ? "text-amber-700" : "text-neutral-900")}>{money(balanceDue(open))}</dd>
                      </div>
                      <div className="flex justify-between px-3 py-2"><dt className="text-neutral-500">Platform fee (5%)</dt><dd className="text-neutral-900">− {money(open.amount * PLATFORM_FEE)}</dd></div>
                      <div className="flex justify-between bg-neutral-50 px-3 py-2"><dt className="font-medium text-neutral-900">You receive</dt><dd className="font-medium text-neutral-900">{money(open.amount * (1 - PLATFORM_FEE))}</dd></div>
                    </>
                  )}
                </dl>
                {balanceDue(open) > 0 && (
                  <a href={reminderLink(open)} className="mt-2 inline-block text-[13px] font-medium text-[#174D3A] underline underline-offset-2">
                    Send a payment reminder
                  </a>
                )}
              </section>

              {open.specialRequests && (
                <section>
                  <h3 className="font-outfit text-sm font-semibold text-[#0F2F25]">Guest requests</h3>
                  <p className="mt-2 rounded-lg bg-neutral-50 px-3 py-2 text-sm text-neutral-800">{open.specialRequests}</p>
                </section>
              )}

              <section>
                <h3 className="font-outfit text-sm font-semibold text-[#0F2F25]">Your notes</h3>
                <p className="text-xs text-neutral-500">Only your team sees this.</p>
                <Textarea
                  value={open.note}
                  onChange={(e) => update(open.id, { note: e.target.value })}
                  placeholder="For example: collects key at 3pm, celebrating a birthday"
                  className="mt-2 min-h-[80px] rounded-lg text-sm"
                />
              </section>

              <div className="flex flex-wrap gap-2 border-t border-neutral-200 pt-4">
                {needsReply(open) && (
                  <Button className={cn("h-9 rounded-lg text-sm", GREEN_BUTTON)} onClick={() => setConfirmIds([open.id])}>
                    <Check className="mr-1.5 h-4 w-4" /> Confirm booking
                  </Button>
                )}
                <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => downloadReceipt(open)}>
                  <Download className="mr-1.5 h-4 w-4" /> Receipt
                </Button>
                {isUpcoming(open) && (
                  <Button variant="outline" className="h-9 rounded-lg border-red-200 text-sm text-red-700 hover:bg-red-50 hover:text-red-800" onClick={() => setCancelId(open.id)}>
                    <X className="mr-1.5 h-4 w-4" /> Cancel booking
                  </Button>
                )}
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Confirm */}
      <Dialog open={confirmIds.length > 0} onOpenChange={(isOpen) => !isOpen && setConfirmIds([])}>
        <DialogContent className="font-jakarta text-sm sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-outfit text-lg text-[#0F2F25]">
              {confirmIds.length === 1 ? "Confirm this booking?" : `Confirm ${confirmIds.length} bookings?`}
            </DialogTitle>
            <DialogDescription className="text-sm text-neutral-600">
              {confirmIds.length === 1
                ? `${bookings.find((b) => b.id === confirmIds[0])?.guest.name} will be told their place is confirmed.`
                : "Each guest will be told their place is confirmed."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => setConfirmIds([])}>Not yet</Button>
            <Button className={cn("h-9 rounded-lg text-sm", GREEN_BUTTON)} onClick={confirmBookings}>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Cancel */}
      <Dialog open={!!cancelTarget} onOpenChange={(isOpen) => { if (!isOpen) { setCancelId(null); setCancelReason(""); } }}>
        <DialogContent className="font-jakarta text-sm sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-outfit text-lg text-[#0F2F25]">Cancel this booking?</DialogTitle>
            <DialogDescription className="text-sm text-neutral-600">
              {cancelTarget && (cancelTarget.paid > 0
                ? `${cancelTarget.guest.name} has paid ${money(cancelTarget.paid)}. Cancelling sends that money back to them.`
                : `${cancelTarget.guest.name} has not paid anything yet, so there is nothing to refund.`)}
            </DialogDescription>
          </DialogHeader>
          <div>
            <label htmlFor="cancel-reason" className="text-[13px] font-medium text-neutral-800">Reason (optional, saved in your notes)</label>
            <Textarea id="cancel-reason" value={cancelReason} onChange={(e) => setCancelReason(e.target.value)} className="mt-1.5 min-h-[70px] rounded-lg text-sm" />
          </div>
          <DialogFooter>
            <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => { setCancelId(null); setCancelReason(""); }}>Keep booking</Button>
            <Button className="h-9 rounded-lg bg-red-600 text-sm text-white hover:bg-red-700" onClick={cancelBooking}>Cancel booking</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  );
};

export default PartnerBookings;
