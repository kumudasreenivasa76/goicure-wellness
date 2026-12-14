import { useState, type CSSProperties } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { DashboardHeader } from "@/components/partner/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { HOST_OFFER_TYPES, HOST_PROGRAM, readHostOffers, saveHostOffers, type HostOffer } from "@/lib/rewards";
import { RewardsCenter, R_CARD, R_GREEN, R_HEADING, R_PILL } from "@/components/rewards/RewardsCenter";
import { BUSINESS_NAME, RETREATS, formatDate, isoInDays, today } from "@/components/partner/campaigns/shared";

const LABEL = "text-[13px] font-medium text-neutral-800";
const FIELD = "mt-1.5 h-10 rounded-lg text-sm";

// Sample progress for this month's challenges and achievements.
const CHALLENGES = [
  { title: "Complete five bookings this month", have: 3, need: 5, points: 500 },
  { title: "Fill in every section of your listings", have: 4, need: 5, points: 250 },
  { title: "Add a new retreat package", have: 0, need: 1, points: 300 },
  { title: "Keep your guest rating at 4.7 or higher", have: 1, need: 1, points: 500 },
  { title: "Launch a seasonal retreat", have: 0, need: 1, points: 300 },
];

const ACHIEVEMENTS = [
  { name: "Verified Host", note: "Identity and business details checked", earned: true },
  { name: "Top Rated", note: "Average rating of 4.7 or higher", earned: true },
  { name: "Guest Favorite", note: "Ten or more five-star reviews", earned: true },
  { name: "Community Builder", note: "Referred a host who went on to take bookings", earned: false },
  { name: "Retreat of the Month", note: "Chosen for guest satisfaction, quality and consistency", earned: false },
  { name: "Collaborator", note: "Ran a retreat together with another host", earned: false },
];

const emptyOffer = () => ({ type: HOST_OFFER_TYPES[0], retreat: RETREATS[0], from: today(), to: isoInDays(14), note: "" });

/** Wellspring Host Rewards: points, levels and business benefits for retreat hosts. */
const PartnerRewards = () => {
  const [offers, setOffers] = useState<HostOffer[]>(readHostOffers);
  const [draft, setDraft] = useState(emptyOffer);
  const inviteLink = `${window.location.origin}/partner/onboard?ref=host`;

  const copy = async (text: string, done: string) => {
    try { await navigator.clipboard.writeText(text); toast.success(done); } catch { toast.error("Couldn't copy. Select the text and copy it yourself."); }
  };

  const addOffer = () => {
    if (!draft.from || !draft.to) return void toast.error("Choose the first and last day of the offer.");
    if (draft.to < draft.from) return void toast.error("The last day can't be before the first day.");
    const next = [{ ...draft, note: draft.note.trim(), id: `O-${Date.now()}`, host: BUSINESS_NAME }, ...offers];
    setOffers(next);
    saveHostOffers(next);
    setDraft(emptyOffer());
    toast.success("Offer added. Members see it under their member offers.");
  };

  const removeOffer = (id: string) => {
    const next = offers.filter((o) => o.id !== id);
    setOffers(next);
    saveHostOffers(next);
    toast.success("Offer removed");
  };

  return (
    <SidebarProvider>
      <div
        className="min-h-screen flex w-full bg-neutral-50 font-jakarta text-sm"
        style={{ "--primary": "159 54% 20%", "--ring": "159 54% 20%" } as CSSProperties}
      >
        <PartnerSidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <DashboardHeader title="Rewards" subtitle={HOST_PROGRAM.tagline} />

          <main className="flex-1 overflow-auto p-6">
            <div className="mx-auto max-w-6xl">
              <RewardsCenter
                program={HOST_PROGRAM}
                overviewExtra={
                  <div className="grid gap-5 lg:grid-cols-2">
                    <section className={cn(R_CARD, "p-5")}>
                      <h2 className={R_HEADING}>Your achievements</h2>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {ACHIEVEMENTS.filter((a) => a.earned).map((a) => <span key={a.name} className={cn(R_PILL, "bg-[#E8F1ED] text-[#174D3A]")}>{a.name}</span>)}
                      </div>
                      <p className="mt-3 text-[13px] text-neutral-500">18 completed retreats · 4.9 out of 5 guest rating (sample figures)</p>
                    </section>
                    <section className={cn(R_CARD, "p-5")}>
                      <h2 className={R_HEADING}>Shared experience rewards</h2>
                      <p className="mt-1 text-sm text-neutral-700">When a guest completes a retreat with you, both sides are rewarded: the guest earns 500 traveler points and you earn 300 host points. The two wallets stay separate and can't be swapped.</p>
                    </section>
                  </div>
                }
                extraTabs={[
                  {
                    id: "challenges", label: "Challenges",
                    render: () => (
                      <section className={R_CARD}>
                        <div className="border-b border-neutral-200 px-5 py-4"><h2 className={R_HEADING}>This month's challenges</h2><p className="text-[13px] text-neutral-500">Finish a challenge to earn its points. Progress shown is a sample.</p></div>
                        <ul className="divide-y divide-neutral-100">
                          {CHALLENGES.map((c) => {
                            const done = c.have >= c.need;
                            return (
                              <li key={c.title} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
                                <div className="flex items-center gap-3">
                                  <span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-full border", done ? "border-[#174D3A] bg-[#174D3A] text-white" : "border-neutral-300")}>{done && <Check className="h-3.5 w-3.5" />}</span>
                                  <div><p className="text-sm font-medium text-neutral-900">{c.title}</p><p className="text-xs text-neutral-500">{Math.min(c.have, c.need)} of {c.need} done</p></div>
                                </div>
                                <div className="flex items-center gap-3">
                                  <div className="h-1.5 w-28 overflow-hidden rounded-full bg-neutral-100"><div className="h-full rounded-full bg-[#174D3A]" style={{ width: `${Math.min(100, (c.have / c.need) * 100)}%` }} /></div>
                                  <span className={cn(R_PILL, done ? "bg-[#E8F1ED] text-[#174D3A]" : "bg-neutral-100 text-neutral-700")}>{done ? "Completed" : `+${c.points} points`}</span>
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      </section>
                    ),
                  },
                  {
                    id: "achievements", label: "Achievements",
                    render: () => (
                      <>
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                          {ACHIEVEMENTS.map((a) => (
                            <section key={a.name} className={cn(R_CARD, "p-4", !a.earned && "opacity-70")}>
                              <div className="flex items-center justify-between gap-2">
                                <h3 className="text-sm font-medium text-neutral-900">{a.name}</h3>
                                <span className={cn(R_PILL, a.earned ? "bg-[#E8F1ED] text-[#174D3A]" : "bg-neutral-100 text-neutral-600")}>{a.earned ? "Earned" : "Not yet"}</span>
                              </div>
                              <p className="mt-1 text-xs text-neutral-500">{a.note}</p>
                            </section>
                          ))}
                        </div>
                        <section className={cn(R_CARD, "p-5")}>
                          <h2 className={R_HEADING}>Retreat of the Month</h2>
                          <p className="mt-1 text-sm text-neutral-700">Each month one retreat is recognised for guest satisfaction, quality, a complete listing, verified bookings and consistency. The winner gets a homepage feature, a promotional campaign, the badge and bonus points. There is nothing to apply for: every verified host is considered.</p>
                        </section>
                      </>
                    ),
                  },
                  {
                    id: "referrals", label: "Referrals",
                    render: () => (
                      <>
                        <section className={cn(R_CARD, "p-5")}>
                          <h2 className={R_HEADING}>Invite another host</h2>
                          <p className="text-[13px] text-neutral-500">Know a retreat centre, teacher or property owner who would fit? You earn 1,000 points once they are verified and have taken their first booking.</p>
                          <div className="mt-3 flex max-w-2xl flex-wrap gap-2">
                            <Input readOnly value={inviteLink} onFocus={(e) => e.target.select()} aria-label="Host invite link" className="h-9 min-w-[220px] flex-1 rounded-lg text-sm" />
                            <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => copy(inviteLink, "Invite link copied")}><Copy className="mr-1.5 h-4 w-4" /> Copy link</Button>
                            <a href={`mailto:?subject=${encodeURIComponent("List your retreat with us")}&body=${encodeURIComponent(`We list our retreats here and thought it might suit you too: ${inviteLink}`)}`} className="flex h-9 items-center rounded-lg border border-neutral-200 bg-white px-3 text-sm font-medium text-neutral-800 hover:bg-neutral-50">Email</a>
                          </div>
                          <p className="mt-3 text-[13px] text-neutral-500">Points are only given for real, separate businesses. Referring yourself or a second account of your own doesn't count.</p>
                        </section>
                        <section className={cn(R_CARD, "p-5")}>
                          <h2 className={R_HEADING}>Collaboration rewards</h2>
                          <p className="mt-1 text-sm text-neutral-700">Run a retreat together with another host, for example a yoga teacher with a resort or a spa with a wellness centre. When a joint retreat brings in completed bookings, both hosts earn bonus points.</p>
                        </section>
                      </>
                    ),
                  },
                  {
                    id: "campaigns", label: "Campaigns",
                    render: () => (
                      <div className="grid gap-5 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]">
                        <section className={cn(R_CARD, "space-y-3 p-5")}>
                          <div><h2 className={R_HEADING}>Offer something to members</h2><p className="text-[13px] text-neutral-500">An extra you pay for yourself, shown to rewards members. Good for quiet weeks and last places.</p></div>
                          <div>
                            <label className={LABEL}>What are you offering?</label>
                            <Select value={draft.type} onValueChange={(v) => setDraft((p) => ({ ...p, type: v }))}>
                              <SelectTrigger className={FIELD}><SelectValue /></SelectTrigger>
                              <SelectContent>{HOST_OFFER_TYPES.map((t) => <SelectItem key={t} value={t} className="text-sm">{t}</SelectItem>)}</SelectContent>
                            </Select>
                          </div>
                          <div>
                            <label className={LABEL}>Which retreat?</label>
                            <Select value={draft.retreat} onValueChange={(v) => setDraft((p) => ({ ...p, retreat: v }))}>
                              <SelectTrigger className={FIELD}><SelectValue /></SelectTrigger>
                              <SelectContent>{RETREATS.map((r) => <SelectItem key={r} value={r} className="text-sm">{r}</SelectItem>)}</SelectContent>
                            </Select>
                          </div>
                          <div className="grid gap-3 sm:grid-cols-2">
                            <div><label htmlFor="o-from" className={LABEL}>First day</label><Input id="o-from" type="date" value={draft.from} onChange={(e) => setDraft((p) => ({ ...p, from: e.target.value }))} className={FIELD} /></div>
                            <div><label htmlFor="o-to" className={LABEL}>Last day</label><Input id="o-to" type="date" min={draft.from} value={draft.to} onChange={(e) => setDraft((p) => ({ ...p, to: e.target.value }))} className={FIELD} /></div>
                          </div>
                          <div><label htmlFor="o-note" className={LABEL}>Details (optional)</label><Textarea id="o-note" value={draft.note} maxLength={240} onChange={(e) => setDraft((p) => ({ ...p, note: e.target.value }))} placeholder="e.g. Book any January date and get the garden room at the twin room price" className="mt-1.5 min-h-[70px] rounded-lg text-sm" /></div>
                          <Button className={cn("h-9 rounded-lg text-sm", R_GREEN)} onClick={addOffer}>Add offer</Button>
                        </section>

                        <div className="space-y-5">
                          <section className={R_CARD}>
                            <div className="border-b border-neutral-200 px-5 py-4"><h2 className={R_HEADING}>Your offers</h2></div>
                            {offers.length === 0 && <p className="px-5 py-10 text-center text-sm text-neutral-600">No offers yet. Add one on the left.</p>}
                            <ul className="divide-y divide-neutral-100">
                              {offers.map((o) => (
                                <li key={o.id} className="flex flex-wrap items-start justify-between gap-3 px-5 py-3.5">
                                  <div className="min-w-0">
                                    <p className="text-sm font-medium text-neutral-900">{o.type} · {o.retreat}</p>
                                    <p className="text-xs text-neutral-500">{formatDate(o.from)} to {formatDate(o.to)} · {o.to < today() ? "Ended" : o.from > today() ? "Not started" : "Running now"}</p>
                                    {o.note && <p className="mt-1 text-sm text-neutral-700">{o.note}</p>}
                                  </div>
                                  <Button variant="ghost" className="h-8 rounded-lg text-[13px] text-red-700 hover:bg-red-50 hover:text-red-800" onClick={() => removeOffer(o.id)}>Remove</Button>
                                </li>
                              ))}
                            </ul>
                          </section>
                          <section className={cn(R_CARD, "p-5")}>
                            <h2 className={R_HEADING}>Occupancy boost</h2>
                            <p className="mt-1 text-sm text-neutral-700">Have empty places? Offers for last-minute dates, weekdays, quiet seasons and group bookings also earn you 300 host points when they bring in completed bookings.</p>
                          </section>
                        </div>
                      </div>
                    ),
                  },
                ]}
              />
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default PartnerRewards;
