import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Download, LogIn, LogOut, Mail, MessageCircle, Phone, Search, Upload, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { downloadCsv, parseCsv } from "@/lib/download";
import { isValidEmail } from "@/lib/passwordRules";
import {
  CARD, FIELD, GREEN_BUTTON, LABEL, RETREATS, STAGE_LABEL, digitsOnly, formatDate, formatTime,
  stageOf, today, useGuestContacts, type GuestContact, type GuestStage,
} from "./shared";

type Filter = "all" | GuestStage;

const emptyForm = () => ({ name: "", email: "", phone: "", retreat: RETREATS[0], arrive: today(), leave: today(), guests: "1" });

/** Guest list with phone numbers, plus check-in and check-out. */
let lastImport = 0;

export function GuestContacts({ onMessage, importNow }: { onMessage: (guestId: string) => void; importNow?: number }) {
  // Opens the file chooser straight away when the host pressed "Import guest list" on the first tab.
  useEffect(() => {
    if (importNow && importNow !== lastImport) { lastImport = importNow; fileInput.current?.click(); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [importNow]);
  const [contacts, setContacts] = useGuestContacts();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<string[]>([]);

  const fileInput = useRef<HTMLInputElement>(null);

  // Turns dates like 2027-01-12, 12/01/2027 or "12 Jan 2027" into 2027-01-12.
  const toIso = (value: string) => {
    if (/^\d{4}-\d{2}-\d{2}/.test(value)) return value.slice(0, 10);
    const parts = value.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/);
    if (parts) return `${parts[3]}-${parts[2].padStart(2, "0")}-${parts[1].padStart(2, "0")}`;
    const parsed = new Date(value);
    return isNaN(parsed.getTime()) ? "" : `${parsed.getFullYear()}-${String(parsed.getMonth() + 1).padStart(2, "0")}-${String(parsed.getDate()).padStart(2, "0")}`;
  };

  const importFile = async (file: File | undefined) => {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { toast.error("That file is too big. Keep it under 2 MB."); return; }
    const rows = parseCsv(await file.text());
    if (rows.length < 2) { toast.error("That file has no guests in it. The first row should be the column names."); return; }

    const header = rows[0].map((h) => h.toLowerCase());
    const column = (...names: string[]) => header.findIndex((h) => names.some((n) => h.includes(n)));
    const at = { name: column("name"), phone: column("phone", "mobile", "whatsapp", "number"), email: column("email"), retreat: column("retreat"), arrive: column("arriv", "check-in", "check in", "start"), leave: column("leav", "check-out", "check out", "end"), guests: column("people", "guests") };
    if (at.name < 0) { toast.error('We couldn\'t find a "Name" column. Download the template to see the layout.'); return; }

    const known = new Set(contacts.map((c) => `${c.name.toLowerCase()}|${digitsOnly(c.phone)}`));
    const added: GuestContact[] = [];
    let skipped = 0;
    rows.slice(1).forEach((row, index) => {
      const get = (i: number) => (i >= 0 ? (row[i] ?? "").slice(0, 200) : "");
      const name = get(at.name);
      const phone = get(at.phone);
      const key = `${name.toLowerCase()}|${digitsOnly(phone)}`;
      if (!name || known.has(key)) { skipped++; return; }
      known.add(key);
      const arrive = toIso(get(at.arrive)) || today();
      const leave = toIso(get(at.leave)) || arrive;
      added.push({
        id: `g${Date.now()}-${index}`, name, phone, email: isValidEmail(get(at.email)) ? get(at.email) : "",
        retreat: get(at.retreat) || RETREATS[0], arrive, leave: leave < arrive ? arrive : leave,
        guests: Math.max(parseInt(get(at.guests), 10) || 1, 1),
      });
    });

    if (!added.length) { toast.error("No new guests found. They may already be on your list."); return; }
    setContacts((prev) => [...prev, ...added]);
    toast.success(`${added.length} ${added.length === 1 ? "guest" : "guests"} imported${skipped ? `, ${skipped} skipped (blank or already on your list)` : ""}`);
  };

  const downloadTemplate = () =>
    downloadCsv("guest-import-template.csv", ["Name", "Phone", "Email", "Retreat", "Arrives", "Leaves", "People"],
      [["Maria Santos", "+351 912 345 678", "maria@example.com", RETREATS[0], "2027-01-12", "2027-01-19", 2]]);

  const count = (stage: GuestStage) => contacts.filter((c) => stageOf(c) === stage).length;

  const visible = contacts
    .filter((c) => {
      const query = search.trim().toLowerCase();
      const matches = !query || [c.name, c.email, c.phone, c.retreat].some((v) => v.toLowerCase().includes(query))
        || digitsOnly(c.phone).includes(digitsOnly(query) || "x");
      return matches && (filter === "all" || stageOf(c) === filter);
    })
    .sort((a, b) => a.arrive.localeCompare(b.arrive));

  const update = (id: string, changes: Partial<GuestContact>) =>
    setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, ...changes } : c)));

  const checkIn = (guest: GuestContact) => {
    update(guest.id, { checkedInAt: new Date().toISOString() });
    toast.success(`${guest.name} checked in`, { action: { label: "Send welcome", onClick: () => onMessage(guest.id) } });
  };

  const checkOut = (guest: GuestContact) => {
    update(guest.id, { checkedOutAt: new Date().toISOString() });
    toast.success(`${guest.name} checked out`, { action: { label: "Send thank you", onClick: () => onMessage(guest.id) } });
  };

  const undo = (guest: GuestContact) => {
    if (guest.checkedOutAt) update(guest.id, { checkedOutAt: undefined });
    else update(guest.id, { checkedInAt: undefined });
  };

  const addGuest = () => {
    const missing: string[] = [];
    if (!form.name.trim()) missing.push("Add the guest's name.");
    if (form.email.trim() && !isValidEmail(form.email.trim())) missing.push("The email doesn't look right.");
    if (digitsOnly(form.phone).length < 7) missing.push("Add a phone number with the country code, like +44 7700 900123.");
    if (form.leave < form.arrive) missing.push("The leaving date is before the arrival date.");
    setErrors(missing);
    if (missing.length) return;

    setContacts((prev) => [...prev, {
      id: `g${Date.now()}`, name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(),
      retreat: form.retreat, arrive: form.arrive, leave: form.leave, guests: Math.max(parseInt(form.guests, 10) || 1, 1),
    }]);
    toast.success(`${form.name.trim()} added`);
    setAddOpen(false);
  };

  const exportContacts = () => {
    if (!visible.length) { toast.error("There are no guests to download"); return; }
    downloadCsv("guests.csv", ["Name", "Phone", "Email", "Retreat", "Arrives", "Leaves", "People", "Status", "Checked in", "Checked out"],
      visible.map((c) => [c.name, c.phone, c.email, c.retreat, c.arrive, c.leave, c.guests, STAGE_LABEL[stageOf(c)].text, c.checkedInAt ?? "", c.checkedOutAt ?? ""]));
    toast.success(`Saved ${visible.length} guests to guests.csv`);
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {([
          { label: "Due to check in", stage: "arriving", hint: "Arriving today or overdue" },
          { label: "Staying now", stage: "staying", hint: "Checked in" },
          { label: "Leaving today", stage: "leaving", hint: "Due to check out" },
          { label: "Coming up", stage: "upcoming", hint: "Booked for later" },
        ] as { label: string; stage: GuestStage; hint: string }[]).map((item) => (
          <button key={item.stage} type="button" onClick={() => setFilter(filter === item.stage ? "all" : item.stage)}
            className={cn(CARD, "p-4 text-left transition-colors hover:border-neutral-300", filter === item.stage && "border-[#174D3A]")}>
            <p className="text-[13px] text-neutral-500">{item.label}</p>
            <p className="mt-1 font-outfit text-2xl font-semibold text-[#0F2F25]">{count(item.stage)}</p>
            <p className="mt-0.5 text-xs text-neutral-500">{item.hint}</p>
          </button>
        ))}
      </div>

      <section className={CARD}>
        <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 px-5 py-3">
          <div className="relative min-w-[200px] flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, phone number or email" className="h-9 rounded-lg pl-9 text-sm" />
          </div>
          <Select value={filter} onValueChange={(v) => setFilter(v as Filter)}>
            <SelectTrigger className="h-9 w-[180px] rounded-lg text-sm"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all" className="text-sm">All guests</SelectItem>
              {(Object.keys(STAGE_LABEL) as GuestStage[]).map((s) => <SelectItem key={s} value={s} className="text-sm">{STAGE_LABEL[s].text}</SelectItem>)}
            </SelectContent>
          </Select>
          <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={exportContacts}><Download className="mr-2 h-4 w-4" /> Export</Button>
          <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => fileInput.current?.click()}><Upload className="mr-2 h-4 w-4" /> Import</Button>
          <input ref={fileInput} type="file" accept=".csv,text/csv" className="hidden" onChange={(e) => { importFile(e.target.files?.[0]); e.target.value = ""; }} />
          <Button className={cn("h-9 rounded-lg text-sm", GREEN_BUTTON)} onClick={() => { setForm(emptyForm()); setErrors([]); setAddOpen(true); }}>
            <UserPlus className="mr-1.5 h-4 w-4" /> Add a guest
          </Button>
        </div>

        <ul className="divide-y divide-neutral-100">
          {visible.map((guest) => {
            const stage = stageOf(guest);
            return (
              <li key={guest.id} className="flex flex-col gap-3 px-5 py-3.5 text-sm xl:flex-row xl:items-center">
                <div className="min-w-0 xl:w-[26%]">
                  <p className="truncate font-medium text-neutral-900">{guest.name}</p>
                  <p className="truncate text-xs text-neutral-500">{guest.retreat} · {guest.guests} {guest.guests === 1 ? "guest" : "guests"}</p>
                </div>
                <div className="min-w-0 xl:w-[24%]">
                  <p className="truncate text-neutral-900">{guest.phone}</p>
                  <p className="truncate text-xs text-neutral-500">{guest.email || "No email"}</p>
                </div>
                <div className="min-w-0 xl:w-[24%]">
                  <p className="text-neutral-900">{formatDate(guest.arrive)} – {formatDate(guest.leave)}</p>
                  <p className="truncate text-xs text-neutral-500">
                    {guest.checkedOutAt ? `Checked out ${formatDate(guest.checkedOutAt)}, ${formatTime(guest.checkedOutAt)}`
                      : guest.checkedInAt ? `Checked in ${formatDate(guest.checkedInAt)}, ${formatTime(guest.checkedInAt)}`
                      : "Not checked in yet"}
                    {(guest.checkedInAt || guest.checkedOutAt) && (
                      <button type="button" onClick={() => undo(guest)} className="ml-1.5 text-xs text-[#174D3A] underline underline-offset-2">Undo</button>
                    )}
                  </p>
                </div>
                <div className="flex flex-1 flex-wrap items-center justify-end gap-1.5">
                  <span className={cn("mr-1 inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium", STAGE_LABEL[stage].className)}>{STAGE_LABEL[stage].text}</span>
                  {!guest.checkedInAt && stage !== "left" && (
                    <Button className={cn("h-8 rounded-lg text-[13px]", GREEN_BUTTON)} onClick={() => checkIn(guest)}><LogIn className="mr-1.5 h-3.5 w-3.5" /> Check in</Button>
                  )}
                  {guest.checkedInAt && !guest.checkedOutAt && (
                    <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => checkOut(guest)}><LogOut className="mr-1.5 h-3.5 w-3.5" /> Check out</Button>
                  )}
                  <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => onMessage(guest.id)}>Message</Button>
                  <a href={`tel:${guest.phone.replace(/[^\d+]/g, "")}`} aria-label={`Call ${guest.name}`} className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-800"><Phone className="h-4 w-4" /></a>
                  <a href={`https://wa.me/${digitsOnly(guest.phone)}`} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${guest.name}`} className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-800"><MessageCircle className="h-4 w-4" /></a>
                  {guest.email && (
                    <a href={`mailto:${guest.email}`} aria-label={`Email ${guest.name}`} className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-800"><Mail className="h-4 w-4" /></a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        {visible.length === 0 && <p className="px-5 py-14 text-center text-sm text-neutral-600">No guests match. Clear the search or add a guest.</p>}
        <p className="border-t border-neutral-100 px-5 py-3 text-xs text-neutral-500">
          Import takes a spreadsheet saved as CSV with columns for name, phone, email, retreat, arrival and leaving dates. Guests already on your list are skipped.{" "}
          <button type="button" onClick={downloadTemplate} className="text-xs font-medium text-[#174D3A] underline underline-offset-2">Download a template</button>
        </p>
      </section>

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="font-jakarta text-sm sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-outfit text-lg text-[#0F2F25]">Add a guest</DialogTitle>
            <DialogDescription className="text-sm text-neutral-600">For someone who booked with you directly, by phone or in person.</DialogDescription>
          </DialogHeader>
          {errors.length > 0 && (
            <ul className="list-disc rounded-lg border border-red-200 bg-red-50 py-2 pl-7 pr-3">
              {errors.map((e) => <li key={e} className="text-[13px] text-red-800">{e}</li>)}
            </ul>
          )}
          <div className="space-y-3">
            <div><label htmlFor="g-name" className={LABEL}>Full name</label><Input id="g-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={FIELD} /></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div><label htmlFor="g-phone" className={LABEL}>Phone number</label><Input id="g-phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+44 7700 900123" className={FIELD} /></div>
              <div><label htmlFor="g-email" className={LABEL}>Email (optional)</label><Input id="g-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={FIELD} /></div>
            </div>
            <div className="grid gap-3 sm:grid-cols-[1fr_90px]">
              <div>
                <label className={LABEL}>Retreat</label>
                <Select value={form.retreat} onValueChange={(v) => setForm({ ...form, retreat: v })}>
                  <SelectTrigger className={FIELD}><SelectValue /></SelectTrigger>
                  <SelectContent>{RETREATS.map((r) => <SelectItem key={r} value={r} className="text-sm">{r}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div><label htmlFor="g-count" className={LABEL}>People</label><Input id="g-count" type="number" min="1" value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} className={FIELD} /></div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div><label htmlFor="g-arrive" className={LABEL}>Arrives</label><Input id="g-arrive" type="date" value={form.arrive} onChange={(e) => setForm({ ...form, arrive: e.target.value })} className={FIELD} /></div>
              <div><label htmlFor="g-leave" className={LABEL}>Leaves</label><Input id="g-leave" type="date" value={form.leave} onChange={(e) => setForm({ ...form, leave: e.target.value })} className={FIELD} /></div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button className={cn("h-9 rounded-lg text-sm", GREEN_BUTTON)} onClick={addGuest}>Add guest</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
