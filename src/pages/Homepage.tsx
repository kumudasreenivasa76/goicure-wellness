import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { ArrowRight, BadgeCheck, BookOpen, CalendarCheck, CalendarX, Check, ChevronLeft, ChevronRight, Compass, Gift, Heart, HeartHandshake, MapPin, Package, QrCode, Send, Sparkles, Star, Users, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';

// Images
import heroImage from '@/assets/hero-wellness-serene.jpg';
import retreatYogaImage from '@/assets/retreat-yoga-group.jpg';
import retreatAyurvedaImage from '@/assets/retreat-ayurveda-garden.jpg';
import retreatDetoxImage from '@/assets/retreat-detox-nutrition.jpg';
import retreatSpaImage from '@/assets/retreat-luxury.jpg';
import natureImage from '@/assets/retreat-mountain.jpg';
import retreatMindfulnessImage from '@/assets/retreat-mindfulness.jpg';
import retreatMedicalImage from '@/assets/retreat-medical.jpg';
import retreatMountainImage from '@/assets/retreat-swiss-mountain.jpg';
import categoryWomensImage from '@/assets/category-womens-wellness.jpg';
import retreatGalleryYogaImage from '@/assets/retreat-gallery-yoga.jpg';
import discoverTopRatedImage from '@/assets/discover-top-rated.jpg';
import discoverUpcomingImage from '@/assets/discover-upcoming.jpg';
import discoverWeekendImage from '@/assets/discover-weekend.jpg';
import { GIVE_CAUSES } from '@/data/giveCauses';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import AIChat from '@/components/AIChat';
import { IntakeWizard } from '@/components/intake/IntakeWizard';
import { HeroSearchBox } from '@/components/HeroSearchBox';
import { useContactSubmission } from '@/hooks/useFormSubmissions';
import { retreatDetails } from '@/data/retreatDetails';
import { destinations } from '@/data/destinations';

// One set of sizes, corners and shadows for the whole page.
const WRAP = 'mx-auto max-w-6xl px-5';
const SECTION = 'py-10 md:py-12';
const H2 = 'font-outfit text-[21px] font-semibold leading-tight tracking-tight text-[#0F2F25] md:text-[25px]';
const LEAD = 'mt-1.5 max-w-xl text-sm leading-relaxed text-neutral-600';
const SOFT_SHADOW = 'shadow-[0_1px_2px_rgba(16,24,40,0.04),0_14px_32px_-18px_rgba(16,24,40,0.22)]';
const LIFT = 'transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_2px_4px_rgba(16,24,40,0.05),0_22px_40px_-18px_rgba(16,24,40,0.3)]';
const CARD = cn('overflow-hidden rounded-2xl border border-neutral-200/80 bg-white', SOFT_SHADOW);
const GLASS = 'border border-white/30 bg-white/15 backdrop-blur-md';
const GREEN_BUTTON = 'rounded-full bg-[#174D3A] text-white hover:bg-[#123E2F]';
const TEXT_LINK = 'inline-flex items-center gap-1 text-sm font-medium text-[#174D3A] hover:underline';

const STYLES = [
  { title: 'Yoga and meditation', image: retreatYogaImage, route: '/yoga' },
  { title: 'Ayurveda', image: retreatAyurvedaImage, route: '/ayurveda' },
  { title: 'Detox', image: retreatDetoxImage, route: '/detox' },
  { title: 'Spa and relaxation', image: retreatSpaImage, route: '/spa' },
  { title: 'Nature', image: natureImage, route: '/nature' },
  { title: 'Mindfulness', image: retreatMindfulnessImage, route: '/mindfulness' },
  { title: "Women's wellness", image: categoryWomensImage, route: '/womens-health' },
  { title: 'Medical wellness', image: retreatMedicalImage, route: '/medical' },
];

const SHORTCUTS = [
  { title: 'Starting soon', note: 'Retreats with dates in the next few weeks', image: discoverUpcomingImage, route: '/search?sort=upcoming' },
  { title: 'Weekend breaks', note: 'Two or three nights away', image: discoverWeekendImage, route: '/search?duration=weekend' },
  { title: 'Easy on the budget', note: 'Good retreats at lower prices', image: retreatGalleryYogaImage, route: '/search?price=budget' },
  { title: 'Highest rated', note: 'The ones guests liked most', image: discoverTopRatedImage, route: '/search?sort=rating' },
  { title: 'Close to home', note: 'Retreats near where you live', image: retreatMountainImage, route: '/search?location=nearby' },
];

const STEPS = [
  { title: 'Tell us what you need', text: 'Answer five short questions about your dates, your budget and what you want from the time away.', tag: 'Five short questions' },
  { title: 'See retreats that fit', text: 'You get a short list picked for you, with the reasons each one fits. No scrolling for hours.', tag: 'A short list, not hundreds' },
  { title: 'Book in a few minutes', text: 'Prices are shown in full before you pay. A deposit holds your place, and we help if you get stuck.', tag: 'A deposit holds your place' },
];

const STORIES = [
  {
    tag: 'First retreat',
    title: 'What the days are really like',
    text: 'Most days follow a gentle rhythm: a morning class, a long breakfast, free time in the afternoon and something quiet in the evening. You can join everything or skip what you like. Nobody expects you to be good at yoga.',
    image: retreatYogaImage,
  },
  {
    tag: 'Going alone',
    title: 'Arriving on your own',
    text: 'Plenty of guests come by themselves. Shared meals and small groups make it easy to talk when you want company, and a private room gives you somewhere to be quiet when you do not.',
    image: retreatMindfulnessImage,
  },
  {
    tag: 'Short on time',
    title: 'What a weekend away can do',
    text: 'You do not need two weeks. Two or three nights without your usual routine, with good food and time outside, is often enough to sleep better and come home with a clearer head.',
    image: natureImage,
  },
];

const FEATURES = [
  { icon: Sparkles, title: 'Retreat matching', text: 'Answer five short questions and get a short list picked for you.', to: '#match' },
  { icon: Compass, title: 'Destination guides', text: 'Weather by season, how to get there, costs and the best time to go.', to: '/destinations' },
  { icon: Package, title: 'Packages and extras', text: 'Choose your room, then add massages, transfers and other extras.', to: '/search' },
  { icon: QrCode, title: 'QR guest pass', text: 'Your booking comes with a code your host scans to check you in.', to: '/dashboard?tab=bookings' },
  { icon: CalendarCheck, title: 'Retreat Companion', text: 'A packing list before you go, your schedule while you are there, memories after.', to: '/dashboard?tab=companion' },
  { icon: BookOpen, title: 'Retreat Passport', text: 'A record of the retreats you have been on, places visited and certificates.', to: '/dashboard?tab=passport' },
  { icon: Gift, title: 'Rewards', text: 'Earn points when you book and review, and spend them on future stays.', to: '/dashboard?tab=rewards' },
  { icon: Heart, title: 'Wishlist', text: 'Save retreats you like and come back to them when you are ready.', to: '/dashboard?tab=wishlist' },
  { icon: HeartHandshake, title: 'GoiCure Give', text: 'Contribute to rescue dogs, meals and shelters, once or every month.', to: '/give' },
];

const PROMISES = [
  { icon: BadgeCheck, title: 'Verified hosts', text: 'We check who runs each retreat and where it is before it is listed.' },
  { icon: Wallet, title: 'No booking fees', text: 'The price you see is the price you pay.' },
  { icon: CalendarX, title: 'Flexible cancellation', text: 'Most retreats can be cancelled free of charge well ahead of the start date.' },
];

const OFFERS = [
  { tag: 'Book early', title: 'Early bird', text: 'Save when you book three months or more ahead.', action: 'See early-bird retreats', route: '/search?offer=early-bird' },
  { tag: 'Leaving soon', title: 'Last-minute places', text: 'Flexible on dates? Pick up the last places on retreats starting soon.', action: 'See what is available', route: '/search?offer=last-minute' },
  { tag: 'For friends', title: 'Refer a friend', text: 'Invite a friend and you are both rewarded when they complete a retreat.', action: 'How it works', route: '/affiliate' },
];


const DIRECTORY = [
  {
    id: 'places', label: 'By place', param: 'location',
    note: 'Pick a country or region and see what is on offer there.',
    items: ['Bali', 'India', 'Kerala', 'Rishikesh', 'Thailand', 'Sri Lanka', 'Nepal', 'Japan', 'Italy', 'Tuscany', 'Greece', 'Spain', 'Portugal', 'Switzerland', 'Ireland', 'Morocco', 'Costa Rica', 'Mexico', 'Argentina', 'United States', 'Canada', 'Australia'],
  },
  {
    id: 'kinds', label: 'By type', param: 'category',
    note: 'Choose the kind of retreat first, then compare places and prices.',
    items: ['Yoga retreats', 'Meditation retreats', 'Silent retreats', 'Detox retreats', 'Ayurveda programmes', 'Spa and wellness', 'Hot springs', 'Hiking and yoga', 'Fitness retreats', 'Nature retreats', 'Sound healing', 'Breathwork', "Women's wellness", 'Couples retreats', 'Solo retreats', 'Corporate wellness'],
  },
  {
    id: 'needs', label: 'By need', param: 'topic',
    note: 'Start from how you feel and what you want to change.',
    items: ['Stress relief', 'Better sleep', 'Burnout recovery', 'Anxiety', 'Digital detox', 'More energy', 'Digestive health', 'Hormonal balance', 'Menopause support', 'Chronic pain', 'Life changes', 'Grief and loss', 'Emotional healing', 'Healthy ageing', 'Weight and fitness', 'Just a break'],
  },
  {
    id: 'length', label: 'By length', param: 'duration',
    note: 'From a weekend away to a full reset.',
    items: ['Weekend (2 to 3 nights)', 'Short break (4 to 5 nights)', 'One week', 'Ten days or more'],
  },
  {
    id: 'budget', label: 'By budget', param: 'price',
    note: 'Prices are per person and shown in full before you book.',
    items: ['Under $600', '$600 to $1,200', '$1,200 to $2,000', 'Over $2,000'],
  },
  {
    id: 'who', label: 'By who is going', param: 'topic',
    note: 'Some retreats suit certain travelers better than others.',
    items: ['Going solo', 'Couples', 'Friends', 'Beginners', 'Women only', 'Over 50s', 'Teams and companies'],
  },
] as const;

const HELP_WAYS = [
  { icon: Send, title: 'Send a message', text: 'Write to us and get a reply by email, usually within a day.', action: 'form' },
  { icon: Sparkles, title: 'Get suggestions', text: 'Answer five short questions and we will pick retreats for you.', action: 'wizard' },
  { icon: BookOpen, title: 'Read common questions', text: 'Booking, payment, cancelling and what to expect.', action: 'help' },
] as const;

const CONTACT_TOPICS = ['Choosing a retreat', 'A booking I have made', 'Payment or refund', 'Listing my retreat', 'Something else'];

const WISHLIST_KEY = 'goiretreat-wishlist';
const loadWishlist = (): number[] => {
  try {
    const saved = JSON.parse(localStorage.getItem(WISHLIST_KEY) ?? '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const money = (amount: number) => `$${amount.toLocaleString('en-US')}`;

const Homepage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showIntakeWizard, setShowIntakeWizard] = useState(false);
  const [showContactDialog, setShowContactDialog] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [directory, setDirectory] = useState<(typeof DIRECTORY)[number]['id']>('places');
  const [wishlist, setWishlist] = useState<number[]>(loadWishlist);
  const contactMutation = useContactSubmission();

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await contactMutation.mutateAsync({ name: contactForm.name, email: contactForm.email, subject: 'Homepage inquiry', message: contactForm.message });
      toast({ title: 'Message sent', description: "We'll reply by email." });
      setShowContactDialog(false);
      setContactForm({ name: '', email: '', message: '' });
    } catch {
      toast({ title: "That didn't send", description: 'Please try again in a moment.', variant: 'destructive' });
    }
  };

  const toggleSaved = (id: number) => {
    const next = wishlist.includes(id) ? wishlist.filter((x) => x !== id) : [...wishlist, id];
    setWishlist(next);
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
  };

  const spotRef = useRef<HTMLDivElement>(null);
  const [spotIndex, setSpotIndex] = useState(0);
  const moveSpot = (by: number) => {
    const box = spotRef.current;
    if (!box) return;
    const next = Math.max(0, Math.min(retreatDetails.length - 1, spotIndex + by));
    const slide = box.children[next] as HTMLElement | undefined;
    if (slide) box.scrollTo({ left: slide.offsetLeft - box.offsetLeft, behavior: 'smooth' });
  };
  const onSpotScroll = () => {
    const box = spotRef.current;
    if (!box) return;
    const step = (box.children[0] as HTMLElement).offsetWidth + 20;
    setSpotIndex(Math.round(box.scrollLeft / step));
  };
  const activeDirectory = DIRECTORY.find((d) => d.id === directory) || DIRECTORY[0];

  const contactFields = (
    <>
      <div className="grid gap-3 sm:grid-cols-2">
        <Input placeholder="Your name" aria-label="Your name" value={contactForm.name} onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })} className="h-10 rounded-xl bg-white text-sm" maxLength={100} required />
        <Input type="email" placeholder="Your email" aria-label="Your email" value={contactForm.email} onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })} className="h-10 rounded-xl bg-white text-sm" maxLength={255} required />
      </div>
      <Textarea placeholder="How can we help?" aria-label="Your message" value={contactForm.message} onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })} className="min-h-[110px] resize-none rounded-xl bg-white text-sm" maxLength={1000} required />
    </>
  );

  return (
    <div className="min-h-screen bg-white font-jakarta">
      <Header />

      {/* Hero */}
      <section className="relative">
        <div className="relative overflow-hidden">
          <img src={heroImage} alt="A woman meditating on a deck at sunrise" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/25 to-black/60" />

          <div className={cn(WRAP, 'relative flex min-h-[400px] flex-col items-center justify-center pb-28 pt-12 text-center md:min-h-[460px]')}>
            <p className={cn(GLASS, 'rounded-full px-4 py-1.5 text-[13px] font-medium text-white')}>Wellness retreats, checked and easy to book</p>
            <h1 className="mt-6 font-outfit text-[32px] font-semibold leading-[1.05] tracking-tight text-white drop-shadow-sm md:text-[46px]">Find Your Inner Peace</h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/90 md:text-base">Yoga, meditation, Ayurveda and spa retreats around the world. Compare them side by side and book in minutes.</p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button onClick={() => setShowIntakeWizard(true)} className="h-10 rounded-full bg-white px-7 text-sm font-medium text-[#0F2F25] shadow-lg hover:bg-white/90">Help me choose a retreat</Button>
              <Button variant="outline" onClick={() => navigate('/search')} className={cn(GLASS, 'h-10 rounded-full px-7 text-sm font-medium text-white hover:bg-white/25 hover:text-white')}>Browse all retreats</Button>
            </div>

            <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2">
              {['Verified hosts', 'Free cancellation on most retreats', 'No booking fees'].map((text) => (
                <li key={text} className="flex items-center gap-1.5 text-sm font-medium text-white/95"><Check className="h-4 w-4" /> {text}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Search, overlapping the photo */}
        <div className={cn(WRAP, 'relative z-10 -mt-10')}>
          <div className="mx-auto max-w-[1040px] rounded-[28px] border border-white/60 bg-white/70 p-2 shadow-[0_24px_60px_-24px_rgba(15,47,37,0.45)] backdrop-blur-xl">
            <HeroSearchBox />
          </div>
        </div>
      </section>

      {/* Promises */}
      <section className={cn(WRAP, 'pt-12')}>
        <div className="grid gap-4 md:grid-cols-3">
          {PROMISES.map((item) => (
            <div key={item.title} className="flex gap-3.5 rounded-2xl bg-[#F4F8F5] p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#174D3A] shadow-sm"><item.icon className="h-5 w-5" /></span>
              <div>
                <h3 className="text-sm font-semibold text-[#0F2F25]">{item.title}</h3>
                <p className="mt-0.5 text-sm leading-relaxed text-neutral-600">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Retreat styles */}
      <section className={SECTION}>
        <div className={WRAP}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className={H2}>What kind of retreat?</h2>
              <p className={LEAD}>Start with the style that sounds most like what you need right now.</p>
            </div>
            <Link to="/categories" className={TEXT_LINK}>All categories <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {STYLES.map((style) => (
              <Link key={style.title} to={style.route} className={cn('group relative block aspect-[16/9] overflow-hidden rounded-2xl', SOFT_SHADOW, LIFT)}>
                <img src={style.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />
                <span className="absolute inset-x-4 bottom-4 text-sm font-medium text-white">{style.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured retreats */}
      <section className={cn(SECTION, 'bg-[#F7F8F6]')}>
        <div className={WRAP}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className={H2}>Retreats guests recommend</h2>
              <p className={LEAD}>A few places to start, each with dates you can book now.</p>
            </div>
            <Link to="/search" className={TEXT_LINK}>See all retreats <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {retreatDetails.map((retreat) => {
              const saved = wishlist.includes(retreat.id);
              return (
                <article key={retreat.id} className={cn(CARD, LIFT, 'group relative')}>
                  <Link to={`/retreat/${retreat.id}`} className="block">
                    <div className="aspect-[16/10] overflow-hidden">
                      <img src={retreat.images[0]} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <div className="p-5">
                      <p className="flex items-center gap-1.5 text-[13px] text-neutral-500"><MapPin className="h-3.5 w-3.5" /> {retreat.place}, {retreat.country}</p>
                      <h3 className="mt-1.5 line-clamp-2 min-h-[44px] text-sm font-semibold leading-snug text-[#0F2F25]">{retreat.title}</h3>
                      <div className="mt-4 flex items-end justify-between border-t border-neutral-100 pt-4">
                        <p className="flex items-center gap-1 text-sm text-neutral-700"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {retreat.rating} <span className="text-sm text-neutral-400">· {retreat.nights} nights</span></p>
                        <p className="text-sm text-neutral-500">from <span className="font-outfit text-sm font-semibold text-[#0F2F25]">{money(Math.min(...retreat.rooms.map((room) => room.price)))}</span></p>
                      </div>
                    </div>
                  </Link>
                  <button type="button" onClick={() => toggleSaved(retreat.id)} aria-pressed={saved} aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-white/75 shadow-sm backdrop-blur-md transition-colors hover:bg-white">
                    <Heart className={cn('h-4 w-4', saved ? 'fill-red-500 text-red-500' : 'text-neutral-700')} />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Retreat spotlight */}
      <section className={SECTION}>
        <div className={WRAP}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className={H2}>Retreat spotlight</h2>
              <p className={LEAD}>A closer look at one retreat at a time. Swipe or use the arrows to see the next.</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" aria-label="Previous retreat" onClick={() => moveSpot(-1)} disabled={spotIndex === 0}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#0F2F25] shadow-sm transition-colors hover:bg-[#EAF2EA] disabled:opacity-40">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" aria-label="Next retreat" onClick={() => moveSpot(1)} disabled={spotIndex === retreatDetails.length - 1}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#0F2F25] shadow-sm transition-colors hover:bg-[#EAF2EA] disabled:opacity-40">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div ref={spotRef} onScroll={onSpotScroll}
            className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-6 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {retreatDetails.map((spot) => (
              <article key={spot.id} className="grid w-full flex-shrink-0 snap-center overflow-hidden rounded-[28px] border border-neutral-200/80 bg-white shadow-[0_2px_4px_rgba(16,24,40,0.04),0_22px_40px_-28px_rgba(16,24,40,0.35)] lg:grid-cols-[1.1fr_1fr]">
                <div className="relative min-h-[220px]">
                  <img src={spot.images[0]} alt={spot.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  <span className="absolute left-5 top-5 rounded-full border border-white/50 bg-white/75 px-3.5 py-1.5 text-[13px] font-semibold text-[#0F2F25] shadow-sm backdrop-blur-md">{spot.category}</span>
                  <div className="absolute bottom-5 left-5 hidden gap-2 sm:flex">
                    {spot.images.slice(1, 4).map((image) => (
                      <img key={image} src={image} alt="" loading="lazy" className="h-16 w-24 rounded-xl border-2 border-white object-cover shadow-md" />
                    ))}
                  </div>
                </div>
                <div className="flex flex-col justify-center p-5 md:p-5">
                  <p className="flex items-center gap-1.5 text-sm text-neutral-500"><MapPin className="h-4 w-4" /> {spot.place}, {spot.country}</p>
                  <h3 className="mt-2 font-outfit text-[20px] font-semibold leading-tight tracking-tight text-[#0F2F25] md:text-[24px]">{spot.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{spot.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                    <span className="flex items-center gap-1.5 text-sm text-neutral-700"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {spot.rating}</span>
                    <span className="flex items-center gap-1.5 text-sm text-neutral-700"><CalendarCheck className="h-4 w-4 text-[#174D3A]" /> {spot.nights} nights</span>
                    <span className="flex items-center gap-1.5 text-sm text-neutral-700"><Users className="h-4 w-4 text-[#174D3A]" /> Up to {spot.groupSize} guests</span>
                  </div>
                  <ul className="mt-5 space-y-2">
                    {spot.highlights.slice(0, 4).map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-700"><Check className="mt-1 h-4 w-4 flex-shrink-0 text-[#174D3A]" />{item}</li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-100 pt-6">
                    <p className="text-sm text-neutral-500">from <span className="font-outfit text-[22px] font-semibold text-[#0F2F25]">{money(Math.min(...spot.rooms.map((room) => room.price)))}</span> per person</p>
                    <Button asChild className={cn(GREEN_BUTTON, 'h-10 px-7 text-sm font-medium')}>
                      <Link to={`/retreat/${spot.id}`} className="text-sm">View this retreat <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                  </div>
                  <p className="mt-3 text-[13px] text-neutral-500">Hosted by {spot.host.name}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="flex justify-center gap-2">
            {retreatDetails.map((spot, index) => (
              <button key={spot.id} type="button" aria-label={`Show ${spot.title}`} aria-current={spotIndex === index} onClick={() => moveSpot(index - spotIndex)}
                className={cn('h-2 rounded-full transition-all', spotIndex === index ? 'w-7 bg-[#174D3A]' : 'w-2 bg-neutral-300 hover:bg-neutral-400')} />
            ))}
          </div>
        </div>
      </section>

      {/* Quick ways in */}
      <section className={SECTION}>
        <div className={WRAP}>
          <h2 className={H2}>Not sure where to begin?</h2>
          <p className={LEAD}>Five quick ways to narrow things down.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SHORTCUTS.map((item) => (
              <Link key={item.title} to={item.route} className={cn(CARD, LIFT, 'group block')}>
                <div className="aspect-[16/9] overflow-hidden"><img src={item.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-[#0F2F25]">{item.title}</h3>
                  <p className="mt-0.5 text-[13px] leading-snug text-neutral-500">{item.note}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className={cn(SECTION, 'relative overflow-hidden bg-[#0F2F25]')}>
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#1F6B50]/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-[#1F6B50]/30 blur-3xl" />
        <div className={cn(WRAP, 'relative')}>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#9CC7B0]">How it works</p>
            <h2 className="mt-3 font-outfit text-[23px] font-semibold leading-tight tracking-tight text-white md:text-[28px]">From first idea to booked, in three steps</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70 md:text-[15px]">It is free to use, and you can stop at any point.</p>
          </div>

          <ol className="relative mt-8 grid gap-5 md:grid-cols-3 md:gap-6">
            <div aria-hidden className="absolute left-[16%] right-[16%] top-[52px] hidden border-t border-dashed border-white/25 md:block" />
            {STEPS.map((step, index) => (
              <li key={step.title} className="relative rounded-[22px] border border-white/15 bg-white/[0.08] p-5 shadow-[0_24px_50px_-28px_rgba(0,0,0,0.7)] backdrop-blur-md transition-colors duration-300 hover:bg-white/[0.12] md:p-5">
                <div className="flex items-center justify-between">
                  <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white font-outfit text-sm font-semibold text-[#0F2F25] shadow-[0_8px_20px_-8px_rgba(0,0,0,0.6)]">{index + 1}</span>
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[13px] font-medium text-white/85">{step.tag}</span>
                </div>
                <h3 className="mt-4 font-outfit text-[15px] font-semibold leading-snug text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button onClick={() => setShowIntakeWizard(true)} className="h-10 rounded-full bg-white px-7 text-sm font-medium text-[#0F2F25] shadow-lg hover:bg-white/90">Start with the questions</Button>
            <Button asChild variant="outline" className="h-10 rounded-full border-white/30 bg-white/10 px-7 text-sm font-medium text-white backdrop-blur-md hover:bg-white/20 hover:text-white">
              <Link to="/search" className="text-sm">Browse all retreats</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Browse */}
      <section className={SECTION}>
        <div className={WRAP}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className={H2}>Browse retreats</h2>
              <p className={LEAD}>Six ways to look. Pick the one that matches how you are thinking about it.</p>
            </div>
            <Link to="/search" className={TEXT_LINK}>See all retreats <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className={cn('mt-6 rounded-[24px] border border-neutral-200/80 bg-white p-5 md:p-5', SOFT_SHADOW)}>
            <div className="flex flex-wrap gap-2">
              {DIRECTORY.map((d) => (
                <button key={d.id} type="button" onClick={() => setDirectory(d.id)} aria-pressed={directory === d.id}
                  className={cn('rounded-full border px-4 py-2 text-sm font-medium transition-colors', directory === d.id ? 'border-[#174D3A] bg-[#174D3A] text-white' : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:text-neutral-900')}>
                  {d.label}
                </button>
              ))}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-neutral-600">{activeDirectory.note}</p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {activeDirectory.items.map((item) => (
                <Link key={item} to={`/search?${activeDirectory.param}=${encodeURIComponent(item)}`}
                  className="rounded-full border border-neutral-200 bg-[#F6F8F5] px-4 py-2 text-sm text-neutral-800 transition-colors hover:border-[#174D3A] hover:bg-[#EAF2EA] hover:text-[#174D3A]">
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={cn(SECTION, 'bg-[#F4F8F5]')}>
        <div className={WRAP}>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#2F7A5C]">Features</p>
            <h2 className={cn(H2, 'mt-3')}>Everything for your retreat, in one place</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-neutral-600">From the first idea to the memories afterwards.</p>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const body = (
                <>
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-[#EAF2EA] text-[0px]"><feature.icon className="h-5 w-5 text-[#174D3A]" /></span>
                  <span className="block text-left">
                    <span className="block font-outfit text-[15px] font-semibold text-[#0F2F25]">{feature.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-neutral-600">{feature.text}</span>
                  </span>
                </>
              );
              const style = cn('flex items-start gap-4 rounded-2xl border border-neutral-200/80 bg-white p-5', SOFT_SHADOW, LIFT);
              return feature.to === '#match'
                ? <button key={feature.title} type="button" onClick={() => setShowIntakeWizard(true)} className={style}>{body}</button>
                : <Link key={feature.title} to={feature.to} className={style}>{body}</Link>;
            })}
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className={SECTION}>
        <div className={WRAP}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className={H2}>Know the place before you go</h2>
              <p className={LEAD}>Weather, how to get there, what it costs and the best time to visit.</p>
            </div>
            <Link to="/destinations" className={TEXT_LINK}>All destinations <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
            {destinations.map((place) => {
              const image = retreatDetails.find((r) => r.place === place.place)?.images[0];
              return (
                <Link key={place.slug} to={`/destinations#${place.slug}`} className={cn('group relative block aspect-[4/3] overflow-hidden rounded-2xl', SOFT_SHADOW, LIFT)}>
                  {image && <img src={image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />}
                  <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <span className="absolute inset-x-4 bottom-4">
                    <span className="block text-sm font-semibold text-white">{place.place}</span>
                    <span className="block text-sm text-white/80">{place.region}, {place.country}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Inspiration stories */}
      <section className={cn(SECTION, 'bg-[#F4F8F5]')}>
        <div className={WRAP}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className={H2}>Inspiration stories</h2>
              <p className={LEAD}>Short reads to help you picture your own time away.</p>
            </div>
            <Link to="/search" className={TEXT_LINK}>Find a retreat <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {STORIES.map((story) => (
              <article key={story.title} className={cn(CARD, LIFT, 'group flex flex-col')}>
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img src={story.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/50 bg-white/75 px-3 py-1 text-xs font-semibold text-[#0F2F25] backdrop-blur-md">{story.tag}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-outfit text-xl font-semibold leading-snug text-[#0F2F25]">{story.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{story.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Matching questions */}
      <section className={SECTION}>
        <div className="mx-auto max-w-2xl px-5">
          <div className="text-center">
            <h2 className={H2}>Let us suggest one for you</h2>
            <p className={cn(LEAD, 'mx-auto')}>Answer a few short questions and we'll recommend retreats that fit.</p>
          </div>
          <div className={cn(CARD, 'mt-6 p-2')}>
            <IntakeWizard onClose={() => {}} embedded />
          </div>
        </div>
      </section>

      {/* Offers */}
      <section className={SECTION}>
        <div className={WRAP}>
          <h2 className={H2}>Ways to save</h2>
          <p className={LEAD}>Offers change through the year, so check back before you book.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {OFFERS.map((offer) => (
              <div key={offer.title} className={cn(CARD, 'flex flex-col p-5')}>
                <span className="self-start rounded-full bg-[#E8F1ED] px-3 py-1 text-xs font-medium text-[#174D3A]">{offer.tag}</span>
                <h3 className="mt-4 text-sm font-semibold text-[#0F2F25]">{offer.title}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-neutral-600">{offer.text}</p>
                <Link to={offer.route} className={cn(TEXT_LINK, 'mt-5')}>{offer.action} <ArrowRight className="h-4 w-4" /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Causes */}
      <section className={cn(SECTION, 'bg-[#F4F8F5]')}>
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
            <div className="relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[22px] p-5 shadow-[0_24px_50px_-26px_rgba(16,24,40,0.45)] md:p-5">
              <img src={GIVE_CAUSES[1].image} alt={GIVE_CAUSES[1].alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F18] via-[#0B1F18]/70 to-[#0B1F18]/10" />
              <div className="relative">
                <span className="inline-flex rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[13px] font-medium text-white backdrop-blur-md">GoiCure Give</span>
                <h2 className="mt-4 font-outfit text-[22px] font-semibold leading-tight tracking-tight text-white md:text-[27px]">Travel that gives something back</h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80">Part of every booking goes to causes we support. On GoiCure Give you can also contribute directly, once or every month.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild className="h-10 rounded-full bg-white px-6 text-sm font-medium text-[#0F2F25] hover:bg-white/90">
                    <Link to="/give" className="text-sm">Visit GoiCure Give</Link>
                  </Button>
                  <Button asChild variant="outline" className="h-10 rounded-full border-white/30 bg-white/10 px-6 text-sm font-medium text-white backdrop-blur-md hover:bg-white/20 hover:text-white">
                    <Link to="/give#contribute" className="text-sm">Contribute</Link>
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              {GIVE_CAUSES.map((cause) => (
                <Link key={cause.id} to="/give#causes" className={cn(CARD, LIFT, 'group flex items-stretch')}>
                  <div className="w-36 flex-shrink-0 overflow-hidden sm:w-44">
                    <img src={cause.image} alt={cause.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-col justify-center p-5">
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2F7A5C]">{cause.tag}</span>
                    <h3 className="mt-1 font-outfit text-sm font-semibold text-[#0F2F25]">{cause.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-600">{cause.text}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className={cn(SECTION, 'relative overflow-hidden bg-[#F4F8F5]')}>
        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#CFE3D6]/60 blur-3xl" />
        <div className={cn(WRAP, 'relative grid items-start gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-10')}>
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#2F7A5C]">We are here to help</p>
            <h2 className="mt-3 font-outfit text-[23px] font-semibold leading-tight tracking-tight text-[#0F2F25] md:text-[28px]">Questions? Talk to a person</h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-neutral-600 md:text-[15px]">
              Not sure which retreat is right, or what a booking includes? Tell us what you are looking for and a member of our team will reply by email, usually within a day.
            </p>

            <div className="mt-6 space-y-3">
              {HELP_WAYS.map((way) => (
                <button key={way.title} type="button"
                  onClick={() => (way.action === 'wizard' ? setShowIntakeWizard(true) : way.action === 'help' ? navigate('/help') : document.getElementById('contact-name')?.focus())}
                  className={cn('flex w-full items-center gap-4 rounded-2xl border border-neutral-200/80 bg-white/80 p-4 text-left backdrop-blur-md', SOFT_SHADOW, LIFT)}>
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-[#EAF2EA] text-[0px]"><way.icon className="h-5 w-5 text-[#174D3A]" /></span>
                  <span className="block flex-1">
                    <span className="block font-outfit text-[15px] font-semibold text-[#0F2F25]">{way.title}</span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-neutral-600">{way.text}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 flex-shrink-0 text-neutral-400" />
                </button>
              ))}
            </div>

            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
              {['A real person replies', 'No sales calls', 'Free to ask'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-neutral-700"><Check className="h-4 w-4 text-[#174D3A]" />{item}</li>
              ))}
            </ul>
          </div>

          <form onSubmit={handleContactSubmit} className="rounded-[24px] border border-white/70 bg-white/85 p-5 shadow-[0_2px_4px_rgba(16,24,40,0.05),0_30px_60px_-28px_rgba(16,24,40,0.35)] backdrop-blur-xl md:p-5">
            <h3 className="font-outfit text-[18px] font-semibold text-[#0F2F25]">Send us a message</h3>
            <p className="mt-1 text-sm leading-relaxed text-neutral-600">We read every message and answer by email.</p>
            <div className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="text-[13px] font-medium text-neutral-800">Your name</label>
                  <Input id="contact-name" value={contactForm.name} onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })} className="mt-1.5 h-10 rounded-xl bg-white text-sm" maxLength={100} required />
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-[13px] font-medium text-neutral-800">Your email</label>
                  <Input id="contact-email" type="email" value={contactForm.email} onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })} className="mt-1.5 h-10 rounded-xl bg-white text-sm" maxLength={255} required />
                </div>
              </div>
              <div>
                <span className="text-[13px] font-medium text-neutral-800">What is it about?</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {CONTACT_TOPICS.map((topic) => (
                    <button key={topic} type="button"
                      onClick={() => setContactForm({ ...contactForm, message: contactForm.message.trim() ? contactForm.message : `${topic}: ` })}
                      className="rounded-full border border-neutral-200 bg-[#F6F8F5] px-3.5 py-1.5 text-sm text-neutral-800 transition-colors hover:border-[#174D3A] hover:text-[#174D3A]">
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label htmlFor="contact-message" className="text-[13px] font-medium text-neutral-800">Your message</label>
                <Textarea id="contact-message" placeholder="Tell us your dates, budget and what you are hoping for." value={contactForm.message} onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })} className="mt-1.5 min-h-[130px] resize-none rounded-xl bg-white text-sm" maxLength={1000} required />
                <p className="mt-1 text-right text-xs text-neutral-400">{contactForm.message.length} / 1000</p>
              </div>
            </div>
            <Button type="submit" disabled={contactMutation.isPending} className={cn(GREEN_BUTTON, 'mt-2 h-10 w-full text-sm font-medium')}>
              {contactMutation.isPending ? 'Sending…' : 'Send message'} <Send className="ml-2 h-4 w-4" />
            </Button>
            <p className="mt-3 text-center text-[13px] text-neutral-500">We only use your email to reply to you.</p>
          </form>
        </div>
      </section>

      <Footer />

      <Dialog open={showContactDialog} onOpenChange={setShowContactDialog}>
        <DialogContent className="font-jakarta sm:max-w-md">
          <DialogTitle className="font-outfit text-sm text-[#0F2F25]">Send us a message</DialogTitle>
          <form onSubmit={handleContactSubmit} className="space-y-3">
            {contactFields}
            <Button type="submit" className={cn(GREEN_BUTTON, 'h-10 w-full text-sm')}>Send message</Button>
          </form>
        </DialogContent>
      </Dialog>

      <AIChat />

      {showIntakeWizard && <IntakeWizard onClose={() => setShowIntakeWizard(false)} />}
    </div>
  );
};

export default Homepage;
