import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Check, Copy } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { TRAVELER_PROGRAM, giftPoints, readHostOffers, useRewards } from '@/lib/rewards';
import { RewardsCenter, R_CARD, R_GREEN, R_HEADING, R_PILL } from './RewardsCenter';

const num = (value: number) => value.toLocaleString('en-US');
const show = (date: string) => new Date(`${date}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

interface Props { userId: string; countries: string[]; retreatsAttended: number; experiencesDone: number }

const REGIONS: { badge: string; note: string; countries: string[]; need: number; bonus: number }[] = [
  { badge: 'Asia Explorer', note: 'Stay at retreats in three Asian countries', countries: ['Indonesia', 'India', 'Thailand', 'Japan', 'Sri Lanka', 'Nepal'], need: 3, bonus: 750 },
  { badge: 'Europe Explorer', note: 'Stay at retreats in two European countries', countries: ['Italy', 'Switzerland', 'Spain', 'Portugal', 'Greece', 'France'], need: 2, bonus: 500 },
  { badge: 'Americas Explorer', note: 'Stay at retreats in two countries in the Americas', countries: ['United States', 'Argentina', 'Costa Rica', 'Mexico', 'Peru', 'Canada'], need: 2, bonus: 500 },
];

const Progress = ({ title, note, have, need, bonus }: { title: string; note: string; have: number; need: number; bonus: number }) => {
  const done = have >= need;
  return (
    <li className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
      <div className="flex items-center gap-3">
        <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2', done ? 'border-[#174D3A] bg-[#174D3A] text-white' : 'border-dashed border-neutral-300 text-neutral-400')}>{done ? <Check className="h-4 w-4" /> : <span className="text-xs font-medium">{Math.min(have, need)}/{need}</span>}</span>
        <div><p className="text-sm font-medium text-neutral-900">{title}</p><p className="text-xs text-neutral-500">{note}</p></div>
      </div>
      <div className="flex items-center gap-3">
        <div className="h-1.5 w-28 overflow-hidden rounded-full bg-neutral-100"><div className="h-full rounded-full bg-[#174D3A]" style={{ width: `${Math.min(100, (have / need) * 100)}%` }} /></div>
        <span className={cn(R_PILL, done ? 'bg-[#E8F1ED] text-[#174D3A]' : 'bg-neutral-100 text-neutral-700')}>{done ? 'Earned' : `+${num(bonus)} points`}</span>
      </div>
    </li>
  );
};

/** The traveler side of Wellspring Rewards. */
export function TravelerRewards({ userId, countries, retreatsAttended, experiencesDone }: Props) {
  const rewards = useRewards(TRAVELER_PROGRAM);
  const [gift, setGift] = useState({ email: '', points: '500' });
  const code = `WELL${userId.replace(/[^a-z0-9]/gi, '').slice(0, 6).toUpperCase() || 'GUEST'}`;
  const link = `${window.location.origin}/wellness?ref=${code}`;
  const referralPoints = rewards.entries.filter((e) => e.what.startsWith('Referral') && e.status === 'available').reduce((sum, e) => sum + e.points, 0);
  const offers = readHostOffers();

  const copy = async (text: string, done: string) => {
    try { await navigator.clipboard.writeText(text); toast.success(done); } catch { toast.error("Couldn't copy. Select the text and copy it yourself."); }
  };

  const sendGift = () => {
    const points = parseInt(gift.points, 10) || 0;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(gift.email.trim())) return void toast.error("Enter your friend's email address.");
    if (points < 500) return void toast.error('The smallest gift is 500 points.');
    if (points > 5000) return void toast.error('You can gift up to 5,000 points at a time.');
    const result = giftPoints(points, gift.email.trim());
    if (!result.ok) return void toast.error(result.reason ?? "Couldn't send that gift.");
    setGift({ email: '', points: '500' });
    toast.success(`${num(points)} points taken from your wallet as a gift`);
  };

  return (
    <RewardsCenter
      program={TRAVELER_PROGRAM}
      extraTabs={[
        {
          id: 'referral', label: 'Referral',
          render: () => (
            <>
              <section className={cn(R_CARD, 'p-5')}>
                <h2 className={R_HEADING}>Invite friends. Travel together. Earn together.</h2>
                <p className="text-[13px] text-neutral-500">You get 1,000 points and your friend gets 500 once they have completed their first retreat.</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-lg bg-neutral-50 p-3"><p className="text-xs text-neutral-500">Your referral code</p><p className="font-outfit text-lg font-semibold text-[#0F2F25]">{code}</p></div>
                  <div className="rounded-lg bg-neutral-50 p-3"><p className="text-xs text-neutral-500">Friends who completed a retreat</p><p className="font-outfit text-lg font-semibold text-[#0F2F25]">{referralPoints / 1000}</p></div>
                  <div className="rounded-lg bg-neutral-50 p-3"><p className="text-xs text-neutral-500">Referral points earned</p><p className="font-outfit text-lg font-semibold text-[#0F2F25]">{num(referralPoints)}</p></div>
                </div>
                <div className="mt-4 flex max-w-2xl flex-wrap gap-2">
                  <Input readOnly value={link} onFocus={(e) => e.target.select()} aria-label="Your referral link" className="h-9 min-w-[220px] flex-1 rounded-lg text-sm" />
                  <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => copy(link, 'Referral link copied')}><Copy className="mr-1.5 h-4 w-4" /> Copy link</Button>
                  <a href={`https://wa.me/?text=${encodeURIComponent(`I book my retreats here. Use my link and we both earn rewards: ${link}`)}`} target="_blank" rel="noreferrer" className="flex h-9 items-center rounded-lg border border-neutral-200 bg-white px-3 text-sm font-medium text-neutral-800 hover:bg-neutral-50">WhatsApp</a>
                  <a href={`mailto:?subject=${encodeURIComponent('A retreat site you might like')}&body=${encodeURIComponent(`Use my link and we both earn rewards: ${link}`)}`} className="flex h-9 items-center rounded-lg border border-neutral-200 bg-white px-3 text-sm font-medium text-neutral-800 hover:bg-neutral-50">Email</a>
                </div>
              </section>
              <section className={cn(R_CARD, 'p-5')}>
                <h2 className={R_HEADING}>How it works</h2>
                <ol className="mt-3 space-y-2">
                  {['You share your link or code.', 'Your friend creates an account.', 'Your friend books an eligible retreat.', 'Your friend completes the retreat.', 'You both receive your points.'].map((step, index) => (
                    <li key={step} className="flex items-center gap-3 text-sm text-neutral-800"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E8F1ED] text-xs font-medium text-[#174D3A]">{index + 1}</span>{step}</li>
                  ))}
                </ol>
                <p className="mt-3 text-[13px] text-neutral-500">To keep it fair: you can't refer yourself or a second account of your own, each friend counts once, and points are reversed if the booking is refunded. Up to 20 referrals a year earn points.</p>
              </section>
            </>
          ),
        },
        {
          id: 'badges', label: 'Destination badges',
          render: () => (
            <>
              <section className={R_CARD}>
                <div className="border-b border-neutral-200 px-5 py-4">
                  <h2 className={R_HEADING}>Destination collector</h2>
                  <p className="text-[13px] text-neutral-500">Countries you have stayed in so far: {countries.length ? countries.join(', ') : 'none yet'}.</p>
                </div>
                <ul className="divide-y divide-neutral-100">
                  {REGIONS.map((r) => <Progress key={r.badge} title={r.badge} note={r.note} have={countries.filter((c) => r.countries.includes(c)).length} need={r.need} bonus={r.bonus} />)}
                </ul>
              </section>
              <section className={R_CARD}>
                <div className="border-b border-neutral-200 px-5 py-4"><h2 className={R_HEADING}>Wellness streaks</h2><p className="text-[13px] text-neutral-500">Bonuses for coming back.</p></div>
                <ul className="divide-y divide-neutral-100">
                  <Progress title="First journey" note="Complete your first retreat" have={retreatsAttended} need={1} bonus={500} />
                  <Progress title="Three retreats" note="Attend three retreats" have={retreatsAttended} need={3} bonus={1000} />
                  <Progress title="Five experiences" note="Complete five classes, walks or workshops" have={experiencesDone} need={5} bonus={500} />
                  <Progress title="Three destinations" note="Stay in three different countries" have={countries.length} need={3} bonus={750} />
                </ul>
              </section>
              <section className={cn(R_CARD, 'p-5')}>
                <h2 className={R_HEADING}>Group rewards</h2>
                <p className="mt-1 text-sm text-neutral-700">When four or more friends book the same retreat dates, each of you gets a 300-point group bonus once the retreat is completed. Share a retreat page with your group to get started.</p>
              </section>
            </>
          ),
        },
        {
          id: 'gift', label: 'Gift points',
          render: () => (
            <section className={cn(R_CARD, 'max-w-xl space-y-3 p-5')}>
              <div><h2 className={R_HEADING}>Gift my rewards</h2><p className="text-[13px] text-neutral-500">Give some of your points to a friend or relative. You have {num(rewards.available)} available. Gifts are between 500 and 5,000 points.</p></div>
              <div><label htmlFor="g-email" className="text-[13px] font-medium text-neutral-800">Their email address</label><Input id="g-email" type="email" value={gift.email} onChange={(e) => setGift((p) => ({ ...p, email: e.target.value }))} className="mt-1.5 h-10 rounded-lg text-sm" /></div>
              <div><label htmlFor="g-points" className="text-[13px] font-medium text-neutral-800">Points to give</label><Input id="g-points" type="number" min={500} max={5000} step={100} value={gift.points} onChange={(e) => setGift((p) => ({ ...p, points: e.target.value }))} className="mt-1.5 h-10 w-40 rounded-lg text-sm" /></div>
              <Button className={cn('h-9 rounded-lg text-sm', R_GREEN)} onClick={sendGift}>Gift points</Button>
              <p className="text-xs text-neutral-500">While rewards are in preview, the points leave your wallet here but nothing is emailed to your friend yet.</p>
            </section>
          ),
        },
        {
          id: 'offers', label: 'Member offers',
          render: () => (
            <>
              <section className={R_CARD}>
                <div className="border-b border-neutral-200 px-5 py-4"><h2 className={R_HEADING}>Offers from hosts</h2><p className="text-[13px] text-neutral-500">Extras that retreat hosts fund for members.</p></div>
                {offers.length === 0 && <p className="px-5 py-10 text-center text-sm text-neutral-600">No host offers are running at the moment.</p>}
                <ul className="divide-y divide-neutral-100">
                  {offers.map((offer) => (
                    <li key={offer.id} className="px-5 py-3.5">
                      <p className="text-sm font-medium text-neutral-900">{offer.type} · {offer.retreat}</p>
                      <p className="text-xs text-neutral-500">{offer.host} · {show(offer.from)} to {show(offer.to)}</p>
                      {offer.note && <p className="mt-1 text-sm text-neutral-700">{offer.note}</p>}
                    </li>
                  ))}
                </ul>
              </section>
              <section className={cn(R_CARD, 'p-5')}>
                <h2 className={R_HEADING}>For {rewards.tier.name} members</h2>
                <ul className="mt-2 space-y-1.5">{rewards.tier.benefits.map((b) => <li key={b} className="flex gap-2 text-sm text-neutral-700"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#174D3A]" /> {b}</li>)}</ul>
                <p className="mt-3 text-[13px] text-neutral-500">Now and then, eligible members are also picked at random for a surprise such as a spa treatment or a room upgrade. If you are chosen it will show here.</p>
              </section>
            </>
          ),
        },
      ]}
    />
  );
}
