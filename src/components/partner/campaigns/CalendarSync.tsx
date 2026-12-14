import { useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { CalendarDays, CalendarPlus, ChevronLeft, ChevronRight, Download, Upload } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { downloadFile } from "@/lib/download";
import { BUSINESS_NAME, CARD, GREEN_BUTTON, HEADING, RETREATS, formatDate, today, useGuestContacts, type GuestContact } from "./shared";

// Calendar for guest stays. It works with any calendar app through calendar files (.ics)
// and "add to calendar" links. A live, automatic connection to Google or Outlook is not set up yet.

export const CALENDAR_FLAG = "goiretreat-calendar-used";
const markUsed = () => { try { localStorage.setItem(CALENDAR_FLAG, "1"); } catch { /* storage blocked */ } };

const compact = (iso: string) => iso.slice(0, 10).replace(/-/g, "");
const nextDay = (iso: string) => {
  const d = new Date(`${iso.slice(0, 10)}T00:00:00`);
  d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const esc = (text: string) => text.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\r?\n/g, "\\n");
const stayTitle = (g: GuestContact) => `${g.name} (${g.guests}) at ${g.retreat}`;

const icsFor = (guests: GuestContact[]) => [
  "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//GoiRetreat//Guest stays//EN", "CALSCALE:GREGORIAN", `X-WR-CALNAME:${esc(BUSINESS_NAME)} guest stays`,
  ...guests.flatMap((g) => [
    "BEGIN:VEVENT", `UID:${g.id}@goiretreat`, `DTSTAMP:${compact(today())}T000000Z`,
    `DTSTART;VALUE=DATE:${compact(g.arrive)}`, `DTEND;VALUE=DATE:${compact(nextDay(g.leave))}`,
    `SUMMARY:${esc(stayTitle(g))}`, `DESCRIPTION:${esc([g.email, g.phone].filter(Boolean).join(" / "))}`, "END:VEVENT",
  ]),
  "END:VCALENDAR",
].join("\r\n");

const googleLink = (g: GuestContact) =>
  `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(stayTitle(g))}&dates=${compact(g.arrive)}/${compact(nextDay(g.leave))}&details=${encodeURIComponent([g.email, g.phone].filter(Boolean).join(" / "))}`;
const outlookLink = (g: GuestContact) =>
  `https://outlook.live.com/calendar/0/deeplink/compose?allday=true&subject=${encodeURIComponent(stayTitle(g))}&startdt=${g.arrive.slice(0, 10)}&enddt=${nextDay(g.leave)}`;

/** Reads the events out of a calendar file exported from another calendar or booking site. */
const readIcs = (text: string) => {
  const lines = text.replace(/\r?\n[ \t]/g, "").split(/\r?\n/);
  const events: { title: string; start: string; end: string }[] = [];
  let current: Record<string, string> | null = null;
  const toIso = (value: string) => { const m = value.match(/(\d{4})(\d{2})(\d{2})/); return m ? `${m[1]}-${m[2]}-${m[3]}` : ""; };
  for (const line of lines) {
    if (line === "BEGIN:VEVENT") current = {};
    else if (line === "END:VEVENT" && current) {
      const start = toIso(current.DTSTART || "");
      let end = toIso(current.DTEND || "") || start;
      // All-day events end on the day after the last night.
      if (end > start && /VALUE=DATE/.test(current.DTEND_RAW || "")) { const d = new Date(`${end}T00:00:00`); d.setDate(d.getDate() - 1); end = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
      if (start) events.push({ title: (current.SUMMARY || "Guest").replace(/\\([,;])/g, "$1").trim(), start, end });
      current = null;
    } else if (current) {
      const at = line.indexOf(":");
      if (at > 0) {
        const key = line.slice(0, at).split(";")[0];
        current[key] = line.slice(at + 1);
        if (key === "DTEND") current.DTEND_RAW = line.slice(0, at);
      }
    }
  }
  return events;
};

const monthStart = (offset: number) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + offset); return d; };
const isoOf = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export function CalendarSync() {
  const [guests, setGuests] = useGuestContacts();
  const [offset, setOffset] = useState(0);
  const [picked, setPicked] = useState<string>(today());
  const [retreat, setRetreat] = useState(RETREATS[0]);
  const fileInput = useRef<HTMLInputElement>(null);

  const upcoming = useMemo(() => guests.filter((g) => g.leave >= today()).sort((a, b) => a.arrive.localeCompare(b.arrive)), [guests]);
  const first = monthStart(offset);
  const days = useMemo(() => {
    const lead = (first.getDay() + 6) % 7; // Monday first
    const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    return [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => isoOf(new Date(first.getFullYear(), first.getMonth(), i + 1)))] as (string | null)[];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [offset]);
  const onDay = (iso: string) => ({
    arrive: guests.filter((g) => g.arrive === iso),
    leave: guests.filter((g) => g.leave === iso),
    here: guests.filter((g) => g.arrive < iso && g.leave > iso),
  });
  const day = onDay(picked);

  const exportAll = () => {
    if (upcoming.length === 0) return toast.error("There are no upcoming stays to save");
    downloadFile("guest-stays.ics", icsFor(upcoming), "text/calendar");
    markUsed();
    toast.success(`Saved ${upcoming.length} stays. Open the file to add them to your calendar.`);
  };

  const importFile = async (file: File | undefined) => {
    if (!file) return;
    const events = readIcs(await file.text());
    if (events.length === 0) return toast.error("No dated events were found in that file");
    const have = new Set(guests.map((g) => `${g.name.toLowerCase()}|${g.arrive}`));
    const added: GuestContact[] = events
      .filter((e) => !have.has(`${e.title.toLowerCase()}|${e.start}`))
      .map((e, i) => ({ id: `cal-${Date.now()}-${i}`, name: e.title, email: "", phone: "", retreat, arrive: e.start, leave: e.end, guests: 1 }));
    setGuests((prev) => [...prev, ...added]);
    markUsed();
    toast.success(`${added.length} ${added.length === 1 ? "stay" : "stays"} added${events.length - added.length ? `, ${events.length - added.length} already on your list` : ""}`);
  };

  return (
    <>
      <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-[13px] text-amber-900">
        Calendar files and "add to calendar" links work now with Google Calendar, Apple Calendar and Outlook. An automatic, always-on connection is not set up yet, so save a new file when your bookings change.
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section className={CARD}>
          <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
            <h2 className={HEADING}>{first.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</h2>
            <div className="flex gap-1">
              <button type="button" aria-label="Previous month" onClick={() => setOffset(offset - 1)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 hover:bg-neutral-50"><ChevronLeft className="h-4 w-4" /></button>
              <button type="button" onClick={() => { setOffset(0); setPicked(today()); }} className="h-8 rounded-lg border border-neutral-200 px-3 text-[13px] font-medium hover:bg-neutral-50">Today</button>
              <button type="button" aria-label="Next month" onClick={() => setOffset(offset + 1)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 hover:bg-neutral-50"><ChevronRight className="h-4 w-4" /></button>
            </div>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-7 gap-1">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <p key={d} className="pb-1 text-center text-xs font-medium text-neutral-500">{d}</p>)}
              {days.map((iso, i) => {
                if (!iso) return <span key={`blank-${i}`} />;
                const info = onDay(iso);
                return (
                  <button key={iso} type="button" onClick={() => setPicked(iso)}
                    className={cn("flex h-16 flex-col rounded-lg border p-1.5 text-left transition-colors", picked === iso ? "border-[#174D3A] bg-[#E8F1ED]" : info.here.length || info.arrive.length || info.leave.length ? "border-neutral-200 bg-[#F6F8F5] hover:border-neutral-300" : "border-neutral-100 hover:border-neutral-300")}>
                    <span className={cn("text-xs font-medium", iso === today() ? "flex h-5 w-5 items-center justify-center rounded-full bg-[#174D3A] text-white" : "text-neutral-700")}>{Number(iso.slice(8))}</span>
                    <span className="mt-auto flex flex-wrap gap-1 text-[0px]">
                      {info.arrive.length > 0 && <span className="rounded bg-[#174D3A] px-1 text-[10px] font-medium leading-4 text-white">{info.arrive.length} in</span>}
                      {info.leave.length > 0 && <span className="rounded bg-amber-500 px-1 text-[10px] font-medium leading-4 text-white">{info.leave.length} out</span>}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 flex flex-wrap gap-4 text-xs text-neutral-500">
              <span className="flex items-center gap-1.5 text-xs"><span className="h-2.5 w-2.5 rounded bg-[#174D3A] text-[0px]" /> Arriving</span>
              <span className="flex items-center gap-1.5 text-xs"><span className="h-2.5 w-2.5 rounded bg-amber-500 text-[0px]" /> Leaving</span>
              <span className="flex items-center gap-1.5 text-xs"><span className="h-2.5 w-2.5 rounded border border-neutral-300 bg-[#F6F8F5] text-[0px]" /> Guests staying</span>
            </p>
          </div>
          <div className="border-t border-neutral-200 px-5 py-4">
            <h3 className="text-[13px] font-semibold text-neutral-900">{formatDate(picked)}</h3>
            {day.arrive.length + day.leave.length + day.here.length === 0 && <p className="mt-1 text-[13px] text-neutral-500">No guests on this day.</p>}
            <ul className="mt-2 space-y-1.5">
              {day.arrive.map((g) => <li key={`a-${g.id}`} className="text-[13px] text-neutral-700"><span className="font-medium text-[#174D3A]">Arriving:</span> {g.name}, {g.retreat}</li>)}
              {day.leave.map((g) => <li key={`l-${g.id}`} className="text-[13px] text-neutral-700"><span className="font-medium text-amber-700">Leaving:</span> {g.name}, {g.retreat}</li>)}
              {day.here.map((g) => <li key={`h-${g.id}`} className="text-[13px] text-neutral-700"><span className="font-medium text-neutral-900">Staying:</span> {g.name}, {g.retreat}</li>)}
            </ul>
          </div>
        </section>

        <div className="space-y-5">
          <section className={cn(CARD, "p-5")}>
            <h2 className={HEADING}>Send stays to your calendar</h2>
            <p className="mt-1 text-[13px] leading-relaxed text-neutral-600">One file with every upcoming stay. Open it on your phone or computer and your calendar app adds them all.</p>
            <Button className={cn("mt-3 h-10 w-full rounded-lg", GREEN_BUTTON)} onClick={exportAll}><Download className="mr-2 h-4 w-4" /> Save calendar file ({upcoming.length} stays)</Button>
          </section>

          <section className={cn(CARD, "p-5")}>
            <h2 className={HEADING}>Bring in bookings from another calendar</h2>
            <p className="mt-1 text-[13px] leading-relaxed text-neutral-600">Export a calendar file (.ics) from Google Calendar, Outlook or another booking site, then add it here. Each event becomes a guest stay.</p>
            <label className="mt-3 block text-[13px] font-medium text-neutral-800" htmlFor="cal-retreat">Add them to</label>
            <select id="cal-retreat" value={retreat} onChange={(e) => setRetreat(e.target.value)} className="mt-1.5 h-10 w-full rounded-lg border border-neutral-200 bg-white px-2 text-sm text-neutral-900">
              {RETREATS.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
            <Button variant="outline" className="mt-3 h-10 w-full rounded-lg" onClick={() => fileInput.current?.click()}><Upload className="mr-2 h-4 w-4" /> Choose a calendar file</Button>
            <input ref={fileInput} type="file" accept=".ics,text/calendar" className="hidden" onChange={(e) => { importFile(e.target.files?.[0]); e.target.value = ""; }} />
          </section>
        </div>
      </div>

      <section className={CARD}>
        <div className="border-b border-neutral-200 px-5 py-4"><h2 className={HEADING}>Upcoming stays</h2><p className="text-[13px] text-neutral-500">Add a single stay straight to your own calendar.</p></div>
        <ul className="divide-y divide-neutral-100">
          {upcoming.length === 0 && <li className="px-5 py-6 text-[13px] text-neutral-500">No upcoming stays.</li>}
          {upcoming.map((g) => (
            <li key={g.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
              <div className="flex items-center gap-3">
                <CalendarDays className="h-4 w-4 shrink-0 text-neutral-400" />
                <div>
                  <p className="font-medium text-neutral-900">{g.name}</p>
                  <p className="text-xs text-neutral-500">{g.retreat} · {formatDate(g.arrive)} to {formatDate(g.leave)} · {g.guests} {g.guests === 1 ? "guest" : "guests"}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <Button variant="outline" className="h-8 rounded-lg text-[13px]" asChild><a href={googleLink(g)} target="_blank" rel="noreferrer" onClick={markUsed} className="text-[13px]"><CalendarPlus className="mr-1.5 h-3.5 w-3.5" /> Google</a></Button>
                <Button variant="outline" className="h-8 rounded-lg text-[13px]" asChild><a href={outlookLink(g)} target="_blank" rel="noreferrer" onClick={markUsed} className="text-[13px]"><CalendarPlus className="mr-1.5 h-3.5 w-3.5" /> Outlook</a></Button>
                <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => { downloadFile(`${g.name.replace(/\s+/g, "-").toLowerCase()}.ics`, icsFor([g]), "text/calendar"); markUsed(); }}>Apple or other</Button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
