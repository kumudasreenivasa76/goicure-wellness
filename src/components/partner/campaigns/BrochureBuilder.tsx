import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Mail, MapPin, MessageCircle, Phone, Printer, Share2, Upload } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { MINI_SITE_COLORS, safeUrl } from "@/lib/miniSite";
import { shrinkImage } from "@/lib/localFile";
import { BUSINESS_NAME, CARD, FIELD, HEADING, LABEL, GREEN_BUTTON, copyText } from "./shared";
import { BrochureUpload } from "./BrochureUpload";
import { SendToGuest } from "./SendToGuest";

interface Brochure {
  business: string;
  retreat: string;
  headline: string;
  intro: string;
  dates: string;
  price: string;
  location: string;
  included: string;
  schedule: string;
  phone: string;
  email: string;
  link: string;
  photo: string;
  color: string;
  design: "classic" | "minimal" | "bold";
}

const DESIGNS: { id: Brochure["design"]; name: string; note: string }[] = [
  { id: "classic", name: "Classic", note: "Colour band at the top" },
  { id: "minimal", name: "Minimal", note: "White, with a thin colour line" },
  { id: "bold", name: "Bold", note: "Colour band and colour details box" },
];

const STORAGE_KEY = "goiretreat-brochure";

const starter = (): Brochure => ({
  business: BUSINESS_NAME,
  retreat: "Bali Yoga Retreat",
  headline: "Seven days of yoga, rest and good food in Ubud",
  intro: "A small-group week for all levels. Two classes a day, plenty of free time, and a quiet room to come back to.",
  dates: "12 to 19 January 2027",
  price: "From $1,225 per person",
  location: "Ubud, Bali",
  included: "7 nights in a private or twin room\nThree vegetarian meals a day\nTwo yoga classes daily\nAirport pickup from Denpasar\nOne massage",
  schedule: "7:00 Morning yoga\n9:00 Breakfast\n10:30 Free time, pool or excursions\n17:00 Evening class\n19:00 Dinner",
  phone: "",
  email: "",
  link: "",
  photo: "",
  color: "#174D3A",
  design: "classic",
});

const load = (): Brochure => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...starter(), ...JSON.parse(saved) } : starter();
  } catch {
    return starter();
  }
};

const lines = (text: string) => text.split("\n").map((line) => line.trim()).filter(Boolean);

/** Make a brochure here, or upload one you already have. */
export function BrochureBuilder() {
  const [mode, setMode] = useState<"make" | "upload">("make");
  return (
    <div className="space-y-5">
      <div className="inline-flex rounded-lg border border-neutral-200 bg-white p-1">
        {([["make", "Make one here"], ["upload", "Upload my own"]] as const).map(([id, label]) => (
          <button key={id} type="button" onClick={() => setMode(id)} aria-pressed={mode === id}
            className={cn("rounded-md px-3 py-1.5 text-sm font-medium transition-colors", mode === id ? "bg-[#174D3A] text-white" : "text-neutral-600 hover:text-neutral-900")}>
            {label}
          </button>
        ))}
      </div>
      {mode === "make" ? <BrochureMaker /> : <BrochureUpload />}
    </div>
  );
}

/** A one-page brochure for a retreat that can be printed, saved as a PDF or shared as text. */
function BrochureMaker() {
  const photoPicker = useRef<HTMLInputElement>(null);
  const [b, setB] = useState<Brochure>(load);
  const set = (key: keyof Brochure, value: string) => setB((prev) => ({ ...prev, [key]: value }));

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(b)); } catch { /* not saved this time */ }
  }, [b]);

  const color = /^#[0-9a-f]{6}$/i.test(b.color) ? b.color : "#174D3A";
  const minimal = b.design === "minimal";
  const uploadedPhoto = b.photo.startsWith("data:image/");
  const photo = uploadedPhoto ? b.photo : safeUrl(b.photo);

  const pickPhoto = async (picked: File | undefined) => {
    if (!picked) return;
    if (!picked.type.startsWith("image/")) return void toast.error("Choose a picture file, such as a JPG or PNG.");
    if (picked.size > 15 * 1024 * 1024) return void toast.error("That photo is over 15 MB. Choose a smaller one.");
    try {
      set("photo", await shrinkImage(picked));
      toast.success("Photo added");
    } catch {
      toast.error("Couldn't read that photo. Try a JPG or PNG.");
    }
  };

  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";
  const shareIt = async () => {
    try { await navigator.share({ title: b.retreat, text: asText }); } catch { /* closed without sharing */ }
  };
  const link = safeUrl(b.link);

  const asText = [
    b.retreat.toUpperCase(), b.headline, "", b.intro, "",
    b.dates && `Dates: ${b.dates}`, b.price && `Price: ${b.price}`, b.location && `Where: ${b.location}`,
    lines(b.included).length ? "\nWhat's included:" : "", ...lines(b.included).map((l) => `- ${l}`),
    lines(b.schedule).length ? "\nA typical day:" : "", ...lines(b.schedule).map((l) => `- ${l}`),
    "", link && `Book: ${link}`, b.phone && `Call or WhatsApp: ${b.phone}`, b.email && `Email: ${b.email}`, "", b.business,
  ].filter((l): l is string => typeof l === "string").join("\n").replace(/\n{3,}/g, "\n\n").trim();

  const print = () => {
    // Only the brochure is printed; see .brochure-print in index.css.
    document.body.classList.add("printing-brochure");
    const done = () => { document.body.classList.remove("printing-brochure"); window.removeEventListener("afterprint", done); };
    window.addEventListener("afterprint", done);
    window.print();
  };

  const copy = async () => {
    if (await copyText(asText)) toast.success("Brochure text copied"); else toast.error("Couldn't copy. Select the text and copy it yourself.");
  };

  const reset = () => { setB(starter()); toast.success("Back to the example brochure"); };

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
      <section className={cn(CARD, "space-y-3 p-5")}>
        <div>
          <h2 className={HEADING}>Brochure details</h2>
          <p className="text-[13px] text-neutral-500">The preview updates as you type. It's saved on this device.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div><label htmlFor="b-retreat" className={LABEL}>Retreat name</label><Input id="b-retreat" value={b.retreat} onChange={(e) => set("retreat", e.target.value)} className={FIELD} /></div>
          <div><label htmlFor="b-business" className={LABEL}>Your business name</label><Input id="b-business" value={b.business} onChange={(e) => set("business", e.target.value)} className={FIELD} /></div>
        </div>
        <div><label htmlFor="b-headline" className={LABEL}>Headline</label><Input id="b-headline" value={b.headline} maxLength={90} onChange={(e) => set("headline", e.target.value)} className={FIELD} /></div>
        <div><label htmlFor="b-intro" className={LABEL}>Short description</label><Textarea id="b-intro" value={b.intro} maxLength={400} onChange={(e) => set("intro", e.target.value)} className="mt-1.5 min-h-[70px] rounded-lg text-sm" /></div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div><label htmlFor="b-dates" className={LABEL}>Dates</label><Input id="b-dates" value={b.dates} onChange={(e) => set("dates", e.target.value)} className={FIELD} /></div>
          <div><label htmlFor="b-price" className={LABEL}>Price</label><Input id="b-price" value={b.price} onChange={(e) => set("price", e.target.value)} className={FIELD} /></div>
        </div>
        <div><label htmlFor="b-location" className={LABEL}>Location</label><Input id="b-location" value={b.location} onChange={(e) => set("location", e.target.value)} className={FIELD} /></div>
        <div><label htmlFor="b-included" className={LABEL}>What's included (one per line)</label><Textarea id="b-included" value={b.included} onChange={(e) => set("included", e.target.value)} className="mt-1.5 min-h-[110px] rounded-lg text-sm" /></div>
        <div><label htmlFor="b-schedule" className={LABEL}>A typical day (one per line, optional)</label><Textarea id="b-schedule" value={b.schedule} onChange={(e) => set("schedule", e.target.value)} className="mt-1.5 min-h-[100px] rounded-lg text-sm" /></div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div><label htmlFor="b-phone" className={LABEL}>Phone or WhatsApp number</label><Input id="b-phone" type="tel" value={b.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+91 98765 43210" className={FIELD} /></div>
          <div><label htmlFor="b-email" className={LABEL}>Email</label><Input id="b-email" type="email" value={b.email} onChange={(e) => set("email", e.target.value)} className={FIELD} /></div>
        </div>
        <div><label htmlFor="b-link" className={LABEL}>Booking link</label><Input id="b-link" value={b.link} onChange={(e) => set("link", e.target.value)} placeholder="https://" className={FIELD} /></div>
        <div>
          <p className={LABEL}>Photo (optional)</p>
          <input ref={photoPicker} type="file" accept="image/*" className="hidden" onChange={(e) => { pickPhoto(e.target.files?.[0]); e.target.value = ""; }} />
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            {photo && <img src={photo} alt="" className="h-10 w-14 rounded-md object-cover" />}
            <Button type="button" variant="outline" className="h-9 rounded-lg bg-white text-sm" onClick={() => photoPicker.current?.click()}><Upload className="mr-1.5 h-4 w-4" /> {photo ? "Change photo" : "Upload a photo"}</Button>
            {b.photo && <button type="button" onClick={() => set("photo", "")} className="text-[13px] font-medium text-neutral-600 underline underline-offset-2">Remove</button>}
          </div>
          {!uploadedPhoto && <Input id="b-photo" aria-label="Photo web address" value={b.photo} onChange={(e) => set("photo", e.target.value)} placeholder="Or paste a photo's web address: https://" className={FIELD} />}
        </div>
        <div>
          <p className={LABEL}>Colour</p>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {MINI_SITE_COLORS.map((c) => (
              <button key={c.value} type="button" onClick={() => set("color", c.value)} aria-label={c.name} title={c.name} aria-pressed={color === c.value}
                className={cn("h-8 w-8 rounded-full ring-offset-2 transition", color === c.value ? "ring-2 ring-neutral-900" : "hover:ring-2 hover:ring-neutral-300")} style={{ background: c.value }} />
            ))}
          </div>
        </div>
        <div>
          <p className={LABEL}>Design</p>
          <div className="mt-1.5 grid grid-cols-3 gap-2">
            {DESIGNS.map((d) => (
              <button key={d.id} type="button" onClick={() => setB((prev) => ({ ...prev, design: d.id }))} aria-pressed={b.design === d.id}
                className={cn("rounded-lg border px-2.5 py-2 text-left transition-colors", b.design === d.id ? "border-[#174D3A] bg-[#F3F8F5]" : "border-neutral-200 hover:border-neutral-300")}>
                <span className="block text-sm font-medium text-neutral-900">{d.name}</span>
                <span className="block text-xs text-neutral-500">{d.note}</span>
              </button>
            ))}
          </div>
        </div>
        <button type="button" onClick={reset} className="text-[13px] font-medium text-neutral-600 underline underline-offset-2">Start again from the example</button>
      </section>

      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <Button className={cn("h-9 rounded-lg text-sm", GREEN_BUTTON)} onClick={print}><Printer className="mr-1.5 h-4 w-4" /> Print or save as PDF</Button>
          <Button variant="outline" className="h-9 rounded-lg bg-white text-sm" onClick={copy}><Copy className="mr-1.5 h-4 w-4" /> Copy as text</Button>
          <a href={`mailto:?subject=${encodeURIComponent(b.retreat)}&body=${encodeURIComponent(asText)}`} className="flex h-9 items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 text-sm font-medium text-neutral-800 hover:bg-neutral-50"><Mail className="h-4 w-4" /> Email it</a>
          <a href={`https://wa.me/?text=${encodeURIComponent(asText)}`} target="_blank" rel="noreferrer" className="flex h-9 items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 text-sm font-medium text-neutral-800 hover:bg-neutral-50"><MessageCircle className="h-4 w-4" /> Share on WhatsApp</a>
          {canShare && <Button variant="outline" className="h-9 rounded-lg bg-white text-sm" onClick={shareIt}><Share2 className="mr-1.5 h-4 w-4" /> More ways to share</Button>}
        </div>
        <p className="text-xs text-neutral-500">To get a PDF, press "Print or save as PDF" and choose "Save as PDF" as the printer. The other buttons share the brochure as a text message.</p>
        <div className={cn(CARD, "p-4")}><SendToGuest subject={b.retreat} text={asText} /></div>

        <article className="brochure-print mx-auto w-full max-w-[640px] overflow-hidden rounded-xl border border-neutral-200 bg-white">
          <header className={cn("px-8 py-7", minimal ? "border-b-4 bg-white text-neutral-800" : "text-white")} style={minimal ? { borderColor: color } : { background: color }}>
            <p className="text-xs font-medium uppercase tracking-[0.16em] opacity-80">{b.business}</p>
            <h2 className="mt-2 font-outfit text-[28px] font-semibold leading-tight" style={{ color: minimal ? color : "#fff" }}>{b.retreat || "Your retreat"}</h2>
            {b.headline && <p className="mt-1.5 text-[15px] opacity-95">{b.headline}</p>}
          </header>
          {photo && <img src={photo} alt="" className="h-56 w-full object-cover" />}
          <div className="space-y-6 px-8 py-7">
            {b.intro && <p className="text-[15px] leading-relaxed text-neutral-800">{b.intro}</p>}

            <dl className={cn("grid gap-3 rounded-lg p-4 sm:grid-cols-3", b.design === "bold" ? "[&_dd]:!text-white [&_dt]:!text-white/75" : "bg-neutral-50")} style={b.design === "bold" ? { background: color } : undefined}>
              {[["Dates", b.dates], ["Price", b.price], ["Where", b.location]].filter(([, v]) => v).map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs uppercase tracking-wide text-neutral-500">{label}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-neutral-900">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="grid gap-6 sm:grid-cols-2">
              {lines(b.included).length > 0 && (
                <div>
                  <h3 className="font-outfit text-base font-semibold" style={{ color }}>What's included</h3>
                  <ul className="mt-2 space-y-1.5">
                    {lines(b.included).map((l) => (
                      <li key={l} className="flex gap-2 text-sm text-neutral-800"><span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: color }} />{l}</li>
                    ))}
                  </ul>
                </div>
              )}
              {lines(b.schedule).length > 0 && (
                <div>
                  <h3 className="font-outfit text-base font-semibold" style={{ color }}>A typical day</h3>
                  <ul className="mt-2 space-y-1.5">
                    {lines(b.schedule).map((l) => <li key={l} className="text-sm text-neutral-800">{l}</li>)}
                  </ul>
                </div>
              )}
            </div>

            <footer className="border-t border-neutral-200 pt-5">
              <h3 className="font-outfit text-base font-semibold" style={{ color }}>Book or ask a question</h3>
              <div className="mt-2 space-y-1">
                {link && <p className="break-all text-sm font-medium text-neutral-900">{link}</p>}
                {b.phone && <p className="flex items-center gap-2 text-sm text-neutral-800"><Phone className="h-3.5 w-3.5" /> {b.phone}</p>}
                {b.email && <p className="flex items-center gap-2 text-sm text-neutral-800"><Mail className="h-3.5 w-3.5" /> {b.email}</p>}
                {b.location && <p className="flex items-center gap-2 text-sm text-neutral-800"><MapPin className="h-3.5 w-3.5" /> {b.location}</p>}
                {!link && !b.phone && !b.email && <p className="text-sm text-neutral-500">Add your phone number, email or booking link so people can reach you.</p>}
              </div>
            </footer>
          </div>
        </article>
      </div>
    </div>
  );
}
