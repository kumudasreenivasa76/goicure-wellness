import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Copy, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { downloadCsv, money } from "@/lib/download";
import { safeUrl } from "@/lib/miniSite";
import { CARD, FIELD, GREEN_BUTTON, HEADING, LABEL, RETREATS, copyText } from "./shared";

type Platform = "instagram" | "google";

interface AdRecord {
  id: string;
  name: string;
  platform: string;
  spend: number;
  clicks: number;
  bookings: number;
  income: number;
}

const ADS_KEY = "goiretreat-ads-log";
const PLATFORMS = ["Instagram", "Facebook", "Google", "Other"];

const SAMPLE_ADS: AdRecord[] = [
  { id: "a1", name: "Bali January, photo ad", platform: "Instagram", spend: 180, clicks: 412, bookings: 2, income: 4900 },
  { id: "a2", name: "Detox retreat search ad", platform: "Google", spend: 240, clicks: 198, bookings: 1, income: 1890 },
  { id: "a3", name: "Meditation camp video", platform: "Facebook", spend: 120, clicks: 260, bookings: 0, income: 0 },
];

const loadAds = (): AdRecord[] => {
  try {
    const saved = JSON.parse(localStorage.getItem(ADS_KEY) ?? "null");
    return Array.isArray(saved) ? saved : SAMPLE_ADS;
  } catch {
    return SAMPLE_ADS;
  }
};

const number = (value: string) => Math.max(Number(value) || 0, 0);
const slug = (value: string) => value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const CHECKLIST = [
  "Your retreat page has at least five good photos and a clear price.",
  "The dates you are advertising still have places.",
  "You have a tracking link (below), so you can see which ad brought the booking.",
  "You have set a total budget you are happy to lose if it doesn't work.",
  "You will check results after 5 to 7 days, not every hour.",
];

/** Tools for running paid ads elsewhere: wording, tracking links, budget and results. */
export function AdsTools() {
  // Ad wording
  const [platform, setPlatform] = useState<Platform>("instagram");
  const [retreat, setRetreat] = useState(RETREATS[0]);
  const [place, setPlace] = useState("Ubud, Bali");
  const [dates, setDates] = useState("12 to 19 January");
  const [hook, setHook] = useState("Four places left");

  // Tracking link
  const [pageUrl, setPageUrl] = useState("");
  const [source, setSource] = useState("instagram");
  const [adName, setAdName] = useState("january-bali");

  // Budget
  const [daily, setDaily] = useState("15");
  const [days, setDays] = useState("14");
  const [costPerClick, setCostPerClick] = useState("0.60");
  const [bookingRate, setBookingRate] = useState("0.5");
  const [bookingValue, setBookingValue] = useState("2100");

  // Results log
  const [ads, setAds] = useState<AdRecord[]>(loadAds);
  const [checked, setChecked] = useState<number[]>([]);
  useEffect(() => { localStorage.setItem(ADS_KEY, JSON.stringify(ads)); }, [ads]);

  const copy = async (text: string, what: string) => {
    if (await copyText(text)) toast.success(`${what} copied`); else toast.error("Couldn't copy. Select the text and copy it yourself.");
  };

  const variants: { label: string; text: string; limit?: number }[] = platform === "google"
    ? [
        { label: "Headline 1", text: `${retreat}`, limit: 30 },
        { label: "Headline 2", text: place ? `Retreat in ${place}` : "Small-group retreat", limit: 30 },
        { label: "Headline 3", text: hook || "Book your place", limit: 30 },
        { label: "Description", text: `${dates ? `${dates}. ` : ""}Small group, all levels welcome. See what's included and book online.`, limit: 90 },
      ]
    : [
        { label: "Short caption", text: `${retreat}${place ? ` in ${place}` : ""}${dates ? `, ${dates}` : ""}. ${hook ? `${hook}. ` : ""}Link in bio to book.` },
        { label: "Longer caption", text: `Thinking about a proper break?\n\n${retreat}${place ? `, ${place}` : ""}${dates ? `\n${dates}` : ""}\n\nA small group, good food and time to rest.${hook ? ` ${hook}.` : ""}\n\nSee the full week and book through the link in our bio.` },
        { label: "Story text", text: `${hook || "New dates"}\n${retreat}${dates ? `\n${dates}` : ""}\nTap to book` },
        { label: "Hashtags", text: `#retreat #wellnessretreat ${place ? `#${slug(place.split(",")[0]).replace(/-/g, "")} ` : ""}#${slug(retreat).replace(/-/g, "")} #yogaretreat #slowtravel` },
      ];

  const base = safeUrl(pageUrl);
  const trackingLink = (() => {
    if (!base || base.startsWith("/")) return "";
    try {
      const url = new URL(base);
      url.searchParams.set("utm_source", slug(source) || "ad");
      url.searchParams.set("utm_medium", "paid");
      url.searchParams.set("utm_campaign", slug(adName) || "campaign");
      return url.toString();
    } catch {
      return "";
    }
  })();

  const total = number(daily) * number(days);
  const clicks = number(costPerClick) > 0 ? Math.round(total / number(costPerClick)) : 0;
  const expectedBookings = clicks * (number(bookingRate) / 100);
  const expectedIncome = expectedBookings * number(bookingValue);
  const breakEven = number(bookingValue) > 0 ? Math.ceil(total / number(bookingValue)) : 0;

  const setAd = (id: string, changes: Partial<AdRecord>) => setAds((prev) => prev.map((a) => (a.id === id ? { ...a, ...changes } : a)));
  const addAd = () => setAds((prev) => [...prev, { id: `a${Date.now()}`, name: "", platform: "Instagram", spend: 0, clicks: 0, bookings: 0, income: 0 }]);

  const verdict = (ad: AdRecord) => {
    if (ad.spend <= 0) return { text: "Add what you spent", className: "bg-neutral-100 text-neutral-600" };
    if (ad.income >= ad.spend * 3) return { text: "Worth it. Keep it running", className: "bg-[#E8F1ED] text-[#174D3A]" };
    if (ad.income > ad.spend) return { text: "Paying for itself", className: "bg-[#E8F1ED] text-[#174D3A]" };
    if (ad.clicks < 100) return { text: "Too early to tell", className: "bg-neutral-100 text-neutral-700" };
    return { text: "Losing money. Pause or change it", className: "bg-amber-50 text-amber-800" };
  };

  const totals = ads.reduce((sum, a) => ({ spend: sum.spend + a.spend, income: sum.income + a.income, bookings: sum.bookings + a.bookings }), { spend: 0, income: 0, bookings: 0 });

  const exportAds = () => {
    if (!ads.length) { toast.error("There are no ads to download"); return; }
    downloadCsv("ads.csv", ["Ad", "Where", "Spent", "Clicks", "Bookings", "Income", "Cost per click", "Cost per booking"],
      ads.map((a) => [a.name, a.platform, a.spend, a.clicks, a.bookings, a.income, a.clicks ? (a.spend / a.clicks).toFixed(2) : "", a.bookings ? Math.round(a.spend / a.bookings) : ""]));
    toast.success("Saved ads.csv");
  };

  const cellInput = "h-9 rounded-lg text-sm";

  return (
    <>
      <div className="rounded-xl border border-neutral-200 bg-white px-4 py-3">
        <p className="text-sm text-neutral-700">
          Ads are bought on Instagram, Facebook or Google, not here. These tools help you write the ad, see which ad brings bookings, and decide whether it is worth the money.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Ad wording */}
        <section className={cn(CARD, "p-5")}>
          <h2 className={HEADING}>1. Write the ad</h2>
          <p className="text-[13px] text-neutral-500">Fill in the basics and copy the wording into your ad.</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={LABEL}>Where will it run?</label>
              <Select value={platform} onValueChange={(v) => setPlatform(v as Platform)}>
                <SelectTrigger className={FIELD}><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="instagram" className="text-sm">Instagram or Facebook</SelectItem>
                  <SelectItem value="google" className="text-sm">Google search</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className={LABEL}>Retreat</label>
              <Select value={retreat} onValueChange={setRetreat}>
                <SelectTrigger className={FIELD}><SelectValue /></SelectTrigger>
                <SelectContent>{RETREATS.map((r) => <SelectItem key={r} value={r} className="text-sm">{r}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div><label htmlFor="ad-place" className={LABEL}>Place</label><Input id="ad-place" value={place} onChange={(e) => setPlace(e.target.value)} className={FIELD} /></div>
            <div><label htmlFor="ad-dates" className={LABEL}>Dates</label><Input id="ad-dates" value={dates} onChange={(e) => setDates(e.target.value)} className={FIELD} /></div>
            <div className="sm:col-span-2"><label htmlFor="ad-hook" className={LABEL}>One reason to act now (optional)</label><Input id="ad-hook" value={hook} onChange={(e) => setHook(e.target.value)} placeholder="e.g. Four places left" className={FIELD} /></div>
          </div>
          <ul className="mt-4 space-y-2">
            {variants.map((v) => {
              const over = v.limit !== undefined && v.text.length > v.limit;
              return (
                <li key={v.label} className="rounded-lg border border-neutral-200 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-neutral-500">
                      {v.label}{v.limit !== undefined && <span className={cn("ml-1.5 text-xs", over ? "text-red-700" : "text-neutral-400")}>{v.text.length}/{v.limit} characters{over && ", too long for Google"}</span>}
                    </p>
                    <button type="button" onClick={() => copy(v.text, v.label)} className="flex items-center gap-1 text-xs font-medium text-[#174D3A]"><Copy className="h-3.5 w-3.5" /> Copy</button>
                  </div>
                  <p className="mt-1 whitespace-pre-line text-sm text-neutral-900">{v.text}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="space-y-5">
          {/* Tracking link */}
          <section className={cn(CARD, "p-5")}>
            <h2 className={HEADING}>2. Make a tracking link</h2>
            <p className="text-[13px] text-neutral-500">Use this link in the ad instead of your normal one. It lets you see which ad each visitor and booking came from.</p>
            <div className="mt-3 space-y-3">
              <div><label htmlFor="t-url" className={LABEL}>Your retreat page or mini site link</label><Input id="t-url" value={pageUrl} onChange={(e) => setPageUrl(e.target.value)} placeholder="https://" className={FIELD} /></div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div><label htmlFor="t-source" className={LABEL}>Where the ad runs</label><Input id="t-source" value={source} onChange={(e) => setSource(e.target.value)} className={FIELD} /></div>
                <div><label htmlFor="t-name" className={LABEL}>A name for this ad</label><Input id="t-name" value={adName} onChange={(e) => setAdName(e.target.value)} className={FIELD} /></div>
              </div>
            </div>
            {trackingLink ? (
              <div className="mt-3 rounded-lg bg-neutral-50 p-3">
                <p className="break-all text-[13px] text-neutral-800">{trackingLink}</p>
                <Button variant="outline" className="mt-2 h-8 rounded-lg bg-white text-[13px]" onClick={() => copy(trackingLink, "Link")}><Copy className="mr-1.5 h-3.5 w-3.5" /> Copy link</Button>
              </div>
            ) : (
              <p className="mt-3 text-[13px] text-neutral-500">Paste your page link above (starting with https://) and the tracking link appears here.</p>
            )}
          </section>

          {/* Budget */}
          <section className={cn(CARD, "p-5")}>
            <h2 className={HEADING}>3. Plan the budget</h2>
            <p className="text-[13px] text-neutral-500">A rough guide to what the money might bring back. Real results vary.</p>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div><label htmlFor="bd-daily" className={LABEL}>Spend per day ($)</label><Input id="bd-daily" type="number" min="0" value={daily} onChange={(e) => setDaily(e.target.value)} className={FIELD} /></div>
              <div><label htmlFor="bd-days" className={LABEL}>Number of days</label><Input id="bd-days" type="number" min="1" value={days} onChange={(e) => setDays(e.target.value)} className={FIELD} /></div>
              <div><label htmlFor="bd-cpc" className={LABEL}>Cost per click ($)</label><Input id="bd-cpc" type="number" min="0" step="0.05" value={costPerClick} onChange={(e) => setCostPerClick(e.target.value)} className={FIELD} /></div>
              <div><label htmlFor="bd-rate" className={LABEL}>Booking rate (%)</label><Input id="bd-rate" type="number" min="0" step="0.1" value={bookingRate} onChange={(e) => setBookingRate(e.target.value)} className={FIELD} /></div>
              <div><label htmlFor="bd-value" className={LABEL}>Typical booking ($)</label><Input id="bd-value" type="number" min="0" value={bookingValue} onChange={(e) => setBookingValue(e.target.value)} className={FIELD} /></div>
            </div>
            <dl className="mt-4 divide-y divide-neutral-100 rounded-lg border border-neutral-200 text-sm">
              <div className="flex justify-between px-4 py-2.5"><dt className="text-neutral-600">Total you'd spend</dt><dd className="text-neutral-900">{money(total)}</dd></div>
              <div className="flex justify-between px-4 py-2.5"><dt className="text-neutral-600">Visitors it should bring</dt><dd className="text-neutral-900">about {clicks.toLocaleString("en-US")}</dd></div>
              <div className="flex justify-between px-4 py-2.5"><dt className="text-neutral-600">Bookings to expect</dt><dd className="text-neutral-900">about {expectedBookings.toFixed(1)}</dd></div>
              <div className="flex justify-between bg-neutral-50 px-4 py-2.5"><dt className="font-medium text-neutral-900">Income to expect</dt><dd className="font-medium text-neutral-900">about {money(expectedIncome)}</dd></div>
            </dl>
            <p className="mt-2 text-[13px] text-neutral-600">
              {breakEven > 0 ? `You need ${breakEven} ${breakEven === 1 ? "booking" : "bookings"} to cover the spend. ` : ""}
              Your booking rate is on the Analytics page; the cost per click is shown by Instagram or Google once the ad is running.
            </p>
          </section>
        </div>
      </div>

      {/* Results */}
      <section className={CARD}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-5 py-4">
          <div>
            <h2 className={HEADING}>4. Keep track of your ads</h2>
            <p className="text-[13px] text-neutral-500">
              Type in what each ad cost and what it brought. So far: {money(totals.spend)} spent, {totals.bookings} bookings, {money(totals.income)} income.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={exportAds}>Download</Button>
            <Button className={cn("h-9 rounded-lg text-sm", GREEN_BUTTON)} onClick={addAd}><Plus className="mr-1.5 h-4 w-4" /> Add an ad</Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px]">
            <thead className="border-b border-neutral-200 bg-neutral-50">
              <tr>
                {["Ad", "Where", "Spent ($)", "Clicks", "Bookings", "Income ($)", "Per click", "Per booking", "In short", ""].map((h) => (
                  <th key={h} className="px-3 py-2.5 text-left text-xs font-medium text-neutral-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {ads.map((ad) => {
                const v = verdict(ad);
                const numberCell = (key: "spend" | "clicks" | "bookings" | "income", label: string) => (
                  <td className="px-3 py-2"><Input type="number" min="0" value={ad[key]} aria-label={label} onChange={(e) => setAd(ad.id, { [key]: number(e.target.value) })} className={cn(cellInput, "w-24")} /></td>
                );
                return (
                  <tr key={ad.id}>
                    <td className="px-3 py-2"><Input value={ad.name} aria-label="Ad name" placeholder="Name of the ad" onChange={(e) => setAd(ad.id, { name: e.target.value })} className={cn(cellInput, "min-w-[180px]")} /></td>
                    <td className="px-3 py-2">
                      <Select value={ad.platform} onValueChange={(value) => setAd(ad.id, { platform: value })}>
                        <SelectTrigger className={cn(cellInput, "w-[130px]")}><SelectValue /></SelectTrigger>
                        <SelectContent>{PLATFORMS.map((p) => <SelectItem key={p} value={p} className="text-sm">{p}</SelectItem>)}</SelectContent>
                      </Select>
                    </td>
                    {numberCell("spend", "Spent")}{numberCell("clicks", "Clicks")}{numberCell("bookings", "Bookings")}{numberCell("income", "Income")}
                    <td className="px-3 py-2 text-sm text-neutral-800">{ad.clicks ? `$${(ad.spend / ad.clicks).toFixed(2)}` : "–"}</td>
                    <td className="px-3 py-2 text-sm text-neutral-800">{ad.bookings ? money(ad.spend / ad.bookings) : "–"}</td>
                    <td className="px-3 py-2"><span className={cn("inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium", v.className)}>{v.text}</span></td>
                    <td className="px-3 py-2"><button type="button" aria-label="Remove this ad" onClick={() => setAds((prev) => prev.filter((a) => a.id !== ad.id))} className="rounded-lg p-2 text-neutral-400 hover:bg-red-50 hover:text-red-700"><Trash2 className="h-4 w-4" /></button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {ads.length === 0 && <p className="px-5 py-12 text-center text-sm text-neutral-600">No ads yet. Add one when you start spending.</p>}
      </section>

      <section className={cn(CARD, "p-5")}>
        <h2 className={HEADING}>Before you spend money</h2>
        <ul className="mt-3 space-y-2">
          {CHECKLIST.map((item, index) => (
            <li key={item}>
              <label className="flex cursor-pointer items-start gap-2.5 text-sm text-neutral-800">
                <input type="checkbox" checked={checked.includes(index)} onChange={() => setChecked((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))} className="mt-0.5 h-4 w-4 accent-[#174D3A]" />
                <span className={cn("text-sm", checked.includes(index) && "text-neutral-500 line-through")}>{item}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
