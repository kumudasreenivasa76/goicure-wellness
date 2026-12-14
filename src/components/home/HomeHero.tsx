import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CalendarDays, Droplets, Flower2, Leaf, MapPin, Mountain, Search } from 'lucide-react';
import heroImage from '@/assets/hero-wellness.jpg';
import { destinations } from '@/data/destinations';

const TYPES = [
  { value: 'yoga', label: 'Yoga' },
  { value: 'meditation', label: 'Meditation' },
  { value: 'detox', label: 'Detox' },
  { value: 'ayurveda', label: 'Ayurveda' },
  { value: 'spa', label: 'Spa and wellness' },
  { value: 'nature', label: 'Nature and adventure' },
];

const EXPLORE = [
  { title: 'Yoga & Mindfulness', to: '/yoga', icon: Flower2 },
  { title: 'Detox & Wellness', to: '/detox', icon: Droplets },
  { title: 'Nature & Adventure', to: '/nature', icon: Mountain },
  { title: 'Healing & Recovery', to: '/ayurveda', icon: Leaf },
];

const FIELD = 'w-full appearance-none bg-transparent text-[15px] text-neutral-600 outline-none';
const FIELD_LABEL = 'block text-[15px] font-medium text-neutral-900';

/** The top of the homepage: headline, search bar and the four main kinds of retreat. */
export function HomeHero() {
  const navigate = useNavigate();
  const [where, setWhere] = useState('');
  const [type, setType] = useState('');
  const [date, setDate] = useState('');

  const search = (event: React.FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (where) params.set('location', where);
    if (type) params.set('category', type);
    if (date) params.set('date', date);
    navigate(`/search${params.toString() ? `?${params}` : ''}`);
  };

  return (
    <>
      <section className="relative">
        <div className="relative h-[460px] overflow-hidden md:h-[540px]">
          <img src={heroImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/60 to-transparent" />
          <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-6 pb-16">
            <h1 className="font-playfair text-[44px] leading-[1.05] text-[#12301F] md:text-[72px]">
              Find Your
              <span className="block font-playfair text-[44px] italic leading-[1.1] text-[#2F6B2F] md:text-[72px]">Inner Peace</span>
            </h1>
            <p className="mt-5 max-w-md text-lg leading-snug text-neutral-700 md:text-xl">Curated wellness retreats for healing, balance, and transformation.</p>
            <span className="mt-6 block h-1 w-20 rounded-full bg-[#2F6B2F]" />
          </div>
        </div>

        <form onSubmit={search} className="relative z-10 mx-auto -mt-10 max-w-5xl px-4">
          <div className="grid gap-2 rounded-[28px] border border-neutral-100 bg-white p-3 shadow-[0_12px_40px_-12px_rgba(18,48,31,0.25)] md:grid-cols-[1fr_1fr_1fr_auto] md:items-center md:gap-0 md:rounded-full md:p-2.5 md:pl-6">
            <label className="flex items-center gap-3 px-2 py-1.5 md:border-r md:border-neutral-200 md:pr-4">
              <MapPin className="h-6 w-6 shrink-0 text-[#2F6B2F]" />
              <span className="min-w-0 flex-1">
                <span className={FIELD_LABEL}>Where</span>
                <select value={where} onChange={(e) => setWhere(e.target.value)} className={FIELD}>
                  <option value="">Any destination</option>
                  {destinations.map((d) => <option key={d.slug} value={d.country.toLowerCase()}>{d.place}, {d.country}</option>)}
                </select>
              </span>
            </label>
            <label className="flex items-center gap-3 px-2 py-1.5 md:border-r md:border-neutral-200 md:px-5">
              <Flower2 className="h-6 w-6 shrink-0 text-[#2F6B2F]" />
              <span className="min-w-0 flex-1">
                <span className={FIELD_LABEL}>Retreat type</span>
                <select value={type} onChange={(e) => setType(e.target.value)} className={FIELD}>
                  <option value="">Yoga, detox, healing…</option>
                  {TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </span>
            </label>
            <label className="flex items-center gap-3 px-2 py-1.5 md:px-5">
              <CalendarDays className="h-6 w-6 shrink-0 text-[#2F6B2F]" />
              <span className="min-w-0 flex-1">
                <span className={FIELD_LABEL}>Dates</span>
                <input type="date" value={date} min={new Date().toISOString().slice(0, 10)} onChange={(e) => setDate(e.target.value)} className={FIELD} aria-label="Start date" />
              </span>
            </label>
            <button type="submit" className="flex h-13 items-center justify-center gap-2 rounded-full bg-[#2F6B2F] px-8 py-3.5 text-base font-medium text-white transition-colors hover:bg-[#265826]">
              <Search className="h-5 w-5" /> Search
            </button>
          </div>
        </form>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 pt-14">
        <div className="flex items-center justify-center gap-6">
          <span className="hidden h-px w-16 bg-[#2F6B2F]/50 sm:block" />
          <h2 className="font-playfair text-[32px] text-[#12301F] md:text-[40px]">Explore Retreats</h2>
          <span className="hidden h-px w-16 bg-[#2F6B2F]/50 sm:block" />
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {EXPLORE.map((item) => (
            <Link key={item.title} to={item.to} className="flex flex-col items-center gap-4 rounded-2xl border border-neutral-200 bg-[#F7F9F5] px-4 py-8 text-center transition-colors hover:border-[#2F6B2F]/50 hover:bg-white">
              <item.icon className="h-11 w-11 text-[#2F6B2F]" strokeWidth={1.5} />
              <span className="text-lg font-medium text-[#12301F]">{item.title}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
