import { supabase } from "@/integrations/supabase/client";

export interface MiniSiteLink {
  id: string;
  label: string;
  url: string;
}

export interface MiniSitePolicy {
  id: string;
  title: string;
  text: string;
}

export type MiniSiteTemplate = "photo" | "clean" | "bold" | "glow" | "paper" | "banner";

/** Page background for each layout. The photo layout uses an image instead. */
export const templateBackground = (template: MiniSiteTemplate | undefined, accent: string): string | undefined => {
  switch (template) {
    case "bold": return accent;
    case "clean": return `color-mix(in srgb, ${accent} 8%, white)`;
    case "glow": return `linear-gradient(160deg, ${accent} 0%, color-mix(in srgb, ${accent} 45%, #F2B880) 55%, #F6E3C5 100%)`;
    case "paper": return "#F6F1E7";
    case "banner": return `color-mix(in srgb, ${accent} 6%, #FAFAF8)`;
    default: return undefined;
  }
};
export type MiniSiteButtonShape = "rounded" | "pill" | "square";
export type AssistantTone = "warm" | "calm" | "cheerful" | "formal";

export const MINI_SITE_TEMPLATES: { id: MiniSiteTemplate; name: string; note: string }[] = [
  { id: "photo", name: "Photo", note: "White card over a retreat photo" },
  { id: "clean", name: "Clean", note: "Light, simple page in your colour" },
  { id: "bold", name: "Bold", note: "Your colour fills the whole page" },
  { id: "glow", name: "Glow", note: "Your colour fading into warm light" },
  { id: "paper", name: "Paper", note: "Cream page with classic lettering" },
  { id: "banner", name: "Banner", note: "A photo strip across the top" },
];

export const MINI_SITE_COLORS: { name: string; value: string }[] = [
  { name: "Forest", value: "#174D3A" },
  { name: "Ocean", value: "#1F5673" },
  { name: "Clay", value: "#A4502F" },
  { name: "Plum", value: "#6B3A5B" },
  { name: "Sand", value: "#8A6A3B" },
  { name: "Slate", value: "#374151" },
  { name: "Rose", value: "#B0475C" },
  { name: "Olive", value: "#5B6B2F" },
];

export const MINI_SITE_BUTTON_SHAPES: { id: MiniSiteButtonShape; name: string; className: string }[] = [
  { id: "rounded", name: "Rounded", className: "rounded-xl" },
  { id: "pill", name: "Pill", className: "rounded-full" },
  { id: "square", name: "Square", className: "rounded-none" },
];

export const ASSISTANT_TONES: { id: AssistantTone; name: string; note: string }[] = [
  { id: "warm", name: "Warm", note: "Friendly and personal, like a host" },
  { id: "calm", name: "Calm", note: "Gentle and unhurried" },
  { id: "cheerful", name: "Cheerful", note: "Upbeat and encouraging" },
  { id: "formal", name: "Formal", note: "Polite and to the point" },
];

/** Ready-made helpers a partner can pick and then adjust. */
export const ASSISTANT_PERSONAS: { name: string; tone: AssistantTone; role: string; greeting: string }[] = [
  { name: "Asha", tone: "warm", role: "The welcoming host", greeting: "Hello! I'm Asha. Ask me anything about the retreat or our policies." },
  { name: "Leo", tone: "formal", role: "The practical organiser", greeting: "Hello, I'm Leo. I can help with dates, what's included and our booking terms." },
  { name: "Maya", tone: "calm", role: "The gentle guide", greeting: "Welcome. I'm Maya. Take your time, and ask whatever you'd like to know before you come." },
  { name: "Sunny", tone: "cheerful", role: "The upbeat helper", greeting: "Hi there! I'm Sunny. What would you like to know about your stay?" },
];

export const DEFAULT_ACCENT = "#174D3A";

/** Only a plain six-digit colour is ever put into the page's styles. */
export const accentOf = (site: Pick<MiniSite, "accentColor"> | null | undefined) =>
  /^#[0-9a-f]{6}$/i.test(site?.accentColor ?? "") ? site!.accentColor : DEFAULT_ACCENT;

export const buttonShapeClass = (shape: MiniSiteButtonShape | undefined) =>
  MINI_SITE_BUTTON_SHAPES.find((s) => s.id === shape)?.className ?? "rounded-xl";

export interface MiniSite {
  slug: string;
  name: string;
  tagline: string;
  about: string;
  location: string;
  photoUrl: string;
  bookingLabel: string;
  bookingUrl: string;
  links: MiniSiteLink[];
  policies: MiniSitePolicy[];
  assistantName: string;
  assistantGreeting: string;
  assistantEnabled: boolean;
  assistantTone: AssistantTone;
  /** Extra facts the partner wants the helper to know (not shown on the page). */
  assistantFacts: string;
  template: MiniSiteTemplate;
  accentColor: string;
  buttonShape: MiniSiteButtonShape;
  contactEmail: string;
  whatsapp: string;
  published: boolean;
}

const LOCAL_KEY = "goiretreat-mini-site";
// The generated database types do not include this table yet.
const table = () => (supabase as any).from("partner_mini_sites");

export const newId = () => Math.random().toString(36).slice(2, 10);

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50);

export const isValidSlug = (slug: string) => /^[a-z0-9][a-z0-9-]{1,48}[a-z0-9]$/.test(slug);

/**
 * Links are typed in by partners and shown to the public, so only web,
 * email, phone and in-site links are allowed. Anything else (for example a
 * "javascript:" address) is dropped.
 */
export const safeUrl = (raw: string): string | null => {
  const value = (raw || "").trim();
  if (!value) return null;
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(withScheme);
    return ["http:", "https:", "mailto:", "tel:"].includes(url.protocol) ? url.toString() : null;
  } catch {
    return null;
  }
};

export const whatsappUrl = (number: string) => {
  const digits = (number || "").replace(/\D/g, "");
  return digits.length >= 7 ? `https://wa.me/${digits}` : null;
};

export const emptyMiniSite = (name = ""): MiniSite => ({
  slug: slugify(name),
  name,
  tagline: "",
  about: "",
  location: "",
  photoUrl: "",
  bookingLabel: "Book your stay",
  bookingUrl: "",
  links: [],
  policies: [
    { id: newId(), title: "Cancellation", text: "" },
    { id: newId(), title: "Payment", text: "" },
    { id: newId(), title: "Check-in and check-out", text: "" },
  ],
  assistantName: "Asha",
  assistantGreeting: "Hello! Ask me anything about the retreat or our policies.",
  assistantEnabled: true,
  assistantTone: "warm",
  assistantFacts: "",
  template: "photo",
  accentColor: DEFAULT_ACCENT,
  buttonShape: "rounded",
  contactEmail: "",
  whatsapp: "",
  published: false,
});

/** Sample page shown at /p/demo and used as the demo account's starting point. */
export const DEMO_MINI_SITE: MiniSite = {
  slug: "demo",
  name: "Hillside Yoga House",
  tagline: "Small-group yoga and rest weeks in the hills above Rishikesh.",
  about:
    "A family-run house with eight rooms, two daily yoga classes, home-cooked vegetarian meals and quiet afternoons. Weeks run Sunday to Saturday, with a maximum of twelve guests.",
  location: "Rishikesh, India",
  photoUrl: "",
  bookingLabel: "Book your stay",
  bookingUrl: "/search",
  links: [
    { id: "l1", label: "See upcoming dates", url: "/search" },
    { id: "l2", label: "What a day looks like", url: "/about" },
    { id: "l3", label: "How to get here", url: "/help" },
  ],
  policies: [
    {
      id: "p1",
      title: "Cancellation",
      text: "Cancel 30 or more days before arrival for a full refund of everything except the deposit. Cancel 15 to 29 days before for a 50% refund. Within 14 days of arrival there is no refund, but you can move your booking to another week once, free of charge.",
    },
    {
      id: "p2",
      title: "Payment",
      text: "A 20% deposit confirms your place. The balance is due 30 days before arrival. We accept cards and bank transfer.",
    },
    {
      id: "p3",
      title: "Check-in and check-out",
      text: "Check-in is from 2 pm on Sunday. Check-out is by 11 am on Saturday. Tell us in advance if you arrive late and we will keep dinner for you.",
    },
    {
      id: "p4",
      title: "Health and safety",
      text: "Classes suit all levels. Please tell us about injuries, pregnancy or medical conditions before you book. Alcohol and smoking are not allowed on the property.",
    },
    {
      id: "p5",
      title: "Children and pets",
      text: "Guests must be 16 or older. We are sorry, pets cannot stay.",
    },
  ],
  assistantName: "Asha",
  assistantGreeting: "Hello! I can answer questions about Hillside Yoga House and our policies. What would you like to know?",
  assistantEnabled: true,
  assistantTone: "warm",
  assistantFacts: "Airport pickup from Dehradun can be arranged for a fee. Yoga mats are provided. The nearest ATM is a 10 minute walk.",
  template: "photo",
  accentColor: DEFAULT_ACCENT,
  buttonShape: "rounded",
  contactEmail: "hello@example.com",
  whatsapp: "",
  published: true,
};

const normalise = (data: Partial<MiniSite> | null | undefined, slug?: string): MiniSite => ({
  ...emptyMiniSite(),
  ...(data || {}),
  links: Array.isArray(data?.links) ? data!.links : [],
  policies: Array.isArray(data?.policies) ? data!.policies : [],
  ...(slug ? { slug } : {}),
});

const readLocal = (): MiniSite | null => {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    return raw ? normalise(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
};

/** Public page: find a mini site by its link name. */
export async function loadPublicMiniSite(slug: string): Promise<MiniSite | null> {
  if (slug === DEMO_MINI_SITE.slug) return DEMO_MINI_SITE;

  try {
    const { data, error } = await table().select("slug, data, published").eq("slug", slug).maybeSingle();
    if (!error && data) return normalise({ ...data.data, published: data.published }, data.slug);
  } catch {
    // Table not created yet, or offline: fall through to this browser's copy.
  }

  // Lets a partner preview their own page before the database is set up.
  const local = readLocal();
  return local && local.slug === slug ? local : null;
}

/** Editor: the signed-in partner's own mini site. */
export async function loadMyMiniSite(userId: string | null, fallbackName = ""): Promise<MiniSite> {
  if (userId) {
    try {
      const { data, error } = await table().select("slug, data, published").eq("owner_id", userId).maybeSingle();
      if (!error && data) return normalise({ ...data.data, published: data.published }, data.slug);
    } catch {
      // fall through
    }
  }
  return readLocal() ?? emptyMiniSite(fallbackName);
}

export type SaveResult = { ok: true; online: boolean } | { ok: false; message: string };

/**
 * Saves to the database when there is a real signed-in partner. A copy is
 * always kept in this browser so the preview works for the demo account and
 * before the table exists.
 */
export async function saveMiniSite(userId: string | null, site: MiniSite): Promise<SaveResult> {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(site));
  if (!userId) return { ok: true, online: false };

  try {
    const { slug, published, ...data } = site;
    const { error } = await table().upsert(
      { owner_id: userId, slug, published, data, updated_at: new Date().toISOString() },
      { onConflict: "owner_id" }
    );
    if (!error) return { ok: true, online: true };
    if (error.code === "23505") return { ok: false, message: "That link name is already taken. Please choose another." };
    // Missing table or no access: the local copy is still saved.
    return { ok: true, online: false };
  } catch {
    return { ok: true, online: false };
  }
}
