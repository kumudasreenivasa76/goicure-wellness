import { cn } from '@/lib/utils';
import type { Destination } from '@/data/destinations';

const CARD = 'rounded-xl border border-neutral-200 bg-white';
const SUB = 'text-sm font-medium text-neutral-900';
const DOT = 'mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#174D3A]';

const List = ({ items }: { items: string[] }) => (
  <ul className="mt-2 space-y-1.5">
    {items.map((item) => <li key={item} className="flex gap-2 text-sm text-neutral-700"><span className={DOT} /> {item}</li>)}
  </ul>
);

/** What a destination is like: weather, access, nearby, traditions, costs and sustainability. */
export function DestinationGuide({ destination }: { destination: Destination }) {
  return (
    <div className="space-y-3">
      <div className={cn(CARD, 'p-5')}>
        <h3 className={SUB}>Weather by season</h3>
        <div className="mt-2 divide-y divide-neutral-100">
          {destination.seasons.map((season) => (
            <div key={season.name} className="grid gap-1 py-2.5 sm:grid-cols-[200px_minmax(0,1fr)]">
              <p className="text-sm text-neutral-900">{season.name} <span className="block text-xs text-neutral-500">{season.months}</span></p>
              <p className="text-sm text-neutral-700">{season.weather}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 rounded-lg bg-[#F3F8F5] px-3 py-2 text-sm text-[#174D3A]">Best time for a retreat: {destination.bestTime}</p>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className={cn(CARD, 'p-5')}><h3 className={SUB}>Getting there</h3><List items={destination.access} /></div>
        <div className={cn(CARD, 'p-5')}><h3 className={SUB}>Nearby</h3><List items={destination.nearby} /></div>
        <div className={cn(CARD, 'p-5')}><h3 className={SUB}>Local wellness traditions</h3><List items={destination.traditions} /></div>
        <div className={cn(CARD, 'p-5')}>
          <h3 className={SUB}>Typical costs</h3>
          <dl className="mt-2 divide-y divide-neutral-100">
            {destination.costs.map((cost) => (
              <div key={cost.item} className="flex justify-between gap-4 py-2"><dt className="text-sm text-neutral-700">{cost.item}</dt><dd className="shrink-0 text-right text-sm font-medium text-neutral-900">{cost.price}</dd></div>
            ))}
          </dl>
          <p className="mt-2 text-xs text-neutral-500">A rough guide. Prices change, so check before you travel.</p>
        </div>
      </div>

      <div className={cn(CARD, 'p-5')}><h3 className={SUB}>Travelling responsibly</h3><List items={destination.sustainability} /></div>
    </div>
  );
}
