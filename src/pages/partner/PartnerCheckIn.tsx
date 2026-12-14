import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { DashboardHeader } from "@/components/partner/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Camera, Check, Download, Mail, Plus, QrCode, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { downloadCsv, downloadFile } from "@/lib/download";
import {
  BUSINESS_NAME, CARD, FIELD, GREEN_BUTTON, HEADING, LABEL, RETREATS, STAGE_LABEL,
  firstName, formatDate, formatTime, isoInDays, mailtoLink, stageOf, useGuestContacts, type GuestContact,
} from "@/components/partner/campaigns/shared";
import { QrImage, qrSvgFile } from "@/components/QrImage";
import { DEMO_TRAVELER_CODE, PASS_USES, newId, passCodeFor, passText, readPass, usePassLog, useStoredValue, type PassUse } from "@/lib/guestPass";

const PILL = "rounded-full px-2.5 py-0.5 text-xs font-medium";
type TabId = "guests" | "scan" | "schedule" | "activity";

// What happens at the retreat today. Guests are scanned into these, so you can see who came to what.
type SlotType = "Session" | "Meal" | "Activity" | "Spa appointment";
interface Slot { id: string; time: string; name: string; type: SlotType; place: string }
const SLOT_TYPES: SlotType[] = ["Session", "Meal", "Activity", "Spa appointment"];
const SLOT_TONE: Record<SlotType, string> = {
  Session: "bg-[#E8F1ED] text-[#174D3A]",
  Meal: "bg-amber-50 text-amber-800",
  Activity: "bg-sky-50 text-sky-800",
  "Spa appointment": "bg-rose-50 text-rose-800",
};
const SAMPLE_SLOTS: Slot[] = [
  { id: "s1", time: "07:00", name: "Morning yoga", type: "Session", place: "Yoga hall" },
  { id: "s2", time: "08:30", name: "Breakfast", type: "Meal", place: "Dining room" },
  { id: "s3", time: "10:30", name: "Forest walk", type: "Activity", place: "Meet at reception" },
  { id: "s4", time: "13:00", name: "Lunch", type: "Meal", place: "Dining room" },
  { id: "s5", time: "15:00", name: "Massage", type: "Spa appointment", place: "Spa" },
  { id: "s6", time: "17:30", name: "Evening meditation", type: "Session", place: "Yoga hall" },
  { id: "s7", time: "19:00", name: "Dinner", type: "Meal", place: "Dining room" },
];
const todayKey = () => new Date().toISOString().slice(0, 10);

const canScanWithCamera = () => typeof window !== "undefined" && "BarcodeDetector" in window && Boolean(navigator.mediaDevices?.getUserMedia);

const readRoomName = (guestId: string) => {
  try {
    const assigned = JSON.parse(localStorage.getItem("goiretreat-room-assigned") || "{}");
    const rooms = JSON.parse(localStorage.getItem("goiretreat-rooms") || "[]");
    return rooms.find((r: { id: string; name: string }) => r.id === assigned[guestId])?.name || "";
  } catch {
    return "";
  }
};
const waiverSigned = (code: string) => {
  try {
    return Boolean(JSON.parse(localStorage.getItem("goiretreat-waivers") || "{}")[code]);
  } catch {
    return false;
  }
};

const readEmergencyContact = () => {
  try {
    const saved = JSON.parse(localStorage.getItem("goiretreat-travel-details") || "{}");
    return saved.emergencyName && saved.emergencyPhone ? `${saved.emergencyName}, ${saved.emergencyPhone}` : "";
  } catch {
    return "";
  }
};

/** QR guest check-in: show a guest's code, scan or type it, and record what it was used for. */
const PartnerCheckIn = () => {
  const [tab, setTab] = useState<TabId>("guests");
  const [guests, setGuests] = useGuestContacts();
  const [log, setLog] = usePassLog();
  const [search, setSearch] = useState("");
  const [showing, setShowing] = useState<GuestContact | null>(null);
  const [typed, setTyped] = useState("");
  const [foundId, setFoundId] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [cameraOn, setCameraOn] = useState(false);
  const [slots, setSlots] = useStoredValue<Slot[]>("goiretreat-day-schedule", () => SAMPLE_SLOTS);
  const [newSlot, setNewSlot] = useState<Omit<Slot, "id">>({ time: "", name: "", type: "Session", place: "" });
  const [openSlot, setOpenSlot] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // The sample traveler dashboard has one upcoming booking. Add it here so its pass can be checked.
  useEffect(() => {
    setGuests((prev) =>
      prev.some((g) => passCodeFor(g) === DEMO_TRAVELER_CODE)
        ? prev
        : [...prev, { id: "g-traveler", code: DEMO_TRAVELER_CODE, name: "Website guest (sample booking)", email: "guest@example.com", phone: "", retreat: RETREATS[0], arrive: isoInDays(29), leave: isoInDays(35), guests: 1 }],
    );
  }, [setGuests]);

  const found = guests.find((g) => g.id === foundId) || null;

  const lookUp = (input: string) => {
    const code = readPass(input);
    if (!code) {
      toast.error("That is not a GoiRetreat guest code");
      return;
    }
    const guest = guests.find((g) => passCodeFor(g) === code);
    if (!guest) {
      setFoundId(null);
      toast.error(`No booking found for ${code}`);
      return;
    }
    setFoundId(guest.id);
    setNote("");
    setTab("scan");
    toast.success(`Booking found: ${guest.name}`);
  };

  // Camera scanning, where the browser can read QR codes itself.
  useEffect(() => {
    if (!cameraOn) return;
    let stream: MediaStream | null = null;
    let timer: number | undefined;
    let stopped = false;
    (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
        if (stopped || !videoRef.current) return;
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const detector = new (window as any).BarcodeDetector({ formats: ["qr_code"] });
        timer = window.setInterval(async () => {
          if (!videoRef.current) return;
          try {
            const codes = await detector.detect(videoRef.current);
            if (codes.length > 0) {
              setCameraOn(false);
              lookUp(String(codes[0].rawValue));
            }
          } catch {
            // A frame that could not be read: try the next one.
          }
        }, 400);
      } catch {
        toast.error("Could not open the camera. Type the code instead.");
        setCameraOn(false);
      }
    })();
    return () => {
      stopped = true;
      if (timer) window.clearInterval(timer);
      stream?.getTracks().forEach((track) => track.stop());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cameraOn]);

  const record = (guest: GuestContact, use: PassUse, label?: string) => {
    const now = new Date().toISOString();
    if (use === "Check-in") {
      if (guest.checkedInAt) return toast.error(`${firstName(guest.name)} is already checked in`);
      setGuests((prev) => prev.map((g) => (g.id === guest.id ? { ...g, checkedInAt: now, checkedOutAt: undefined } : g)));
    } else if (use === "Check-out") {
      if (!guest.checkedInAt) return toast.error("Check the guest in first");
      if (guest.checkedOutAt) return toast.error(`${firstName(guest.name)} has already checked out`);
      setGuests((prev) => prev.map((g) => (g.id === guest.id ? { ...g, checkedOutAt: now } : g)));
    } else if (!guest.checkedInAt || guest.checkedOutAt) {
      return toast.error("Only guests who are checked in can use their pass for this");
    }
    setLog((prev) => [{ id: newId(), code: passCodeFor(guest), guest: guest.name, use, note: label ?? note.trim(), at: now }, ...prev].slice(0, 500));
    setNote("");
    toast.success(`${label || use} recorded for ${firstName(guest.name)}`);
  };

  const sortedSlots = [...slots].sort((a, b) => a.time.localeCompare(b.time));
  const todayLog = log.filter((e) => e.at.slice(0, 10) === todayKey());
  const attendees = (slot: Slot) => todayLog.filter((e) => e.use === slot.type && e.note === slot.name);
  const addSlot = () => {
    if (!newSlot.time || !newSlot.name.trim()) return toast.error("Give the time and a name");
    setSlots((prev) => [...prev, { ...newSlot, name: newSlot.name.trim(), place: newSlot.place.trim(), id: newId() }]);
    setNewSlot({ time: "", name: "", type: newSlot.type, place: "" });
    toast.success("Added to today's schedule");
  };

  const passEmail = (guest: GuestContact) =>
    mailtoLink(
      guest.email,
      `Your guest pass for ${guest.retreat}`,
      `Hi ${firstName(guest.name)},\n\nYour booking code for ${guest.retreat} is ${passCodeFor(guest)}.\n\nShow your QR code when you arrive on ${formatDate(guest.arrive)} and we will check you in. You can find the QR code in your GoiRetreat account under Bookings. If you cannot open it, just tell us this booking code.\n\nSee you soon,\n${BUSINESS_NAME}`,
    );

  const shown = useMemo(() => {
    const q = search.trim().toLowerCase();
    return guests
      .filter((g) => !q || g.name.toLowerCase().includes(q) || g.retreat.toLowerCase().includes(q) || passCodeFor(g).toLowerCase().includes(q))
      .sort((a, b) => a.arrive.localeCompare(b.arrive));
  }, [guests, search]);

  const here = guests.filter((g) => g.checkedInAt && !g.checkedOutAt).length;
  const due = guests.filter((g) => stageOf(g) === "arriving").length;
  const todayCount = log.filter((e) => e.at.slice(0, 10) === new Date().toISOString().slice(0, 10)).length;

  const tabs: { id: TabId; label: string }[] = [
    { id: "guests", label: "Guests and codes" },
    { id: "scan", label: "Scan a code" },
    { id: "schedule", label: `Today's schedule (${slots.length})` },
    { id: "activity", label: `Activity (${log.length})` },
  ];

  return (
    <SidebarProvider>
      <div
        className="min-h-screen flex w-full bg-neutral-50 font-jakarta text-sm"
        style={{ "--primary": "159 54% 20%", "--ring": "159 54% 20%" } as CSSProperties}
      >
        <PartnerSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <DashboardHeader title="Check-in" subtitle="Every booking has its own QR code. Scan it to check a guest in." />
          <main className="flex-1 overflow-auto p-6">
            <div className="mx-auto max-w-6xl space-y-5">
              <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-[13px] text-amber-900">
                Preview: guests here are sample data and everything is saved in this browser only. Codes are not yet emailed to guests automatically.
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[["Due to check in", due], ["Staying now", here], ["Scans today", todayCount], ["On today's schedule", slots.length]].map(([label, value]) => (
                  <div key={label} className={cn(CARD, "p-4")}>
                    <p className="text-[13px] text-neutral-500">{label}</p>
                    <p className="mt-1 font-outfit text-2xl font-semibold text-[#0F2F25]">{value}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-6 border-b border-neutral-200">
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={cn("-mb-px border-b-2 pb-3 text-sm font-medium", tab === t.id ? "border-[#174D3A] text-[#174D3A]" : "border-transparent text-neutral-500 hover:text-neutral-800")}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {tab === "guests" && (
                <section className={CARD}>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-5 py-4">
                    <h2 className={HEADING}>Guests and their codes</h2>
                    <div className="relative">
                      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                      <Input aria-label="Search guests" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Name, retreat or code" className="h-9 w-64 rounded-lg pl-9 text-sm" />
                    </div>
                  </div>
                  <ul className="divide-y divide-neutral-100">
                    {shown.map((g) => {
                      const stage = STAGE_LABEL[stageOf(g)];
                      return (
                        <li key={g.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
                          <div className="min-w-0">
                            <p className="font-medium text-neutral-900">{g.name} <span className={cn(PILL, "ml-1.5", stage.className)}>{stage.text}</span></p>
                            <p className="mt-0.5 text-xs text-neutral-500">{g.retreat} · {formatDate(g.arrive)} to {formatDate(g.leave)} · {g.guests} {g.guests === 1 ? "guest" : "guests"} · <span className="font-mono text-xs">{passCodeFor(g)}</span></p>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => setShowing(g)}><QrCode className="mr-1.5 h-3.5 w-3.5" /> Show code</Button>
                            <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => lookUp(passCodeFor(g))}>Open</Button>
                          </div>
                        </li>
                      );
                    })}
                    {shown.length === 0 && <li className="px-5 py-6 text-[13px] text-neutral-500">No guests match that search.</li>}
                  </ul>
                </section>
              )}

              {tab === "scan" && (
                <div className="grid gap-5 lg:grid-cols-2">
                  <section className={cn(CARD, "p-5")}>
                    <h2 className={HEADING}>Scan or type a code</h2>
                    {canScanWithCamera() ? (
                      <div className="mt-4">
                        {cameraOn ? (
                          <>
                            <video ref={videoRef} muted playsInline className="aspect-video w-full rounded-lg bg-black object-cover" />
                            <Button variant="outline" className="mt-3 h-9 rounded-lg" onClick={() => setCameraOn(false)}>Stop camera</Button>
                          </>
                        ) : (
                          <Button className={cn("h-10 rounded-lg", GREEN_BUTTON)} onClick={() => setCameraOn(true)}><Camera className="mr-2 h-4 w-4" /> Scan with camera</Button>
                        )}
                      </div>
                    ) : (
                      <p className="mt-3 rounded-lg bg-neutral-50 px-3 py-2.5 text-[13px] text-neutral-600">
                        This browser cannot scan QR codes with the camera. Camera scanning works in Chrome on Android phones and on Mac. Here, type the booking code printed under the guest's QR code.
                      </p>
                    )}
                    <form className="mt-5" onSubmit={(e) => { e.preventDefault(); lookUp(typed); }}>
                      <label className={LABEL} htmlFor="code">Booking code</label>
                      <div className="flex gap-2">
                        <Input id="code" className={cn(FIELD, "font-mono")} value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="GR-48213" />
                        <Button type="submit" className={cn("mt-1.5 h-10 rounded-lg", GREEN_BUTTON)}>Find booking</Button>
                      </div>
                    </form>
                  </section>

                  <section className={cn(CARD, "p-5")}>
                    <h2 className={HEADING}>Booking</h2>
                    {!found ? (
                      <p className="mt-3 text-[13px] text-neutral-500">Scan or type a code and the booking shows here.</p>
                    ) : (
                      <>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <p className="font-outfit text-lg font-semibold text-[#0F2F25]">{found.name}</p>
                          <span className={cn(PILL, "bg-[#E8F1ED] text-[#174D3A]")}>Booking verified</span>
                          <span className={cn(PILL, STAGE_LABEL[stageOf(found)].className)}>{STAGE_LABEL[stageOf(found)].text}</span>
                        </div>
                        <dl className="mt-3 grid grid-cols-[110px_1fr] gap-y-1.5 text-[13px]">
                          <dt className="text-neutral-500">Code</dt><dd className="font-mono text-neutral-900">{passCodeFor(found)}</dd>
                          <dt className="text-neutral-500">Retreat</dt><dd className="text-neutral-900">{found.retreat}</dd>
                          <dt className="text-neutral-500">Stay</dt><dd className="text-neutral-900">{formatDate(found.arrive)} to {formatDate(found.leave)}</dd>
                          <dt className="text-neutral-500">Guests</dt><dd className="text-neutral-900">{found.guests}</dd>
                          <dt className="text-neutral-500">Room</dt><dd className="text-neutral-900">{readRoomName(found.id) || <a href="/partner/rooms" className="text-[13px] font-medium text-[#174D3A] underline underline-offset-2">No room yet. Assign one</a>}</dd>
                          <dt className="text-neutral-500">Waiver</dt><dd className={waiverSigned(passCodeFor(found)) ? "text-[#174D3A]" : "text-amber-700"}>{waiverSigned(passCodeFor(found)) ? "Signed" : "Not signed yet"}</dd>
                          <dt className="text-neutral-500">Contact</dt><dd className="text-neutral-900">{[found.phone, found.email].filter(Boolean).join(" · ") || "Not given"}</dd>
                          <dt className="text-neutral-500">Emergency</dt><dd className="text-neutral-900">{(passCodeFor(found) === DEMO_TRAVELER_CODE && readEmergencyContact()) || "Not given yet"}</dd>
                          {found.checkedInAt && (<><dt className="text-neutral-500">Checked in</dt><dd className="text-neutral-900">{formatDate(found.checkedInAt.slice(0, 10))}, {formatTime(found.checkedInAt)}</dd></>)}
                          {found.checkedOutAt && (<><dt className="text-neutral-500">Checked out</dt><dd className="text-neutral-900">{formatDate(found.checkedOutAt.slice(0, 10))}, {formatTime(found.checkedOutAt)}</dd></>)}
                        </dl>
                        <div className="mt-4">
                          <label className={LABEL} htmlFor="note">Note (optional)</label>
                          <Input id="note" className={FIELD} value={note} maxLength={80} onChange={(e) => setNote(e.target.value)} placeholder="Morning yoga, lunch, 4pm massage" />
                        </div>
                        <p className="mt-4 text-[13px] font-medium text-neutral-800">Use the pass for</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {PASS_USES.map((use) => (
                            <Button
                              key={use}
                              variant={use === "Check-in" && !found.checkedInAt ? "default" : "outline"}
                              className={cn("h-9 rounded-lg text-[13px]", use === "Check-in" && !found.checkedInAt && GREEN_BUTTON)}
                              onClick={() => record(found, use)}
                            >
                              {use}
                            </Button>
                          ))}
                        </div>

                        <p className="mt-5 text-[13px] font-medium text-neutral-800">Or scan into today's schedule</p>
                        <div className="mt-2 grid gap-2 sm:grid-cols-2">
                          {sortedSlots.map((slot) => {
                            const came = attendees(slot).some((e) => e.code === passCodeFor(found));
                            return (
                              <button key={slot.id} type="button" disabled={came} onClick={() => record(found, slot.type, slot.name)}
                                className={cn("flex items-center gap-2.5 rounded-lg border px-3 py-2 text-left transition-colors", came ? "border-[#174D3A]/30 bg-[#E8F1ED]" : "border-neutral-200 bg-white hover:border-[#174D3A]")}>
                                <span className="w-10 shrink-0 font-mono text-xs text-neutral-500">{slot.time}</span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[13px] font-medium text-neutral-900">{slot.name}</span>
                                  <span className="block text-xs text-neutral-500">{slot.type}</span>
                                </span>
                                {came && <Check className="h-4 w-4 shrink-0 text-[#174D3A]" />}
                              </button>
                            );
                          })}
                          {sortedSlots.length === 0 && <p className="text-[13px] text-neutral-500">Nothing on today's schedule yet.</p>}
                        </div>

                        <p className="mt-5 text-[13px] font-medium text-neutral-800">This guest so far</p>
                        <ul className="mt-2 space-y-1">
                          {log.filter((e) => e.code === passCodeFor(found)).slice(0, 8).map((e) => (
                            <li key={e.id} className="flex items-center justify-between gap-3 text-[13px] text-neutral-700">
                              <span className="text-[13px]">{e.note ? `${e.note} (${e.use})` : e.use}</span>
                              <span className="shrink-0 text-xs text-neutral-500">{formatDate(e.at.slice(0, 10))}, {formatTime(e.at)}</span>
                            </li>
                          ))}
                          {!log.some((e) => e.code === passCodeFor(found)) && <li className="text-[13px] text-neutral-500">Nothing recorded yet.</li>}
                        </ul>
                      </>
                    )}
                  </section>
                </div>
              )}

              {tab === "schedule" && (
                <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
                  <section className={CARD}>
                    <div className="border-b border-neutral-200 px-5 py-4">
                      <h2 className={HEADING}>Today's schedule and who came</h2>
                      <p className="text-[13px] text-neutral-500">Scan a guest, then choose the item here to record that they came. {here} {here === 1 ? "guest is" : "guests are"} staying now.</p>
                    </div>
                    <ul className="divide-y divide-neutral-100">
                      {sortedSlots.map((slot) => {
                        const list = attendees(slot);
                        const isOpen = openSlot === slot.id;
                        return (
                          <li key={slot.id} className="px-5 py-3.5">
                            <div className="flex flex-wrap items-center gap-3">
                              <span className="w-12 shrink-0 font-mono text-sm font-medium text-neutral-900">{slot.time}</span>
                              <div className="min-w-0 flex-1">
                                <p className="font-medium text-neutral-900">{slot.name} <span className={cn(PILL, "ml-1.5", SLOT_TONE[slot.type])}>{slot.type}</span></p>
                                {slot.place && <p className="text-xs text-neutral-500">{slot.place}</p>}
                              </div>
                              <button type="button" onClick={() => setOpenSlot(isOpen ? null : slot.id)} className="rounded-lg border border-neutral-200 px-3 py-1.5 text-[13px] font-medium text-neutral-800 hover:bg-neutral-50">
                                {list.length} {list.length === 1 ? "guest" : "guests"} came
                              </button>
                              <button type="button" aria-label={`Remove ${slot.name}`} onClick={() => setSlots((prev) => prev.filter((x) => x.id !== slot.id))} className="text-neutral-400 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                            </div>
                            {here > 0 && (
                              <div className="ml-[60px] mt-2 h-1.5 overflow-hidden rounded-full bg-neutral-100"><div className="h-full rounded-full bg-[#174D3A]" style={{ width: `${Math.min(100, Math.round((list.length / here) * 100))}%` }} /></div>
                            )}
                            {isOpen && (
                              <ul className="ml-[60px] mt-3 space-y-1">
                                {list.length === 0 && <li className="text-[13px] text-neutral-500">No one has been scanned in yet.</li>}
                                {list.map((e) => (
                                  <li key={e.id} className="flex items-center justify-between gap-3 text-[13px] text-neutral-700">
                                    <span className="text-[13px]">{e.guest} <span className="font-mono text-xs text-neutral-500">{e.code}</span></span>
                                    <span className="text-xs text-neutral-500">{formatTime(e.at)}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        );
                      })}
                      {sortedSlots.length === 0 && <li className="px-5 py-6 text-[13px] text-neutral-500">Nothing on the schedule. Add your first session, meal or activity.</li>}
                    </ul>
                    <div className="border-t border-neutral-200 px-5 py-3">
                      <Button variant="outline" className="h-8 rounded-lg text-[13px]" disabled={todayLog.length === 0}
                        onClick={() => downloadCsv("attendance-today.csv", ["Time", "Item", "Type", "Guest", "Code", "Scanned at"], sortedSlots.flatMap((slot) => attendees(slot).map((e) => [slot.time, slot.name, slot.type, e.guest, e.code, e.at])))}>
                        <Download className="mr-1.5 h-3.5 w-3.5" /> Download today's attendance
                      </Button>
                    </div>
                  </section>

                  <section className={cn(CARD, "self-start p-5")}>
                    <h2 className={HEADING}>Add to the schedule</h2>
                    <form className="mt-3 space-y-3" onSubmit={(e) => { e.preventDefault(); addSlot(); }}>
                      <div>
                        <label className={LABEL} htmlFor="slot-name">Name</label>
                        <Input id="slot-name" className={FIELD} value={newSlot.name} maxLength={50} onChange={(e) => setNewSlot({ ...newSlot, name: e.target.value })} placeholder="Sound bath" />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className={LABEL} htmlFor="slot-time">Time</label>
                          <Input id="slot-time" type="time" className={FIELD} value={newSlot.time} onChange={(e) => setNewSlot({ ...newSlot, time: e.target.value })} />
                        </div>
                        <div>
                          <label className={LABEL} htmlFor="slot-type">Type</label>
                          <select id="slot-type" value={newSlot.type} onChange={(e) => setNewSlot({ ...newSlot, type: e.target.value as SlotType })} className="mt-1.5 h-10 w-full rounded-lg border border-neutral-200 bg-white px-2 text-sm text-neutral-900">
                            {SLOT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className={LABEL} htmlFor="slot-place">Where (optional)</label>
                        <Input id="slot-place" className={FIELD} value={newSlot.place} maxLength={40} onChange={(e) => setNewSlot({ ...newSlot, place: e.target.value })} placeholder="Garden pavilion" />
                      </div>
                      <Button type="submit" className={cn("h-10 w-full rounded-lg", GREEN_BUTTON)}><Plus className="mr-1.5 h-4 w-4" /> Add</Button>
                    </form>
                  </section>
                </div>
              )}

              {tab === "activity" && (
                <section className={CARD}>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-5 py-4">
                    <h2 className={HEADING}>Pass activity</h2>
                    <Button
                      variant="outline"
                      className="h-8 rounded-lg text-[13px]"
                      disabled={log.length === 0}
                      onClick={() => downloadCsv("pass-activity.csv", ["When", "Guest", "Code", "Used for", "Note"], log.map((e) => [e.at, e.guest, e.code, e.use, e.note]))}
                    >
                      <Download className="mr-1.5 h-3.5 w-3.5" /> Download
                    </Button>
                  </div>
                  {log.length === 0 ? (
                    <p className="px-5 py-6 text-[13px] text-neutral-500">Nothing recorded yet. Check-ins, sessions, meals and spa visits appear here.</p>
                  ) : (
                    <ul className="divide-y divide-neutral-100">
                      {log.map((e) => (
                        <li key={e.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
                          <div>
                            <p className="font-medium text-neutral-900">{e.guest} <span className={cn(PILL, "ml-1.5 bg-neutral-100 text-neutral-700")}>{e.use}</span></p>
                            <p className="text-xs text-neutral-500"><span className="font-mono text-xs">{e.code}</span>{e.note && ` · ${e.note}`}</p>
                          </div>
                          <p className="text-xs text-neutral-500">{formatDate(e.at.slice(0, 10))}, {formatTime(e.at)}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              )}
            </div>
          </main>
        </div>

        <Dialog open={Boolean(showing)} onOpenChange={(open) => !open && setShowing(null)}>
          <DialogContent className="max-w-sm font-jakarta">
            {showing && (
              <>
                <DialogHeader>
                  <DialogTitle className="font-outfit text-[#0F2F25]">{showing.name}</DialogTitle>
                  <DialogDescription className="text-[13px]">{showing.retreat} · {formatDate(showing.arrive)} to {formatDate(showing.leave)}</DialogDescription>
                </DialogHeader>
                <div className="flex flex-col items-center">
                  <QrImage text={passText(passCodeFor(showing))} size={220} className="rounded-lg border border-neutral-200" />
                  <p className="mt-3 font-mono text-base font-semibold tracking-wider text-neutral-900">{passCodeFor(showing)}</p>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  <Button variant="outline" className="h-9 rounded-lg text-[13px]" onClick={() => downloadFile(`${passCodeFor(showing)}-qr.svg`, qrSvgFile(passText(passCodeFor(showing))), "image/svg+xml")}><Download className="mr-1.5 h-3.5 w-3.5" /> Download</Button>
                  <Button variant="outline" className="h-9 rounded-lg text-[13px]" asChild><a href={passEmail(showing)} className="text-[13px]"><Mail className="mr-1.5 h-3.5 w-3.5" /> Email the code</a></Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </SidebarProvider>
  );
};

export default PartnerCheckIn;
