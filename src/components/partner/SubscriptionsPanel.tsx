import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  Crown, Check, Sparkles, Zap, Building2, 
  ArrowRight, Calendar, CreditCard, TrendingUp 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface Plan {
  id: string;
  name: string;
  price: number | null;
  period?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  icon: React.ReactNode;
  cta: string;
}

const plans: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    description: 'For casual hosts getting started',
    features: [
      'Basic listing',
      'Up to 2 retreats',
      'Pay-per-booking fee (15%)',
      'Basic analytics',
      'Email support'
    ],
    icon: <Zap className="h-5 w-5" />,
    cta: 'Current Plan'
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 49,
    period: '/month',
    description: 'For professional hosts scaling up',
    features: [
      'Unlimited retreats',
      'AI Copilot full access',
      'Campaigns & ads',
      'Premium analytics',
      'Messaging tools',
      'Lower booking fee (8%)',
      'Priority support'
    ],
    highlighted: true,
    icon: <Sparkles className="h-5 w-5" />,
    cta: 'Upgrade Now'
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 149,
    period: '/month',
    description: 'For clinics & premium retreats',
    features: [
      'Everything in Growth',
      'Priority ranking',
      'Dedicated support',
      'Advanced targeting',
      'API access',
      'Custom branding',
      'Lowest booking fee (5%)'
    ],
    icon: <Crown className="h-5 w-5" />,
    cta: 'Contact Sales'
  }
];

const billingHistory = [
  { date: 'Dec 1, 2024', amount: 49, status: 'Paid' },
  { date: 'Nov 1, 2024', amount: 49, status: 'Paid' },
  { date: 'Oct 1, 2024', amount: 49, status: 'Paid' },
];

export function SubscriptionsPanel() {
  const [currentPlan] = useState('free');
  const [autoRenew, setAutoRenew] = useState(true);
  const [showBilling, setShowBilling] = useState(false);

  const handleUpgrade = (planId: string) => {
    toast.success(`Upgrading to ${planId} plan...`);
  };

  return (
    <div className="space-y-6">
      {/* Current Plan Card */}
      <Card className="border-border/50">
        <CardHeader>
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-primary/10">
                <Crown className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-base font-semibold">Subscription</CardTitle>
                <p className="text-xs text-muted-foreground mt-0.5">Manage your plan and billing</p>
              </div>
            </div>
            <Badge variant="outline" className="bg-slate-100">Free Plan</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50 border border-border/50">
            <div>
              <p className="text-sm font-medium">Auto-renew subscription</p>
              <p className="text-xs text-muted-foreground">Automatically renew when your plan expires</p>
            </div>
            <Switch checked={autoRenew} onCheckedChange={setAutoRenew} />
          </div>
        </CardContent>
      </Card>

      {/* Plans Comparison */}
      <div className="grid md:grid-cols-3 gap-4">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className={cn(
              "h-full border-border/50 relative overflow-hidden",
              plan.highlighted && "border-primary shadow-lg shadow-primary/10"
            )}>
              {plan.highlighted && (
                <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground text-xs text-center py-1 font-medium">
                  Most Popular
                </div>
              )}
              <CardContent className={cn("p-6", plan.highlighted && "pt-10")}>
                <div className="flex items-center gap-2 mb-4">
                  <div className={cn(
                    "p-2 rounded-lg",
                    plan.highlighted ? "bg-primary/10" : "bg-muted"
                  )}>
                    {plan.icon}
                  </div>
                  <h3 className="font-semibold text-lg">{plan.name}</h3>
                </div>
                
                <div className="mb-4">
                  {plan.price === 0 ? (
                    <p className="text-3xl font-bold">Free</p>
                  ) : (
                    <p className="text-3xl font-bold">
                      ${plan.price}
                      <span className="text-sm font-normal text-muted-foreground">{plan.period}</span>
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground mt-1">{plan.description}</p>
                </div>

                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className="w-full gap-2"
                  variant={plan.id === currentPlan ? 'outline' : plan.highlighted ? 'default' : 'secondary'}
                  disabled={plan.id === currentPlan}
                  onClick={() => handleUpgrade(plan.id)}
                >
                  {plan.cta}
                  {plan.id !== currentPlan && <ArrowRight className="h-4 w-4" />}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* ROI Projection */}
      <Card className="border-border/50 bg-gradient-to-r from-primary/5 to-transparent">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-primary/10">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">Upgrade ROI Projection</h3>
              <p className="text-sm text-muted-foreground">
                Based on your current performance, upgrading to Growth could increase bookings by <strong>35%</strong> and save you <strong>$420/month</strong> in booking fees.
              </p>
            </div>
            <Button variant="outline" onClick={() => toast.info('Opening detailed ROI analysis...')}>
              See Details
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Billing History */}
      <Card className="border-border/50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              Billing History
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setShowBilling(!showBilling)}>
              {showBilling ? 'Hide' : 'Show'}
            </Button>
          </div>
        </CardHeader>
        {showBilling && (
          <CardContent className="pt-0">
            <div className="space-y-2">
              {billingHistory.map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{item.date}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium">${item.amount}</span>
                    <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                      {item.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
