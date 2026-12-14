import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  DollarSign, Calendar, ArrowUpRight, ArrowDownRight,
  Download, CreditCard, Wallet, Clock, CheckCircle,
  AlertCircle, FileText, TrendingUp
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface Transaction {
  id: string;
  type: 'payout' | 'booking' | 'refund' | 'fee';
  description: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending' | 'processing';
}

const transactions: Transaction[] = [
  { id: '1', type: 'payout', description: 'Monthly Payout - December', amount: 4250, date: '2025-01-01', status: 'completed' },
  { id: '2', type: 'booking', description: 'Yoga Retreat - Sarah M.', amount: 1899, date: '2024-12-28', status: 'completed' },
  { id: '3', type: 'booking', description: 'Ayurveda Journey - Michael T.', amount: 1299, date: '2024-12-25', status: 'completed' },
  { id: '4', type: 'refund', description: 'Cancellation - Emma L.', amount: -450, date: '2024-12-22', status: 'completed' },
  { id: '5', type: 'fee', description: 'Platform Fee - December', amount: -425, date: '2024-12-20', status: 'completed' },
  { id: '6', type: 'payout', description: 'Monthly Payout - November', amount: 3890, date: '2024-12-01', status: 'completed' },
];

const upcomingPayouts = [
  { date: 'Jan 15, 2025', amount: 2340, status: 'scheduled' },
  { date: 'Feb 1, 2025', amount: 4120, status: 'estimated' },
];

const monthlyStats = [
  { month: 'Jan', revenue: 5200 },
  { month: 'Feb', revenue: 4800 },
  { month: 'Mar', revenue: 6100 },
  { month: 'Apr', revenue: 5900 },
  { month: 'May', revenue: 7200 },
  { month: 'Jun', revenue: 8500 },
];

export function RevenuePayoutsPanel() {
  const [activeTab, setActiveTab] = useState('overview');
  
  const totalRevenue = 42580;
  const pendingPayout = 2340;
  const thisMonth = 5890;
  const platformFees = 1250;

  const handleDownloadStatement = () => {
    toast.success('Downloading statement...');
  };

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold">${totalRevenue.toLocaleString()}</p>
                <div className="flex items-center gap-1 text-xs text-emerald-600">
                  <ArrowUpRight className="h-3 w-3" />
                  +12.5% from last year
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-100">
                <DollarSign className="h-5 w-5 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">This Month</p>
                <p className="text-2xl font-bold">${thisMonth.toLocaleString()}</p>
                <div className="flex items-center gap-1 text-xs text-emerald-600">
                  <TrendingUp className="h-3 w-3" />
                  On track
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-blue-100">
                <Calendar className="h-5 w-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Pending Payout</p>
                <p className="text-2xl font-bold">${pendingPayout.toLocaleString()}</p>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  Jan 15, 2025
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-amber-100">
                <Wallet className="h-5 w-5 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Platform Fees</p>
                <p className="text-2xl font-bold">${platformFees.toLocaleString()}</p>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  8% of revenue
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-100">
                <CreditCard className="h-5 w-5 text-slate-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="payouts">Payouts</TabsTrigger>
          </TabsList>
          <Button variant="outline" size="sm" className="gap-2" onClick={handleDownloadStatement}>
            <Download className="h-4 w-4" />
            Download Statement
          </Button>
        </div>

        <TabsContent value="overview" className="space-y-6 mt-6">
          {/* Revenue Chart Placeholder */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base font-medium">Monthly Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between h-40 gap-2">
                {monthlyStats.map((month, i) => (
                  <div key={month.month} className="flex-1 flex flex-col items-center gap-2">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(month.revenue / 9000) * 100}%` }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      className="w-full bg-primary/80 rounded-t-md"
                    />
                    <span className="text-xs text-muted-foreground">{month.month}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Payouts */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base font-medium">Upcoming Payouts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingPayouts.map((payout, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Calendar className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{payout.date}</p>
                      <p className="text-xs text-muted-foreground capitalize">{payout.status}</p>
                    </div>
                  </div>
                  <p className="font-semibold text-lg">${payout.amount.toLocaleString()}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="mt-6">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base font-medium">Transaction History</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {transactions.map((tx, index) => (
                <motion.div
                  key={tx.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:bg-muted/50"
                >
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "p-2 rounded-lg",
                      tx.type === 'payout' && "bg-emerald-100",
                      tx.type === 'booking' && "bg-blue-100",
                      tx.type === 'refund' && "bg-rose-100",
                      tx.type === 'fee' && "bg-slate-100"
                    )}>
                      {tx.type === 'payout' && <ArrowUpRight className="h-4 w-4 text-emerald-600" />}
                      {tx.type === 'booking' && <CheckCircle className="h-4 w-4 text-blue-600" />}
                      {tx.type === 'refund' && <ArrowDownRight className="h-4 w-4 text-rose-600" />}
                      {tx.type === 'fee' && <FileText className="h-4 w-4 text-slate-600" />}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{tx.description}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={cn(
                      "font-semibold",
                      tx.amount >= 0 ? "text-foreground" : "text-rose-600"
                    )}>
                      {tx.amount >= 0 ? '+' : ''}${Math.abs(tx.amount).toLocaleString()}
                    </p>
                    <Badge variant="outline" className={cn(
                      "text-[10px]",
                      tx.status === 'completed' && "border-emerald-200 text-emerald-700",
                      tx.status === 'pending' && "border-amber-200 text-amber-700",
                      tx.status === 'processing' && "border-blue-200 text-blue-700"
                    )}>
                      {tx.status}
                    </Badge>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payouts" className="mt-6">
          <Card className="border-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-medium">Payout Settings</CardTitle>
                <Button variant="outline" size="sm">Edit</Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3 mb-3">
                  <CreditCard className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium">Bank Account</span>
                </div>
                <p className="text-sm text-muted-foreground">**** **** **** 4589</p>
                <p className="text-xs text-muted-foreground">Wells Fargo - Checking</p>
              </div>

              <div className="p-4 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3 mb-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium">Payout Schedule</span>
                </div>
                <p className="text-sm text-muted-foreground">Monthly, on the 1st and 15th</p>
              </div>

              <div className="p-4 rounded-lg border border-emerald-200 bg-emerald-50">
                <div className="flex items-center gap-2 text-emerald-700">
                  <CheckCircle className="h-5 w-5" />
                  <span className="font-medium">Tax Information Verified</span>
                </div>
                <p className="text-sm text-emerald-600 mt-1">W-9 submitted and approved</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
