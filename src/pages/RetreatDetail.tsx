import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import {
  BadgeCheck, Check, ChevronLeft, ChevronRight, Clock, Heart, Languages, MapPin, Minus, Navigation, Plus, Share2,
  Star, Users, Utensils, X, Zap,
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { getRetreatDetails, retreatDetails } from '@/data/retreatDetails';
import { destinationFor } from '@/data/destinations';
import { DestinationGuide } from '@/components/DestinationGuide';

const WISHLIST_KEY = 'goiretreat-wishlist';
const CARD = 'rounded-xl border border-neutral-200 bg-white';
const H2 = 'font-outfit text-xl font-semibold text-[#0F2F25]';
const BODY = 'text-[15px] leading-relaxed text-neutral-700';

const SECTIONS = [
  ['overview', 'Overview'], ['dates', 'Dates and rooms'], ['schedule', 'Schedule'], ['food', 'Food'], ['included', "What's included"],
  ['hosts', 'Hosts'], ['location', 'Location'], ['area', 'The area'], ['reviews', 'Reviews'], ['policies', 'Policies and questions'],
] as const;

const day = (iso: string, withYear = false) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(withYear ? { year: 'numeric' } : {}) });
const money = (amount: number) => `$${amount.toLocaleString('en-US')}`;

const loadWishlist = (): number[] => {
  try {
    const saved = JSON.parse(localStorage.getItem(WISHLIST_KEY) ?? '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const RetreatDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const retreat = getRetreatDetails(id);

  const [dateIndex, setDateIndex] = useState(0);
  const [roomIndex, setRoomIndex] = useState(0);
  const [guests, setGuests] = useState(1);
  const [addOns, setAddOns] = useState<string[]>([]);
  const [saved, setSaved] = useState(() => loadWishlist().includes(retreat.id));
  const [photo, setPhoto] = useState<number | null>(null);
  const [active, setActive] = useState<string>('overview');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // A different retreat was opened: start its choices again.
  useEffect(() => {
    setDateIndex(0); setRoomIndex(0); setGuests(1); setAddOns([]); setPhoto(null); setOpenFaq(0);
    setSaved(loadWishlist().includes(retreat.id));
    document.title = `${retreat.title} | GoiRetreat`;
  }, [retreat.id, retreat.title]);

  useEffect(() => {
    const onScroll = () => {
      const line = window.scrollY + 180;
      let current: string = SECTIONS[0][0];
      for (const [sectionId] of SECTIONS) {
        const element = document.getElementById(sectionId);
        if (element && element.offsetTop <= line) current = sectionId;
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTo = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY - 140, behavior: 'smooth' });
  };

  const date = retreat.dates[dateIndex] ?? retreat.dates[0];
  const room = retreat.rooms[roomIndex] ?? retreat.rooms[0];
  const maxGuests = Math.max(1, Math.min(date.placesLeft, room.placesLeft, 6));
  const people = Math.min(guests, maxGuests);
  const extras = retreat.addOns.filter((a) => addOns.includes(a.name)).reduce((sum, a) => sum + a.price, 0);
  const total = (room.price + extras) * people;
  const dueNow = Math.min(total, retreat.deposit * people);
  const average = retreat.reviews.reduce((sum, r) => sum + r.rating, 0) / retreat.reviews.length;
  const fromPrice = Math.min(...retreat.rooms.map((r) => r.price));
  const where = `${retreat.place}, ${retreat.region}, ${retreat.country}`;

  const span = 0.06;
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${retreat.lon - span}%2C${retreat.lat - span * 0.6}%2C${retreat.lon + span}%2C${retreat.lat + span * 0.6}&layer=mapnik&marker=${retreat.lat}%2C${retreat.lon}`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${retreat.lat},${retreat.lon}`;
  const biggerMap = `https://www.openstreetmap.org/?mlat=${retreat.lat}&mlon=${retreat.lon}#map=12/${retreat.lat}/${retreat.lon}`;

  const toggleSaved = () => {
    const list = loadWishlist();
    const next = saved ? list.filter((x) => x !== retreat.id) : [...list, retreat.id];
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
    setSaved(!saved);
    toast.success(saved ? 'Removed from your wishlist' : 'Saved to your wishlist');
  };

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: retreat.title, url: window.location.href });
      else { await navigator.clipboard.writeText(window.location.href); toast.success('Link copied'); }
    } catch { /* closed without sharing */ }
  };

  const book = () =>
    navigate(`/booking/${retreat.id}`, {
      state: { retreat: retreat.title, startDate: new Date(`${date.start}T00:00:00`), guests: people, price: room.price + extras, room: room.name },
    });

  const destination = destinationFor(retreat.place);
  const others = retreatDetails.filter((r) => r.id !== retreat.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-neutral-50 font-jakarta">
      <Header />

      <div className="mx-auto max-w-6xl px-4 pt-5">
        <nav className="flex flex-wrap items-center gap-1.5 text-[13px] text-neutral-500" aria-label="Breadcrumb">
          <Link to="/search" className="text-[13px] hover:text-neutral-800">Retreats</Link><ChevronRight className="h-3.5 w-3.5" />
          <Link to={`/retreats/${encodeURIComponent(retreat.country.toLowerCase())}`} className="text-[13px] hover:text-neutral-800">{retreat.country}</Link><ChevronRight className="h-3.5 w-3.5" />
          <span className="text-[13px] text-neutral-700">{retreat.category}</span>
        </nav>

        <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 max-w-3xl">
            <h1 className="font-outfit text-[28px] font-semibold leading-tight text-[#0F2F25] md:text-[34px]">{retreat.title}</h1>
            <p className="mt-1.5 text-base text-neutral-600">{retreat.tagline}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <button type="button" onClick={() => goTo('location')} className="flex items-center gap-1.5 text-sm text-neutral-700 underline-offset-2 hover:underline"><MapPin className="h-4 w-4" /> {where}</button>
              <button type="button" onClick={() => goTo('reviews')} className="flex items-center gap-1.5 text-sm text-neutral-700 underline-offset-2 hover:underline"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {average.toFixed(1)} from {retreat.reviews.length} reviews</button>
              {retreat.verified && <span className="flex items-center gap-1.5 text-sm text-[#174D3A]"><BadgeCheck className="h-4 w-4" /> Verified host</span>}
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="h-9 rounded-lg bg-white text-sm" onClick={share}><Share2 className="mr-1.5 h-4 w-4" /> Share</Button>
            <Button variant="outline" className="h-9 rounded-lg bg-white text-sm" onClick={toggleSaved} aria-pressed={saved}><Heart className={cn('mr-1.5 h-4 w-4', saved && 'fill-red-500 text-red-500')} /> {saved ? 'Saved' : 'Save'}</Button>
          </div>
        </div>

        {/* Photos */}
        <div className="mt-5 grid h-[300px] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-xl md:h-[440px]">
          {retreat.images.slice(0, 5).map((src, index) => (
            <button key={src + index} type="button" onClick={() => setPhoto(index)} aria-label={`Open photo ${index + 1}`}
              className={cn('relative overflow-hidden', index === 0 ? 'col-span-4 row-span-2 md:col-span-2' : 'hidden md:block')}>
              <img src={src} alt={index === 0 ? retreat.title : ''} className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]" />
              {index === 4 && <span className="absolute bottom-3 right-3 rounded-lg bg-white px-3 py-1.5 text-[13px] font-medium text-neutral-900 shadow">See all {retreat.images.length} photos</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Section links */}
      <div className="sticky top-[72px] z-30 mt-6 border-y border-neutral-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl gap-6 overflow-x-auto px-4">
          {SECTIONS.map(([sectionId, label]) => (
            <button key={sectionId} type="button" onClick={() => goTo(sectionId)}
              className={cn('-mb-px whitespace-nowrap border-b-2 py-3 text-sm font-medium transition-colors', active === sectionId ? 'border-[#174D3A] text-neutral-900' : 'border-transparent text-neutral-500 hover:text-neutral-800')}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0 space-y-10">
          {/* Overview */}
          <section id="overview">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: Clock, label: 'Length', value: `${retreat.nights + 1} days, ${retreat.nights} nights` },
                { icon: Users, label: 'Group size', value: `Up to ${retreat.groupSize}` },
                { icon: Zap, label: 'Level', value: retreat.level },
                { icon: Languages, label: 'Taught in', value: retreat.languages.join(', ') },
              ].map((fact) => (
                <div key={fact.label} className={cn(CARD, 'p-4')}>
                  <fact.icon className="h-4 w-4 text-[#174D3A]" />
                  <p className="mt-2 text-xs text-neutral-500">{fact.label}</p>
                  <p className="text-sm font-medium text-neutral-900">{fact.value}</p>
                </div>
              ))}
            </div>
            <h2 className={cn(H2, 'mt-8')}>About this retreat</h2>
            <div className="mt-3 space-y-3">{retreat.overview.map((text) => <p key={text} className={BODY}>{text}</p>)}</div>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {retreat.highlights.map((item) => <li key={item} className="flex items-center gap-2 text-[15px] text-neutral-800"><Check className="h-4 w-4 shrink-0 text-[#174D3A]" /> {item}</li>)}
            </ul>
          </section>

          {/* Dates and rooms */}
          <section id="dates">
            <h2 className={H2}>Dates</h2>
            <p className="mt-1 text-sm text-neutral-500">Pick the dates that suit you. The booking box updates to match.</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {retreat.dates.map((option, index) => (
                <button key={option.start} type="button" onClick={() => setDateIndex(index)} aria-pressed={dateIndex === index}
                  className={cn('rounded-xl border bg-white p-4 text-left transition-colors', dateIndex === index ? 'border-[#174D3A] ring-1 ring-[#174D3A]' : 'border-neutral-200 hover:border-neutral-300')}>
                  <span className="block text-[15px] font-medium text-neutral-900">{day(option.start)} to {day(option.end, true)}</span>
                  <span className={cn('mt-1 block text-[13px]', option.placesLeft <= 4 ? 'text-amber-800' : 'text-neutral-500')}>{option.placesLeft <= 4 ? `Only ${option.placesLeft} places left` : `${option.placesLeft} places left`}</span>
                </button>
              ))}
            </div>

            <h2 className={cn(H2, 'mt-8')}>Rooms</h2>
            <p className="mt-1 text-sm text-neutral-500">Prices are per person for the whole stay, with everything listed under "What's included".</p>
            <div className="mt-3 space-y-2">
              {retreat.rooms.map((option, index) => (
                <button key={option.name} type="button" onClick={() => setRoomIndex(index)} aria-pressed={roomIndex === index}
                  className={cn('flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-4 text-left transition-colors', roomIndex === index ? 'border-[#174D3A] ring-1 ring-[#174D3A]' : 'border-neutral-200 hover:border-neutral-300')}>
                  <span>
                    <span className="block text-[15px] font-medium text-neutral-900">{option.name}</span>
                    <span className="block text-[13px] text-neutral-500">{option.detail} · {option.placesLeft} left</span>
                  </span>
                  <span className="font-outfit text-lg font-semibold text-[#0F2F25]">{money(option.price)}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Schedule */}
          <section id="schedule">
            <h2 className={H2}>Daily schedule</h2>
            <p className="mt-1 text-sm text-neutral-500">Times can shift a little with the weather and the group.</p>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              {retreat.schedule.map((part) => (
                <div key={part.title} className={cn(CARD, 'p-4')}>
                  <h3 className="font-outfit text-[15px] font-semibold text-[#0F2F25]">{part.title}</h3>
                  <ul className="mt-2 space-y-1.5">
                    {part.sessions.map(([time, name]) => (
                      <li key={time + name} className="flex gap-3 text-sm text-neutral-800"><span className="w-11 shrink-0 text-sm tabular-nums text-neutral-500">{time}</span>{name}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Food */}
          <section id="food">
            <h2 className={H2}>Food</h2>
            <div className={cn(CARD, 'mt-3 p-5')}>
              <p className="flex items-center gap-2 text-[15px] font-medium text-neutral-900"><Utensils className="h-4 w-4 text-[#174D3A]" /> {retreat.meals.style}</p>
              <p className="mt-2 text-sm text-neutral-700">Served: {retreat.meals.served.join(', ')}.</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {retreat.meals.diets.map((diet) => <span key={diet} className="rounded-full bg-[#E8F1ED] px-2.5 py-0.5 text-xs font-medium text-[#174D3A]">{diet} on request</span>)}
              </div>
              <p className="mt-3 text-sm text-neutral-600">{retreat.meals.note}</p>
            </div>
          </section>

          {/* Included */}
          <section id="included">
            <h2 className={H2}>What's included</h2>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <div className={cn(CARD, 'p-5')}>
                <h3 className="text-sm font-medium text-neutral-900">In the price</h3>
                <ul className="mt-2 space-y-1.5">{retreat.included.map((item) => <li key={item} className="flex gap-2 text-sm text-neutral-800"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#174D3A]" /> {item}</li>)}</ul>
              </div>
              <div className={cn(CARD, 'p-5')}>
                <h3 className="text-sm font-medium text-neutral-900">Not in the price</h3>
                <ul className="mt-2 space-y-1.5">{retreat.notIncluded.map((item) => <li key={item} className="flex gap-2 text-sm text-neutral-700"><X className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400" /> {item}</li>)}</ul>
              </div>
            </div>
          </section>

          {/* Hosts */}
          <section id="hosts">
            <h2 className={H2}>Your hosts</h2>
            <div className={cn(CARD, 'mt-3 p-5')}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="flex items-center gap-1.5 text-[15px] font-medium text-neutral-900">{retreat.host.name} {retreat.verified && <BadgeCheck className="h-4 w-4 text-[#174D3A]" />}</p>
                  <p className="text-[13px] text-neutral-500">Hosting since {retreat.host.since} · {retreat.host.replyTime}</p>
                </div>
                <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => navigate('/contact')}>Ask the host a question</Button>
              </div>
              <p className="mt-3 text-sm text-neutral-700">{retreat.host.about}</p>
              {retreat.verified && <p className="mt-2 text-[13px] text-neutral-500">Verified means we have checked the host's identity, business details and the address of the retreat.</p>}
            </div>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {retreat.team.map((person) => (
                <div key={person.name} className={cn(CARD, 'flex gap-4 p-4')}>
                  <img src={person.photo} alt={person.name} className="h-14 w-14 shrink-0 rounded-full object-cover" />
                  <div className="min-w-0">
                    <p className="text-[15px] font-medium text-neutral-900">{person.name}</p>
                    <p className="text-[13px] text-neutral-500">{person.role} · {person.credentials.join(', ')}</p>
                    <p className="mt-1.5 text-sm text-neutral-700">{person.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Location */}
          <section id="location">
            <h2 className={H2}>Location</h2>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-600"><MapPin className="h-4 w-4" /> {where}</p>
            <div className={cn(CARD, 'mt-3 overflow-hidden')}>
              <iframe src={mapSrc} title={`Map showing ${retreat.place}`} loading="lazy" className="h-[360px] w-full border-0" />
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 px-4 py-3">
                <p className="text-[13px] text-neutral-500">The pin shows the town. The exact address is sent with your booking confirmation.</p>
                <div className="flex gap-2">
                  <a href={directions} target="_blank" rel="noreferrer" className="flex h-9 items-center gap-1.5 rounded-lg bg-[#174D3A] px-3 text-sm font-medium text-white hover:bg-[#123E2F]"><Navigation className="h-4 w-4" /> Get directions</a>
                  <a href={biggerMap} target="_blank" rel="noreferrer" className="flex h-9 items-center rounded-lg border border-neutral-200 bg-white px-3 text-sm font-medium text-neutral-800 hover:bg-neutral-50">Bigger map</a>
                </div>
              </div>
            </div>
            <h3 className="mt-5 text-sm font-medium text-neutral-900">Getting there</h3>
            <ul className="mt-2 space-y-1.5">{retreat.gettingThere.map((line) => <li key={line} className="flex gap-2 text-sm text-neutral-700"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#174D3A]" /> {line}</li>)}</ul>
          </section>

          {/* The area */}
          {destination && (
            <section id="area">
              <h2 className={H2}>What {destination.place} is like</h2>
              <p className={cn(BODY, 'mt-2')}>{destination.summary}</p>
              <div className="mt-3"><DestinationGuide destination={destination} /></div>
              <Link to={`/destinations#${destination.slug}`} className="mt-3 inline-block text-sm font-medium text-[#174D3A] underline underline-offset-2">More about {destination.place}</Link>
            </section>
          )}

          {/* Reviews */}
          <section id="reviews">
            <h2 className={H2}>Guest reviews</h2>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-600"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {average.toFixed(1)} out of 5, from {retreat.reviews.length} guests who stayed</p>
            <div className="mt-3 space-y-3">
              {retreat.reviews.map((review) => (
                <div key={review.author} className={cn(CARD, 'p-4')}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-medium text-neutral-900">{review.author}</p>
                    <p className="text-[13px] text-neutral-500">{review.date}</p>
                  </div>
                  <div className="mt-1 flex gap-0.5" aria-label={`${review.rating} out of 5`}>
                    {[1, 2, 3, 4, 5].map((n) => <Star key={n} className={cn('h-3.5 w-3.5', n <= review.rating ? 'fill-amber-400 text-amber-400' : 'text-neutral-300')} />)}
                  </div>
                  <p className="mt-2 text-sm text-neutral-700">{review.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Policies and FAQ */}
          <section id="policies">
            <h2 className={H2}>Cancellation</h2>
            <ul className={cn(CARD, 'mt-3 space-y-2 p-5')}>
              {retreat.cancellation.map((line) => <li key={line} className="flex gap-2 text-sm text-neutral-700"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#174D3A]" /> {line}</li>)}
            </ul>

            <h2 className={cn(H2, 'mt-8')}>Questions people ask</h2>
            <div className={cn(CARD, 'mt-3 divide-y divide-neutral-100')}>
              {retreat.faqs.map(([question, answer], index) => (
                <div key={question}>
                  <button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index} className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left text-[15px] font-medium text-neutral-900">
                    {question} {openFaq === index ? <Minus className="h-4 w-4 shrink-0 text-neutral-500" /> : <Plus className="h-4 w-4 shrink-0 text-neutral-500" />}
                  </button>
                  {openFaq === index && <p className="px-5 pb-4 text-sm text-neutral-700">{answer}</p>}
                </div>
              ))}
            </div>
          </section>

          {/* More retreats */}
          <section>
            <h2 className={H2}>Other retreats you might like</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {others.map((other) => (
                <Link key={other.id} to={`/retreat/${other.id}`} className={cn(CARD, 'overflow-hidden transition-colors hover:border-neutral-300')}>
                  <img src={other.images[0]} alt="" className="h-32 w-full object-cover" />
                  <span className="block p-3">
                    <span className="block text-sm font-medium leading-snug text-neutral-900">{other.title}</span>
                    <span className="mt-1 block text-[13px] text-neutral-500">{other.place}, {other.country} · from {money(Math.min(...other.rooms.map((r) => r.price)))}</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Booking box */}
        <aside className="lg:sticky lg:top-[140px] lg:self-start">
          <div className={cn(CARD, 'p-5 shadow-sm')}>
            <p className="text-[13px] text-neutral-500">From</p>
            <p className="font-outfit text-[28px] font-semibold leading-none text-[#0F2F25]">{money(fromPrice)} <span className="font-jakarta text-sm font-normal text-neutral-500">per person</span></p>

            <div className="mt-4 space-y-3">
              <div>
                <label className="text-[13px] font-medium text-neutral-800">Dates</label>
                <Select value={String(dateIndex)} onValueChange={(v) => setDateIndex(Number(v))}>
                  <SelectTrigger className="mt-1.5 h-10 rounded-lg text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>{retreat.dates.map((option, index) => <SelectItem key={option.start} value={String(index)} className="text-sm">{day(option.start)} to {day(option.end, true)}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-[13px] font-medium text-neutral-800">Room</label>
                <Select value={String(roomIndex)} onValueChange={(v) => setRoomIndex(Number(v))}>
                  <SelectTrigger className="mt-1.5 h-10 rounded-lg text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>{retreat.rooms.map((option, index) => <SelectItem key={option.name} value={String(index)} className="text-sm">{option.name}, {money(option.price)}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-neutral-800">Guests</span>
                <div className="flex items-center gap-3">
                  <button type="button" aria-label="One guest fewer" disabled={people <= 1} onClick={() => setGuests(people - 1)} className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 disabled:opacity-40"><Minus className="h-3.5 w-3.5" /></button>
                  <span className="w-4 text-center text-sm font-medium tabular-nums text-neutral-900">{people}</span>
                  <button type="button" aria-label="One guest more" disabled={people >= maxGuests} onClick={() => setGuests(people + 1)} className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 disabled:opacity-40"><Plus className="h-3.5 w-3.5" /></button>
                </div>
              </div>

              {retreat.addOns.length > 0 && (
                <div className="border-t border-neutral-100 pt-3">
                  <p className="text-[13px] font-medium text-neutral-800">Extras (optional)</p>
                  <div className="mt-1.5 space-y-1.5">
                    {retreat.addOns.map((extra) => (
                      <label key={extra.name} className="flex cursor-pointer items-start gap-2 text-sm text-neutral-700">
                        <input type="checkbox" className="mt-1 accent-[#174D3A]" checked={addOns.includes(extra.name)} onChange={(e) => setAddOns((prev) => (e.target.checked ? [...prev, extra.name] : prev.filter((x) => x !== extra.name)))} />
                        <span className="flex-1 text-sm">{extra.name}</span><span className="text-sm text-neutral-900">{money(extra.price)}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <dl className="mt-4 space-y-1.5 border-t border-neutral-100 pt-4">
              <div className="flex justify-between text-sm text-neutral-700"><dt>{room.name} × {people}</dt><dd>{money(room.price * people)}</dd></div>
              {extras > 0 && <div className="flex justify-between text-sm text-neutral-700"><dt>Extras × {people}</dt><dd>{money(extras * people)}</dd></div>}
              <div className="flex justify-between text-[15px] font-semibold text-neutral-900"><dt>Total</dt><dd>{money(total)}</dd></div>
              <div className="flex justify-between text-[13px] text-neutral-500"><dt>To pay today (deposit)</dt><dd>{money(dueNow)}</dd></div>
            </dl>

            <Button className="mt-4 h-11 w-full rounded-lg bg-[#174D3A] text-[15px] text-white hover:bg-[#123E2F]" onClick={book}>
              {retreat.instantBooking ? 'Book now' : 'Request to book'}
            </Button>
            <p className="mt-2 text-center text-xs text-neutral-500">
              {retreat.instantBooking ? 'Your place is confirmed straight away.' : 'The host confirms within two days. You are not charged until then.'}
            </p>
            <p className="mt-1 text-center text-xs text-neutral-500">{retreat.cancellation[0]}</p>
          </div>
        </aside>
      </div>

      {/* Photo viewer */}
      <Dialog open={photo !== null} onOpenChange={(open) => !open && setPhoto(null)}>
        <DialogContent className="max-w-4xl border-0 bg-black p-0">
          <DialogTitle className="sr-only">Photos of {retreat.title}</DialogTitle>
          {photo !== null && (
            <div className="relative">
              <img src={retreat.images[photo]} alt={`${retreat.title}, photo ${photo + 1}`} className="max-h-[80vh] w-full object-contain" />
              <button type="button" aria-label="Previous photo" onClick={() => setPhoto((photo - 1 + retreat.images.length) % retreat.images.length)} className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90"><ChevronLeft className="h-5 w-5" /></button>
              <button type="button" aria-label="Next photo" onClick={() => setPhoto((photo + 1) % retreat.images.length)} className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90"><ChevronRight className="h-5 w-5" /></button>
              <p className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-xs text-white">{photo + 1} of {retreat.images.length}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default RetreatDetail;
