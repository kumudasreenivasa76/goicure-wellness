import { useMemo, useState, type CSSProperties } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { DashboardHeader } from "@/components/partner/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BedDouble, Download, Plus, Sparkles, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { downloadCsv } from "@/lib/download";
import { CARD, FIELD, GREEN_BUTTON, HEADING, LABEL, formatDate, isoInDays, today, useGuestContacts, type GuestContact } from "@/components/partner/campaigns/shared";
import { newId, useStoredValue } from "@/lib/guestPass";

// Rooms for a retreat: keep the list of rooms, give each booking a room, and see which
// rooms are free on which nights. Preview: saved in this browser only.

const PILL = "rounded-full px-2.5 py-0.5 text-xs font-medium";
type TabId = "availability" | "assign" | "rooms";
type RoomState = "Ready" | "Needs cleaning" | "Out of use";
interface Room { id: string; name: string; type: string; sleeps: number; state: RoomState }

const ROOM_TYPES = ["Private room", "Shared twin room", "Double room", "Dorm", "Suite", "Villa"];
const STATES: RoomState[] = ["Ready", "Needs cleaning", "Out of use"];
const STATE_TONE: Record<RoomState, string> = { Ready: "bg-[#E8F1ED] text-[#174D3A]", "Needs cleaning": "bg-amber-50 text-amber-800", "Out of use": "bg-neutral-200 text-neutral-700" };

const SAMPLE_ROOMS: Room[] = [
  { id: "r1", name: "Lotus", type: "Private room", sleeps: 1, state: "Ready" },
  { id: "r2", name: "Jasmine", type: "Double room", sleeps: 2, state: "Ready" },
  { id: "r3", name: "Frangipani", type: "Double room", sleeps: 2, state: "Needs cleaning" },
  { id: "r4", name: "Bamboo", type: "Shared twin room", sleeps: 2, state: "Ready" },
  { id: "r5", name: "Banyan", type: "Suite", sleeps: 3, state: "Ready" },
  { id: "r6", name: "Garden dorm", type: "Dorm", sleeps: 6, state: "Ready" },
];
const SAMPLE_ASSIGNED: Record<string, string> = { g3: "r1", g4: "r4", g1: "r2" };

/** True when two stays share at least one night. */
const overlaps = (a: GuestContact, b: GuestContact) => a.arrive < b.leave && b.arrive < a.leave;

const PartnerRooms = () => {
  const [tab, setTab] = useState<TabId>("availability");
  const [guests] = useGuestContacts();
  const [rooms, setRooms] = useStoredValue<Room[]>("goiretreat-rooms", () => SAMPLE_ROOMS);
  const [assigned, setAssigned] = useStoredValue<Record<string, string>>("goiretreat-room-assigned", () => SAMPLE_ASSIGNED);
  const [draft, setDraft] = useState({ name: "", type: ROOM_TYPES[0], sleeps: "2" });
  const [from, setFrom] = useState(0);

  const current = useMemo(() => guests.filter((g) => g.leave >= today() && !g.checkedOutAt).sort((a, b) => a.arrive.localeCompare(b.arrive)), [guests]);
  const roomOf = (g: GuestContact) => rooms.find((r) => r.id === assigned[g.id]) || null;
  const inRoom = (roomId: string) => current.filter((g) => assigned[g.id] === roomId);
  const unassigned = current.filter((g) => !roomOf(g));

  /** People in a room on one night (a guest is not counted on the day they leave). */
  const peopleOn = (roomId: string, iso: string) => inRoom(roomId).filter((g) => g.arrive <= iso && g.leave > iso);
  /** Why a booking cannot go in a room, or an empty string when it can. */
  const problem = (g: GuestContact, room: Room) => {
    if (room.state === "Out of use") return "Out of use";
    const others = inRoom(room.id).filter((o) => o.id !== g.id && overlaps(o, g));
    const used = others.reduce((sum, o) => sum + o.guests, 0);
    if (used + g.guests > room.sleeps) return others.length ? `Full on those nights (${others.map((o) => o.name).join(", ")})` : `Sleeps ${room.sleeps}, booking is for ${g.guests}`;
    return "";
  };

  const assign = (g: GuestContact, roomId: string) => {
    if (!roomId) { setAssigned((prev) => { const copy = { ...prev }; delete copy[g.id]; return copy; }); return; }
    const room = rooms.find((r) => r.id === roomId);
    if (!room) return;
    const why = problem(g, room);
    if (why) return toast.error(`${room.name}: ${why}`);
    setAssigned((prev) => ({ ...prev, [g.id]: roomId }));
    toast.success(`${g.name} is in ${room.name}`);
  };

  const autoAssign = () => {
    let done = 0;
    const next = { ...assigned };
    // Smallest room that fits, so big rooms stay free for big bookings.
    const bySize = [...rooms].sort((a, b) => a.sleeps - b.sleeps);
    for (const g of unassigned) {
      const fit = bySize.find((room) => {
        if (room.state === "Out of use") return false;
        const used = current.filter((o) => next[o.id] === room.id && o.id !== g.id && overlaps(o, g)).reduce((sum, o) => sum + o.guests, 0);
        return used + g.guests <= room.sleeps;
      });
      if (fit) { next[g.id] = fit.id; done++; }
    }
    setAssigned(next);
    if (done === 0) toast.error("No free room fits the bookings that are left");
    else toast.success(`${done} ${done === 1 ? "booking" : "bookings"} given a room${done < unassigned.length ? `, ${unassigned.length - done} could not be placed` : ""}`);
  };

  const addRoom = () => {
    const sleeps = Number(draft.sleeps);
    if (!draft.name.trim()) return toast.error("Give the room a name or number");
    if (!Number.isInteger(sleeps) || sleeps < 1 || sleeps > 30) return toast.error("Say how many people it sleeps (1 to 30)");
    if (rooms.some((r) => r.name.toLowerCase() === draft.name.trim().toLowerCase())) return toast.error("There is already a room with that name");
    setRooms((prev) => [...prev, { id: newId(), name: draft.name.trim(), type: draft.type, sleeps, state: "Ready" }]);
    setDraft({ ...draft, name: "" });
    toast.success("Room added");
  };
  const removeRoom = (room: Room) => {
    if (inRoom(room.id).length > 0) return toast.error(`Move the guests out of ${room.name} first`);
    setRooms((prev) => prev.filter((r) => r.id !== room.id));
  };

  const days = Array.from({ length: 14 }, (_, i) => isoInDays(from + i));
  const usable = rooms.filter((r) => r.state !== "Out of use");
  const freeTonight = usable.filter((r) => peopleOn(r.id, today()).length === 0).length;
  const bedsTotal = usable.reduce((sum, r) => sum + r.sleeps, 0);
  const bedsUsed = usable.reduce((sum, r) => sum + peopleOn(r.id, today()).reduce((n, g) => n + g.guests, 0), 0);

  const tabs: { id: TabId; label: string }[] = [
    { id: "availability", label: "Availability" },
    { id: "assign", label: `Assign rooms${unassigned.length ? ` (${unassigned.length} waiting)` : ""}` },
    { id: "rooms", label: `Rooms (${rooms.length})` },
  ];

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-neutral-50 font-jakarta text-sm" style={{ "--primary": "159 54% 20%", "--ring": "159 54% 20%" } as CSSProperties}>
        <PartnerSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <DashboardHeader title="Rooms" subtitle="Your rooms, who is in them, and what is free." />
          <main className="flex-1 overflow-auto p-6">
            <div className="mx-auto max-w-6xl space-y-5">
              <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-[13px] text-amber-900">
                Preview: rooms and guests here are sample data and everything is saved in this browser only. Availability is not yet shown on your public listing.
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {([["Rooms free tonight", `${freeTonight} of ${usable.length}`], ["Beds filled tonight", `${bedsUsed} of ${bedsTotal}`], ["Bookings without a room", unassigned.length], ["Need cleaning", rooms.filter((r) => r.state === "Needs cleaning").length]] as const).map(([label, value]) => (
                  <div key={label} className={cn(CARD, "p-4")}>
                    <p className="text-[13px] text-neutral-500">{label}</p>
                    <p className="mt-1 font-outfit text-2xl font-semibold text-[#0F2F25]">{value}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-6 overflow-x-auto border-b border-neutral-200">
                {tabs.map((t) => (
                  <button key={t.id} type="button" onClick={() => setTab(t.id)} className={cn("-mb-px whitespace-nowrap border-b-2 pb-3 text-sm font-medium", tab === t.id ? "border-[#174D3A] text-[#174D3A]" : "border-transparent text-neutral-500 hover:text-neutral-800")}>{t.label}</button>
                ))}
              </div>

              {tab === "availability" && (
                <section className={CARD}>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-5 py-4">
                    <div>
                      <h2 className={HEADING}>Availability, {formatDate(days[0])} to {formatDate(days[13])}</h2>
                      <p className="text-[13px] text-neutral-500">Each square is one night in one room.</p>
                    </div>
                    <div className="flex gap-1.5">
                      <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => setFrom(from - 14)}>Earlier</Button>
                      <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => setFrom(0)}>Today</Button>
                      <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => setFrom(from + 14)}>Later</Button>
                    </div>
                  </div>
                  <div className="overflow-x-auto p-4">
                    <table className="w-full min-w-[820px] border-separate border-spacing-1">
                      <thead>
                        <tr>
                          <th className="w-44 text-left text-xs font-medium text-neutral-500">Room</th>
                          {days.map((iso) => {
                            const d = new Date(`${iso}T00:00:00`);
                            return <th key={iso} className={cn("text-center text-[11px] font-medium", iso === today() ? "text-[#174D3A]" : "text-neutral-500")}>{d.toLocaleDateString("en-US", { weekday: "short" })}<br />{d.getDate()}</th>;
                          })}
                        </tr>
                      </thead>
                      <tbody>
                        {rooms.map((room) => (
                          <tr key={room.id}>
                            <td className="pr-2">
                              <p className="truncate text-[13px] font-medium text-neutral-900">{room.name}</p>
                              <p className="text-xs text-neutral-500">{room.type}, sleeps {room.sleeps}</p>
                            </td>
                            {days.map((iso) => {
                              const people = peopleOn(room.id, iso);
                              const count = people.reduce((n, g) => n + g.guests, 0);
                              const off = room.state === "Out of use";
                              const full = count >= room.sleeps;
                              return (
                                <td key={iso} title={off ? "Out of use" : people.length ? people.map((g) => g.name).join(", ") : "Free"}
                                  className={cn("h-10 rounded-md text-center text-[11px] font-medium", off ? "bg-neutral-200 text-neutral-500" : count === 0 ? "bg-[#E8F1ED] text-[#174D3A]" : full ? "bg-[#174D3A] text-white" : "bg-amber-100 text-amber-900")}>
                                  {off ? "" : count === 0 ? "Free" : `${count}/${room.sleeps}`}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                        <tr>
                          <td className="pr-2 pt-2 text-[13px] font-medium text-neutral-900">Rooms free</td>
                          {days.map((iso) => <td key={iso} className="pt-2 text-center text-[13px] font-semibold text-[#0F2F25]">{usable.filter((r) => peopleOn(r.id, iso).length === 0).length}</td>)}
                        </tr>
                      </tbody>
                    </table>
                    {rooms.length === 0 && <p className="py-6 text-center text-[13px] text-neutral-500">Add your rooms first, on the Rooms tab.</p>}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 px-5 py-3">
                    <p className="flex flex-wrap gap-4 text-xs text-neutral-500">
                      <span className="flex items-center gap-1.5 text-xs"><span className="h-3 w-3 rounded bg-[#E8F1ED] text-[0px]" /> Free</span>
                      <span className="flex items-center gap-1.5 text-xs"><span className="h-3 w-3 rounded bg-amber-100 text-[0px]" /> Some beds free</span>
                      <span className="flex items-center gap-1.5 text-xs"><span className="h-3 w-3 rounded bg-[#174D3A] text-[0px]" /> Full</span>
                      <span className="flex items-center gap-1.5 text-xs"><span className="h-3 w-3 rounded bg-neutral-200 text-[0px]" /> Out of use</span>
                    </p>
                    <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => downloadCsv("room-availability.csv", ["Room", "Type", "Sleeps", ...days], rooms.map((r) => [r.name, r.type, r.sleeps, ...days.map((iso) => r.state === "Out of use" ? "Out of use" : peopleOn(r.id, iso).map((g) => g.name).join(" + ") || "Free")]))}>
                      <Download className="mr-1.5 h-3.5 w-3.5" /> Download
                    </Button>
                  </div>
                </section>
              )}

              {tab === "assign" && (
                <section className={CARD}>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-5 py-4">
                    <div>
                      <h2 className={HEADING}>Give each booking a room</h2>
                      <p className="text-[13px] text-neutral-500">{unassigned.length === 0 ? "Every booking has a room." : `${unassigned.length} ${unassigned.length === 1 ? "booking is" : "bookings are"} waiting for a room.`}</p>
                    </div>
                    <Button className={cn("h-9 rounded-lg text-[13px]", GREEN_BUTTON)} disabled={unassigned.length === 0} onClick={autoAssign}><Sparkles className="mr-1.5 h-3.5 w-3.5" /> Assign the rest for me</Button>
                  </div>
                  <ul className="divide-y divide-neutral-100">
                    {current.length === 0 && <li className="px-5 py-6 text-[13px] text-neutral-500">No current or upcoming bookings.</li>}
                    {current.map((g) => {
                      const room = roomOf(g);
                      return (
                        <li key={g.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
                          <div className="min-w-0">
                            <p className="font-medium text-neutral-900">{g.name} <span className={cn(PILL, "ml-1.5", room ? "bg-[#E8F1ED] text-[#174D3A]" : "bg-amber-50 text-amber-800")}>{room ? room.name : "No room yet"}</span></p>
                            <p className="mt-0.5 text-xs text-neutral-500">{g.retreat} · {formatDate(g.arrive)} to {formatDate(g.leave)} · {g.guests} {g.guests === 1 ? "guest" : "guests"}</p>
                          </div>
                          <select aria-label={`Room for ${g.name}`} value={room?.id || ""} onChange={(e) => assign(g, e.target.value)} className="h-9 w-64 max-w-full rounded-lg border border-neutral-200 bg-white px-2 text-[13px] text-neutral-900">
                            <option value="">No room</option>
                            {rooms.map((r) => {
                              const why = r.id === room?.id ? "" : problem(g, r);
                              return <option key={r.id} value={r.id} disabled={Boolean(why)}>{r.name} ({r.type}, sleeps {r.sleeps}){why ? `: ${why.split(" (")[0].toLowerCase()}` : ""}</option>;
                            })}
                          </select>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              )}

              {tab === "rooms" && (
                <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
                  <section className={CARD}>
                    <div className="border-b border-neutral-200 px-5 py-4"><h2 className={HEADING}>Your rooms</h2></div>
                    <ul className="divide-y divide-neutral-100">
                      {rooms.length === 0 && <li className="px-5 py-6 text-[13px] text-neutral-500">No rooms yet. Add your first room.</li>}
                      {rooms.map((room) => {
                        const people = inRoom(room.id);
                        return (
                          <li key={room.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E8F1ED] text-[0px]"><BedDouble className="h-4 w-4 text-[#174D3A]" /></span>
                            <div className="min-w-0 flex-1">
                              <p className="font-medium text-neutral-900">{room.name} <span className={cn(PILL, "ml-1.5", STATE_TONE[room.state])}>{room.state}</span></p>
                              <p className="text-xs text-neutral-500">{room.type} · sleeps {room.sleeps} · {people.length ? people.map((g) => g.name).join(", ") : "no bookings"}</p>
                            </div>
                            <select aria-label={`State of ${room.name}`} value={room.state} onChange={(e) => setRooms((prev) => prev.map((r) => (r.id === room.id ? { ...r, state: e.target.value as RoomState } : r)))} className="h-9 rounded-lg border border-neutral-200 bg-white px-2 text-[13px] text-neutral-900">
                              {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                            </select>
                            <button type="button" aria-label={`Remove ${room.name}`} onClick={() => removeRoom(room)} className="text-neutral-400 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                          </li>
                        );
                      })}
                    </ul>
                  </section>

                  <section className={cn(CARD, "self-start p-5")}>
                    <h2 className={HEADING}>Add a room</h2>
                    <form className="mt-3 space-y-3" onSubmit={(e) => { e.preventDefault(); addRoom(); }}>
                      <div>
                        <label className={LABEL} htmlFor="room-name">Name or number</label>
                        <Input id="room-name" className={FIELD} value={draft.name} maxLength={30} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="Room 7" />
                      </div>
                      <div className="grid grid-cols-[1fr_90px] gap-3">
                        <div>
                          <label className={LABEL} htmlFor="room-type">Type</label>
                          <select id="room-type" value={draft.type} onChange={(e) => setDraft({ ...draft, type: e.target.value })} className="mt-1.5 h-10 w-full rounded-lg border border-neutral-200 bg-white px-2 text-sm text-neutral-900">
                            {ROOM_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className={LABEL} htmlFor="room-sleeps">Sleeps</label>
                          <Input id="room-sleeps" type="number" min={1} max={30} className={FIELD} value={draft.sleeps} onChange={(e) => setDraft({ ...draft, sleeps: e.target.value })} />
                        </div>
                      </div>
                      <Button type="submit" className={cn("h-10 w-full rounded-lg", GREEN_BUTTON)}><Plus className="mr-1.5 h-4 w-4" /> Add room</Button>
                    </form>
                  </section>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default PartnerRooms;
