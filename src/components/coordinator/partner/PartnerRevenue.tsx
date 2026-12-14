import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  DollarSign, TrendingUp, TrendingDown, CreditCard, Calendar,
  Download, Clock, CheckCircle, AlertTriangle, ArrowUpRight,
  Wallet, BarChart3, FileText, Send, RefreshCw, Eye
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface Payout {
  id: string;
  partnerName: string;
  amount: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  date: string;
  method: string;
  bookings: number;
}

const payouts: Payout[] = [
  { id: '1', partnerName: 'Bali Wellness Sanctuary', amount: 8450, status: 'completed', date: 'Jan 1, 2026', method: 'Bank Transfer', bookings: 12 },
  { id: '2', partnerName: 'Kerala Ayurveda Center', amount: 5230, status: 'processing', date: 'Jan 5, 2026', method: 'Bank Transfer', bookings: 8 },
  { id: '3', partnerName: 'Costa Rica Detox', amount: 3120, status: 'pending', date: 'Jan 10, 2026', method: 'PayPal', bookings: 5 },
  { id: '4', partnerName: 'Swiss Mountain Retreat', amount: 12800, status: 'completed', date: 'Dec 28, 2025', method: 'Wire Transfer', bookings: 15 },
  { id: '5', partnerName: 'Tulum Yoga Collective', amount: 6750, status: 'failed', date: 'Jan 3, 2026', method: 'Bank Transfer', bookings: 9 },
];

const invoices = [
  { id: 'INV-2026-001', partner: 'Bali Wellness Sanctuary', amount: 8450, status: 'paid', date: 'Jan 1, 2026' },
  { id: 'INV-2026-002', partner: 'Kerala Ayurveda Center', amount: 5230, status: 'pending', date: 'Jan 5, 2026' },
  { id: 'INV-2025-089', partner: 'Swiss Mountain Retreat', amount: 12800, status: 'paid', date: 'Dec 28, 2025' },
  { id: 'INV-2026-003', partner: 'Tulum Yoga Collective', amount: 6750, status: 'overdue', date: 'Jan 3, 2026' },
];

const statusConfig = {
  pending: { label: 'Pending', color: 'bg-amber-100 text-amber-700', icon: Clock },
  processing: { label: 'Processing', color: 'bg-blue-100 text-blue-700', icon: RefreshCw },
  completed: { label: 'Completed', color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle },
  failed: { label: 'Failed', color: 'bg-rose-100 text-rose-700', icon: AlertTriangle },
  paid: { label: 'Paid', color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle },
  overdue: { label: 'Overdue', color: 'bg-rose-100 text-rose-700', icon: AlertTriangle },
};

export function PartnerRevenue() {
  const stats = {
    totalRevenue: 1247500,
    thisMonth: 86420,
    pendingPayouts: payouts.filter(p => p.status === 'pending').reduce((acc, p) => acc + p.amount, 0),
    processingPayouts: payouts.filter(p => p.status === 'processing').reduce((acc, p) => acc + p.amount, 0),
    platformFees: 12420,
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <DollarSign className="h-4 w-4 text-emerald-600" />
              <span className="text-xs text-muted-foreground">Total Revenue</span>
            </div>
            <p className="text-2xl font-bold">${(stats.totalRevenue / 1000).toFixed(0)}K</p>
            <p className="text-xs text-emerald-600 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              +18% this year
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <BarChart3 className="h-4 w-4 text-blue-600" />
              <span className="text-xs text-muted-foreground">This Month</span>
            </div>
            <p className="text-2xl font-bold">${stats.thisMonth.toLocaleString()}</p>
            <p className="text-xs text-emerald-600 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              +12% vs last
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="h-4 w-4 text-amber-600" />
              <span className="text-xs text-muted-foreground">Pending</span>
            </div>
            <p className="text-2xl font-bold">${stats.pendingPayouts.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">To be paid</p>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <RefreshCw className="h-4 w-4 text-blue-600" />
              <span className="text-xs text-muted-foreground">Processing</span>
            </div>
            <p className="text-2xl font-bold">${stats.processingPayouts.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">In transit</p>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Wallet className="h-4 w-4 text-purple-600" />
              <span className="text-xs text-muted-foreground">Platform Fees</span>
            </div>
            <p className="text-2xl font-bold">${stats.platformFees.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="payouts">
        <TabsList>
          <TabsTrigger value="payouts">Payouts</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
        </TabsList>

        <TabsContent value="payouts" className="mt-6 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Recent Payouts</h2>
            <Button variant="outline" onClick={() => toast.info('Exporting payouts...')}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>

          {payouts.map((payout, i) => {
            const StatusIcon = statusConfig[payout.status].icon;
            
            return (
              <motion.div
                key={payout.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="border-border/50 hover:shadow-md transition-all">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12 rounded-xl">
                        <AvatarFallback className="rounded-xl bg-primary/10 text-primary">
                          {payout.partnerName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold">{payout.partnerName}</h3>
                        <p className="text-sm text-muted-foreground">{payout.bookings} bookings • {payout.method}</p>
                      </div>
                      <div className="text-right mr-4">
                        <p className="text-xl font-bold">${payout.amount.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">{payout.date}</p>
                      </div>
                      <Badge className={cn("text-xs", statusConfig[payout.status].color)}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {statusConfig[payout.status].label}
                      </Badge>
                      <div className="flex gap-1">
                        {payout.status === 'failed' && (
                          <Button size="sm" onClick={() => toast.success('Retrying payout...')}>
                            Retry
                          </Button>
                        )}
                        {payout.status === 'pending' && (
                          <Button size="sm" variant="outline" onClick={() => toast.success('Processing payout...')}>
                            Process
                          </Button>
                        )}
                        <Button variant="ghost" size="sm" onClick={() => toast.info('Opening details...')}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </TabsContent>

        <TabsContent value="invoices" className="mt-6 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Invoices</h2>
            <Button variant="outline" onClick={() => toast.info('Exporting invoices...')}>
              <Download className="h-4 w-4 mr-2" />
              Export All
            </Button>
          </div>

          <Card className="border-border/50">
            <CardContent className="p-0">
              <div className="divide-y">
                {invoices.map((invoice) => {
                  const StatusIcon = statusConfig[invoice.status].icon;
                  
                  return (
                    <div key={invoice.id} className="flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors">
                      <div className="p-2 rounded-lg bg-muted">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium">{invoice.id}</p>
                        <p className="text-sm text-muted-foreground">{invoice.partner}</p>
                      </div>
                      <div className="text-right mr-4">
                        <p className="font-semibold">${invoice.amount.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">{invoice.date}</p>
                      </div>
                      <Badge className={cn("text-xs", statusConfig[invoice.status].color)}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {statusConfig[invoice.status].label}
                      </Badge>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" onClick={() => toast.info('Opening invoice...')}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => toast.info('Downloading...')}>
                          <Download className="h-4 w-4" />
                        </Button>
                        {invoice.status === 'overdue' && (
                          <Button variant="ghost" size="sm" onClick={() => toast.info('Sending reminder...')}>
                            <Send className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
