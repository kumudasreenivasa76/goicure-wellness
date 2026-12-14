import { useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Check, Download } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { downloadCsv } from '@/lib/download';
import { useRewards, type EntryStatus, type RewardsProgram } from '@/lib/rewards';

export const R_CARD = 'rounded-xl border border-neutral-200 bg-white';
export const R_HEADING = 'font-outfit text-[15px] font-semibold text-[#0F2F25]';
export const R_GREEN = 'bg-[#174D3A] text-white hover:bg-[#123E2F]';
export const R_PILL = 'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium';

const num = (value: number) => value.toLocaleString('en-US');
const show = (date: string) => new Date(`${date}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

const STATUS: Record<EntryStatus, { text: string; className: string }> = {
  available: { text: 'Available', className: 'bg-[#E8F1ED] text-[#174D3A]' },
  pending: { text: 'Pending', className: 'bg-amber-50 text-amber-800' },
  expired: { text: 'Expired', className: 'bg-neutral-100 text-neutral-600' },
};

export interface RewardsTab { id: string; label: string; render: () => ReactNode }

/**
 * The rewards pages shared by travelers and hosts: overview, points wallet,
 * membership, redeem and ways to earn. Each side adds its own extra tabs.
 */
export function RewardsCenter({ program, extraTabs = [], overviewExtra }: { program: RewardsProgram; extraTabs?: RewardsTab[]; overviewExtra?: ReactNode }) {
  const rewards = useRewards(program);
  const [tab, setTab] = useState('overview');
  const [historyFilter, setHistoryFilter] = useState<'all' | EntryStatus>('all');
  const dollars = program.pointsPerDollar ? `$${(rewards.available / program.pointsPerDollar).toFixed(2)}` : null;

  const tabs = [
    { id: 'overview', label: 'Overview' }, { id: 'wallet', label: 'Points wallet' }, { id: 'membership', label: 'Membership' },
    { id: 'redeem', label: 'Redeem' }, { id: 'earn', label: 'Earn points' }, ...extraTabs.map((t) => ({ id: t.id, label: t.label })),
  ];

  const redeem = (item: (typeof program.catalog)[number]) => {
    const result = rewards.redeem(item);
    if (result.ok) toast.success(`"${item.name}" is yours. ${num(item.cost)} points used.`);
    else toast.error(result.reason ?? "Couldn't redeem that.");
  };

  const giveBack = (voucher: (typeof rewards.vouchers)[number]) => {
    const result = rewards.giveBack(voucher);
    if (result.ok) toast.success('Reward returned and points put back'); else toast.error(result.reason ?? "Couldn't return that.");
  };

  const history = rewards.entries.filter((e) => historyFilter === 'all' || e.status === historyFilter);
  const extra = extraTabs.find((t) => t.id === tab);

  const progressBar = (
    <>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-neutral-100"><div className="h-full rounded-full bg-[#174D3A]" style={{ width: `${rewards.progress}%` }} /></div>
      <p className="mt-2 text-[13px] text-neutral-500">
        {rewards.nextTier ? `${num(rewards.toNextTier)} more qualifying points to reach ${rewards.nextTier.name}.` : 'You are at the highest level.'}
      </p>
    </>
  );

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
        <p className="text-sm text-amber-900">{program.name} is in preview. The points start from sample activity and are kept on this device. Rewards you redeem here can't be used on a real booking yet.</p>
      </div>

      <div className="flex gap-6 overflow-x-auto border-b border-neutral-200">
        {tabs.map((t) => (
          <button key={t.id} type="button" onClick={() => setTab(t.id)}
            className={cn('-mb-px whitespace-nowrap border-b-2 pb-3 pt-1 text-sm font-medium transition-colors', tab === t.id ? 'border-[#174D3A] text-neutral-900' : 'border-transparent text-neutral-500 hover:text-neutral-800')}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <>
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
            <section className={cn(R_CARD, 'p-5')}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[13px] text-neutral-500">Points available</p>
                  <p className="font-outfit text-[38px] font-semibold leading-tight text-[#0F2F25]">{num(rewards.available)}</p>
                  {dollars && <p className="text-sm text-neutral-600">Worth {dollars} toward eligible bookings</p>}
                </div>
                <span className={cn(R_PILL, 'bg-[#E8F1ED] text-[#174D3A]')}>{rewards.tier.name}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button className={cn('h-9 rounded-lg text-sm', R_GREEN)} onClick={() => setTab('redeem')}>Redeem points</Button>
                <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => setTab('earn')}>Ways to earn</Button>
              </div>
            </section>
            <section className={cn(R_CARD, 'p-5')}>
              <h2 className={R_HEADING}>Next level</h2>
              <p className="text-sm text-neutral-700">{rewards.tier.name}{rewards.nextTier ? ` to ${rewards.nextTier.name}` : ''}</p>
              {progressBar}
              <button type="button" onClick={() => setTab('membership')} className="mt-2 text-[13px] font-medium text-[#174D3A] underline underline-offset-2">See what each level gives you</button>
            </section>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              { label: 'Earned in the last 30 days', value: num(rewards.earnedThisMonth), hint: 'Including pending points' },
              { label: 'Pending', value: num(rewards.pending), hint: 'Added once the activity is completed' },
              { label: 'Rewards you hold', value: String(rewards.vouchers.length), hint: 'Redeemed and ready' },
              { label: 'Qualifying points', value: num(rewards.qualifying), hint: 'Earned in the last 12 months' },
            ].map((item) => (
              <div key={item.label} className={cn(R_CARD, 'p-4')}>
                <p className="text-[13px] text-neutral-500">{item.label}</p>
                <p className="mt-1 font-outfit text-2xl font-semibold text-[#0F2F25]">{item.value}</p>
                <p className="mt-0.5 text-xs text-neutral-500">{item.hint}</p>
              </div>
            ))}
          </div>

          {overviewExtra}

          <section className={R_CARD}>
            <div className="flex items-center justify-between gap-3 border-b border-neutral-200 px-5 py-4">
              <h2 className={R_HEADING}>Latest activity</h2>
              <button type="button" onClick={() => setTab('wallet')} className="text-[13px] font-medium text-[#174D3A] underline underline-offset-2">See all</button>
            </div>
            <ul className="divide-y divide-neutral-100">
              {rewards.entries.slice(0, 5).map((e) => (
                <li key={e.ref} className="flex items-center justify-between gap-3 px-5 py-3">
                  <div className="min-w-0"><p className="truncate text-sm text-neutral-900">{e.what}</p><p className="text-xs text-neutral-500">{show(e.date)}</p></div>
                  <div className="flex shrink-0 items-center gap-2">
                    {e.status !== 'available' && <span className={cn(R_PILL, STATUS[e.status].className)}>{STATUS[e.status].text}</span>}
                    <p className={cn('text-sm font-medium tabular-nums', e.points < 0 ? 'text-neutral-700' : 'text-[#174D3A]')}>{e.points > 0 ? '+' : ''}{num(e.points)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      {tab === 'wallet' && (
        <>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Available', value: rewards.available, hint: 'Ready to spend' },
              { label: 'Pending', value: rewards.pending, hint: 'Waiting for the activity to be completed' },
              { label: 'Expired', value: rewards.expired, hint: 'No longer usable' },
            ].map((item) => (
              <div key={item.label} className={cn(R_CARD, 'p-4')}>
                <p className="text-[13px] text-neutral-500">{item.label}</p>
                <p className="mt-1 font-outfit text-2xl font-semibold text-[#0F2F25]">{num(item.value)}</p>
                <p className="mt-0.5 text-xs text-neutral-500">{item.hint}</p>
              </div>
            ))}
          </div>

          {rewards.vouchers.length > 0 && (
            <section className={R_CARD}>
              <div className="border-b border-neutral-200 px-5 py-4"><h2 className={R_HEADING}>Rewards you hold</h2></div>
              <ul className="divide-y divide-neutral-100">
                {rewards.vouchers.map((v) => (
                  <li key={v.ref} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
                    <div><p className="text-sm font-medium text-neutral-900">{v.name}</p><p className="text-xs text-neutral-500">Code {v.code} · redeemed {show(v.date)}</p></div>
                    <button type="button" onClick={() => giveBack(v)} className="text-[13px] font-medium text-neutral-600 underline underline-offset-2">Return it and get the points back</button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className={R_CARD}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-5 py-4">
              <div><h2 className={R_HEADING}>Rewards history</h2><p className="text-[13px] text-neutral-500">Every transaction, newest first. Nothing here is ever edited; corrections show as their own line.</p></div>
              <div className="flex items-center gap-2">
                <select aria-label="Show" value={historyFilter} onChange={(e) => setHistoryFilter(e.target.value as typeof historyFilter)} className="h-9 rounded-lg border border-neutral-200 bg-white px-2.5 text-sm text-neutral-800">
                  <option value="all">All</option><option value="available">Available</option><option value="pending">Pending</option><option value="expired">Expired</option>
                </select>
                <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => downloadCsv('rewards-history.csv', ['Reference', 'Date', 'Type', 'What', 'Points', 'Status'], rewards.entries.map((e) => [e.ref, e.date, e.kind, e.what, e.points, e.status]))}><Download className="mr-1.5 h-4 w-4" /> Download</Button>
              </div>
            </div>
            <ul className="divide-y divide-neutral-100">
              {history.map((e) => (
                <li key={e.ref} className="flex items-center justify-between gap-3 px-5 py-3">
                  <div className="min-w-0"><p className="truncate text-sm text-neutral-900">{e.what}</p><p className="text-xs text-neutral-500">{show(e.date)} · {e.ref}{e.reverses ? ` · undoes ${e.reverses}` : ''}</p></div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className={cn(R_PILL, STATUS[e.status].className)}>{STATUS[e.status].text}</span>
                    <p className={cn('w-16 text-right text-sm font-medium tabular-nums', e.points < 0 ? 'text-neutral-700' : 'text-[#174D3A]')}>{e.points > 0 ? '+' : ''}{num(e.points)}</p>
                  </div>
                </li>
              ))}
            </ul>
            {history.length === 0 && <p className="px-5 py-10 text-center text-sm text-neutral-600">Nothing with that status.</p>}
          </section>
        </>
      )}

      {tab === 'membership' && (
        <>
          <section className={cn(R_CARD, 'p-5')}>
            <h2 className={R_HEADING}>You are {/^[AEIOU]/.test(rewards.tier.name) ? 'an' : 'a'} {rewards.tier.name}{program.wallet === 'traveler' ? ' member' : ''}</h2>
            <p className="text-[13px] text-neutral-500">Your level comes from the {num(rewards.qualifying)} qualifying points you earned in the last 12 months, not from the balance you have left to spend.</p>
            {progressBar}
          </section>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {program.tiers.map((t, index) => {
              const current = t.name === rewards.tier.name;
              const upTo = program.tiers[index + 1]?.from;
              return (
                <section key={t.name} className={cn(R_CARD, 'p-5', current && 'border-[#174D3A] ring-1 ring-[#174D3A]')}>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-outfit text-base font-semibold text-[#0F2F25]">{t.name}</h3>
                    {current && <span className={cn(R_PILL, 'bg-[#E8F1ED] text-[#174D3A]')}>Your level</span>}
                  </div>
                  <p className="text-xs text-neutral-500">{t.label} · {upTo ? `${num(t.from)} to ${num(upTo - 1)} points` : `${num(t.from)} points and above`}</p>
                  <ul className="mt-3 space-y-1.5">
                    {t.benefits.map((benefit) => <li key={benefit} className="flex gap-2 text-sm text-neutral-700"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#174D3A]" /> {benefit}</li>)}
                  </ul>
                </section>
              );
            })}
          </div>
        </>
      )}

      {tab === 'redeem' && (
        <section className={R_CARD}>
          <div className="border-b border-neutral-200 px-5 py-4">
            <h2 className={R_HEADING}>Redeem your points</h2>
            <p className="text-[13px] text-neutral-500">You have {num(rewards.available)} points available. {program.redeemNote}</p>
          </div>
          <ul className="divide-y divide-neutral-100">
            {program.catalog.map((item) => {
              const short = item.cost - rewards.available;
              return (
                <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
                  <div><p className="text-sm font-medium text-neutral-900">{item.name}</p><p className="text-xs text-neutral-500">{item.detail}</p></div>
                  <div className="flex items-center gap-3">
                    <p className="text-sm tabular-nums text-neutral-700">{num(item.cost)} points</p>
                    <Button className={cn('h-8 w-[150px] rounded-lg text-[13px]', R_GREEN)} disabled={short > 0} onClick={() => redeem(item)}>{short > 0 ? `${num(short)} more needed` : 'Redeem'}</Button>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {tab === 'earn' && (
        <section className={R_CARD}>
          <div className="border-b border-neutral-200 px-5 py-4">
            <h2 className={R_HEADING}>Ways to earn points</h2>
            <p className="text-[13px] text-neutral-500">{program.ruleNote}</p>
          </div>
          <ul className="divide-y divide-neutral-100">
            {program.rules.map((rule) => (
              <li key={rule.what} className="flex items-center justify-between gap-3 px-5 py-3">
                <div><p className="text-sm text-neutral-900">{rule.what}</p>{rule.note && <p className="text-xs text-neutral-500">{rule.note}</p>}</div>
                <p className="shrink-0 text-sm font-medium text-[#174D3A]">{rule.points}</p>
              </li>
            ))}
          </ul>
          {rewards.tier.multiplier && rewards.tier.multiplier > 1 && <p className="border-t border-neutral-100 px-5 py-3 text-[13px] text-neutral-600">As a {rewards.tier.name} member you earn {rewards.tier.multiplier}x points on eligible bookings.</p>}
        </section>
      )}

      {extra && extra.render()}
    </div>
  );
}
