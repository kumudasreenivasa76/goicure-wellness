import { useCallback, useEffect, useState } from 'react';

// Wellspring Rewards: one engine, two separate wallets (traveler and host).
//
// - Every transaction has a unique reference and is only ever added, never edited.
//   A refund or correction is a new "reversal" entry pointing at the original.
// - Pending, available and expired points are kept apart.
// - Membership level is worked out from qualifying points earned in the last
//   12 months, not from the balance left to spend.
// - Traveler and host points are never mixed or converted.
//
// This version keeps the ledger in the browser so the pages can be tried out.
// A live programme needs the same ledger in the database, written by the server.

export type WalletId = 'traveler' | 'host';
export type EntryStatus = 'pending' | 'available' | 'expired';
export type EntryKind = 'earn' | 'redeem' | 'reversal' | 'gift';

export interface LedgerEntry {
  ref: string;
  date: string;
  kind: EntryKind;
  /** Positive when earned, negative when spent, gifted or reversed. */
  points: number;
  status: EntryStatus;
  what: string;
  /** Counts toward membership level. */
  qualifying: boolean;
  /** For a reversal: the entry it undoes. */
  reverses?: string;
}

export interface Tier { name: string; label: string; from: number; multiplier?: number; benefits: string[] }
export interface EarnRule { what: string; points: string; note?: string }
export interface CatalogItem { id: string; name: string; detail: string; cost: number }
export interface Voucher { code: string; itemId: string; name: string; date: string; ref: string }

export interface RewardsProgram {
  wallet: WalletId;
  name: string;
  tagline: string;
  /** Points per $1 of redemption value, where that applies. */
  pointsPerDollar?: number;
  tiers: Tier[];
  rules: EarnRule[];
  ruleNote: string;
  catalog: CatalogItem[];
  redeemNote: string;
}

const daysAgo = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().slice(0, 10);
};

const earn = (ref: string, days: number, points: number, what: string, status: EntryStatus = 'available'): LedgerEntry =>
  ({ ref, date: daysAgo(days), kind: 'earn', points, status, what, qualifying: true });

export const TRAVELER_PROGRAM: RewardsProgram = {
  wallet: 'traveler',
  name: 'Wellspring Rewards',
  tagline: 'Every journey gives you more.',
  pointsPerDollar: 100,
  tiers: [
    { name: 'Silver', label: 'Entry level', from: 0, multiplier: 1, benefits: ['Earn standard reward points', 'Member-only promotions', 'Birthday reward', 'Retreat recommendations picked for you'] },
    { name: 'Gold', label: 'Popular', from: 5000, multiplier: 1.25, benefits: ['Everything in Silver', '1.25x points on eligible bookings', 'Early access to selected retreats', 'Partner offers', 'Priority support'] },
    { name: 'Platinum', label: 'Premium', from: 15000, multiplier: 1.5, benefits: ['Everything in Gold', '1.5x points on eligible bookings', 'Selected experiences at no charge', 'Concierge support', 'Retreat invitations'] },
    { name: 'Black', label: 'By invitation', from: 30000, multiplier: 2, benefits: ['Everything in Platinum', '2x points on eligible bookings', 'VIP retreat access', 'Special partner experiences', 'A dedicated concierge', 'A yearly wellness experience'] },
  ],
  rules: [
    { what: 'Create an account', points: '100' },
    { what: 'Complete your profile', points: '150' },
    { what: 'Your first retreat booking', points: '1,000' },
    { what: 'Every $100 you spend', points: '100' },
    { what: 'Book another retreat', points: '500 bonus' },
    { what: 'Attend a retreat', points: '500' },
    { what: 'Book an extra experience', points: '150' },
    { what: 'Write a verified review', points: '200' },
    { what: 'A friend you referred completes a booking', points: '1,000' },
    { what: 'Take part in a community event', points: '100' },
    { what: 'Your birthday', points: '300' },
    { what: 'Book during a special campaign', points: 'Bonus points' },
  ],
  ruleNote: 'Booking points show as pending until the retreat is completed. If a booking is cancelled or refunded, its points are reversed.',
  catalog: [
    { id: 't-10', name: '$10 off a booking', detail: 'Use with cash on any eligible booking', cost: 1000 },
    { id: 't-25', name: '$25 off a booking', detail: 'Use with cash on any eligible booking', cost: 2500 },
    { id: 't-50', name: '$50 off a booking', detail: 'Use with cash on any eligible booking', cost: 5000 },
    { id: 't-yoga', name: 'A yoga session', detail: 'One class with a partner studio or host', cost: 2000 },
    { id: 't-transfer', name: 'Airport transfer', detail: 'One way, where the host offers it', cost: 4000 },
    { id: 't-spa', name: 'Spa experience', detail: 'One treatment at a participating retreat', cost: 5000 },
    { id: 't-upgrade', name: 'Room upgrade', detail: 'Next room type up, subject to availability', cost: 8000 },
    { id: 't-package', name: 'Member retreat package', detail: 'Selected retreats, released a few times a year', cost: 15000 },
  ],
  redeemNote: '100 points are worth $1. Points can be combined with cash.',
};

export const HOST_PROGRAM: RewardsProgram = {
  wallet: 'host',
  name: 'Wellspring Host Rewards',
  tagline: 'Grow your retreat business and unlock benefits as you go.',
  tiers: [
    { name: 'Explorer Host', label: 'Starter', from: 0, benefits: ['Standard marketplace listing', 'Booking dashboard', 'Standard analytics', 'Host community'] },
    { name: 'Growth Host', label: 'Growth', from: 5000, benefits: ['More promotional opportunities', 'Advanced booking analytics', 'Discounted featured listings', 'Priority host support', 'Campaign invitations'] },
    { name: 'Elite Host', label: 'Premium', from: 15000, benefits: ['Premium promotional placements', 'Advanced revenue analytics', 'A dedicated account contact', 'Co-marketing', 'Early access to new features'] },
    { name: 'Signature Host', label: 'By invitation', from: 30000, benefits: ['Premium brand recognition', 'Exclusive marketplace campaigns', 'Featured destination partnerships', 'Priority partnerships', 'Host networking events'] },
  ],
  rules: [
    { what: 'Complete host verification', points: '500' },
    { what: 'Publish your first approved retreat', points: '500' },
    { what: 'Complete your first booking', points: '300' },
    { what: 'Every 5 completed bookings', points: '500' },
    { what: 'Keep guest satisfaction excellent', points: '500', note: 'Rating of 4.7 or higher over a quarter' },
    { what: 'Complete 10 retreats', points: '1,000' },
    { what: 'Bring a new verified host', points: '1,000', note: 'After they are verified and take a booking' },
    { what: 'Launch in a new destination', points: '750' },
    { what: 'Take part in a Wellspring campaign', points: '300' },
    { what: 'Keep your listings complete and up to date', points: '250' },
  ],
  ruleNote: 'Points reward quality and completed activity, not the number of listings uploaded. Host points can never be converted into traveler points.',
  catalog: [
    { id: 'h-featured', name: 'Featured retreat placement', detail: 'One retreat promoted in selected places for two weeks', cost: 2500 },
    { id: 'h-analytics', name: 'Advanced analytics', detail: 'Three months of demand and performance reports', cost: 3000 },
    { id: 'h-network', name: 'Partner networking access', detail: 'A place at a host networking event', cost: 4000 },
    { id: 'h-listing', name: 'Professional listing upgrade', detail: 'Help with photos, wording and layout', cost: 5000 },
    { id: 'h-credit', name: 'Marketing campaign credit', detail: 'Credit toward an eligible advertising campaign', cost: 6000 },
  ],
  redeemNote: 'Host points are for business benefits only and have no cash value.',
};

// Sample activity so the pages have something to show the first time.
const SEED: Record<WalletId, LedgerEntry[]> = {
  traveler: [
    earn('T-0001', 300, 100, 'Created an account'),
    earn('T-0002', 298, 150, 'Completed profile'),
    earn('T-0003', 208, 1000, 'First retreat booking, GR-31140'),
    earn('T-0004', 208, 1000, 'Spend of $1,080, booking GR-31140'),
    earn('T-0005', 208, 500, 'Attended a retreat, GR-31140'),
    { ref: 'T-0006', date: daysAgo(400), kind: 'earn', points: 300, status: 'expired', what: 'Launch campaign bonus', qualifying: false },
    earn('T-0007', 94, 500, 'Booked another retreat, GR-39577'),
    earn('T-0008', 94, 400, 'Spend of $498, booking GR-39577'),
    earn('T-0009', 94, 500, 'Attended a retreat, GR-39577'),
    earn('T-0010', 90, 200, 'Verified review, GR-39577'),
    earn('T-0011', 60, 1000, 'Referral: a friend completed a booking'),
    earn('T-0012', 12, 500, 'Booked another retreat, GR-48213', 'pending'),
    earn('T-0013', 12, 1400, 'Spend of $1,490, booking GR-48213', 'pending'),
  ],
  host: [
    earn('H-0001', 320, 500, 'Host verification completed'),
    earn('H-0002', 310, 500, 'First approved retreat published'),
    earn('H-0003', 280, 300, 'First completed booking'),
    earn('H-0004', 230, 500, '5 completed bookings'),
    earn('H-0005', 170, 500, '10 completed bookings'),
    earn('H-0006', 150, 750, 'New destination launched'),
    earn('H-0007', 120, 500, 'Excellent guest satisfaction, last quarter'),
    earn('H-0008', 95, 1000, '10 retreats completed'),
    earn('H-0009', 70, 500, '15 completed bookings'),
    earn('H-0010', 45, 300, 'Took part in the autumn campaign'),
    earn('H-0011', 30, 250, 'Listings complete and up to date'),
    earn('H-0012', 9, 1000, 'Referred a new host (awaiting their verification)', 'pending'),
  ],
};

const ledgerKey = (wallet: WalletId) => `wellspring-ledger-${wallet}`;
const voucherKey = (wallet: WalletId) => `wellspring-vouchers-${wallet}`;
const listeners = new Set<() => void>();
const changed = () => listeners.forEach((listener) => listener());

const read = <T,>(key: string, fallback: T): T => {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null');
    return Array.isArray(saved) ? (saved as T) : fallback;
  } catch {
    return fallback;
  }
};

export const readLedger = (wallet: WalletId) => read<LedgerEntry[]>(ledgerKey(wallet), SEED[wallet]);
export const readVouchers = (wallet: WalletId) => read<Voucher[]>(voucherKey(wallet), []);

export const summarise = (entries: LedgerEntry[], program: RewardsProgram) => {
  const sum = (status: EntryStatus) => entries.filter((e) => e.status === status).reduce((total, e) => total + e.points, 0);
  const yearAgo = daysAgo(365);
  const monthAgo = daysAgo(30);
  const qualifying = Math.max(0, entries.filter((e) => e.qualifying && e.status === 'available' && e.date >= yearAgo).reduce((total, e) => total + e.points, 0));
  const tier = [...program.tiers].reverse().find((t) => qualifying >= t.from) ?? program.tiers[0];
  const nextTier = program.tiers.find((t) => t.from > qualifying) ?? null;
  return {
    available: sum('available'),
    pending: sum('pending'),
    expired: sum('expired'),
    qualifying,
    earnedThisMonth: entries.filter((e) => e.kind === 'earn' && e.status !== 'expired' && e.date >= monthAgo).reduce((total, e) => total + e.points, 0),
    tier,
    nextTier,
    toNextTier: nextTier ? nextTier.from - qualifying : 0,
    progress: nextTier ? Math.min(100, Math.round(((qualifying - tier.from) / (nextTier.from - tier.from)) * 100)) : 100,
  };
};

/**
 * Adds one entry. Refuses a reference that already exists (no double issue) and
 * refuses to spend more than is available. Read, check and write happen in one
 * step, so two clicks cannot spend the same points twice.
 */
export const appendEntry = (wallet: WalletId, entry: LedgerEntry): { ok: boolean; reason?: string } => {
  const entries = readLedger(wallet);
  if (entries.some((e) => e.ref === entry.ref)) return { ok: false, reason: 'That transaction has already been recorded.' };
  if (entry.points < 0 && entry.status === 'available') {
    const available = entries.filter((e) => e.status === 'available').reduce((total, e) => total + e.points, 0);
    if (available + entry.points < 0) return { ok: false, reason: 'Not enough points available.' };
  }
  try {
    localStorage.setItem(ledgerKey(wallet), JSON.stringify([entry, ...entries]));
  } catch {
    return { ok: false, reason: "Couldn't save on this device." };
  }
  changed();
  return { ok: true };
};

const newRef = (prefix: string) => `${prefix}-${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 5).toUpperCase()}`;
const todayIso = () => daysAgo(0);

export const redeemItem = (wallet: WalletId, item: CatalogItem): { ok: boolean; reason?: string; voucher?: Voucher } => {
  const ref = newRef(wallet === 'host' ? 'HR' : 'TR');
  const result = appendEntry(wallet, { ref, date: todayIso(), kind: 'redeem', points: -item.cost, status: 'available', what: `Redeemed: ${item.name}`, qualifying: false });
  if (!result.ok) return result;
  const voucher: Voucher = { code: `WS-${ref.slice(3)}`, itemId: item.id, name: item.name, date: todayIso(), ref };
  localStorage.setItem(voucherKey(wallet), JSON.stringify([voucher, ...readVouchers(wallet)]));
  changed();
  return { ok: true, voucher };
};

/** Hands a redeemed reward back: a reversal entry returns the points and the voucher is removed. */
export const reverseRedemption = (wallet: WalletId, voucher: Voucher) => {
  const original = readLedger(wallet).find((e) => e.ref === voucher.ref);
  if (!original) return { ok: false, reason: 'Original transaction not found.' };
  const result = appendEntry(wallet, { ref: `${voucher.ref}-REV`, date: todayIso(), kind: 'reversal', points: -original.points, status: 'available', what: `Returned: ${voucher.name}`, qualifying: false, reverses: voucher.ref });
  if (!result.ok) return result;
  localStorage.setItem(voucherKey(wallet), JSON.stringify(readVouchers(wallet).filter((v) => v.ref !== voucher.ref)));
  changed();
  return { ok: true };
};

export const giftPoints = (points: number, to: string) =>
  appendEntry('traveler', { ref: newRef('TG'), date: todayIso(), kind: 'gift', points: -points, status: 'available', what: `Gift to ${to}`, qualifying: false });

/** Awards points once for something done on this device, such as writing a review. */
export const awardOnce = (wallet: WalletId, ref: string, points: number, what: string) =>
  appendEntry(wallet, { ref, date: todayIso(), kind: 'earn', points, status: 'available', what, qualifying: true });

export const resetWallet = (wallet: WalletId) => {
  localStorage.removeItem(ledgerKey(wallet));
  localStorage.removeItem(voucherKey(wallet));
  changed();
};

export function useRewards(program: RewardsProgram) {
  const [, setVersion] = useState(0);
  useEffect(() => {
    const listener = () => setVersion((v) => v + 1);
    listeners.add(listener);
    window.addEventListener('storage', listener);
    return () => { listeners.delete(listener); window.removeEventListener('storage', listener); };
  }, []);
  const entries = readLedger(program.wallet);
  const vouchers = readVouchers(program.wallet);
  const redeem = useCallback((item: CatalogItem) => redeemItem(program.wallet, item), [program.wallet]);
  const giveBack = useCallback((voucher: Voucher) => reverseRedemption(program.wallet, voucher), [program.wallet]);
  return { entries, vouchers, redeem, giveBack, ...summarise(entries, program) };
}

// Offers that hosts fund themselves. Travelers see them under member offers.
export interface HostOffer { id: string; type: string; retreat: string; from: string; to: string; note: string; host: string }
const OFFERS_KEY = 'wellspring-host-offers';
export const HOST_OFFER_TYPES = ['Double-points weekend', 'Free room upgrade', 'Complimentary spa session', 'Early-bird reward', 'Member-only retreat package', 'Reward for returning guests'];
export const readHostOffers = () => read<HostOffer[]>(OFFERS_KEY, []);
export const saveHostOffers = (offers: HostOffer[]) => { localStorage.setItem(OFFERS_KEY, JSON.stringify(offers)); changed(); };
