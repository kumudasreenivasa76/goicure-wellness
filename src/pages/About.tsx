import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import {
  ArrowRight, BadgeCheck, BookOpen, CalendarCheck, Compass, Eye, Gift, HandHeart, HeartHandshake, Leaf, Megaphone,
  Package, QrCode, Quote, Sparkles, Target, UserRound, Wallet,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import heroImage from '@/assets/hero-about-light.jpg';
import journeyQuestion from '@/assets/about-journey-question.jpg';
import journeyDiscovery from '@/assets/about-journey-discovery.jpg';
import journeyGlobal from '@/assets/about-journey-global.jpg';
import journeyTechnology from '@/assets/about-journey-technology.jpg';
import wellnessYoga from '@/assets/about-wellness-yoga.jpg';
import meditationGarden from '@/assets/about-meditation-garden.jpg';
import mountainRetreat from '@/assets/about-mountain-retreat.jpg';
import founderKumuda from '@/assets/founder-kumuda.jpg';
import founderShiva from '@/assets/founder-shiva.jpg';

const WRAP = 'mx-auto w-full max-w-[1180px] px-5 md:px-8';
const SECTION = 'py-16 md:py-24';
const EYEBROW = 'text-[13px] font-semibold uppercase tracking-[0.14em] text-[#2F7A5C]';
const H2 = 'font-outfit text-[28px] font-semibold leading-tight tracking-tight text-[#0F2F25] md:text-[38px]';
const SOFT_SHADOW = 'shadow-[0_1px_2px_rgba(16,24,40,0.04),0_14px_32px_-18px_rgba(16,24,40,0.22)]';
const LIFT = 'transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_2px_4px_rgba(16,24,40,0.05),0_22px_40px_-18px_rgba(16,24,40,0.3)]';
const GREEN_BUTTON = 'rounded-full bg-[#174D3A] text-white hover:bg-[#123E2F]';

const CHAPTERS = [
  {
    year: '2024', title: 'The beginning', subtitle: 'A question that changed everything', image: journeyQuestion,
    text: 'It started with a simple question: "Where can I find wellness I can trust?" After countless searches through misleading websites and broken promises, we saw that the wellness world was scattered, hard to reach and often not what it claimed to be.',
  },
  {
    year: '2024', title: 'The discovery', subtitle: 'Finding light in unexpected places', image: journeyDiscovery,
    text: 'We travelled and we listened. We found small retreat centres with programmes that change lives, healers with decades of experience and communities that truly cared. They existed, but the people who needed them most could not find them.',
  },
  {
    year: '2025', title: 'The idea', subtitle: 'Building bridges, not walls', image: journeyTechnology,
    text: 'What if we could close that gap? What if we could understand not only what you search for, but what you actually need? We pictured one place that connects people with genuine retreats: checked, personal and easy to book.',
  },
  {
    year: 'Today', title: 'The journey', subtitle: 'Where we are now', image: journeyGlobal,
    text: 'GoiRetreat now brings travelers and retreat hosts together in one place, with tools for both: matching, destination guides and guest passes for travelers, and bookings, arrival and campaigns for hosts. We are just getting started.',
  },
];

const VALUES = [
  { icon: BadgeCheck, title: 'Trust comes first', text: 'We check who runs each retreat before it is listed, and we say plainly what we know and what we do not.' },
  { icon: Wallet, title: 'Honest prices', text: 'The price you see is the price you pay. What is included and what is not is written down before you book.' },
  { icon: UserRound, title: 'Personal, not generic', text: 'People come for different reasons. We start from what you need, not from what we want to sell.' },
  { icon: HandHeart, title: 'Care for hosts', text: 'Small retreat centres do the real work. We build tools that save them time and help fill their places.' },
  { icon: HeartHandshake, title: 'Giving back', text: 'Rest and generosity belong together. GoiCure Give supports rescue dogs, meals and shelters.' },
  { icon: Leaf, title: 'Respect for place', text: 'Retreats depend on the land and the people around them. We favour hosts who look after both.' },
];

const TRAVELER_FEATURES = [
  { icon: Sparkles, title: 'Retreat matching', text: 'Five short questions, then a short list picked for you.' },
  { icon: Compass, title: 'Destination guides', text: 'Weather, travel, costs and the best time to go.' },
  { icon: QrCode, title: 'QR guest pass', text: 'One code for arrival, sessions, meals and spa.' },
  { icon: CalendarCheck, title: 'Retreat Companion', text: 'Help before, during and after your stay.' },
  { icon: BookOpen, title: 'Retreat Passport', text: 'A record of every retreat you have been on.' },
  { icon: Gift, title: 'Rewards', text: 'Points for booking and reviewing, to use on future stays.' },
];

const HOST_FEATURES = [
  { icon: Package, title: 'Packages and extras', text: 'Build your own packages and sell extras.' },
  { icon: QrCode, title: 'QR arrival scan', text: 'Scan a guest in and track sessions and meals.' },
  { icon: Megaphone, title: 'Campaigns and brochures', text: 'Reach past and future guests in your own name.' },
  { icon: Compass, title: 'Your own mini site', text: 'A page for your retreat with a choice of themes.' },
  { icon: CalendarCheck, title: 'Bookings and revenue', text: 'Everything about your guests in one dashboard.' },
  { icon: Gift, title: 'Host rewards', text: 'Points and levels for hosting well.' },
];

const FOUNDERS = [
  {
    name: 'Kumuda Sreenivasa', role: 'Cofounder and CEO', tags: ['Entrepreneur', 'Data architect'], image: founderKumuda,
    quote: 'Healing should begin long before hospitals. It should start with awareness, prevention, and genuine care for the whole person.',
    story: 'Kumuda has spent more than a decade building enterprise technology, and wellness practice has long been part of her own life. She started GoiRetreat because finding a retreat you could trust was far harder than it should be.',
    focus: 'She sets the direction, with one aim: a good retreat should be as easy to book as a flight.',
  },
  {
    name: 'Shiva Kumar R.', role: 'Cofounder and CTO', tags: ['Technology architect', '12+ years in technology'], image: founderShiva,
    quote: 'Wellness must be measurable and meaningful. Technology should serve humanity, not the other way around.',
    story: 'Shiva has worked in technology and innovation for more than twelve years. He believes wellness only works when it is personal, because no two people arrive with the same needs.',
    focus: 'He leads the technology, including the recommendations that help each traveler find a retreat that fits.',
  },
];

const SIDES = [
  { label: 'For travelers', line: 'From the first idea to the memories afterwards.', cta: 'Find a retreat', to: '/search', image: wellnessYoga, items: TRAVELER_FEATURES },
  { label: 'For retreat hosts', line: 'Less admin. More time with your guests.', cta: 'Host a retreat', to: '/list-your-retreat', image: journeyGlobal, items: HOST_FEATURES },
];

const About = () => {
    const [side, setSide] = useState(0);
  const shown = SIDES[side];

  return (
    <div className="min-h-screen bg-white font-jakarta text-neutral-800">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <img src={heroImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/20" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent" />
        <div className={cn(WRAP, 'relative py-24 md:py-32')}>
          <div className="max-w-[640px]">
            <span className="inline-flex rounded-full border border-[#174D3A]/15 bg-white/70 px-3.5 py-1.5 text-[13px] font-medium text-[#174D3A] backdrop-blur-md">About GoiRetreat</span>
            <h1 className="mt-5 font-outfit text-[40px] font-semibold leading-[1.08] tracking-tight text-[#0F2F25] md:text-[58px]">
              Rest should be easy to find, and easy to trust
            </h1>
            <p className="mt-5 max-w-[540px] text-[17px] leading-relaxed text-neutral-700 md:text-lg">
              GoiRetreat is one place to find, compare and book wellness retreats, built by people who went looking for one and could not tell which to believe.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className={cn(GREEN_BUTTON, 'h-12 px-7 text-[15px] font-medium', SOFT_SHADOW)}>
                <Link to="/search" className="text-[15px]">Find a retreat <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="outline" className="h-12 rounded-full border-neutral-300 bg-white/70 px-7 text-[15px] font-medium text-[#0F2F25] backdrop-blur-md hover:bg-white">
                <a href="#story" className="text-[15px]">Read our story</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Vision and mission */}
      <section className={SECTION}>
        <div className={cn(WRAP, 'grid items-center gap-10 lg:grid-cols-2 lg:gap-16')}>
          <div className="relative">
            <img src={mountainRetreat} alt="" className={cn('aspect-[4/5] w-full rounded-[26px] object-cover', SOFT_SHADOW)} />
            <div className={cn('absolute -bottom-6 -right-3 hidden w-48 overflow-hidden rounded-2xl border-4 border-white md:block', SOFT_SHADOW)}>
              <img src={meditationGarden} alt="" className="aspect-square w-full object-cover" />
            </div>
          </div>
          <div>
            <p className={EYEBROW}>Our vision</p>
            <h2 className="mt-3 font-cormorant text-[36px] leading-[1.1] text-[#0F2F25] md:text-[48px]">A world where taking time to rest and heal is normal.</h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600 md:text-[17px]">
              We want looking after yourself to begin long before you are unwell. And we want anyone, anywhere, to be able to find a retreat they can trust.
            </p>
            <div className="my-9 h-px w-full bg-neutral-200" />
            <p className={EYEBROW}>Our mission</p>
            <h2 className="mt-3 font-cormorant text-[36px] leading-[1.1] text-[#0F2F25] md:text-[48px]">Connect people with genuine retreats, and help the hosts who run them.</h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600 md:text-[17px]">
              We do it by checking hosts, showing clear prices, matching each person to what they need, and giving retreat centres simple tools to fill their places.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={cn(SECTION, 'bg-[#F6F8F5]')}>
        <div className={cn(WRAP, 'grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16')}>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className={EYEBROW}>Our values</p>
            <h2 className={cn(H2, 'mt-3')}>Six things we will not compromise on</h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              These are the rules we use when a decision is hard. If something we build breaks one of them, we change it.
            </p>
            <img src={wellnessYoga} alt="" className={cn('mt-8 hidden aspect-[4/3] w-full rounded-[22px] object-cover lg:block', SOFT_SHADOW)} />
          </div>
          <ol className="divide-y divide-neutral-200 border-y border-neutral-200">
            {VALUES.map((v, i) => (
              <li key={v.title} className="grid grid-cols-[56px_1fr] gap-4 py-7 md:grid-cols-[80px_1fr]">
                <span className="font-cormorant text-[44px] leading-none text-[#9CC7B0] md:text-[56px]">{i + 1}</span>
                <div>
                  <h3 className="font-outfit text-[22px] font-semibold text-[#0F2F25]">{v.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-neutral-600">{v.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Journey */}
      <section id="story" className={cn(SECTION, 'scroll-mt-24')}>
        <div className={WRAP}>
          <div className="mx-auto max-w-2xl text-center">
            <p className={EYEBROW}>Our journey</p>
            <h2 className={cn(H2, 'mt-3')}>From one honest question to GoiRetreat</h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">Four chapters so far. The next one is being written now.</p>
          </div>

          <div className="relative mt-16">
            <div aria-hidden className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-[#CFE3D6] via-[#174D3A] to-[#CFE3D6] md:left-1/2" />
            <ol className="space-y-14 md:space-y-24">
              {CHAPTERS.map((c, i) => (
                <li key={c.title} className="relative grid items-center gap-6 pl-14 md:grid-cols-2 md:gap-20 md:pl-0">
                  <span className="absolute left-5 top-2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-[#174D3A] font-outfit text-base font-semibold text-white shadow-[0_8px_20px_-8px_rgba(23,77,58,0.8)] md:left-1/2 md:top-1/2 md:-translate-y-1/2">
                    {i + 1}
                  </span>
                  <div className={cn('relative', i % 2 === 1 && 'md:order-2')}>
                    <img src={c.image} alt="" loading="lazy" className={cn('aspect-[4/3] w-full rounded-[24px] object-cover', SOFT_SHADOW)} />
                    <span className="absolute left-4 top-4 rounded-full border border-white/50 bg-white/80 px-3.5 py-1.5 text-[13px] font-semibold text-[#0F2F25] backdrop-blur-md">{c.year}</span>
                  </div>
                  <div className={cn(i % 2 === 1 ? 'md:order-1 md:text-right' : '')}>
                    <p className="font-cormorant text-[22px] italic text-[#2F7A5C]">{c.subtitle}</p>
                    <h3 className="mt-1 font-outfit text-[28px] font-semibold leading-tight text-[#0F2F25] md:text-[34px]">{c.title}</h3>
                    <p className="mt-4 text-base leading-relaxed text-neutral-600 md:text-[17px]">{c.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="relative mt-14 flex justify-start pl-14 md:mt-24 md:justify-center md:pl-0">
              <Link to="/search" className="inline-flex items-center gap-2 rounded-full border border-[#174D3A] bg-white px-6 py-3 text-[15px] font-medium text-[#174D3A] shadow-sm transition-colors hover:bg-[#EAF2EA]">
                The next chapter is yours <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={cn(SECTION, 'bg-[#0F2F25]')}>
        <div className={WRAP}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#9CC7B0]">What we have built</p>
              <h2 className="mt-3 font-outfit text-[28px] font-semibold leading-tight tracking-tight text-white md:text-[38px]">One platform. Two sides. Everything each one needs.</h2>
              <p className="mt-3 text-base leading-relaxed text-white/70">Travelers get help choosing and a smoother stay. Hosts get fewer chores and fuller retreats.</p>
            </div>
            <div className="inline-flex rounded-full border border-white/20 bg-white/10 p-1 backdrop-blur-md">
              {SIDES.map((sd, i) => (
                <button key={sd.label} type="button" aria-pressed={side === i} onClick={() => setSide(i)}
                  className={cn('rounded-full px-5 py-2.5 text-[15px] font-medium transition-colors', side === i ? 'bg-white text-[#0F2F25]' : 'text-white/80 hover:text-white')}>
                  {sd.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid overflow-hidden rounded-[26px] border border-white/15 bg-white/[0.06] backdrop-blur-md lg:grid-cols-[0.85fr_1.15fr]">
            <div className="relative min-h-[260px]">
              <img src={shown.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F18] via-[#0B1F18]/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="font-cormorant text-[30px] italic leading-tight text-white md:text-[36px]">{shown.line}</p>
                <Link to={shown.to} className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[15px] font-medium text-[#0F2F25] hover:bg-white/90">
                  {shown.cta} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <ol className="grid sm:grid-cols-2">
              {shown.items.map((f, i) => (
                <li key={f.title} className="border-b border-white/10 p-6 sm:[&:nth-child(odd)]:border-r md:p-7">
                  <div className="flex items-center gap-3">
                    <span className="font-cormorant text-[30px] leading-none text-[#9CC7B0]">{i + 1}</span>
                    <f.icon className="h-5 w-5 text-white/70" />
                  </div>
                  <h3 className="mt-3 font-outfit text-[19px] font-semibold text-white">{f.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-white/70">{f.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      {/* Founders */}
      <section className={SECTION}>
        <div className={WRAP}>
          <div className="mx-auto max-w-2xl text-center">
            <p className={EYEBROW}>The people behind it</p>
            <h2 className={cn(H2, 'mt-3')}>Meet the founders</h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">Two people who wanted wellness to be easier to trust, and decided to build it.</p>
          </div>

          <div className="mt-14 space-y-16 md:space-y-24">
            {FOUNDERS.map((f, i) => (
              <article key={f.name} className="grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
                <div className={cn('relative mx-auto w-full max-w-[380px]', i % 2 === 1 && 'md:order-2')}>
                  <div className={cn('absolute inset-0 rounded-[28px] bg-[#EAF2EA]', i % 2 === 1 ? '-rotate-3' : 'rotate-3')} />
                  <img src={f.image} alt={f.name} className="relative aspect-[4/5] w-full rounded-[28px] object-cover shadow-[0_30px_60px_-30px_rgba(16,24,40,0.5)]" />
                  <div className="absolute -bottom-5 left-6 rounded-2xl border border-white/70 bg-white/90 px-5 py-3 shadow-lg backdrop-blur-md">
                    <p className="font-outfit text-[17px] font-semibold text-[#0F2F25]">{f.name}</p>
                    <p className="text-sm font-medium text-[#2F7A5C]">{f.role}</p>
                  </div>
                </div>
                <div className={cn(i % 2 === 1 && 'md:order-1')}>
                  <Quote className="h-9 w-9 text-[#9CC7B0]" />
                  <p className="mt-3 font-cormorant text-[30px] leading-[1.15] text-[#0F2F25] md:text-[40px]">{f.quote}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {f.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-neutral-200 bg-[#F6F8F5] px-3.5 py-1.5 text-sm font-medium text-[#0F2F25]">{tag}</span>
                    ))}
                  </div>
                  <p className="mt-5 text-base leading-relaxed text-neutral-600 md:text-[17px]">{f.story}</p>
                  <p className="mt-4 text-[15px] leading-relaxed text-neutral-600"><span className="text-[15px] font-semibold text-[#0F2F25]">At GoiRetreat: </span>{f.focus}</p>
                </div>
              </article>
            ))}
          </div>

          <figure className="relative mt-20 overflow-hidden rounded-[26px]">
            <img src={meditationGarden} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[#0B1F18]/75" />
            <div className="relative mx-auto max-w-3xl px-6 py-14 text-center md:py-16">
              <blockquote>
                <p className="font-cormorant text-[26px] italic leading-snug text-white md:text-[32px]">
                  GoiRetreat is an expression of our dedication toward a better, more peaceful world. The world is just a bunch of people. If you transform individual people, you can transform the world.
                </p>
              </blockquote>
              <figcaption className="mt-5 text-[15px] text-white/80">Kumuda Sreenivasa, Cofounder and CEO</figcaption>
            </div>
          </figure>
        </div>
      </section>
      {/* Next steps */}
      <section className="bg-white px-5 pb-16">
        <div className="mx-auto grid max-w-[1180px] gap-5 md:grid-cols-3">
          {[
            { title: 'Find a retreat', text: 'Browse by place, type or what you need.', to: '/search', label: 'Browse retreats' },
            { title: 'Host a retreat', text: 'List your retreat and manage it in one place.', to: '/list-your-retreat', label: 'See how it works' },
            { title: 'GoiCure Give', text: 'Contribute to the causes we support.', to: '/give', label: 'Give and contribute' },
          ].map((c) => (
            <Link key={c.title} to={c.to} className={cn('group rounded-[22px] border border-neutral-200/80 bg-[#F6F8F5] p-7', SOFT_SHADOW, LIFT)}>
              <span className="block font-outfit text-[22px] font-semibold text-[#0F2F25]">{c.title}</span>
              <span className="mt-1.5 block text-[15px] leading-relaxed text-neutral-600">{c.text}</span>
              <span className="mt-5 inline-flex items-center gap-1 text-[15px] font-medium text-[#174D3A] group-hover:underline">{c.label} <ArrowRight className="h-4 w-4" /></span>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
