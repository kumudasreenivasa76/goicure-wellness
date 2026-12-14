import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { DIAL_CODES, dialCode } from "@/lib/dialCodes";

interface PhoneFieldProps {
  country: string;
  number: string;
  onCountryChange: (iso: string) => void;
  onNumberChange: (number: string) => void;
  label: string;
  placeholder?: string;
}

/** Phone input with a country picker that shows the country and its dialling code. */
export function PhoneField({ country, number, onCountryChange, onNumberChange, label, placeholder = "Phone number" }: PhoneFieldProps) {
  const selected = DIAL_CODES.find((c) => c.iso === country);

  return (
    <div className="flex gap-2">
      <Select value={country} onValueChange={onCountryChange}>
        <SelectTrigger aria-label={`${label} country`} className="w-[96px] shrink-0 gap-1 px-3">
          <span title={selected?.name}>
            <span className="inline-flex items-baseline gap-1.5 !text-sm">
              <span className="!text-xs font-medium text-neutral-500">{selected?.iso ?? ""}</span>
              <span className="!text-sm tabular-nums text-neutral-900">{dialCode(country)}</span>
            </span>
          </span>
        </SelectTrigger>
        <SelectContent className="max-h-64 w-[250px] rounded-lg border border-neutral-200 bg-white">
          {DIAL_CODES.map((c) => (
            <SelectItem key={c.iso} value={c.iso} className="rounded-md text-sm">
              <span className="flex w-[196px] items-center justify-between gap-3">
                <span className="truncate">{c.name}</span>
                <span className="shrink-0 tabular-nums text-neutral-500">{c.dial}</span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Input
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        aria-label={`${label} number`}
        value={number}
        onChange={(e) => onNumberChange(e.target.value.replace(/[^0-9 ()-]/g, ""))}
        placeholder={placeholder}
        className="flex-1"
      />
    </div>
  );
}
