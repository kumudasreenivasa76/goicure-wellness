import { useEffect, useState } from "react";

// Guest pass codes, the pass activity log, and the host's packages and add-ons.
// Everything here is kept in this browser (preview), not in a database.

export const PASS_PREFIX = "GOIRETREAT:";

/** The booking that the sample traveler dashboard shows as coming up. */
export const DEMO_TRAVELER_CODE = "GR-48213";

/** A steady booking code for a guest on the host's guest list. */
export const passCodeFor = (guest: { id: string; code?: string }) => {
  if (guest.code) return guest.code;
  let hash = 0;
  for (const ch of guest.id) hash = (hash * 31 + ch.charCodeAt(0)) % 90000;
  return `GR-${10000 + hash}`;
};

export const passText = (code: string) => `${PASS_PREFIX}${code}`;

/** Reads a scanned or typed code. Accepts the full QR text or just the booking code. */
export const readPass = (input: string) => {
  const text = input.trim().toUpperCase();
  const code = text.startsWith(PASS_PREFIX) ? text.slice(PASS_PREFIX.length) : text;
  return /^GR-\d{4,6}$/.test(code) ? code : null;
};

export function useStoredValue<T>(key: string, initial: () => T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? (JSON.parse(saved) as T) : initial();
    } catch {
      return initial();
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage full or blocked: the page still works for this visit.
    }
  }, [key, value]);
  return [value, setValue] as const;
}

export const PASS_USES = ["Check-in", "Check-out", "Session", "Meal", "Activity", "Spa appointment"] as const;
export type PassUse = (typeof PASS_USES)[number];

export interface PassEvent {
  id: string;
  code: string;
  guest: string;
  use: PassUse;
  note: string;
  at: string;
}

const LOG_KEY = "goiretreat-pass-log";
export const usePassLog = () => useStoredValue<PassEvent[]>(LOG_KEY, () => []);
export const readPassLog = (): PassEvent[] => {
  try {
    return JSON.parse(localStorage.getItem(LOG_KEY) || "[]") as PassEvent[];
  } catch {
    return [];
  }
};

export interface RetreatPackage {
  id: string;
  name: string;
  price: number;
  per: "stay" | "night";
  summary: string;
  includes: string[];
  active: boolean;
}

export const ADD_ON_GROUPS = [
  "Welcome kits",
  "Wellness products",
  "Food and beverages",
  "Extra experiences",
  "Travel services",
  "Merchandise",
] as const;
export type AddOnGroup = (typeof ADD_ON_GROUPS)[number];

export interface AddOn {
  id: string;
  group: AddOnGroup;
  name: string;
  price: number;
  active: boolean;
}

const samplePackages = (): RetreatPackage[] => [
  { id: "p1", name: "Basic Retreat Package", price: 890, per: "stay", summary: "The base package.", includes: ["Accommodation", "Standard meals", "Retreat sessions", "Welcome kit"], active: true },
  { id: "p2", name: "Premium Retreat Package", price: 1490, per: "stay", summary: "Everything in Basic, plus more care for each guest.", includes: ["Everything in Basic", "Spa sessions", "Premium meals", "Wellness consultation", "Private activities"], active: true },
  { id: "p3", name: "Luxury Retreat Package", price: 2690, per: "stay", summary: "A private stay planned around one guest.", includes: ["Private accommodation", "Personalized wellness plan", "Exclusive experiences", "Airport transfers", "Concierge service"], active: true },
];

const sampleAddOns = (): AddOn[] => [
  { id: "a1", group: "Welcome kits", name: "Robe and skincare kit", price: 65, active: true },
  { id: "a2", group: "Welcome kits", name: "Journal and candle set", price: 30, active: true },
  { id: "a3", group: "Wellness products", name: "Yoga mat", price: 45, active: true },
  { id: "a4", group: "Wellness products", name: "Essential oils set", price: 35, active: true },
  { id: "a5", group: "Food and beverages", name: "Detox juice plan (per day)", price: 18, active: true },
  { id: "a6", group: "Food and beverages", name: "Personalized diet plan", price: 90, active: true },
  { id: "a7", group: "Extra experiences", name: "60-minute massage", price: 70, active: true },
  { id: "a8", group: "Extra experiences", name: "Private sound healing session", price: 85, active: true },
  { id: "a9", group: "Travel services", name: "Airport pickup", price: 40, active: true },
  { id: "a10", group: "Travel services", name: "Half-day local excursion", price: 55, active: true },
  { id: "a11", group: "Merchandise", name: "Retreat T-shirt", price: 28, active: true },
  { id: "a12", group: "Merchandise", name: "Gift box", price: 60, active: false },
];

export const usePackages = () => useStoredValue<RetreatPackage[]>("goiretreat-packages", samplePackages);
export const useAddOns = () => useStoredValue<AddOn[]>("goiretreat-addons", sampleAddOns);

export const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
