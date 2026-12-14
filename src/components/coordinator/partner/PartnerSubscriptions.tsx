import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { 
  CreditCard, TrendingUp, TrendingDown, Users, DollarSign,
  Crown, Zap, Star, ArrowUpRight, AlertTriangle, Calendar,
  ChevronRight, MessageSquare, Phone, RefreshCw
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface Subscription {
  id: string;
  partnerName: string;
  tier: 'Free' | 'Growth' | 'Pro' | 'Enterprise';
  status: 'active' | 'expiring' | 'cancelled' | 'trial';
  mrr: number;
  nextBilling: string;
  startDate: string;
  usage: {
    listings: { current: number; limit: number };
    bookings: { current: number; limit: number | null };
  };
  paymentMethod: string;
  trend: 'upgrade' | 'downgrade' | 'stable';
}

const subscriptions: Subscription[] = [
  { id: '1', partnerName: 'Bali Wellness Sanctuary', tier: 'Pro', status: 'active', mrr: 299, nextBilling: 'Jan 15, 2026', startDate: 'Jan 2024', usage: { listings: { current: 8, limit: 15 }, bookings: { current: 156, limit: null } }, paymentMethod: 'Visa •••• 4242', trend: 'stable' },
  { id: '2', partnerName: 'Kerala Ayurveda Center', tier: 'Growth', status: 'active', mrr: 149, nextBilling: 'Jan 20, 2026', startDate: 'Mar 2024', usage: { listings: { current: 4, limit: 5 }, bookings: { current: 98, limit: 200 } }, paymentMethod: 'Mastercard •••• 5555', trend: 'upgrade' },
  { id: '3', partnerName: 'Swiss Mountain Retreat', tier: 'Pro', status: 'expiring', mrr: 299, nextBilling: 'Jan 10, 2026', startDate: 'Feb 2024', usage: { listings: { current: 3, limit: 15 }, bookings: { current: 87, limit: null } }, paymentMethod: 'Visa •••• 1234', trend: 'downgrade' },
  { id: '4', partnerName: 'Costa Rica Detox', tier: 'Free', status: 'active', mrr: 0, nextBilling: 'N/A', startDate: 'Apr 2024', usage: { listings: { current: 1, limit: 1 }, bookings: { current: 45, limit: 50 } }, paymentMethod: 'N/A', trend: 'upgrade' },
  { id: '5', partnerName: 'Tulum Yoga Collective', tier: 'Pro', status: 'trial', mrr: 0, nextBilling: 'Jan 12, 2026', startDate: 'Jan 2026', usage: { listings: { current: 2, limit: 15 }, bookings: { current: 12, limit: null } }, paymentMethod: 'Visa •••• 9876', trend: 'stable' },
];

const tierConfig = {
  Free: { color: 'bg-slate-100 text-slate-700', icon: Star },
  Growth: { color: 'bg-blue-100 text-blue-700', icon: Zap },
  Pro: { color: 'bg-purple-100 text-purple-700', icon: Crown },
  Enterprise: { color: 'bg-amber-100 text-amber-700', icon: Crown },
};

const statusConfig = {
  active: { label: 'Active', color: 'text-emerald-600 bg-emerald-50' },
  expiring: { label: 'Expiring Soon', color: 'text-amber-600 bg-amber-50' },
  cancelled: { label: 'Cancelled', color: 'text-rose-600 bg-rose-50' },
  trial: { label: 'Trial', color: 'text-blue-600 bg-blue-50' },
};

export function PartnerSubscriptions() {
  const stats = {
    totalMRR: subscriptions.reduce((acc, s) => acc + s.mrr, 0),
    activeSubscriptions: subscriptions.filter(s => s.status === 'active' || s.status === 'trial').length,
    atRisk: subscriptions.filter(s => s.status === 'expiring' || s.trend === 'downgrade').length,
    upgradeOpportunities: subscriptions.filter(s => s.trend === 'upgrade').length,
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <DollarSign className="h-4 w-4 text-emerald-600" />
              <span className="text-xs text-muted-foreground">Total MRR</span>
            </div>
            <p className="text-2xl font-bold">${stats.totalMRR.toLocaleString()}</p>
            <p className="text-xs text-emerald-600 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              +12% this month
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Users className="h-4 w-4 text-blue-600" />
              <span className="text-xs text-muted-foreground">Active</span>
            </div>
            <p className="text-2xl font-bold">{stats.activeSubscriptions}</p>
            <p className="text-xs text-muted-foreground">Subscriptions</p>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <span className="text-xs text-muted-foreground">At Risk</span>
            </div>
            <p className="text-2xl font-bold text-amber-600">{stats.atRisk}</p>
            <p className="text-xs text-muted-foreground">Need attention</p>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <ArrowUpRight className="h-4 w-4 text-purple-600" />
              <span className="text-xs text-muted-foreground">Upgrades</span>
            </div>
            <p className="text-2xl font-bold text-purple-600">{stats.upgradeOpportunities}</p>
            <p className="text-xs text-muted-foreground">Opportunities</p>
          </CardContent>
        </Card>
      </div>

      {/* Subscriptions List */}
      <div className="space-y-4">
        {subscriptions.map((sub, i) => {
          const TierIcon = tierConfig[sub.tier].icon;
          const listingPercent = (sub.usage.listings.current / sub.usage.listings.limit) * 100;
          const bookingPercent = sub.usage.bookings.limit ? (sub.usage.bookings.current / sub.usage.bookings.limit) * 100 : 0;

          return (
            <motion.div
              key={sub.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="border-border/50 hover:shadow-md transition-all">
                <CardContent className="p-4">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    {/* Partner Info */}
                    <div className="flex items-center gap-3 flex-1">
                      <Avatar className="h-12 w-12 rounded-xl">
                        <AvatarFallback className="rounded-xl bg-primary/10 text-primary">
                          {sub.partnerName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{sub.partnerName}</h3>
                          {sub.trend === 'upgrade' && (
                            <Badge className="text-[10px] bg-emerald-100 text-emerald-700">
                              <ArrowUpRight className="h-3 w-3 mr-0.5" />
                              Upgrade opportunity
                            </Badge>
                          )}
                          {sub.trend === 'downgrade' && (
                            <Badge className="text-[10px] bg-rose-100 text-rose-700">
                              <TrendingDown className="h-3 w-3 mr-0.5" />
                              At risk
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge className={cn("text-[10px]", tierConfig[sub.tier].color)}>
                            <TierIcon className="h-3 w-3 mr-1" />
                            {sub.tier}
                          </Badge>
                          <Badge className={cn("text-[10px]", statusConfig[sub.status].color)}>
                            {statusConfig[sub.status].label}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    {/* Usage */}
                    <div className="flex-1 grid grid-cols-2 gap-4">
                      <div>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-muted-foreground">Listings</span>
                          <span>{sub.usage.listings.current}/{sub.usage.listings.limit}</span>
                        </div>
                        <Progress value={listingPercent} className="h-1.5" />
                      </div>
                      {sub.usage.bookings.limit && (
                        <div>
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="text-muted-foreground">Bookings</span>
                            <span>{sub.usage.bookings.current}/{sub.usage.bookings.limit}</span>
                          </div>
                          <Progress value={bookingPercent} className="h-1.5" />
                        </div>
                      )}
                    </div>

                    {/* Billing */}
                    <div className="text-right">
                      <p className="text-xl font-bold">${sub.mrr}<span className="text-xs text-muted-foreground font-normal">/mo</span></p>
                      <p className="text-xs text-muted-foreground">
                        {sub.status === 'trial' ? 'Trial ends' : 'Next billing'}: {sub.nextBilling}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      {sub.tier !== 'Enterprise' && sub.tier !== 'Pro' && (
                        <Button size="sm" onClick={() => toast.success('Opening upgrade options...')}>
                          Upgrade
                        </Button>
                      )}
                      <Button variant="outline" size="sm" onClick={() => toast.info('Opening subscription details...')}>
                        Manage
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => toast.info('Opening message...')}>
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Tier Comparison */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base">Subscription Tiers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4 text-center">
            <div className="p-4 rounded-lg border bg-slate-50">
              <Star className="h-6 w-6 mx-auto text-slate-600 mb-2" />
              <h4 className="font-semibold">Free</h4>
              <p className="text-sm text-muted-foreground">$0/mo</p>
              <p className="text-xs text-muted-foreground mt-2">1 listing, 50 bookings</p>
            </div>
            <div className="p-4 rounded-lg border bg-blue-50">
              <Zap className="h-6 w-6 mx-auto text-blue-600 mb-2" />
              <h4 className="font-semibold">Growth</h4>
              <p className="text-sm text-muted-foreground">$149/mo</p>
              <p className="text-xs text-muted-foreground mt-2">5 listings, 200 bookings</p>
            </div>
            <div className="p-4 rounded-lg border bg-purple-50">
              <Crown className="h-6 w-6 mx-auto text-purple-600 mb-2" />
              <h4 className="font-semibold">Pro</h4>
              <p className="text-sm text-muted-foreground">$299/mo</p>
              <p className="text-xs text-muted-foreground mt-2">15 listings, unlimited</p>
            </div>
            <div className="p-4 rounded-lg border bg-amber-50">
              <Crown className="h-6 w-6 mx-auto text-amber-600 mb-2" />
              <h4 className="font-semibold">Enterprise</h4>
              <p className="text-sm text-muted-foreground">Custom</p>
              <p className="text-xs text-muted-foreground mt-2">Unlimited everything</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
