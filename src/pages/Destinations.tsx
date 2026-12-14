import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { DestinationGuide } from '@/components/DestinationGuide';
import { destinations } from '@/data/destinations';
import { retreatDetails } from '@/data/retreatDetails';

const money = (amount: number) => `$${amount.toLocaleString('en-US')}`;

/** Destinations: what each place is like, and the retreats you can book there. */
const Destinations = () => {
  const [slug, setSlug] = useState(() => {
    const wanted = window.location.hash.replace('#', '');
    return destinations.some((d) => d.slug === wanted) ? wanted : destinations[0].slug;
  });
  const destination = destinations.find((d) => d.slug === slug) ?? destinations[0];
  const retreats = retreatDetails.filter((r) => r.place === destination.place);

  useEffect(() => { document.title = 'Destinations | GoiRetreat'; }, []);

  const choose = (next: string) => {
    setSlug(next);
    window.history.replaceState(null, '', `#${next}`);
  };

  return (
    <div className="min-h-screen bg-neutral-50 font-jakarta">
      <Header />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="font-outfit text-[30px] font-semibold text-[#0F2F25]">Destinations</h1>
        <p className="mt-1 max-w-2xl text-base text-neutral-600">What each place is really like: the weather, how to get there, what it costs and when to go.</p>

        <div className="mt-6 grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          <nav className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible" aria-label="Destinations">
            {destinations.map((d) => (
              <button key={d.slug} type="button" onClick={() => choose(d.slug)} aria-current={d.slug === slug ? 'true' : undefined}
                className={cn('shrink-0 rounded-xl border bg-white px-4 py-3 text-left transition-colors', d.slug === slug ? 'border-[#174D3A] ring-1 ring-[#174D3A]' : 'border-neutral-200 hover:border-neutral-300')}>
                <span className="block text-[15px] font-medium text-neutral-900">{d.place}</span>
                <span className="block text-[13px] text-neutral-500">{d.region}, {d.country}</span>
              </button>
            ))}
          </nav>

          <div className="min-w-0 space-y-5">
            <div>
              <h2 className="font-outfit text-2xl font-semibold text-[#0F2F25]">{destination.place}</h2>
              <p className="mt-0.5 flex items-center gap-1.5 text-sm text-neutral-600"><MapPin className="h-4 w-4" /> {destination.region}, {destination.country}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-neutral-700">{destination.summary}</p>
            </div>

            <DestinationGuide destination={destination} />

            <div>
              <h3 className="font-outfit text-lg font-semibold text-[#0F2F25]">Retreats in {destination.place}</h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {retreats.map((r) => (
                  <Link key={r.id} to={`/retreat/${r.id}`} className="flex gap-3 overflow-hidden rounded-xl border border-neutral-200 bg-white transition-colors hover:border-neutral-300">
                    <img src={r.images[0]} alt="" className="h-24 w-28 shrink-0 object-cover" />
                    <span className="block py-3 pr-3">
                      <span className="block text-sm font-medium leading-snug text-neutral-900">{r.title}</span>
                      <span className="mt-1 block text-[13px] text-neutral-500">{r.nights} nights · from {money(Math.min(...r.rooms.map((room) => room.price)))}</span>
                    </span>
                  </Link>
                ))}
                {retreats.length === 0 && <p className="text-sm text-neutral-600">No retreats listed here yet.</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Destinations;
