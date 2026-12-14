import { useEffect, useRef, useState } from "react";
import { ExternalLink, Loader2, MapPin, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface AddressValue {
  street: string;
  city: string;
  country: string;
  postalCode: string;
}

interface Suggestion {
  key: string;
  title: string;
  detail: string;
  value: AddressValue;
}

interface Props {
  value: AddressValue;
  onChange: (value: AddressValue) => void;
}

const LABEL = "text-[13px] font-medium text-neutral-700";

// Address search uses Photon (OpenStreetMap data, no key needed). What the
// partner types in the search box is sent to that service to find matches.
const SEARCH_URL = "https://photon.komoot.io/api/";

const toSuggestion = (feature: any, index: number): Suggestion | null => {
  const p = feature?.properties;
  if (!p) return null;
  const isPlace = ["city", "town", "village", "locality", "district"].includes(p.type);
  const street = [p.housenumber, p.street].filter(Boolean).join(" ") || (isPlace ? "" : p.name || "");
  const city = p.city || (isPlace ? p.name : "") || p.county || "";
  const title = [!isPlace && p.name && p.name !== p.street ? p.name : "", street].filter(Boolean).join(", ") || city || p.name;
  if (!title) return null;
  return {
    key: `${p.osm_id ?? index}-${index}`,
    title,
    detail: [city !== title ? city : "", p.state, p.postcode, p.country].filter(Boolean).join(", "),
    value: { street: street || p.name || "", city, country: p.country || "", postalCode: p.postcode || "" },
  };
};

/** Business address: search to fill it in, edit any part by hand, and check it on Google Maps. */
export function AddressLookup({ value, onChange }: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [failed, setFailed] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const text = query.trim();
    if (text.length < 3) {
      setResults([]);
      setSearching(false);
      return;
    }
    const controller = new AbortController();
    setSearching(true);
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(`${SEARCH_URL}?q=${encodeURIComponent(text)}&limit=5&lang=en`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(String(response.status));
        const data = await response.json();
        setResults((data.features || []).map(toSuggestion).filter(Boolean) as Suggestion[]);
        setFailed(false);
        setOpen(true);
      } catch (error) {
        if ((error as Error).name === "AbortError") return;
        setResults([]);
        setFailed(true);
        setOpen(true);
      } finally {
        if (!controller.signal.aborted) setSearching(false);
      }
    }, 350);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const pick = (suggestion: Suggestion) => {
    onChange(suggestion.value);
    setQuery("");
    setResults([]);
    setOpen(false);
  };

  const set = (field: keyof AddressValue, text: string) => onChange({ ...value, [field]: text });

  const fullAddress = [value.street, value.city, value.postalCode, value.country].map((part) => part.trim()).filter(Boolean).join(", ");
  const showMap = value.city.trim().length > 1 && fullAddress.length > 5;
  const mapQuery = encodeURIComponent(fullAddress);

  return (
    <div className="space-y-4">
      <div ref={boxRef} className="relative space-y-1.5">
        <Label htmlFor="address-search" className={LABEL}>Find your address</Label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <Input
            id="address-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => results.length > 0 && setOpen(true)}
            onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
            placeholder="Start typing a street, place or postal code"
            autoComplete="off"
            role="combobox"
            aria-expanded={open}
            aria-controls="address-results"
            className="pl-9 pr-9"
          />
          {searching && <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-neutral-400" />}
        </div>

        {open && query.trim().length >= 3 && !searching && (
          <ul
            id="address-results"
            role="listbox"
            className="absolute left-0 right-0 top-full z-30 mt-1 max-h-64 overflow-y-auto rounded-lg border border-neutral-200 bg-white py-1 shadow-lg"
          >
            {results.map((suggestion) => (
              <li key={suggestion.key} role="option" aria-selected={false}>
                <button
                  type="button"
                  onClick={() => pick(suggestion)}
                  className="flex w-full items-start gap-2.5 px-3 py-2 text-left hover:bg-neutral-100 focus:bg-neutral-100 focus:outline-none"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400" />
                  <span className="min-w-0">
                    <span className="block truncate text-sm text-neutral-900">{suggestion.title}</span>
                    {suggestion.detail && <span className="block truncate text-xs text-neutral-500">{suggestion.detail}</span>}
                  </span>
                </button>
              </li>
            ))}
            {results.length === 0 && (
              <li className="px-3 py-2 text-sm text-neutral-500">
                {failed ? "Address search isn't available right now. Type the address below." : "No matches. Type the address below."}
              </li>
            )}
          </ul>
        )}
        <p className="text-xs text-neutral-500">Pick a match to fill in the fields below. You can still edit them.</p>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="address-street" className={LABEL}>Street address</Label>
        <Input id="address-street" value={value.street} onChange={(e) => set("street", e.target.value)} autoComplete="street-address" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="space-y-1.5">
          <Label htmlFor="address-city" className={LABEL}>City</Label>
          <Input id="address-city" value={value.city} onChange={(e) => set("city", e.target.value)} autoComplete="address-level2" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="address-country" className={LABEL}>Country</Label>
          <Input id="address-country" value={value.country} onChange={(e) => set("country", e.target.value)} autoComplete="country-name" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="address-postal" className={LABEL}>Postal code</Label>
          <Input id="address-postal" value={value.postalCode} onChange={(e) => set("postalCode", e.target.value)} autoComplete="postal-code" />
        </div>
      </div>

      {showMap && (
        <div className="overflow-hidden rounded-lg border border-neutral-200">
          <iframe
            title="Business address on Google Maps"
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            className="block h-56 w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <div className="flex items-center justify-between gap-3 border-t border-neutral-200 bg-white px-3 py-2">
            <span className="min-w-0 truncate text-xs text-neutral-600">{fullAddress}</span>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#174D3A] hover:underline"
            >
              Open in Google Maps
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
