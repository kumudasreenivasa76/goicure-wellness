import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import {
  ArrowRight, BadgeCheck, CalendarDays, Heart, List, Loader2, LocateFixed, Map as MapIcon, MapPin, Moon, Search as SearchIcon,
  Sparkles, Star, Users, X, Zap,
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';
import { retreatDetails } from '@/data/retreatDetails';
import { useSearchRetreats } from '@/hooks/useSearchRetreats';
import { TileMap } from '@/components/search/TileMap';
import { distanceKm, parseSearch, scoreItems, type SearchItem } from '@/lib/smartSearch';

const WRAP = 'mx-auto w-full max-w-[1400px] px-5 md:px-8';
const SOFT_SHADOW = 'shadow-[0_1px_2px_rgba(16,24,40,0.04),0_14px_32px_-18px_rgba(16,24,40,0.22)]';
const SELECT = 'h-9 rounded-full border border-neutral-200 bg-white px-3 text-sm font-medium text-neutral-800 outline-none transition-colors hover:border-neutral-300 focus:border-[#174D3A]';
const WISHLIST_KEY = 'goiretreat-wishlist';
const SIDE_LABEL = 'text-xs font-semibold uppercase tracking-[0.1em] text-neutral-500';

const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const showDate = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

const EXAMPLES = [
  'A quiet week in Bali under $1,500',
  'Weekend break for stress relief',
  'Hiking and yoga in the mountains',
  'Ayurveda in India for better sleep',
  'First retreat, good for beginners',
];

const PRICE_OPTIONS = [['any', 'Any price'], ['600', 'Under $600'], ['1200', 'Under $1,200'], ['2000', 'Under $2,000']] as const;
const LENGTH_OPTIONS = [['any', 'Any length'], ['weekend', 'Weekend (up to 3 nights)'], ['short', '4 to 6 nights'], ['long', '7 nights or more']] as const;
const SORT_OPTIONS = [['best', 'Best match'], ['rating', 'Highest rated'], ['low', 'Price: low to high'], ['high', 'Price: high to low'], ['soon', 'Starting soonest'], ['near', 'Nearest to me']] as const;
type SortId = (typeof SORT_OPTIONS)[number][0];

const sampleItems: SearchItem[] = retreatDetails.map((r) => {
  const next = r.dates.find((d) => d.placesLeft > 0) || r.dates[0];
  const tags = [r.category, r.level, r.meals.style, ...r.meals.diets.slice(0, 1).map((d) => `${d} options`), `Up to ${r.groupSize} guests`, ...r.languages.slice(0, 2)];
  return {
    key: `s-${r.id}`, id: r.id, title: r.title, tagline: r.tagline, category: r.category, place: r.place, region: r.region, country: r.country,
    lat: r.lat, lon: r.lon, price: Math.min(...r.rooms.map((room) => room.price)), nights: r.nights, rating: r.rating, image: r.images[0],
    level: r.level, groupSize: r.groupSize, verified: r.verified, instant: r.instantBooking, tags,
    nextDate: next ? next.start : null, placesLeft: next ? next.placesLeft : null,
    text: [r.title, r.tagline, r.category, r.place, r.region, r.country, r.level, r.meals.style, ...r.overview, ...r.highlights, ...r.included, ...tags].join(' ').toLowerCase(),
  };
});

const readWishlist = (): number[] => {
  try { return JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]'); } catch { return []; }
};

const Search = () => {
  const [params] = useSearchParams();
  const route = useParams();

  // Other pages link here with different words (location, category, topic...). Fold them into one search.
  const startQuery = useMemo(() => {
    const price = params.get('price');
    const duration = params.get('duration');
    const parts = [
      params.get('q'), params.get('location'), route.location, params.get('category'), route.category, params.get('subcategory'), params.get('topic'),
      price === 'budget' ? 'budget' : price, duration,
      params.get('maxPrice') ? `under $${params.get('maxPrice')}` : null,
      params.get('minDuration') ? `${params.get('minDuration')} nights` : null,
    ];
    return parts.filter(Boolean).join(' ').replace(/[-_]/g, ' ').replace(/\ball\b/gi, '').trim();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [draft, setDraft] = useState(startQuery);
  const [query, setQuery] = useState(startQuery);
  const [aiNote, setAiNote] = useState('');
  const [thinking, setThinking] = useState(false);
  const [category, setCategory] = useState('all');
  const [maxPrice, setMaxPrice] = useState<(typeof PRICE_OPTIONS)[number][0]>('any');
  const [length, setLength] = useState<(typeof LENGTH_OPTIONS)[number][0]>('any');
  const [sort, setSort] = useState<SortId>(params.get('sort') === 'rating' ? 'rating' : params.get('sort') === 'upcoming' ? 'soon' : 'best');
  const [onlyVerified, setOnlyVerified] = useState(false);
  const [onlyInstant, setOnlyInstant] = useState(false);
  const [onlyBeginner, setOnlyBeginner] = useState(false);
  const [showMap, setShowMap] = useState(true);
  const [mobileMap, setMobileMap] = useState(false);
  const [me, setMe] = useState<{ lat: number; lon: number } | null>(null);
  const [locating, setLocating] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [wishlist, setWishlist] = useState<number[]>(readWishlist);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    try { localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist)); } catch { /* storage blocked */ }
  }, [wishlist]);

  // Retreats saved by hosts in the database are shown alongside the sample ones.
  const { data: dbRetreats } = useSearchRetreats({});
  const items = useMemo<SearchItem[]>(() => {
    const titles = new Set(sampleItems.map((i) => i.title.toLowerCase()));
    const fromDb: SearchItem[] = (dbRetreats || [])
      .filter((r) => r.title && !titles.has(String(r.title).toLowerCase()))
      .map((r, index) => {
        const nights = Math.max(1, (r.duration_days || 2) - 1);
        const tags = [r.category, r.fitness_level, ...(r.highlights || []).slice(0, 2)].filter(Boolean) as string[];
        return {
          key: `d-${r.id}`, id: r.id, title: r.title, tagline: r.tagline || '', category: r.category || 'Retreat',
          place: r.location_city || '', region: '', country: r.location_country || '',
          lat: r.latitude ?? null, lon: r.longitude ?? null, price: r.price_min || 0, nights, rating: r.rating || 0,
          image: r.hero_image || r.images?.[0] || sampleItems[index % sampleItems.length].image,
          level: r.fitness_level || '', groupSize: r.max_participants || 0, verified: true, instant: false, tags,
          nextDate: null, placesLeft: null,
          text: [r.title, r.tagline, r.category, r.location_city, r.location_country, r.description, ...tags].filter(Boolean).join(' ').toLowerCase(),
        };
      });
    return [...sampleItems, ...fromDb];
  }, [dbRetreats]);

  const categories = useMemo(() => [...new Set(items.map((i) => i.category))], [items]);
  const parsed = useMemo(() => parseSearch(query, items), [query, items]);

  const { results, exact } = useMemo(() => {
    const scored = scoreItems(items, parsed);
    let list = scored.results.filter(({ item }) => {
      if (category !== 'all' && item.category !== category) return false;
      if (maxPrice !== 'any' && item.price > Number(maxPrice)) return false;
      if (length === 'weekend' && item.nights > 3) return false;
      if (length === 'short' && (item.nights < 4 || item.nights > 6)) return false;
      if (length === 'long' && item.nights < 7) return false;
      if (onlyVerified && !item.verified) return false;
      if (onlyInstant && !item.instant) return false;
      if (onlyBeginner && !/all levels|beginner/i.test(item.level)) return false;
      return true;
    }).map((entry) => ({
      ...entry,
      km: me && entry.item.lat != null && entry.item.lon != null ? distanceKm(me, { lat: entry.item.lat, lon: entry.item.lon }) : null,
    }));

    if (sort === 'rating') list = [...list].sort((a, b) => b.item.rating - a.item.rating);
    if (sort === 'low') list = [...list].sort((a, b) => a.item.price - b.item.price);
    if (sort === 'high') list = [...list].sort((a, b) => b.item.price - a.item.price);
    if (sort === 'soon') list = [...list].sort((a, b) => (a.item.nextDate || '9999').localeCompare(b.item.nextDate || '9999'));
    if (sort === 'near' && me) list = [...list].sort((a, b) => (a.km ?? 1e9) - (b.km ?? 1e9));
    return { results: list, exact: scored.exact };
  }, [items, parsed, category, maxPrice, length, onlyVerified, onlyInstant, onlyBeginner, sort, me]);

  const points = useMemo(
    () => results.filter((r) => r.item.lat != null && r.item.lon != null).map((r) => ({ id: r.item.key, lat: r.item.lat as number, lon: r.item.lon as number, label: money(r.item.price) })),
    [results],
  );
  const fitKey = points.map((p) => p.id).join(',') + (me ? '-me' : '');

  const runSearch = async (text: string) => {
    const clean = text.trim();
    setDraft(clean);
    setQuery(clean);
    setAiNote('');
    if (clean.split(/\s+/).length < 3) return;
    // Ask the AI search service for a short explanation. The results never wait on it.
    setThinking(true);
    try {
      const reply = await Promise.race([
        supabase.functions.invoke('ai-natural-search', { body: { query: clean } }),
        new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 7000)),
      ]);
      const explanation = reply && 'data' in reply ? reply.data?.explanation : null;
      if (typeof explanation === 'string' && explanation.trim()) setAiNote(explanation.trim());
    } catch {
      // The service is not reachable: the search still works without the explanation.
    } finally {
      setThinking(false);
    }
  };

  const findNearMe = () => {
    if (me) { setMe(null); if (sort === 'near') setSort('best'); return; }
    if (!navigator.geolocation) { toast.error('This browser cannot share your location'); return; }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setMe({ lat: pos.coords.latitude, lon: pos.coords.longitude });
        setSort('near');
        setShowMap(true);
        setLocating(false);
        toast.success('Showing the nearest retreats first');
      },
      () => {
        setLocating(false);
        toast.error('We could not get your location. Allow location access in your browser and try again.');
      },
      { timeout: 10000, maximumAge: 300000 },
    );
  };

  const pickFromMap = (key: string) => {
    setPicked(key);
    setMobileMap(false);
    window.setTimeout(() => cardRefs.current[key]?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
  };

  const filtersOn = category !== 'all' || maxPrice !== 'any' || length !== 'any' || onlyVerified || onlyInstant || onlyBeginner;
  const clearAll = () => {
    setCategory('all'); setMaxPrice('any'); setLength('any'); setOnlyVerified(false); setOnlyInstant(false); setOnlyBeginner(false);
    setDraft(''); setQuery(''); setAiNote('');
  };

  const toggle = (on: boolean, set: (v: boolean) => void, label: string, Icon: typeof Zap) => (
    <button type="button" aria-pressed={on} onClick={() => set(!on)}
      className={cn('flex h-9 flex-shrink-0 items-center gap-1.5 rounded-full border px-3 text-sm font-medium transition-colors', on ? 'border-[#174D3A] bg-[#EAF2EA] text-[#174D3A]' : 'border-neutral-200 bg-white text-neutral-800 hover:border-neutral-300')}>
      <Icon className="h-4 w-4" /> {label}
    </button>
  );

  // One row in the left filter panel: a round mark for "pick one", a square mark for "tick any".
  const sideOption = (on: boolean, pick: () => void, label: string, count?: number, square = false) => (
    <button key={label} type="button" aria-pressed={on} onClick={pick}
      className={cn('flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm transition-colors', on ? 'bg-[#EAF2EA] font-medium text-[#174D3A]' : 'text-neutral-700 hover:bg-neutral-50')}>
      <span className={cn('flex h-4 w-4 flex-shrink-0 items-center justify-center border text-[0px]', square ? 'rounded' : 'rounded-full', on ? 'border-[#174D3A] bg-[#174D3A]' : 'border-neutral-300 bg-white')}>
        {on && <span className={cn('h-1.5 w-1.5 bg-white text-[0px]', square ? 'rounded-[1px]' : 'rounded-full')} />}
      </span>
      <span className="min-w-0 flex-1 truncate text-sm">{label}</span>
      {count != null && <span className="text-xs text-neutral-400">{count}</span>}
    </button>
  );

  return (
    <div className="min-h-screen bg-white font-jakarta text-neutral-800">
      <Header />

      {/* Search */}
      <section className="relative overflow-hidden bg-[#F4F8F5]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#CFE3D6]/70 blur-3xl" />
        <div className={cn(WRAP, 'relative py-6 md:py-8')}>
          <h1 className="font-outfit text-[26px] font-semibold leading-tight tracking-tight text-[#0F2F25] md:text-[32px]">Find your retreat</h1>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-neutral-600 md:text-[15px]">Describe what you want in your own words, or use the filters. The map shows where each retreat is.</p>

          <form onSubmit={(e) => { e.preventDefault(); runSearch(draft); }}
            className={cn('mt-4 flex max-w-3xl items-center gap-2 rounded-full border border-white/70 bg-white/90 py-1.5 pl-4 pr-1.5 backdrop-blur-xl', SOFT_SHADOW)}>
            <Sparkles className="h-5 w-5 flex-shrink-0 text-[#2F7A5C]" />
            <input
              type="search"
              aria-label="Describe the retreat you want"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Try: a quiet week in Bali under $1,500"
              className="h-10 w-full min-w-0 bg-transparent text-[15px] text-neutral-900 outline-none placeholder:text-neutral-400"
            />
            {draft && (
              <button type="button" aria-label="Clear search" onClick={() => { setDraft(''); setQuery(''); setAiNote(''); }} className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100"><X className="h-4 w-4" /></button>
            )}
            <Button type="submit" className="h-10 flex-shrink-0 rounded-full bg-[#174D3A] px-5 text-sm font-medium text-white hover:bg-[#123E2F]">
              <SearchIcon className="mr-2 h-4 w-4" /> AI search
            </Button>
          </form>

          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="text-[13px] text-neutral-500">Try:</span>
            {EXAMPLES.map((example) => (
              <button key={example} type="button" onClick={() => runSearch(example)}
                className="rounded-full border border-neutral-200 bg-white/80 px-3 py-1 text-[13px] text-neutral-700 backdrop-blur-md transition-colors hover:border-[#174D3A] hover:text-[#174D3A]">
                {example}
              </button>
            ))}
          </div>

          {query && (
            <div className="mt-4 max-w-3xl rounded-2xl border border-[#CFE3D6] bg-white/80 px-4 py-3 backdrop-blur-md">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-[#0F2F25]">We understood:</span>
                {parsed.understood.length > 0
                  ? parsed.understood.map((u) => <span key={u} className="rounded-full bg-[#EAF2EA] px-3 py-1 text-sm font-medium text-[#174D3A]">{u}</span>)
                  : <span className="text-sm text-neutral-600">a search for "{query}"</span>}
                {parsed.words.map((w) => <span key={w} className="rounded-full bg-neutral-100 px-3 py-1 text-sm text-neutral-700">"{w}"</span>)}
              </div>
              {thinking && <p className="mt-2 flex items-center gap-2 text-sm text-neutral-500"><Loader2 className="h-3.5 w-3.5 animate-spin" /> Asking the assistant for a summary…</p>}
              {aiNote && <p className="mt-2 text-[15px] leading-relaxed text-neutral-700">{aiNote}</p>}
              {!exact && <p className="mt-2 text-[15px] leading-relaxed text-amber-800">Nothing matches all of that yet, so here are the closest retreats.</p>}
            </div>
          )}
        </div>
      </section>

      {/* Filters */}
      <div className="sticky top-16 z-30 border-b border-neutral-200/80 bg-white/85 backdrop-blur-xl lg:hidden">
        <div className={cn(WRAP, 'flex items-center gap-2 overflow-x-auto py-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden')}>
          <button type="button" onClick={findNearMe} aria-pressed={Boolean(me)} disabled={locating}
            className={cn('flex h-9 flex-shrink-0 items-center gap-1.5 rounded-full border px-3 text-sm font-medium transition-colors', me ? 'border-[#174D3A] bg-[#174D3A] text-white' : 'border-[#174D3A]/40 bg-white text-[#174D3A] hover:bg-[#EAF2EA]')}>
            {locating ? <Loader2 className="h-4 w-4 animate-spin" /> : <LocateFixed className="h-4 w-4" />} {me ? 'Near me: on' : 'Near me'}
          </button>
          <select aria-label="Type of retreat" value={category} onChange={(e) => setCategory(e.target.value)} className={cn(SELECT, 'flex-shrink-0')}>
            <option value="all">All types</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select aria-label="Price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value as typeof maxPrice)} className={cn(SELECT, 'flex-shrink-0')}>
            {PRICE_OPTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
          <select aria-label="Length of stay" value={length} onChange={(e) => setLength(e.target.value as typeof length)} className={cn(SELECT, 'flex-shrink-0')}>
            {LENGTH_OPTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
          {toggle(onlyVerified, setOnlyVerified, 'Verified hosts', BadgeCheck)}
          {toggle(onlyInstant, setOnlyInstant, 'Instant booking', Zap)}
          {toggle(onlyBeginner, setOnlyBeginner, 'Beginner friendly', Sparkles)}
          {(filtersOn || query) && (
            <button type="button" onClick={clearAll} className="h-9 flex-shrink-0 rounded-full px-2 text-sm font-medium text-neutral-600 underline-offset-4 hover:underline">Clear all</button>
          )}
        </div>
      </div>

      {/* Results and map */}
      <section className={cn(WRAP, 'py-6')}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-outfit text-lg font-semibold text-[#0F2F25]">
            {results.length} {results.length === 1 ? 'retreat' : 'retreats'}{me && sort === 'near' ? ', nearest first' : ''}
          </p>
          <div className="flex items-center gap-2">
            <select aria-label="Sort by" value={sort} onChange={(e) => { const v = e.target.value as SortId; if (v === 'near' && !me) { findNearMe(); return; } setSort(v); }} className={SELECT}>
              {SORT_OPTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
            <button type="button" onClick={() => setShowMap(!showMap)} aria-pressed={showMap}
              className="hidden h-9 items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 text-sm font-medium text-neutral-800 hover:border-neutral-300 lg:flex">
              {showMap ? <List className="h-4 w-4" /> : <MapIcon className="h-4 w-4" />} {showMap ? 'Hide map' : 'Show map'}
            </button>
          </div>
        </div>

        <div className={cn('mt-4 grid gap-5', showMap ? 'lg:grid-cols-[215px_minmax(0,1fr)_minmax(0,36%)]' : 'lg:grid-cols-[215px_minmax(0,1fr)]')}>
          {/* Filters (desktop, left side) */}
          <aside className="hidden lg:block">
            <div className={cn('sticky top-20 max-h-[calc(100vh-100px)] space-y-5 overflow-y-auto rounded-2xl border border-neutral-200/80 bg-white p-4', SOFT_SHADOW)}>
              <div className="flex items-center justify-between">
                <p className="font-outfit text-base font-semibold text-[#0F2F25]">Filters</p>
                {(filtersOn || query) && <button type="button" onClick={clearAll} className="text-[13px] font-medium text-[#174D3A] hover:underline">Clear all</button>}
              </div>
              <button type="button" onClick={findNearMe} aria-pressed={Boolean(me)} disabled={locating}
                className={cn('flex h-9 w-full items-center justify-center gap-1.5 rounded-full border text-sm font-medium transition-colors', me ? 'border-[#174D3A] bg-[#174D3A] text-white' : 'border-[#174D3A]/40 bg-white text-[#174D3A] hover:bg-[#EAF2EA]')}>
                {locating ? <Loader2 className="h-4 w-4 animate-spin" /> : <LocateFixed className="h-4 w-4" />} {me ? 'Near me: on' : 'Near me'}
              </button>
              <div>
                <p className={SIDE_LABEL}>Type of retreat</p>
                <div className="mt-2 space-y-0.5">
                  {sideOption(category === 'all', () => setCategory('all'), 'All types', items.length)}
                  {categories.map((c) => sideOption(category === c, () => setCategory(c), c, items.filter((i) => i.category === c).length))}
                </div>
              </div>
              <div>
                <p className={SIDE_LABEL}>Price per person</p>
                <div className="mt-2 space-y-0.5">
                  {PRICE_OPTIONS.map(([v, l]) => sideOption(maxPrice === v, () => setMaxPrice(v), l))}
                </div>
              </div>
              <div>
                <p className={SIDE_LABEL}>Length of stay</p>
                <div className="mt-2 space-y-0.5">
                  {LENGTH_OPTIONS.map(([v, l]) => sideOption(length === v, () => setLength(v), l))}
                </div>
              </div>
              <div>
                <p className={SIDE_LABEL}>More</p>
                <div className="mt-2 space-y-0.5">
                  {sideOption(onlyVerified, () => setOnlyVerified(!onlyVerified), 'Verified hosts', undefined, true)}
                  {sideOption(onlyInstant, () => setOnlyInstant(!onlyInstant), 'Instant booking', undefined, true)}
                  {sideOption(onlyBeginner, () => setOnlyBeginner(!onlyBeginner), 'Beginner friendly', undefined, true)}
                </div>
              </div>
            </div>
          </aside>

          {/* List */}
          <div className={cn('space-y-4', !showMap && 'grid gap-4 space-y-0 md:grid-cols-2')}>
            {results.length === 0 && (
              <div className="rounded-2xl border border-dashed border-neutral-300 bg-[#F6F8F5] px-6 py-14 text-center">
                <p className="font-outfit text-xl font-semibold text-[#0F2F25]">No retreats match those filters</p>
                <p className="mx-auto mt-1 max-w-sm text-[15px] leading-relaxed text-neutral-600">Try removing a filter or searching for something broader.</p>
                <Button onClick={clearAll} className="mt-5 h-11 rounded-full bg-[#174D3A] px-6 text-[15px] font-medium text-white hover:bg-[#123E2F]">Clear all filters</Button>
              </div>
            )}
            {results.map(({ item, reasons, km }) => {
              const saved = typeof item.id === 'number' && wishlist.includes(item.id);
              const isPicked = picked === item.key;
              return (
                <article
                  key={item.key}
                  ref={(el) => { cardRefs.current[item.key] = el; }}
                  onMouseEnter={() => setPicked(item.key)}
                  className={cn('group relative grid overflow-hidden rounded-2xl border bg-white transition-all duration-300 sm:grid-cols-[170px_1fr]', SOFT_SHADOW, isPicked ? 'border-[#174D3A] ring-1 ring-[#174D3A]' : 'border-neutral-200/80 hover:border-neutral-300')}
                >
                  <Link to={`/retreat/${item.id}`} className="relative block min-h-[150px] overflow-hidden">
                    <img src={item.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute left-3 top-3 rounded-full border border-white/50 bg-white/80 px-2.5 py-0.5 text-xs font-semibold text-[#0F2F25] backdrop-blur-md max-w-[calc(100%-56px)] truncate">{item.category}</span>
                  </Link>
                  {typeof item.id === 'number' && (
                    <button type="button" aria-pressed={saved} aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                      onClick={() => setWishlist((prev) => (saved ? prev.filter((x) => x !== item.id) : [...prev, item.id as number]))}
                      className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/50 bg-white/80 shadow-sm backdrop-blur-md hover:bg-white sm:left-[130px] sm:right-auto">
                      <Heart className={cn('h-4 w-4', saved ? 'fill-rose-500 text-rose-500' : 'text-neutral-700')} />
                    </button>
                  )}
                  <div className="flex flex-col p-4">
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-neutral-500">
                      <span className="flex items-center gap-1 text-[13px]"><MapPin className="h-3.5 w-3.5" /> {[item.place, item.country].filter(Boolean).join(', ')}</span>
                      {km != null && <span className="rounded-full bg-[#EEF4FF] px-2.5 py-0.5 text-[13px] font-medium text-[#1D4ED8]">{km < 10 ? km.toFixed(1) : Math.round(km).toLocaleString('en-US')} km from you</span>}
                    </p>
                    <Link to={`/retreat/${item.id}`} className="mt-1 block font-outfit text-[17px] font-semibold leading-snug text-[#0F2F25] hover:underline">{item.title}</Link>
                    {item.tagline && <p className="mt-0.5 line-clamp-1 text-sm leading-relaxed text-neutral-600">{item.tagline}</p>}

                    {reasons.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {reasons.map((reason) => <span key={reason} className="flex items-center gap-1 rounded-full bg-[#EAF2EA] px-2 py-0.5 text-xs font-medium text-[#174D3A]"><Sparkles className="h-3 w-3" /> {reason}</span>)}
                      </div>
                    )}

                    <div className="mt-2 flex flex-wrap gap-1">
                      {item.verified && <span className="flex items-center gap-1 rounded-full border border-neutral-200 px-2 py-0.5 text-xs text-neutral-700"><BadgeCheck className="h-3.5 w-3.5 text-[#174D3A]" /> Verified host</span>}
                      {item.instant && <span className="flex items-center gap-1 rounded-full border border-neutral-200 px-2 py-0.5 text-xs text-neutral-700"><Zap className="h-3.5 w-3.5 text-amber-500" /> Instant booking</span>}
                      {item.tags.filter((t) => t && t !== item.category).slice(0, 3).map((tag) => (
                        <span key={tag} className="rounded-full border border-neutral-200 px-2 py-0.5 text-xs text-neutral-700">{tag}</span>
                      ))}
                    </div>

                    <div className="mt-auto pt-3"><div className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-100 pt-3">
                      <div className="flex flex-wrap gap-x-4 gap-y-1">
                        {item.rating > 0 && <span className="flex items-center gap-1 text-[13px] text-neutral-700"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {item.rating}</span>}
                        <span className="flex items-center gap-1 text-[13px] text-neutral-700"><Moon className="h-4 w-4 text-neutral-400" /> {item.nights} nights</span>
                        {item.groupSize > 0 && <span className="flex items-center gap-1 text-[13px] text-neutral-700"><Users className="h-4 w-4 text-neutral-400" /> Up to {item.groupSize}</span>}
                        {item.nextDate && <span className="flex items-center gap-1 text-[13px] text-neutral-700"><CalendarDays className="h-4 w-4 text-neutral-400" /> Next: {showDate(item.nextDate)}{item.placesLeft != null && item.placesLeft <= 4 ? `, ${item.placesLeft} places left` : ''}</span>}
                      </div>
                      <div className="flex items-center gap-3">
                        <p className="text-[13px] text-neutral-500">from <span className="font-outfit text-xl font-semibold text-[#0F2F25]">{money(item.price)}</span></p>
                        <Button asChild className="h-9 rounded-full bg-[#174D3A] px-4 text-sm font-medium text-white hover:bg-[#123E2F]">
                          <Link to={`/retreat/${item.id}`} className="text-sm">View <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
                        </Button>
                      </div>
                    </div></div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Map (desktop) */}
          {showMap && (
            <div className="hidden lg:block">
              <div className={cn('sticky top-20 overflow-hidden rounded-2xl border border-neutral-200/80', SOFT_SHADOW)}>
                <TileMap points={points} selectedId={picked} onSelect={pickFromMap} user={me} fitKey={fitKey} className="h-[calc(100vh-100px)] min-h-[420px] w-full" />
                {points.length === 0 && <p className="absolute inset-x-0 top-1/2 mx-auto w-fit rounded-full bg-white/90 px-4 py-2 text-sm text-neutral-700 shadow">No retreats to show on the map</p>}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Map (phone) */}
      <button type="button" onClick={() => setMobileMap(true)}
        className="fixed bottom-5 left-1/2 z-40 flex h-12 -translate-x-1/2 items-center gap-2 rounded-full bg-[#0F2F25] px-6 text-[15px] font-medium text-white shadow-xl lg:hidden">
        <MapIcon className="h-4 w-4" /> Show map
      </button>
      {mobileMap && (
        <div className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden">
          <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-3">
            <p className="font-outfit text-lg font-semibold text-[#0F2F25]">{results.length} retreats on the map</p>
            <button type="button" aria-label="Close map" onClick={() => setMobileMap(false)} className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200"><X className="h-4 w-4" /></button>
          </div>
          <TileMap points={points} selectedId={picked} onSelect={pickFromMap} user={me} fitKey={`${fitKey}-m`} className="flex-1" />
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Search;
