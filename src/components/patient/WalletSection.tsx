import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Wallet, CreditCard, Plus, ArrowUpRight, ArrowDownLeft, 
  Clock, CheckCircle, XCircle, Gift, Percent, ChevronRight,
  DollarSign, TrendingUp, Shield, Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface Transaction {
  id: string;
  type: 'payment' | 'refund' | 'reward' | 'deposit';
  description: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  date: string;
  retreat?: string;
}

interface PaymentMethod {
  id: string;
  type: 'visa' | 'mastercard' | 'amex' | 'paypal';
  last4: string;
  expiryMonth: number;
  expiryYear: number;
  isDefault: boolean;
}

export const WalletSection = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'transactions' | 'methods' | 'rewards'>('overview');

  const walletBalance = 2450.00;
  const pendingAmount = 350.00;
  const rewardPoints = 1250;
  const pointsValue = 125.00;

  const transactions: Transaction[] = [
    { id: '1', type: 'payment', description: 'Bali Wellness Retreat - Deposit', amount: -500, status: 'completed', date: '2024-01-15', retreat: 'Bali Wellness Retreat' },
    { id: '2', type: 'reward', description: 'Referral Bonus', amount: 50, status: 'completed', date: '2024-01-12' },
    { id: '3', type: 'payment', description: 'Yoga Mat Add-on', amount: -45, status: 'pending', date: '2024-01-10', retreat: 'Bali Wellness Retreat' },
    { id: '4', type: 'refund', description: 'Cancelled Spa Session', amount: 120, status: 'completed', date: '2024-01-08' },
    { id: '5', type: 'deposit', description: 'Wallet Top-up', amount: 1000, status: 'completed', date: '2024-01-05' },
  ];

  const paymentMethods: PaymentMethod[] = [
    { id: '1', type: 'visa', last4: '4242', expiryMonth: 12, expiryYear: 2026, isDefault: true },
    { id: '2', type: 'mastercard', last4: '8888', expiryMonth: 6, expiryYear: 2025, isDefault: false },
  ];

  const rewards = {
    tier: 'Gold',
    nextTier: 'Platinum',
    pointsToNext: 750,
    tierProgress: 62,
    perks: ['10% off all retreats', 'Priority booking', 'Free airport pickup', 'Exclusive events access'],
  };

  const getTransactionIcon = (type: Transaction['type']) => {
    switch (type) {
      case 'payment': return ArrowUpRight;
      case 'refund': return ArrowDownLeft;
      case 'reward': return Gift;
      case 'deposit': return Plus;
    }
  };

  const getStatusColor = (status: Transaction['status']) => {
    switch (status) {
      case 'completed': return 'text-green-600';
      case 'pending': return 'text-amber-600';
      case 'failed': return 'text-red-600';
    }
  };

  const getStatusIcon = (status: Transaction['status']) => {
    switch (status) {
      case 'completed': return CheckCircle;
      case 'pending': return Clock;
      case 'failed': return XCircle;
    }
  };

  const getCardBrandColor = (type: PaymentMethod['type']) => {
    switch (type) {
      case 'visa': return 'from-blue-600 to-blue-800';
      case 'mastercard': return 'from-orange-500 to-red-600';
      case 'amex': return 'from-slate-600 to-slate-800';
      case 'paypal': return 'from-blue-500 to-indigo-600';
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Wallet },
    { id: 'transactions', label: 'Transactions', icon: ArrowUpRight },
    { id: 'methods', label: 'Payment Methods', icon: CreditCard },
    { id: 'rewards', label: 'Rewards', icon: Gift },
  ];

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="flex gap-2 p-1 bg-muted/50 rounded-xl overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap",
              activeTab === tab.id 
                ? "bg-white shadow-sm text-primary" 
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'overview' && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {/* Main Balance Card */}
            <Card className="md:col-span-2 lg:col-span-1 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground border-0 shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                    <Wallet className="w-6 h-6" />
                  </div>
                  <Badge className="bg-white/20 text-white border-0">
                    <Shield className="w-3 h-3 mr-1" />
                    Secured
                  </Badge>
                </div>
                <p className="text-primary-foreground/80 text-sm mb-1">Available Balance</p>
                <p className="text-4xl font-outfit font-bold mb-4">${walletBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                <div className="flex items-center gap-4">
                  <Button size="sm" className="bg-white text-primary hover:bg-white/90 gap-2" onClick={() => toast.info('Opening add funds dialog...')}>
                    <Plus className="w-4 h-4" />
                    Add Funds
                  </Button>
                  <Button size="sm" variant="outline" className="border-white/30 text-white hover:bg-white/10 gap-2" onClick={() => toast.info('Send feature coming soon!')}>
                    <ArrowUpRight className="w-4 h-4" />
                    Send
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Pending Card */}
            <Card className="border-border/50 bg-white/50 backdrop-blur-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Pending</p>
                    <p className="text-xl font-outfit font-semibold">${pendingAmount.toFixed(2)}</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">1 transaction processing</p>
              </CardContent>
            </Card>

            {/* Rewards Points Card */}
            <Card className="border-border/50 bg-white/50 backdrop-blur-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Reward Points</p>
                    <p className="text-xl font-outfit font-semibold">{rewardPoints.toLocaleString()}</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">Worth ${pointsValue.toFixed(2)} in credits</p>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="md:col-span-2 lg:col-span-3 border-border/50 bg-white/50 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-outfit">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { label: 'Pay for Retreat', icon: CreditCard, color: 'bg-primary/10 text-primary', action: 'Opening payment...' },
                  { label: 'Add Payment Method', icon: Plus, color: 'bg-blue-100 text-blue-600', action: 'Adding new payment method...' },
                  { label: 'Redeem Points', icon: Gift, color: 'bg-amber-100 text-amber-600', action: 'Opening points redemption...' },
                  { label: 'View Invoices', icon: DollarSign, color: 'bg-green-100 text-green-600', action: 'Loading invoices...' },
                ].map((action, i) => (
                  <button
                    key={i}
                    onClick={() => toast.info(action.action)}
                    className="flex flex-col items-center gap-2 p-4 rounded-xl border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all group"
                  >
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", action.color)}>
                      <action.icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground">{action.label}</span>
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Recent Transactions Preview */}
            <Card className="md:col-span-2 lg:col-span-3 border-border/50 bg-white/50 backdrop-blur-sm">
              <CardHeader className="pb-3 flex-row items-center justify-between">
                <CardTitle className="text-base font-outfit">Recent Transactions</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setActiveTab('transactions')} className="text-primary text-xs gap-1">
                  View All <ChevronRight className="w-3 h-3" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                {transactions.slice(0, 3).map((tx) => {
                  const Icon = getTransactionIcon(tx.type);
                  const StatusIcon = getStatusIcon(tx.status);
                  return (
                    <div key={tx.id} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center",
                        tx.amount > 0 ? "bg-green-100" : "bg-muted"
                      )}>
                        <Icon className={cn("w-5 h-5", tx.amount > 0 ? "text-green-600" : "text-muted-foreground")} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{tx.description}</p>
                        <p className="text-xs text-muted-foreground">{tx.date}</p>
                      </div>
                      <div className="text-right">
                        <p className={cn("text-sm font-semibold", tx.amount > 0 ? "text-green-600" : "text-foreground")}>
                          {tx.amount > 0 ? '+' : ''}{tx.amount.toFixed(2)}
                        </p>
                        <div className={cn("flex items-center gap-1 text-xs", getStatusColor(tx.status))}>
                          <StatusIcon className="w-3 h-3" />
                          <span className="capitalize">{tx.status}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {activeTab === 'transactions' && (
          <motion.div
            key="transactions"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <Card className="border-border/50 bg-white/50 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-outfit">Transaction History</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {transactions.map((tx) => {
                  const Icon = getTransactionIcon(tx.type);
                  const StatusIcon = getStatusIcon(tx.status);
                  return (
                    <div key={tx.id} className="flex items-center gap-3 p-4 rounded-xl border border-border/50 hover:border-primary/30 transition-colors">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center",
                        tx.amount > 0 ? "bg-green-100" : "bg-muted"
                      )}>
                        <Icon className={cn("w-5 h-5", tx.amount > 0 ? "text-green-600" : "text-muted-foreground")} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{tx.description}</p>
                        {tx.retreat && <p className="text-xs text-primary">{tx.retreat}</p>}
                        <p className="text-xs text-muted-foreground mt-0.5">{tx.date}</p>
                      </div>
                      <div className="text-right">
                        <p className={cn("text-lg font-semibold font-outfit", tx.amount > 0 ? "text-green-600" : "text-foreground")}>
                          {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                        </p>
                        <div className={cn("flex items-center justify-end gap-1 text-xs", getStatusColor(tx.status))}>
                          <StatusIcon className="w-3 h-3" />
                          <span className="capitalize">{tx.status}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {activeTab === 'methods' && (
          <motion.div
            key="methods"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            {/* Saved Cards */}
            <div className="grid md:grid-cols-2 gap-4">
              {paymentMethods.map((method) => (
                <Card 
                  key={method.id} 
                  className={cn(
                    "overflow-hidden border-0 shadow-lg",
                    `bg-gradient-to-br ${getCardBrandColor(method.type)}`
                  )}
                >
                  <CardContent className="p-6 text-white">
                    <div className="flex items-center justify-between mb-8">
                      <div className="w-12 h-8 bg-white/20 rounded flex items-center justify-center">
                        <CreditCard className="w-6 h-4" />
                      </div>
                      {method.isDefault && (
                        <Badge className="bg-white/20 text-white border-0 text-xs">Default</Badge>
                      )}
                    </div>
                    <p className="text-lg tracking-widest mb-4">•••• •••• •••• {method.last4}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-white/70">Expires</p>
                        <p className="text-sm">{method.expiryMonth.toString().padStart(2, '0')}/{method.expiryYear}</p>
                      </div>
                      <p className="text-lg font-semibold uppercase">{method.type}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Add New Card */}
              <Card 
                className="border-2 border-dashed border-border/50 bg-transparent hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer"
                onClick={() => toast.info('Opening payment method form...')}
              >
                <CardContent className="p-6 flex flex-col items-center justify-center h-full min-h-[180px]">
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-3">
                    <Plus className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="font-medium text-muted-foreground">Add Payment Method</p>
                  <p className="text-xs text-muted-foreground/70 mt-1">Credit card, debit card, or PayPal</p>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        )}

        {activeTab === 'rewards' && (
          <motion.div
            key="rewards"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            {/* Tier Card */}
            <Card className="bg-gradient-to-br from-amber-400 to-amber-600 border-0 text-white shadow-xl overflow-hidden">
              <CardContent className="p-6 relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-white/80 text-sm">Current Tier</p>
                      <p className="text-3xl font-outfit font-bold">{rewards.tier}</p>
                    </div>
                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                      <TrendingUp className="w-8 h-8" />
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span>Progress to {rewards.nextTier}</span>
                      <span>{rewards.tierProgress}%</span>
                    </div>
                    <Progress value={rewards.tierProgress} className="h-2 bg-white/20" />
                    <p className="text-xs text-white/70 mt-1">{rewards.pointsToNext} more points needed</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex-1 p-3 rounded-xl bg-white/10">
                      <p className="text-2xl font-bold">{rewardPoints.toLocaleString()}</p>
                      <p className="text-xs text-white/70">Total Points</p>
                    </div>
                    <div className="flex-1 p-3 rounded-xl bg-white/10">
                      <p className="text-2xl font-bold">${pointsValue.toFixed(0)}</p>
                      <p className="text-xs text-white/70">Cash Value</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Perks */}
            <Card className="border-border/50 bg-white/50 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-outfit flex items-center gap-2">
                  <Gift className="w-5 h-5 text-primary" />
                  Your {rewards.tier} Perks
                </CardTitle>
              </CardHeader>
              <CardContent className="grid sm:grid-cols-2 gap-3">
                {rewards.perks.map((perk, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Percent className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm">{perk}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Redeem Section */}
            <Card className="border-border/50 bg-white/50 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-outfit">Redeem Points</CardTitle>
              </CardHeader>
              <CardContent className="grid sm:grid-cols-3 gap-3">
                {[
                  { points: 500, value: '$50 Credit', popular: false },
                  { points: 1000, value: '$100 Credit', popular: true },
                  { points: 2000, value: '$200 Credit', popular: false },
                ].map((option, i) => (
                  <div 
                    key={i} 
                    className={cn(
                      "relative p-4 rounded-xl border text-center cursor-pointer transition-all hover:border-primary hover:bg-primary/5",
                      option.popular ? "border-primary bg-primary/5" : "border-border/50"
                    )}
                  >
                    {option.popular && (
                      <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 bg-primary text-xs">Popular</Badge>
                    )}
                    <p className="text-2xl font-outfit font-bold text-primary">{option.points.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground mb-3">points</p>
                    <p className="font-medium">{option.value}</p>
                    <Button 
                      size="sm" 
                      variant={rewardPoints >= option.points ? "default" : "outline"} 
                      className="w-full mt-3"
                      disabled={rewardPoints < option.points}
                      onClick={() => toast.success(`Redeemed ${option.points} points for ${option.value}!`)}
                    >
                      Redeem
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
