import { useMemo, useState, type CSSProperties } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { DashboardHeader } from "@/components/partner/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Copy, Download, Flag, Loader2, Search, Sparkles, Star } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { downloadCsv } from "@/lib/download";
import { draftReviewReply, type ReplyTone } from "@/lib/partnerWriter";

interface Review {
  id: string;
  guest: string;
  retreat: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  reply?: { text: string; date: string };
  report?: { reason: string; details: string; date: string };
}

const BUSINESS_NAME = "Ananda Wellness";

// Sample reviews. Real ones replace these once guests start reviewing.
const SAMPLE_REVIEWS: Review[] = [
  { id: "R-207", guest: "Priya Nair", retreat: "Ayurvedic Detox", rating: 2, title: "Not what the listing described", date: "2026-12-11", comment: "The treatments were fine, but our room was not ready until the evening and the hot water failed twice. Staff were kind about it, yet nobody followed up. The food was the best part." },
  { id: "R-206", guest: "Michael Chen", retreat: "Ayurvedic Detox", rating: 4, title: "Great program, patchy WiFi", date: "2026-12-08", comment: "The detox program was well structured and the doctors were patient with my questions. The only downside was the WiFi, though honestly that helped me switch off. The food was simple and good. Would return." },
  { id: "R-205", guest: "Sarah Johnson", retreat: "Bali Yoga Retreat", rating: 5, title: "Exactly the reset I needed", date: "2026-12-04", comment: "The teachers were excellent and never pushy, and the location is beautiful. My room was spotless and the food was fresh every day. I came home sleeping better than I have in years.", reply: { text: "Thank you, Sarah. The teachers were so pleased to read this. We hope to see you back on the mat with us soon.", date: "2026-12-05" } },
  { id: "R-204", guest: "David Brown", retreat: "Meditation Camp", rating: 3, title: "Good sessions, rushed schedule", date: "2026-12-01", comment: "The meditation sessions were good and the teachers clearly know their subject. But the schedule felt rushed, with barely ten minutes between sessions. More free time would make a big difference." },
  { id: "R-203", guest: "Emma Williams", retreat: "Mountain Silent Retreat", rating: 5, title: "Quiet, simple, well run", date: "2026-11-24", comment: "Everything ran on time without anyone needing to say a word. The location is stunning and the staff looked after us quietly. The room was small but warm.", reply: { text: "Thank you, Emma. We're glad the silence did its work. You're always welcome back.", date: "2026-11-25" } },
  { id: "R-202", guest: "James Wilson", retreat: "Bali Yoga Retreat", rating: 5, title: "Wonderful teachers", date: "2026-11-15", comment: "I was a complete beginner and the teachers made me feel at ease from the first morning. The schedule had a good balance of classes and free time. Good value for the price." },
  { id: "R-201", guest: "Anna Kowalski", retreat: "Meditation Camp", rating: 4, title: "Peaceful and well priced", date: "2026-11-02", comment: "Lovely location by the river and a calm group. Good value. The room was basic and the beds are hard, so bring a mat if you need one.", reply: { text: "Thank you, Anna. You're right about the beds, and softer mattresses are on our list for next season.", date: "2026-11-04" } },
];

// Words guests often use, grouped into topics, to show what comes up most.
const TOPICS: { name: string; words: string[] }[] = [
  { name: "Teachers and staff", words: ["teacher", "staff", "doctor", "instructor"] },
  { name: "Food", words: ["food", "meal"] },
  { name: "Rooms", words: ["room", "bed", "hot water"] },
  { name: "Location", words: ["location", "river", "view"] },
  { name: "Schedule", words: ["schedule", "free time", "rushed"] },
  { name: "Value", words: ["value", "price"] },
  { name: "WiFi", words: ["wifi"] },
];

const REPORT_REASONS = [
  "This person did not stay with us",
  "It contains offensive or abusive language",
  "It shares private or personal details",
  "It is about a different retreat or business",
  "It is spam or advertising",
];

type TabId = "waiting" | "replied" | "reported" | "all";
type SortId = "newest" | "lowest" | "highest";

const CARD = "rounded-xl border border-neutral-200 bg-white";
const HEADING = "font-outfit text-[15px] font-semibold text-[#0F2F25]";
const GREEN_BUTTON = "bg-[#174D3A] text-white hover:bg-[#123E2F]";

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
const todayIso = () => new Date().toISOString().slice(0, 10);
const initials = (name: string) => name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
const mentions = (review: Review, words: string[]) => {
  const text = `${review.title} ${review.comment}`.toLowerCase();
  return words.some((word) => text.includes(word));
};

const Stars = ({ rating, size = "h-4 w-4" }: { rating: number; size?: string }) => (
  <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <Star key={n} className={cn(size, n <= rating ? "fill-amber-400 text-amber-400" : "fill-neutral-200 text-neutral-200")} />
    ))}
  </div>
);

const PartnerReviews = () => {
  const [reviews, setReviews] = useState<Review[]>(SAMPLE_REVIEWS);
  const [tab, setTab] = useState<TabId>("waiting");
  const [search, setSearch] = useState("");
  const [retreatFilter, setRetreatFilter] = useState("all");
  const [starFilter, setStarFilter] = useState<number | null>(null);
  const [topicFilter, setTopicFilter] = useState<string | null>(null);
  const [sort, setSort] = useState<SortId>("newest");

  const [replyingId, setReplyingId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [tone, setTone] = useState<ReplyTone>("warm");
  const [drafting, setDrafting] = useState(false);
  const [draftNote, setDraftNote] = useState("");

  const [reportId, setReportId] = useState<string | null>(null);
  const [reportReason, setReportReason] = useState("");
  const [reportDetails, setReportDetails] = useState("");
  const [showAsk, setShowAsk] = useState(false);

  const retreats = useMemo(() => Array.from(new Set(reviews.map((r) => r.retreat))).sort(), [reviews]);
  const total = reviews.length;
  const average = total ? reviews.reduce((sum, r) => sum + r.rating, 0) / total : 0;
  const replied = reviews.filter((r) => r.reply).length;
  const waiting = reviews.filter((r) => !r.reply).length;
  const reported = reviews.filter((r) => r.report).length;

  const topics = useMemo(() => TOPICS.map((topic) => {
    const matching = reviews.filter((r) => mentions(r, topic.words));
    const happy = matching.filter((r) => r.rating >= 4).length;
    return { ...topic, count: matching.length, happy, unhappy: matching.length - happy };
  }).filter((t) => t.count > 0).sort((a, b) => b.count - a.count), [reviews]);

  const byRetreat = useMemo(() => retreats.map((name) => {
    const list = reviews.filter((r) => r.retreat === name);
    return { name, count: list.length, average: list.reduce((sum, r) => sum + r.rating, 0) / list.length };
  }).sort((a, b) => b.average - a.average), [reviews, retreats]);

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();
    const topicWords = TOPICS.find((t) => t.name === topicFilter)?.words;
    const list = reviews.filter((r) => {
      const inTab = tab === "all" ? true : tab === "waiting" ? !r.reply : tab === "replied" ? !!r.reply : !!r.report;
      const matchesSearch = !query || [r.guest, r.retreat, r.title, r.comment].some((v) => v.toLowerCase().includes(query));
      return inTab && matchesSearch
        && (retreatFilter === "all" || r.retreat === retreatFilter)
        && (starFilter === null || r.rating === starFilter)
        && (!topicWords || mentions(r, topicWords));
    });
    return [...list].sort((a, b) =>
      sort === "lowest" ? a.rating - b.rating || b.date.localeCompare(a.date) :
      sort === "highest" ? b.rating - a.rating || b.date.localeCompare(a.date) :
      b.date.localeCompare(a.date));
  }, [reviews, tab, search, retreatFilter, starFilter, topicFilter, sort]);

  const filtersOn = search !== "" || retreatFilter !== "all" || starFilter !== null || topicFilter !== null;
  const clearFilters = () => { setSearch(""); setRetreatFilter("all"); setStarFilter(null); setTopicFilter(null); };

  const update = (id: string, changes: Partial<Review>) =>
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, ...changes } : r)));

  const startReply = (review: Review) => {
    setReplyingId(review.id);
    setReplyText(review.reply?.text ?? "");
    setDraftNote("");
  };

  const closeReply = () => { setReplyingId(null); setReplyText(""); setDraftNote(""); };

  const writeDraft = async (review: Review) => {
    setDrafting(true);
    setDraftNote("");
    const draft = await draftReviewReply({
      guest: review.guest, retreat: review.retreat, rating: review.rating,
      title: review.title, comment: review.comment, tone, businessName: BUSINESS_NAME,
    });
    setReplyText(draft.text);
    setDraftNote(draft.source === "ai"
      ? "Drafted by AI. Read it through and change anything before you post."
      : "The AI helper isn't connected on this account yet, so this is a basic starting draft. Add a detail from the review to make it personal.");
    setDrafting(false);
  };

  const postReply = (review: Review) => {
    const text = replyText.trim();
    if (text.length < 10) { toast.error("Write a few words before posting your reply"); return; }
    update(review.id, { reply: { text, date: todayIso() } });
    toast.success(`Reply to ${review.guest} posted`);
    closeReply();
  };

  const deleteReply = (review: Review) => {
    update(review.id, { reply: undefined });
    toast.success("Reply removed");
  };

  const reportTarget = reviews.find((r) => r.id === reportId) ?? null;
  const closeReport = () => { setReportId(null); setReportReason(""); setReportDetails(""); };

  const sendReport = () => {
    if (!reportTarget) return;
    if (!reportReason) { toast.error("Choose a reason for the report"); return; }
    update(reportTarget.id, { report: { reason: reportReason, details: reportDetails.trim(), date: todayIso() } });
    toast.success("Report saved. You can follow it under the Reported tab.");
    closeReport();
  };

  const withdrawReport = (review: Review) => {
    update(review.id, { report: undefined });
    toast.success("Report withdrawn");
  };

  const exportReviews = () => {
    if (!visible.length) { toast.error("There are no reviews to download"); return; }
    downloadCsv("reviews.csv",
      ["Review", "Date", "Guest", "Retreat", "Stars", "Title", "Review text", "Your reply", "Replied on", "Reported"],
      visible.map((r) => [r.id, r.date, r.guest, r.retreat, r.rating, r.title, r.comment, r.reply?.text ?? "", r.reply?.date ?? "", r.report ? r.report.reason : ""]));
    toast.success(`Saved ${visible.length} reviews to reviews.csv`);
  };

  const askMessage = `Hi, thank you for staying with us at ${BUSINESS_NAME}. If you have two minutes, we'd be grateful for a short review of your stay. It helps other guests decide, and it helps us improve.\n\nYou can leave it from your booking on GoiRetreat: ${window.location.origin}\n\nThank you,\n${BUSINESS_NAME}`;

  const copyAsk = async () => {
    try {
      await navigator.clipboard.writeText(askMessage);
      toast.success("Message copied");
    } catch {
      toast.error("Couldn't copy. Select the text and copy it yourself.");
    }
  };

  const tabs: { id: TabId; label: string; count: number }[] = [
    { id: "waiting", label: "Waiting for a reply", count: waiting },
    { id: "replied", label: "Replied", count: replied },
    { id: "reported", label: "Reported", count: reported },
    { id: "all", label: "All reviews", count: total },
  ];

  const emptyText: Record<TabId, string> = {
    waiting: "You've replied to every review. Nice work.",
    replied: "You haven't replied to any reviews yet.",
    reported: "You haven't reported any reviews.",
    all: "No reviews yet. They'll show here after your first guests check out.",
  };

  return (
    <SidebarProvider>
      <div
        className="min-h-screen flex w-full bg-neutral-50 font-jakarta text-sm"
        style={{ "--primary": "159 54% 20%", "--ring": "159 54% 20%" } as CSSProperties}
      >
        <PartnerSidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <DashboardHeader title="Reviews" subtitle="Read what guests say and reply to them" />

          <main className="flex-1 overflow-auto p-6">
            <div className="mx-auto max-w-6xl space-y-5">
              <div className="grid gap-5 lg:grid-cols-[300px_minmax(0,1fr)]">
                {/* Rating */}
                <section className={cn(CARD, "p-5")}>
                  <h2 className={HEADING}>Your rating</h2>
                  <div className="mt-3 flex items-end gap-3">
                    <p className="font-outfit text-[40px] font-semibold leading-none text-[#0F2F25]">{average.toFixed(1)}</p>
                    <div className="pb-1">
                      <Stars rating={Math.round(average)} />
                      <p className="mt-1 text-xs text-neutral-500">from {total} reviews</p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-1">
                    {[5, 4, 3, 2, 1].map((stars) => {
                      const count = reviews.filter((r) => r.rating === stars).length;
                      const active = starFilter === stars;
                      return (
                        <button
                          key={stars}
                          type="button"
                          onClick={() => { setStarFilter(active ? null : stars); setTab("all"); }}
                          className={cn("flex w-full items-center gap-2 rounded-md px-1.5 py-1 text-[13px] text-neutral-700 hover:bg-neutral-50", active && "bg-[#E8F1ED]")}
                        >
                          <span className="w-12 text-left text-[13px]">{stars} star</span>
                          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-100">
                            <span className="block h-full rounded-full bg-amber-400" style={{ width: `${total ? (count / total) * 100 : 0}%` }} />
                          </span>
                          <span className="w-5 text-right text-[13px] text-neutral-500">{count}</span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-3 text-xs text-neutral-500">Click a row to see only those reviews.</p>
                </section>

                {/* What guests talk about */}
                <section className={cn(CARD, "p-5")}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className={HEADING}>What guests talk about</h2>
                      <p className="text-[13px] text-neutral-500">Counted from the words in your reviews. Click a topic to read those reviews.</p>
                    </div>
                    <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => setShowAsk(true)}>Ask guests for reviews</Button>
                  </div>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {topics.map((topic) => {
                      const active = topicFilter === topic.name;
                      return (
                        <button
                          key={topic.name}
                          type="button"
                          onClick={() => { setTopicFilter(active ? null : topic.name); setTab("all"); }}
                          className={cn("flex items-center justify-between rounded-lg border px-3 py-2 text-left text-sm transition-colors", active ? "border-[#174D3A] bg-[#F3F8F5]" : "border-neutral-200 hover:border-neutral-300")}
                        >
                          <span className="text-sm font-medium text-neutral-900">{topic.name}</span>
                          <span className="text-xs text-neutral-500">
                            {topic.happy > 0 && `${topic.happy} happy`}
                            {topic.happy > 0 && topic.unhappy > 0 && " · "}
                            {topic.unhappy > 0 && <span className="text-xs text-amber-700">{topic.unhappy} with concerns</span>}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 grid gap-x-8 gap-y-2 border-t border-neutral-100 pt-4 sm:grid-cols-2">
                    <div>
                      <p className="text-[13px] font-medium text-neutral-800">Rating by retreat</p>
                      <ul className="mt-1.5 space-y-1">
                        {byRetreat.map((r) => (
                          <li key={r.name} className="flex justify-between text-[13px] text-neutral-700">
                            <span className="text-[13px]">{r.name}</span>
                            <span className="text-[13px] text-neutral-500">{r.average.toFixed(1)} ({r.count})</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[13px] font-medium text-neutral-800">Your replies</p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-neutral-600">
                        You've replied to {replied} of {total} reviews.{" "}
                        {waiting > 0
                          ? `${waiting} ${waiting === 1 ? "is" : "are"} still waiting. Guests reading your page notice when a host answers, especially on a low rating.`
                          : "Every review has an answer."}
                      </p>
                    </div>
                  </div>
                </section>
              </div>

              <section className={CARD}>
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
                      <span className={cn("ml-1.5 rounded-full px-1.5 py-0.5 text-xs", t.id === "waiting" && t.count > 0 ? "bg-amber-100 text-amber-800" : "bg-neutral-100 text-neutral-600")}>{t.count}</span>
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 px-5 py-3">
                  <div className="relative min-w-[200px] flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                    <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search reviews" className="h-9 rounded-lg pl-9 text-sm" />
                  </div>
                  <Select value={retreatFilter} onValueChange={setRetreatFilter}>
                    <SelectTrigger className="h-9 w-[200px] rounded-lg text-sm"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all" className="text-sm">All retreats</SelectItem>
                      {retreats.map((r) => <SelectItem key={r} value={r} className="text-sm">{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <Select value={sort} onValueChange={(v) => setSort(v as SortId)}>
                    <SelectTrigger className="h-9 w-[170px] rounded-lg text-sm"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest" className="text-sm">Newest first</SelectItem>
                      <SelectItem value="lowest" className="text-sm">Lowest rating first</SelectItem>
                      <SelectItem value="highest" className="text-sm">Highest rating first</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={exportReviews}>
                    <Download className="mr-2 h-4 w-4" /> Download
                  </Button>
                </div>

                {(starFilter !== null || topicFilter) && (
                  <div className="flex flex-wrap items-center gap-2 border-b border-neutral-100 bg-neutral-50 px-5 py-2">
                    <p className="text-[13px] text-neutral-600">
                      Showing {starFilter !== null && `${starFilter}-star reviews`}{starFilter !== null && topicFilter && " about "}{topicFilter && !starFilter && "reviews about "}{topicFilter && topicFilter.toLowerCase()}
                    </p>
                    <button type="button" onClick={clearFilters} className="text-[13px] font-medium text-[#174D3A] underline underline-offset-2">Show all</button>
                  </div>
                )}

                <ul className="divide-y divide-neutral-100">
                  {visible.map((review) => {
                    const replying = replyingId === review.id;
                    return (
                      <li key={review.id} className="px-5 py-5 text-sm">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8F1ED] text-xs font-medium text-[#174D3A]">{initials(review.guest)}</div>
                            <div>
                              <p className="font-medium text-neutral-900">{review.guest}</p>
                              <p className="text-xs text-neutral-500">{review.retreat} · {formatDate(review.date)}</p>
                            </div>
                          </div>
                          <Stars rating={review.rating} />
                        </div>

                        <p className="mt-3 font-medium text-neutral-900">{review.title}</p>
                        <p className="mt-1 leading-relaxed text-neutral-700">{review.comment}</p>

                        {review.report && (
                          <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5">
                            <p className="text-[13px] font-medium text-amber-900">Reported on {formatDate(review.report.date)} · being checked</p>
                            <p className="mt-0.5 text-[13px] text-amber-900/80">Reason: {review.report.reason}. Our team usually answers within 3 working days. The review stays visible until then.</p>
                            <button type="button" onClick={() => withdrawReport(review)} className="mt-1 text-[13px] font-medium text-amber-900 underline underline-offset-2">Withdraw report</button>
                          </div>
                        )}

                        {review.reply && !replying && (
                          <div className="mt-3 rounded-lg bg-neutral-50 px-3 py-2.5">
                            <p className="text-xs text-neutral-500">Your reply · {formatDate(review.reply.date)}</p>
                            <p className="mt-1 leading-relaxed text-neutral-800">{review.reply.text}</p>
                            <div className="mt-1.5 flex gap-4">
                              <button type="button" onClick={() => startReply(review)} className="text-[13px] font-medium text-[#174D3A] underline underline-offset-2">Edit</button>
                              <button type="button" onClick={() => deleteReply(review)} className="text-[13px] font-medium text-neutral-600 underline underline-offset-2">Remove</button>
                            </div>
                          </div>
                        )}

                        {replying && (
                          <div className="mt-3 rounded-lg border border-neutral-200 p-3">
                            <div className="flex flex-wrap items-center gap-2">
                              <Select value={tone} onValueChange={(v) => setTone(v as ReplyTone)}>
                                <SelectTrigger className="h-8 w-[170px] rounded-lg text-[13px]"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="warm" className="text-sm">Warm and personal</SelectItem>
                                  <SelectItem value="short" className="text-sm">Short and friendly</SelectItem>
                                  <SelectItem value="professional" className="text-sm">Calm and professional</SelectItem>
                                </SelectContent>
                              </Select>
                              <Button variant="outline" className="h-8 rounded-lg text-[13px]" disabled={drafting} onClick={() => writeDraft(review)}>
                                {drafting ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <Sparkles className="mr-1.5 h-3.5 w-3.5" />}
                                {drafting ? "Writing…" : replyText ? "Write another draft" : "Draft a reply with AI"}
                              </Button>
                            </div>
                            <Textarea
                              value={replyText}
                              onChange={(e) => setReplyText(e.target.value)}
                              placeholder={`Write your reply to ${review.guest.split(" ")[0]}. Everyone who reads the review will see it.`}
                              className="mt-2 min-h-[110px] rounded-lg text-sm"
                              autoFocus
                            />
                            {draftNote && <p className="mt-1.5 text-xs text-neutral-500">{draftNote}</p>}
                            <div className="mt-2.5 flex gap-2">
                              <Button className={cn("h-9 rounded-lg text-sm", GREEN_BUTTON)} onClick={() => postReply(review)}>{review.reply ? "Save reply" : "Post reply"}</Button>
                              <Button variant="ghost" className="h-9 rounded-lg text-sm text-neutral-600" onClick={closeReply}>Cancel</Button>
                            </div>
                          </div>
                        )}

                        {!replying && (
                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            {!review.reply && (
                              <Button className={cn("h-8 rounded-lg text-[13px]", GREEN_BUTTON)} onClick={() => startReply(review)}>Reply</Button>
                            )}
                            {!review.report && (
                              <Button variant="ghost" className="h-8 rounded-lg text-[13px] text-neutral-600" onClick={() => setReportId(review.id)}>
                                <Flag className="mr-1.5 h-3.5 w-3.5" /> Report a problem
                              </Button>
                            )}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>

                {visible.length === 0 && (
                  <div className="px-5 py-14 text-center">
                    <p className="text-sm text-neutral-600">{filtersOn ? "No reviews match your search or filters." : emptyText[tab]}</p>
                    {filtersOn && <Button variant="outline" className="mt-3 h-9 rounded-lg text-sm" onClick={clearFilters}>Clear filters</Button>}
                  </div>
                )}
              </section>

              <p className="text-xs text-neutral-500">These are sample reviews so you can try the page. Real reviews will appear here after guests check out.</p>
            </div>
          </main>
        </div>
      </div>

      {/* Report */}
      <Dialog open={!!reportTarget} onOpenChange={(isOpen) => !isOpen && closeReport()}>
        <DialogContent className="font-jakarta text-sm sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-outfit text-lg text-[#0F2F25]">Report this review</DialogTitle>
            <DialogDescription className="text-sm text-neutral-600">
              Use this when a review breaks the rules, not when you disagree with it. For an unhappy but honest review, a calm reply works better.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <label className="text-[13px] font-medium text-neutral-800">What is wrong with it?</label>
              <Select value={reportReason} onValueChange={setReportReason}>
                <SelectTrigger className="mt-1.5 h-10 rounded-lg text-sm"><SelectValue placeholder="Choose a reason" /></SelectTrigger>
                <SelectContent>
                  {REPORT_REASONS.map((reason) => <SelectItem key={reason} value={reason} className="text-sm">{reason}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label htmlFor="report-details" className="text-[13px] font-medium text-neutral-800">Anything that helps us check (optional)</label>
              <Textarea id="report-details" value={reportDetails} onChange={(e) => setReportDetails(e.target.value)} className="mt-1.5 min-h-[80px] rounded-lg text-sm" placeholder="For example: no booking under this name on those dates" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={closeReport}>Cancel</Button>
            <Button className={cn("h-9 rounded-lg text-sm", GREEN_BUTTON)} onClick={sendReport}>Send report</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Ask for reviews */}
      <Dialog open={showAsk} onOpenChange={setShowAsk}>
        <DialogContent className="font-jakarta text-sm sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-outfit text-lg text-[#0F2F25]">Ask guests for a review</DialogTitle>
            <DialogDescription className="text-sm text-neutral-600">
              The best time to ask is a day or two after a guest goes home. Copy this message and send it by email or WhatsApp. Change the wording to sound like you.
            </DialogDescription>
          </DialogHeader>
          <p className="whitespace-pre-line rounded-lg bg-neutral-50 px-3 py-3 text-sm leading-relaxed text-neutral-800">{askMessage}</p>
          <DialogFooter>
            <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => setShowAsk(false)}>Close</Button>
            <Button className={cn("h-9 rounded-lg text-sm", GREEN_BUTTON)} onClick={copyAsk}><Copy className="mr-1.5 h-4 w-4" /> Copy message</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  );
};

export default PartnerReviews;
