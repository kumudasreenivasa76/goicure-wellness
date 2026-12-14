// Reads a plain-language search ("a quiet week in Bali under $1,500") and turns it
// into filters, then scores retreats against it. Runs in the browser, so it always works,
// and is also used when the AI search service cannot be reached.

export interface SearchItem {
  key: string;
  id: string | number;
  title: string;
  tagline: string;
  category: string;
  place: string;
  region: string;
  country: string;
  lat: number | null;
  lon: number | null;
  price: number;
  nights: number;
  rating: number;
  image: string;
  level: string;
  groupSize: number;
  verified: boolean;
  instant: boolean;
  tags: string[];
  nextDate: string | null;
  placesLeft: number | null;
  text: string; // everything searchable, lower case
}

export interface ParsedSearch {
  raw: string;
  place: string | null;
  minPrice: number | null;
  maxPrice: number | null;
  minNights: number | null;
  maxNights: number | null;
  themes: string[];
  words: string[];
  understood: string[];
}

// Other names people use for places in the listings.
const PLACE_ALIASES: Record<string, string[]> = {
  indonesia: ['bali', 'ubud'],
  india: ['kerala', 'kovalam', 'rishikesh', 'goa'],
  switzerland: ['alps', 'swiss', 'grindelwald'],
  italy: ['tuscany', 'saturnia', 'italian'],
  argentina: ['patagonia', 'el chalten', 'el chaltén'],
  'united states': ['usa', 'america', 'us', 'arkansas', 'hardy'],
};

const THEMES: { name: string; label: string; ask: string[]; look: string[] }[] = [
  { name: 'stress', label: 'stress relief', ask: ['stress', 'burnout', 'burnt out', 'burned out', 'anxiety', 'anxious', 'overwhelmed', 'relax', 'unwind', 'reset', 'break', 'rest'], look: ['yoga', 'meditation', 'spa', 'rest', 'quiet', 'slow'] },
  { name: 'sleep', label: 'better sleep', ask: ['sleep', 'insomnia', 'tired', 'exhausted', 'energy'], look: ['meditation', 'spa', 'silent', 'rest', 'ayurveda'] },
  { name: 'detox', label: 'detox and digestion', ask: ['detox', 'cleanse', 'digestion', 'digestive', 'gut', 'juice'], look: ['ayurveda', 'detox', 'cleanse', 'vegetarian'] },
  { name: 'active', label: 'something active', ask: ['hike', 'hiking', 'trek', 'adventure', 'fitness', 'active', 'outdoors', 'walking', 'weight'], look: ['hiking', 'hike', 'adventure', 'walk', 'fitness'] },
  { name: 'nature', label: 'nature', ask: ['nature', 'mountain', 'mountains', 'forest', 'lake', 'beach', 'sea', 'ocean'], look: ['nature', 'mountain', 'forest', 'lake', 'beach', 'sea', 'alps', 'rice'] },
  { name: 'silence', label: 'silence and mindfulness', ask: ['silent', 'silence', 'quiet', 'mindful', 'mindfulness', 'meditation', 'meditate', 'digital'], look: ['silent', 'silence', 'meditation', 'mindful'] },
  { name: 'yoga', label: 'yoga', ask: ['yoga', 'breathwork', 'pranayama'], look: ['yoga', 'breath'] },
  { name: 'ayurveda', label: 'Ayurveda', ask: ['ayurveda', 'ayurvedic', 'panchakarma', 'holistic', 'hormonal', 'hormone', 'menopause'], look: ['ayurved', 'holistic'] },
  { name: 'spa', label: 'spa and hot springs', ask: ['spa', 'massage', 'thermal', 'hot spring', 'hot springs', 'pamper', 'couple', 'couples', 'pain'], look: ['spa', 'thermal', 'spring', 'massage'] },
  { name: 'beginner', label: 'good for beginners', ask: ['beginner', 'beginners', 'first time', 'first retreat', 'never done', 'new to'], look: ['all levels', 'beginner'] },
];

const STOP = new Set(['a', 'an', 'the', 'and', 'or', 'for', 'in', 'on', 'at', 'to', 'of', 'with', 'my', 'me', 'i', 'we', 'want', 'need', 'looking', 'find', 'some', 'somewhere', 'place', 'retreat', 'retreats', 'programme', 'programmes', 'program', 'programs', 'wellness', 'near', 'around', 'that', 'is', 'are', 'it', 'by', 'from', 'this', 'next', 'under', 'over', 'below', 'above', 'less', 'more', 'than', 'up', 'max', 'about', 'nights', 'night', 'days', 'day', 'week', 'weeks', 'weekend', 'short', 'long', 'budget', 'cheap', 'affordable', 'luxury', 'premium', 'going', 'only', 'just', 'help', 'good', 'best', 'can', 'where', 'who', 'what', 'be', 'get', 'have', 'something', 'time', 'away', 'trip', 'holiday', 'relief', 'better', 'recovery', 'support', 'health', 'healthy', 'solo', 'alone', 'friends', 'teams', 'companies', 'women', 'mens', 'all', 'any']);

const num = (text: string) => Number(text.replace(/[,$\s]/g, ''));

export function parseSearch(input: string, items: SearchItem[]): ParsedSearch {
  const raw = input.trim();
  const text = ` ${raw.toLowerCase().replace(/[’']/g, '')} `;
  const out: ParsedSearch = { raw, place: null, minPrice: null, maxPrice: null, minNights: null, maxNights: null, themes: [], words: [], understood: [] };
  if (!raw) return out;

  // Price
  const between = text.match(/\$?\s?(\d[\d,]*)\s*(?:to|and|-)\s*\$?\s?(\d[\d,]{2,})/);
  const under = text.match(/(?:under|below|less than|up to|max(?:imum)?|within|no more than)\s*\$?\s?(\d[\d,]*)/);
  const over = text.match(/(?:over|above|more than|at least)\s*\$\s?(\d[\d,]*)/);
  if (between && num(between[2]) >= 100) {
    out.minPrice = num(between[1]);
    out.maxPrice = num(between[2]);
    out.understood.push(`$${out.minPrice.toLocaleString('en-US')} to $${out.maxPrice.toLocaleString('en-US')}`);
  } else if (under) {
    out.maxPrice = num(under[1]);
    out.understood.push(`Under $${out.maxPrice.toLocaleString('en-US')}`);
  } else if (over) {
    out.minPrice = num(over[1]);
    out.understood.push(`Over $${out.minPrice.toLocaleString('en-US')}`);
  } else if (/\b(budget|cheap|affordable|low cost)\b/.test(text)) {
    out.maxPrice = 700;
    out.understood.push('Lower prices');
  } else if (/\b(luxury|premium|high end|deluxe)\b/.test(text)) {
    out.minPrice = 1400;
    out.understood.push('Premium');
  }

  // Length
  const nights = text.match(/(\d+)\s*(?:to|-)?\s*(\d+)?\s*(night|day)s?/);
  if (/\b(ten|10) days or more\b|\blong stay\b|\btwo weeks\b/.test(text)) {
    out.minNights = 9;
    out.understood.push('Nine nights or more');
  } else if (nights) {
    const a = Number(nights[1]);
    const b = nights[2] ? Number(nights[2]) : a;
    const shift = nights[3] === 'day' ? 1 : 0;
    out.minNights = Math.max(1, Math.min(a, b) - shift - (nights[2] ? 0 : 1));
    out.maxNights = Math.max(a, b) - shift + (nights[2] ? 0 : 1);
    out.understood.push(nights[2] ? `${a} to ${b} ${nights[3]}s` : `About ${a} ${nights[3]}s`);
  } else if (/\bweekend\b/.test(text)) {
    out.maxNights = 3;
    out.understood.push('A weekend');
  } else if (/\bshort break\b/.test(text)) {
    out.minNights = 3;
    out.maxNights = 5;
    out.understood.push('A short break');
  } else if (/\b(one|a|1) week\b|\bweek\b/.test(text)) {
    out.minNights = 5;
    out.maxNights = 8;
    out.understood.push('About a week');
  }

  // Place: anything that names a place, region or country in the listings.
  const places = new Map<string, string>();
  items.forEach((item) => {
    [item.place, item.region, item.country].filter(Boolean).forEach((name) => places.set(name.toLowerCase(), name));
    (PLACE_ALIASES[item.country.toLowerCase()] || []).forEach((alias) => places.set(alias, item.country));
  });
  for (const [name, shown] of [...places.entries()].sort((a, b) => b[0].length - a[0].length)) {
    if (text.includes(` ${name} `) || text.includes(` ${name},`)) {
      out.place = name;
      out.understood.push(`In ${name === shown.toLowerCase() ? shown : `${name.replace(/\b\w/g, (c) => c.toUpperCase())}`}`);
      break;
    }
  }

  // Themes
  THEMES.forEach((theme) => {
    if (theme.ask.some((word) => text.includes(` ${word} `) || text.includes(` ${word}s `) || text.includes(` ${word},`))) {
      out.themes.push(theme.name);
      out.understood.push(theme.label.replace(/^\w/, (c) => c.toUpperCase()));
    }
  });

  // Whatever is left is matched as plain words.
  const used = new Set<string>([...(out.place ? out.place.split(' ') : []), ...THEMES.filter((t) => out.themes.includes(t.name)).flatMap((t) => t.ask)]);
  out.words = text.split(/[^a-zà-ÿ]+/).filter((w) => w.length > 2 && !STOP.has(w) && !used.has(w) && !used.has(w.replace(/s$/, '')));
  return out;
}

export interface Scored { item: SearchItem; score: number; reasons: string[] }

const inPlace = (item: SearchItem, place: string) => {
  const hay = `${item.place} ${item.region} ${item.country}`.toLowerCase();
  if (hay.includes(place)) return true;
  return (PLACE_ALIASES[item.country.toLowerCase()] || []).includes(place) && (hay.includes(place) || !['bali', 'ubud', 'kerala', 'kovalam', 'tuscany', 'saturnia', 'patagonia', 'arkansas', 'hardy', 'grindelwald', 'rishikesh', 'goa', 'el chalten', 'el chaltén'].includes(place) || item.text.includes(place));
};

/** Scores every retreat. `strict` says whether the hard limits (place, price, length) were met. */
export function scoreItems(items: SearchItem[], parsed: ParsedSearch): { results: Scored[]; exact: boolean } {
  if (!parsed.raw) return { results: items.map((item) => ({ item, score: 0, reasons: [] })), exact: true };

  const scored = items.map((item) => {
    let score = 0;
    let fails = 0;
    const reasons: string[] = [];

    if (parsed.place) {
      if (inPlace(item, parsed.place)) { score += 6; reasons.push(`In ${item.place}`); } else fails++;
    }
    if (parsed.maxPrice != null) {
      if (item.price <= parsed.maxPrice) { score += 2; reasons.push(`From $${item.price.toLocaleString('en-US')}`); } else fails++;
    }
    if (parsed.minPrice != null && item.price < parsed.minPrice) fails++;
    if (parsed.maxNights != null) {
      if (item.nights <= parsed.maxNights) { score += 2; reasons.push(`${item.nights} nights`); } else fails++;
    }
    if (parsed.minNights != null && item.nights < parsed.minNights) fails++;

    THEMES.filter((theme) => parsed.themes.includes(theme.name)).forEach((theme) => {
      const hits = theme.look.filter((word) => item.text.includes(word)).length;
      if (hits) { score += 2 + hits; reasons.push(`Good for ${theme.label}`); }
    });
    parsed.words.forEach((word) => {
      if (item.text.includes(word)) { score += 3; if (reasons.length < 4) reasons.push(`Mentions "${word}"`); }
    });

    return { item, score, fails, reasons: [...new Set(reasons)].slice(0, 3) };
  });

  const wantsSomething = parsed.themes.length > 0 || parsed.words.length > 0;
  const exact = scored.filter((s) => s.fails === 0 && (!wantsSomething || s.score > 0));
  if (exact.length > 0) return { results: exact.sort((a, b) => b.score - a.score), exact: true };
  // Nothing fits everything: show the closest ones instead of an empty page.
  return { results: scored.sort((a, b) => a.fails - b.fails || b.score - a.score), exact: false };
}

/** Distance between two points in kilometres. */
export const distanceKm = (a: { lat: number; lon: number }, b: { lat: number; lon: number }) => {
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
};
