import { useEffect, useState } from "react";

// Shared data and helpers for the Campaigns page tools
// (guest list, check-in, guest messages, brochure).

export const CARD = "rounded-xl border border-neutral-200 bg-white";
export const HEADING = "font-outfit text-[15px] font-semibold text-[#0F2F25]";
export const LABEL = "text-[13px] font-medium text-neutral-800";
export const FIELD = "mt-1.5 h-10 rounded-lg text-sm";
export const GREEN_BUTTON = "bg-[#174D3A] text-white hover:bg-[#123E2F]";

export const BUSINESS_NAME = "Ananda Wellness";
export const RETREATS = ["Bali Yoga Retreat", "Ayurvedic Detox", "Mountain Silent Retreat", "Meditation Camp"];

export interface GuestContact {
  id: string;
  /** Booking code, when it is not worked out from the id. */
  code?: string;
  name: string;
  email: string;
  phone: string;
  retreat: string;
  arrive: string;
  leave: string;
  guests: number;
  checkedInAt?: string;
  checkedOutAt?: string;
  lastMessage?: { title: string; via: string; date: string };
}

export const isoInDays = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

export const today = () => isoInDays(0);
export const formatDate = (iso: string) =>
  new Date(`${iso.slice(0, 10)}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
export const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
export const digitsOnly = (phone: string) => phone.replace(/\D/g, "");
export const firstName = (name: string) => name.trim().split(" ")[0] || "there";

// Sample guests, dated from today so there is always someone arriving, staying and leaving.
const sampleContacts = (): GuestContact[] => [
  { id: "g1", name: "Sarah Johnson", email: "sarah.johnson@example.com", phone: "+1 555 0123", retreat: "Bali Yoga Retreat", arrive: isoInDays(0), leave: isoInDays(7), guests: 2 },
  { id: "g2", name: "Lisa Anderson", email: "lisa.anderson@example.com", phone: "+1 555 0127", retreat: "Bali Yoga Retreat", arrive: isoInDays(0), leave: isoInDays(7), guests: 2 },
  { id: "g3", name: "Tomás Rivera", email: "tomas.rivera@example.com", phone: "+34 600 555 014", retreat: "Ayurvedic Detox", arrive: isoInDays(-3), leave: isoInDays(4), guests: 1, checkedInAt: new Date(Date.now() - 3 * 86400000).toISOString() },
  { id: "g4", name: "Hannah Meyer", email: "hannah.meyer@example.com", phone: "+49 1512 5550 198", retreat: "Meditation Camp", arrive: isoInDays(-5), leave: isoInDays(0), guests: 1, checkedInAt: new Date(Date.now() - 5 * 86400000).toISOString() },
  { id: "g5", name: "Michael Chen", email: "michael.chen@example.com", phone: "+1 555 0124", retreat: "Ayurvedic Detox", arrive: isoInDays(3), leave: isoInDays(10), guests: 1 },
  { id: "g6", name: "Priya Nair", email: "priya.nair@example.com", phone: "+44 7700 900118", retreat: "Mountain Silent Retreat", arrive: isoInDays(21), leave: isoInDays(26), guests: 2 },
  { id: "g7", name: "James Wilson", email: "james.wilson@example.com", phone: "+61 491 570 156", retreat: "Ayurvedic Detox", arrive: isoInDays(-30), leave: isoInDays(-23), guests: 1, checkedInAt: new Date(Date.now() - 30 * 86400000).toISOString(), checkedOutAt: new Date(Date.now() - 23 * 86400000).toISOString() },
];

export type GuestStage = "upcoming" | "arriving" | "staying" | "leaving" | "left";

export const stageOf = (guest: GuestContact): GuestStage => {
  const now = today();
  if (guest.checkedOutAt || guest.leave < now) return "left";
  if (guest.checkedInAt) return guest.leave === now ? "leaving" : "staying";
  if (guest.arrive <= now) return "arriving";
  return "upcoming";
};

export const STAGE_LABEL: Record<GuestStage, { text: string; className: string }> = {
  upcoming: { text: "Coming up", className: "bg-neutral-100 text-neutral-700" },
  arriving: { text: "Due to check in", className: "bg-amber-50 text-amber-800" },
  staying: { text: "Staying now", className: "bg-[#E8F1ED] text-[#174D3A]" },
  leaving: { text: "Leaves today", className: "bg-amber-50 text-amber-800" },
  left: { text: "Checked out", className: "bg-neutral-100 text-neutral-600" },
};

function useStored<T>(key: string, initial: () => T) {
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

export const useGuestContacts = () => useStored<GuestContact[]>("goiretreat-guest-contacts", sampleContacts);

export interface StayDetails {
  checkInTime: string;
  checkOutTime: string;
  address: string;
  phone: string;
  bring: string;
  reviewLink: string;
}

export const useStayDetails = () =>
  useStored<StayDetails>("goiretreat-stay-details", () => ({
    checkInTime: "2:00 pm",
    checkOutTime: "11:00 am",
    address: "",
    phone: "",
    bring: "comfortable clothes, a refillable water bottle and any medication you need",
    reviewLink: "",
  }));

export const copyText = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

export const mailtoLink = (email: string, subject: string, body: string) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const whatsappLink = (phone: string, text: string) =>
  `https://wa.me/${digitsOnly(phone)}?text=${encodeURIComponent(text)}`;
export const smsLink = (phone: string, text: string) =>
  `sms:${phone.replace(/[^\d+]/g, "")}?body=${encodeURIComponent(text)}`;
