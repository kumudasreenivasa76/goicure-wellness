import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  AlertCircle, BedDouble, CalendarDays, Check, CheckCircle2, Clock, ImageIcon, Languages,
  Leaf, MapPin, Pencil, Plane, Send, ShieldCheck, Star, TrendingUp, Users, Utensils, Wifi,
} from "lucide-react";
import type { RetreatOnboardingData } from "@/types/retreatOnboarding";

interface StepStatus {
  id: string;
  label: string;
  missing: string[];
}

interface PreviewSectionProps {
  data: RetreatOnboardingData;
  /** Required steps that still have gaps. Empty when the retreat can be submitted. */
  incomplete?: StepStatus[];
  onEdit?: (sectionId: string) => void;
  onSubmit?: () => void;
}

const CANCELLATION: Record<string, string> = {
  free: "Free cancellation",
  flexible: "Flexible cancellation",
  moderate: "Moderate cancellation",
  strict: "Strict cancellation",
  custom: "Custom cancellation terms",
};

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? "" : "s"}`;

/** A titled block of the listing, with a small Edit link back to its step. */
const Block = ({
  title, step, onEdit, children,
}: { title: string; step: string; onEdit?: (id: string) => void; children: React.ReactNode }) => (
  <section className="border-t border-neutral-200 px-6 py-6 sm:px-8">
    <div className="mb-3 flex items-center justify-between gap-4">
      <h3 className="font-outfit text-lg font-semibold tracking-[-0.01em] text-[#0F2F25]">{title}</h3>
      {onEdit && (
        <button
          type="button"
          onClick={() => onEdit(step)}
          className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 hover:text-[#174D3A]"
        >
          <Pencil className="h-3 w-3" />
          <span className="text-xs">Edit</span>
        </button>
      )}
    </div>
    {children}
  </section>
);

const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium text-neutral-700">
    {children}
  </span>
);

const Fact = ({ icon: Icon, label, value }: { icon: typeof Clock; label: string; value: string }) => (
  <div className="flex items-start gap-3">
    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#174D3A]" />
    <div>
      <p className="text-xs text-neutral-500">{label}</p>
      <p className="text-sm font-medium text-neutral-900">{value}</p>
    </div>
  </div>
);

const fullDate = (iso: string) => {
  const date = new Date(`${iso}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? iso
    : date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
};

const addDays = (iso: string, days: number) => {
  const date = new Date(`${iso}T00:00:00`);
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
};

const SELECT =
  "h-11 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-900 focus:border-[#174D3A] focus:outline-none focus:ring-1 focus:ring-[#174D3A]";

/** The box guests book from: date, room, and what they pay now and later. */
const BookingPanel = ({ data, onEdit }: { data: RetreatOnboardingData; onEdit?: (id: string) => void }) => {
  const { basics, rooms, policies } = data;
  const dates = (basics.start_dates ?? []).filter(Boolean).sort();
  const pricedRooms = rooms.filter((room) => room.price > 0);
  const [dateChoice, setDateChoice] = useState("");
  const [roomChoice, setRoomChoice] = useState("");

  const start = dates.includes(dateChoice) ? dateChoice : dates[0] ?? "";
  const room = pricedRooms.find((r) => r.id === roomChoice) ?? pricedRooms[0];
  const end = start ? addDays(start, Math.max(basics.duration_days - 1, 0)) : "";

  const price = room?.price ?? 0;
  const dueNow =
    policies.deposit_type === "percentage"
      ? Math.round((price * policies.deposit_amount) / 100)
      : Math.min(policies.deposit_amount, price);
  const balance = Math.max(price - dueNow, 0);
  const balanceDate = start ? addDays(start, -policies.balance_due_days) : "";
  const money = (value: number) => `$${value.toLocaleString()}`;

  return (
    <aside className="rounded-2xl border border-neutral-200 bg-white p-5 lg:sticky lg:top-4">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">Book this retreat</p>
      {room ? (
        <p className="mt-2 text-sm text-neutral-600">
          <span className="font-outfit text-[28px] font-semibold leading-none text-[#0F2F25]">{money(price)}</span>{" "}
          <span className="text-sm">{room.pricing_type === "per_room" ? "per room" : "per person"}</span>
        </p>
      ) : (
        <p className="mt-2 text-sm text-neutral-500">Price on request</p>
      )}

      <div className="mt-5 space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="preview-date" className="block text-[13px] font-medium text-neutral-700">Dates</label>
          {dates.length > 0 ? (
            <select id="preview-date" value={start} onChange={(e) => setDateChoice(e.target.value)} className={SELECT}>
              {dates.map((date) => (
                <option key={date} value={date}>
                  {fullDate(date)} to {fullDate(addDays(date, Math.max(basics.duration_days - 1, 0)))}
                </option>
              ))}
            </select>
          ) : (
            <button
              type="button"
              onClick={() => onEdit?.("basics")}
              className="flex h-11 w-full items-center justify-between rounded-lg border border-dashed border-neutral-300 px-3 text-sm text-neutral-500 hover:border-[#174D3A] hover:text-[#174D3A]"
            >
              <span className="text-sm">Dates on request</span>
              <span className="text-xs font-medium">Add dates</span>
            </button>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="preview-room" className="block text-[13px] font-medium text-neutral-700">Room</label>
          {pricedRooms.length > 0 ? (
            <select id="preview-room" value={room?.id ?? ""} onChange={(e) => setRoomChoice(e.target.value)} className={SELECT}>
              {pricedRooms.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.room_name} ({money(option.price)})
                </option>
              ))}
            </select>
          ) : (
            <button
              type="button"
              onClick={() => onEdit?.("rooms")}
              className="flex h-11 w-full items-center justify-between rounded-lg border border-dashed border-neutral-300 px-3 text-sm text-neutral-500 hover:border-[#174D3A] hover:text-[#174D3A]"
            >
              <span className="text-sm">No rooms or prices yet</span>
              <span className="text-xs font-medium">Add rooms</span>
            </button>
          )}
        </div>
      </div>

      {room && (
        <dl className="mt-5 space-y-2 border-t border-neutral-200 pt-4 text-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-neutral-600">
              Due today
              <span className="block text-xs text-neutral-500">
                {policies.deposit_type === "percentage" ? `${policies.deposit_amount}% deposit` : "Deposit"}
              </span>
            </dt>
            <dd className="font-semibold tabular-nums text-neutral-900">{money(dueNow)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-neutral-600">
              Balance
              <span className="block text-xs text-neutral-500">
                {balanceDate ? `Due by ${fullDate(balanceDate)}` : `Due ${plural(policies.balance_due_days, "day")} before arrival`}
              </span>
            </dt>
            <dd className="font-semibold tabular-nums text-neutral-900">{money(balance)}</dd>
          </div>
          <div className="flex justify-between gap-3 border-t border-neutral-200 pt-2">
            <dt className="font-semibold text-neutral-900">Total</dt>
            <dd className="font-outfit text-lg font-semibold tabular-nums text-[#0F2F25]">{money(price)}</dd>
          </div>
        </dl>
      )}

      {start && (
        <p className="mt-4 flex items-start gap-2 rounded-lg bg-neutral-50 px-3 py-2.5 text-xs text-neutral-600">
          <CalendarDays className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#174D3A]" />
          <span className="text-xs">
            Arrive {fullDate(start)}, leave {fullDate(end)} ({plural(basics.duration_days, "day")})
          </span>
        </p>
      )}

      <button
        type="button"
        disabled
        title="Guests can book once your retreat is live"
        className="mt-4 h-11 w-full cursor-not-allowed rounded-lg bg-[#174D3A] text-sm font-semibold text-white opacity-60"
      >
        Request to book
      </button>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-neutral-500">
        <ShieldCheck className="h-3.5 w-3.5" />
        <span className="text-xs">{CANCELLATION[policies.cancellation_policy_type] ?? "Cancellation terms apply"}</span>
      </p>
      <p className="mt-2 text-center text-[11px] text-neutral-400">Preview only. The button works once your retreat is live.</p>
    </aside>
  );
};

export const PreviewSection = ({ data, incomplete = [], onEdit, onSubmit }: PreviewSectionProps) => {
  const { basics, badges, media, about, program, team, accommodation, rooms, food, location, policies, addons, trust } = data;

  const isReady = incomplete.length === 0;
  const gallery = [
    ...media.gallery_images,
    ...media.retreat_experience_photos,
    ...media.accommodation_photos,
    ...media.food_dining_photos,
    ...media.location_nature_photos,
  ].filter(Boolean);
  const place = [location.venue_name, location.full_address].filter((part) => part && part.trim()).join(", ");
  const prices = rooms.map((room) => room.price).filter((price) => price > 0);
  const fromPrice = prices.length > 0 ? Math.min(...prices) : null;
  const allBadges = [...badges.trust_quality, ...badges.wellness_focus, ...badges.style_comfort];
  const scheduleDays = program.daily_schedule.filter((day) => day.sessions.length > 0);
  const deposit =
    policies.deposit_type === "percentage" ? `${policies.deposit_amount}% deposit` : `$${policies.deposit_amount} deposit`;

  // Optional parts left empty: suggested, never demanded.
  const suggestions = [
    { id: "media", label: "More photos", show: gallery.length === 0 },
    { id: "program", label: "Daily schedule", show: scheduleDays.length === 0 },
    { id: "team", label: "Your team", show: team.length === 0 },
    { id: "rooms", label: "Rooms and prices", show: rooms.length === 0 },
    { id: "food", label: "Food", show: food.meal_type.length === 0 && food.meals_included.length === 0 },
  ].filter((item) => item.show);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-outfit text-xl font-semibold tracking-[-0.01em] text-[#0F2F25]">Preview</h2>
        <p className="mt-1 text-sm text-neutral-600">This is how guests will see your retreat. Check it, then submit it for review.</p>
      </div>

      {/* Ready or not */}
      {isReady ? (
        <div className="flex items-start gap-3 rounded-xl border border-[#174D3A]/25 bg-[#174D3A]/5 px-5 py-4">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#174D3A]" />
          <div>
            <p className="font-semibold text-[#0F2F25]">Everything required is filled in</p>
            {suggestions.length > 0 && (
              <p className="mt-1 text-sm text-neutral-600">
                Optional, but listings do better with:{" "}
                {suggestions.map((item, i) => (
                  <span key={item.id} className="text-sm">
                    <button
                      type="button"
                      onClick={() => onEdit?.(item.id)}
                      className="text-sm font-medium text-[#174D3A] underline underline-offset-2"
                    >
                      {item.label.toLowerCase()}
                    </button>
                    {i < suggestions.length - 1 ? ", " : "."}
                  </span>
                ))}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-5 py-4">
          <p className="flex items-center gap-2 font-semibold text-red-800">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
            {incomplete.length === 1 ? "One step still needs details" : `${incomplete.length} steps still need details`}
          </p>
          <ul className="mt-3 divide-y divide-red-200/70">
            {incomplete.map((step) => (
              <li key={step.id} className="flex items-center justify-between gap-4 py-2.5">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-red-900">{step.label}</p>
                  <p className="text-sm text-red-700">{step.missing.join(" · ")}</p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onEdit?.(step.id)}
                  className="h-8 shrink-0 rounded-lg border-red-300 bg-white text-xs font-medium text-red-800 hover:bg-red-100 hover:text-red-900"
                >
                  Fill in
                </Button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* The listing, as a guest sees it */}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <article className="min-w-0 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
        {/* Main photo with the title on it */}
        <div className="relative">
          {media.hero_image ? (
            <img src={media.hero_image} alt="" className="h-72 w-full object-cover sm:h-80" />
          ) : (
            <button
              type="button"
              onClick={() => onEdit?.("media")}
              className="flex h-72 w-full flex-col items-center justify-center gap-2 bg-neutral-100 text-neutral-500 hover:bg-neutral-200/70 sm:h-80"
            >
              <ImageIcon className="h-8 w-8" />
              <span className="text-sm font-medium">Add your main photo</span>
            </button>
          )}
          {media.hero_image && <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />}
          <div className={`absolute inset-x-0 bottom-0 px-6 pb-5 sm:px-8 ${media.hero_image ? "text-white" : "pointer-events-none text-neutral-900"}`}>
            {media.hero_image && basics.retreat_types.length > 0 && (
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/85">
                {basics.retreat_types.slice(0, 3).join(" · ")}
              </p>
            )}
            {media.hero_image && (
              <>
                <h2 className="font-outfit text-[28px] font-semibold leading-tight tracking-[-0.02em]">
                  {basics.title || "Your retreat title"}
                </h2>
                {basics.tagline && <p className="mt-1 text-[15px] text-white/90">{basics.tagline}</p>}
              </>
            )}
          </div>
        </div>

        {!media.hero_image && (
          <div className="px-6 pt-6 sm:px-8">
            {basics.retreat_types.length > 0 && (
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#174D3A]">
                {basics.retreat_types.slice(0, 3).join(" · ")}
              </p>
            )}
            <h2 className={`font-outfit text-[28px] font-semibold leading-tight tracking-[-0.02em] ${basics.title ? "text-[#0F2F25]" : "text-neutral-400"}`}>
              {basics.title || "Your retreat title"}
            </h2>
            {basics.tagline && <p className="mt-1 text-[15px] text-neutral-600">{basics.tagline}</p>}
          </div>
        )}

        {/* More photos */}
        {gallery.length > 0 && (
          <div className="grid grid-cols-4 gap-1 border-t border-white bg-white pt-1">
            {gallery.slice(0, 4).map((src, i) => (
              <div key={`${src}-${i}`} className="relative">
                <img src={src} alt="" className="h-24 w-full object-cover sm:h-28" />
                {i === 3 && gallery.length > 4 && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/55 text-sm font-semibold text-white">
                    +{gallery.length - 4} more
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Where, and what it costs */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 sm:px-8">
          <p className={`flex items-center gap-2 text-sm ${place ? "text-neutral-700" : "text-neutral-400"}`}>
            <MapPin className="h-4 w-4 shrink-0 text-[#174D3A]" />
            {place || "Location not added yet"}
          </p>
          <div className="flex items-center gap-4">
            {trust.average_rating > 0 && (
              <span className="flex items-center gap-1 text-sm font-medium text-neutral-900">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                {trust.average_rating.toFixed(1)}
              </span>
            )}
            {fromPrice !== null && (
              <p className="text-sm text-neutral-600">
                From <span className="font-outfit text-xl font-semibold text-[#0F2F25]">${fromPrice.toLocaleString()}</span>
              </p>
            )}
          </div>
        </div>

        {/* Key facts */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-neutral-200 bg-neutral-50 px-6 py-5 sm:grid-cols-4 sm:px-8">
          <Fact
            icon={CalendarDays}
            label="Length"
            value={`${plural(basics.duration_days, "day")}${basics.duration_nights > 0 ? `, ${plural(basics.duration_nights, "night")}` : ""}`}
          />
          <Fact icon={Users} label="Group size" value={`${basics.min_guests} to ${basics.max_guests} guests`} />
          <Fact icon={TrendingUp} label="Level" value={basics.fitness_level || "All levels"} />
          <Fact icon={Languages} label="Languages" value={basics.languages.join(", ") || "Not set"} />
        </div>

        {allBadges.length > 0 && (
          <div className="flex flex-wrap gap-2 border-t border-neutral-200 px-6 py-4 sm:px-8">
            {allBadges.map((badge) => (
              <Chip key={badge}>{badge}</Chip>
            ))}
          </div>
        )}

        <Block title="About this retreat" step="about" onEdit={onEdit}>
          {about.description ? (
            <p className="whitespace-pre-line text-[15px] leading-relaxed text-neutral-700">{about.description}</p>
          ) : (
            <p className="text-sm text-neutral-400">Your description will appear here.</p>
          )}
          {basics.highlights.length > 0 && (
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {basics.highlights.slice(0, 8).map((highlight) => (
                <li key={highlight} className="flex items-start gap-2 text-sm text-neutral-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#174D3A]" />
                  {highlight}
                </li>
              ))}
            </ul>
          )}
          {about.what_youll_learn.length > 0 && (
            <div className="mt-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">What you'll learn</p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {about.what_youll_learn.slice(0, 6).map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-neutral-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#174D3A]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Block>

        <Block title="Who it's for" step="basics" onEdit={onEdit}>
          {basics.ideal_for.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {basics.ideal_for.map((item) => (
                <Chip key={item}>{item}</Chip>
              ))}
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-3">
            <Fact icon={TrendingUp} label="Fitness level" value={basics.fitness_level || "All levels"} />
            <Fact icon={Users} label="Age" value={basics.age_requirement || "Not set"} />
            <Fact icon={MapPin} label="Mobility" value={basics.mobility_level || "Not set"} />
          </div>
          {about.what_guests_take_home.length > 0 && (
            <div className="mt-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">What you take home</p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {about.what_guests_take_home.slice(0, 6).map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-neutral-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#174D3A]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Block>

        {about.program_philosophy && (
          <Block title="Our approach" step="about" onEdit={onEdit}>
            <p className="whitespace-pre-line text-[15px] leading-relaxed text-neutral-700">{about.program_philosophy}</p>
          </Block>
        )}

        {(program.modalities.length > 0 || scheduleDays.length > 0) && (
          <Block title="Program and schedule" step="program" onEdit={onEdit}>
            {program.modalities.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {program.modalities.map((modality) => (
                  <Chip key={modality}>{modality}</Chip>
                ))}
              </div>
            )}
            {scheduleDays.length > 0 && (
              <ol className="mt-4 space-y-4">
                {scheduleDays.map((day) => (
                  <li key={day.day_number}>
                    <p className="text-sm font-semibold text-neutral-900">
                      Day {day.day_number}
                      {day.day_title ? `: ${day.day_title}` : ""}
                    </p>
                    <ul className="mt-1.5 space-y-1">
                      {day.sessions.map((session, i) => (
                        <li key={`${session.session_name}-${i}`} className="flex gap-3 text-sm text-neutral-700">
                          <span className="w-24 shrink-0 text-sm tabular-nums text-neutral-500">
                            {[session.start_time, session.end_time].filter(Boolean).join(" to ") || "Any time"}
                          </span>
                          <span className="text-sm">
                            {session.session_name}
                            {session.is_optional ? " (optional)" : ""}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            )}
          </Block>
        )}

        {team.length > 0 && (
          <Block title="Who you'll be with" step="team" onEdit={onEdit}>
            <ul className="grid gap-4 sm:grid-cols-2">
              {team.map((member) => (
                <li key={member.id} className="flex items-start gap-3">
                  {member.profile_photo ? (
                    <img src={member.profile_photo} alt="" className="h-12 w-12 shrink-0 rounded-full object-cover" />
                  ) : (
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#174D3A]/10 text-sm font-semibold text-[#174D3A]">
                      {member.full_name.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]?.toUpperCase()).join("")}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-neutral-900">{member.full_name}</p>
                    <p className="text-xs text-neutral-500">{member.role}</p>
                    {member.short_bio && <p className="mt-1 line-clamp-2 text-sm text-neutral-600">{member.short_bio}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </Block>
        )}

        {rooms.length > 0 && (
          <Block title="Rooms" step="rooms" onEdit={onEdit}>
            {rooms.length > 0 && (
              <ul className="divide-y divide-neutral-200 rounded-xl border border-neutral-200">
                {rooms.map((room) => (
                  <li key={room.id} className="flex items-center gap-4 p-3">
                    {room.photos[0] ? (
                      <img src={room.photos[0]} alt="" className="h-16 w-20 shrink-0 rounded-lg object-cover" />
                    ) : (
                      <span className="flex h-16 w-20 shrink-0 items-center justify-center rounded-lg bg-neutral-100">
                        <BedDouble className="h-5 w-5 text-neutral-400" />
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-neutral-900">{room.room_name}</p>
                      <p className="truncate text-xs text-neutral-500">
                        {[room.room_category, room.occupancy, room.bed_type, room.bathroom_type, room.view].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                    {room.price > 0 && (
                      <div className="shrink-0 text-right">
                        <p className="font-outfit text-lg font-semibold text-[#0F2F25]">${room.price.toLocaleString()}</p>
                        <p className="text-xs text-neutral-500">{room.pricing_type === "per_room" ? "per room" : "per person"}</p>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </Block>
        )}

        {(accommodation.property_name || accommodation.accommodation_type || accommodation.property_description || accommodation.amenities.length > 0) && (
          <Block title="About the venue" step="accommodation" onEdit={onEdit}>
            {(accommodation.property_name || accommodation.accommodation_type) && (
              <p className="text-[15px] text-neutral-700">
                <span className="text-[15px] font-semibold text-neutral-900">{accommodation.property_name || accommodation.accommodation_type}</span>
                {accommodation.property_name && accommodation.accommodation_type ? ` · ${accommodation.accommodation_type}` : ""}
              </p>
            )}
            {accommodation.property_description && (
              <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-neutral-700">{accommodation.property_description}</p>
            )}
            {media.accommodation_photos.length > 0 && (
              <div className="mt-4 grid grid-cols-3 gap-2">
                {media.accommodation_photos.slice(0, 3).map((src, i) => (
                  <img key={`${src}-${i}`} src={src} alt="" className="h-28 w-full rounded-lg object-cover" />
                ))}
              </div>
            )}
            {accommodation.environment.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {accommodation.environment.map((item) => (
                  <Chip key={item}>{item}</Chip>
                ))}
              </div>
            )}
            {accommodation.amenities.length > 0 && (
              <div className="mt-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">Amenities</p>
                <ul className="grid gap-2 sm:grid-cols-3">
                  {accommodation.amenities.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-neutral-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#174D3A]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {accommodation.house_rules.length > 0 && (
              <div className="mt-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">House rules</p>
                <ul className="list-disc space-y-1 pl-5 text-sm text-neutral-700">
                  {accommodation.house_rules.map((item) => (
                    <li key={item} className="text-sm">{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </Block>
        )}

        {(food.meal_type.length > 0 || food.meals_included.length > 0) && (
          <Block title="Food" step="food" onEdit={onEdit}>
            <div className="grid gap-4 sm:grid-cols-2">
              {food.meal_type.length > 0 && <Fact icon={Utensils} label="Style" value={food.meal_type.join(", ")} />}
              {food.meals_included.length > 0 && <Fact icon={Clock} label="Included" value={food.meals_included.join(", ")} />}
            </div>
            {food.nutrition_philosophy && <p className="mt-3 whitespace-pre-line text-sm text-neutral-600">{food.nutrition_philosophy}</p>}
            {food.dining_style && <p className="mt-3 text-sm text-neutral-600">Dining: {food.dining_style}.</p>}
            {food.chef_name && <p className="mt-3 text-sm text-neutral-600">Cooked by {food.chef_name}.</p>}
            {food.sample_menu && (
              <div className="mt-4 rounded-lg bg-neutral-50 px-4 py-3">
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">Sample menu</p>
                <p className="whitespace-pre-line text-sm text-neutral-700">{food.sample_menu}</p>
              </div>
            )}
          </Block>
        )}

        {(place || location.nearest_airport || location.environment_tags.length > 0) && (
          <Block title="Location and getting there" step="location" onEdit={onEdit}>
            {place && (
              <p className="flex items-start gap-2 text-[15px] text-neutral-700">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#174D3A]" />
                {place}
              </p>
            )}
            {location.full_address.trim().length > 5 && (
              <div className="mt-3 overflow-hidden rounded-xl border border-neutral-200">
                <iframe
                  title="Retreat location on Google Maps"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(place)}&output=embed`}
                  className="block h-56 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {location.nearest_airport && (
                <Fact
                  icon={Plane}
                  label="Nearest airport"
                  value={`${location.nearest_airport}${
                    location.airport_transfer === "included"
                      ? " · transfer included"
                      : location.airport_transfer === "paid"
                      ? " · paid transfer available"
                      : ""
                  }`}
                />
              )}
              {location.wifi_availability && <Fact icon={Wifi} label="Wi-Fi" value={location.wifi_availability} />}
            </div>
            {location.transfer_info && <p className="mt-3 whitespace-pre-line text-sm text-neutral-600">{location.transfer_info}</p>}
            {location.local_transport_options.length > 0 && (
              <p className="mt-3 text-sm text-neutral-600">Local transport: {location.local_transport_options.join(", ")}.</p>
            )}
            {location.environment_tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {location.environment_tags.map((tag) => (
                  <Chip key={tag}>{tag}</Chip>
                ))}
              </div>
            )}
            {location.nearby_activities.length > 0 && (
              <p className="mt-3 text-sm text-neutral-600">Things to do nearby: {location.nearby_activities.join(", ")}.</p>
            )}
            {location.nearby_attractions.length > 0 && (
              <p className="mt-2 text-sm text-neutral-600">Places to see: {location.nearby_attractions.join(", ")}.</p>
            )}
          </Block>
        )}

        {addons.length > 0 && (
          <Block title="Extras you can add" step="addons" onEdit={onEdit}>
            <ul className="divide-y divide-neutral-200">
              {addons.map((addon) => (
                <li key={addon.id} className="flex items-baseline justify-between gap-4 py-2 text-sm">
                  <span className="min-w-0 text-sm text-neutral-800">
                    {addon.name}
                    {addon.description && <span className="block text-xs text-neutral-500">{addon.description}</span>}
                  </span>
                  <span className="shrink-0 text-sm font-medium text-neutral-900">
                    ${addon.price.toLocaleString()}{" "}
                    <span className="text-xs font-normal text-neutral-500">
                      {addon.pricing_unit === "per_session" ? "per session" : "per person"}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </Block>
        )}

        <Block title="Booking terms" step="policies" onEdit={onEdit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Fact icon={ShieldCheck} label="Cancellation" value={CANCELLATION[policies.cancellation_policy_type] ?? "Not set"} />
            <Fact
              icon={CalendarDays}
              label="Payment"
              value={`${deposit}, balance due ${plural(policies.balance_due_days, "day")} before arrival`}
            />
          </div>
          {policies.refund_rules && <p className="mt-3 whitespace-pre-line text-sm text-neutral-600">{policies.refund_rules}</p>}
          {policies.health_disclaimer && (
            <p className="mt-3 whitespace-pre-line text-sm text-neutral-600">{policies.health_disclaimer}</p>
          )}
          {policies.contraindications.length > 0 && (
            <p className="mt-3 text-sm text-neutral-600">Not suitable for: {policies.contraindications.join(", ")}.</p>
          )}
          {policies.liability_waiver_required && (
            <p className="mt-3 text-sm text-neutral-600">Guests sign a liability waiver before arrival.</p>
          )}
        </Block>

        {(trust.certifications.length > 0 || trust.is_carbon_neutral || trust.sustainability_practices.length > 0) && (
          <Block title="Good to know" step="trust" onEdit={onEdit}>
            <div className="flex flex-wrap gap-2">
              {trust.is_carbon_neutral && (
                <Chip>
                  <Leaf className="mr-1.5 h-3.5 w-3.5 text-[#174D3A]" />
                  Carbon neutral
                </Chip>
              )}
              {trust.certifications.map((item) => (
                <Chip key={item}>{item}</Chip>
              ))}
              {trust.sustainability_practices.map((item) => (
                <Chip key={item}>{item}</Chip>
              ))}
            </div>
          </Block>
        )}
      </article>

      <BookingPanel data={data} onEdit={onEdit} />
      </div>

      {/* Submit */}
      <div className="flex flex-col gap-4 rounded-xl border border-neutral-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-neutral-900">{isReady ? "Ready to send it in?" : "Almost there"}</p>
          <p className="text-sm text-neutral-600">
            {isReady
              ? "We review each retreat before it goes live. You can keep editing while you wait."
              : "Fill in the steps listed above, then submit your retreat for review."}
          </p>
        </div>
        <Button
          type="button"
          onClick={onSubmit}
          className="h-10 shrink-0 gap-2 rounded-lg px-5 text-sm font-medium text-white bg-[#174D3A] hover:bg-[#123E2F]"
        >
          <Send className="h-4 w-4" />
          <span className="text-sm">Submit for review</span>
        </Button>
      </div>
    </div>
  );
};
