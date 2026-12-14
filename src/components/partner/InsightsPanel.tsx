import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart3, TrendingUp, Users, Globe, 
  Calendar, DollarSign, Repeat, XCircle,
  Sparkles, ArrowUp, ArrowDown, MapPin
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface InsightCard {
  id: string;
  title: string;
  value: string;
  change: number;
  trend: 'up' | 'down';
  icon: React.ReactNode;
}

const performanceMetrics: InsightCard[] = [
  { id: '1', title: 'Occupancy Rate', value: '78%', change: 12, trend: 'up', icon: <Calendar className="h-4 w-4" /> },
  { id: '2', title: 'Conversion Rate', value: '4.2%', change: 0.8, trend: 'up', icon: <TrendingUp className="h-4 w-4" /> },
  { id: '3', title: 'Avg. Booking Value', value: '$1,890', change: 145, trend: 'up', icon: <DollarSign className="h-4 w-4" /> },
  { id: '4', title: 'Repeat Guests', value: '24%', change: 5, trend: 'up', icon: <Repeat className="h-4 w-4" /> },
  { id: '5', title: 'Cancellation Rate', value: '8%', change: -2, trend: 'down', icon: <XCircle className="h-4 w-4" /> },
];

const trafficSources = [
  { source: 'Organic Search', visits: 4520, percentage: 42, color: 'bg-emerald-500' },
  { source: 'Direct', visits: 2890, percentage: 27, color: 'bg-blue-500' },
  { source: 'Social Media', visits: 1650, percentage: 15, color: 'bg-purple-500' },
  { source: 'Campaigns', visits: 980, percentage: 9, color: 'bg-amber-500' },
  { source: 'Referrals', visits: 760, percentage: 7, color: 'bg-rose-500' },
];

const topLocations = [
  { country: 'United States', guests: 245, flag: '🇺🇸' },
  { country: 'United Kingdom', guests: 189, flag: '🇬🇧' },
  { country: 'Canada', guests: 156, flag: '🇨🇦' },
  { country: 'Germany', guests: 98, flag: '🇩🇪' },
  { country: 'Australia', guests: 87, flag: '🇦🇺' },
];

const aiInsights = [
  {
    id: '1',
    insight: 'Your yoga retreat converts better with repeat guests — consider launching a loyalty program.',
    type: 'opportunity',
    impact: 'high'
  },
  {
    id: '2',
    insight: 'Guests from the UK are booking last-minute. Adjust pricing or create a last-minute deals section.',
    type: 'trend',
    impact: 'medium'
  },
  {
    id: '3',
    insight: 'Weekend check-ins have 23% higher satisfaction scores. Consider offering Friday start dates.',
    type: 'optimization',
    impact: 'medium'
  },
  {
    id: '4',
    insight: 'Your cancellation rate dropped 15% after adding flexible refund policies. Great decision!',
    type: 'success',
    impact: 'high'
  }
];

export function InsightsPanel() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-lg font-semibold">Insights & Analytics</h2>
        <p className="text-sm text-muted-foreground">Understand your performance and grow your business</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="traffic">Traffic</TabsTrigger>
          <TabsTrigger value="guests">Guests</TabsTrigger>
          <TabsTrigger value="ai">AI Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          {/* Performance Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {performanceMetrics.map((metric, index) => (
              <motion.div
                key={metric.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-border/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="p-2 rounded-lg bg-muted">
                        {metric.icon}
                      </div>
                      <div className={cn(
                        "flex items-center gap-1 text-xs font-medium",
                        metric.trend === 'up' ? "text-emerald-600" : "text-rose-600"
                      )}>
                        {metric.trend === 'up' ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                        {metric.change > 0 ? '+' : ''}{metric.change}%
                      </div>
                    </div>
                    <p className="text-2xl font-bold">{metric.value}</p>
                    <p className="text-xs text-muted-foreground">{metric.title}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Chart Placeholder */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base font-medium">Revenue & Bookings Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-muted/30 rounded-lg">
                <div className="text-center text-muted-foreground">
                  <BarChart3 className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Interactive chart visualization</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="traffic" className="space-y-6 mt-6">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base font-medium flex items-center gap-2">
                <Globe className="h-4 w-4" />
                Traffic Sources
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {trafficSources.map((source, index) => (
                <motion.div
                  key={source.source}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="space-y-2"
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{source.source}</span>
                    <span className="text-muted-foreground">{source.visits.toLocaleString()} visits</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className={cn("h-2 rounded-full transition-all", source.color)}
                      style={{ width: `${source.percentage}%` }}
                    />
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="guests" className="space-y-6 mt-6">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base font-medium flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Guest Locations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topLocations.map((location, index) => (
                  <motion.div
                    key={location.country}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{location.flag}</span>
                      <span className="font-medium text-sm">{location.country}</span>
                    </div>
                    <Badge variant="secondary">{location.guests} guests</Badge>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ai" className="space-y-6 mt-6">
          <Card className="border-border/50 bg-gradient-to-br from-primary/5 via-white to-white">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-primary/10">
                  <Sparkles className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-base font-medium">AI Business Analyst</CardTitle>
                  <p className="text-xs text-muted-foreground">Personalized insights based on your data</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {aiInsights.map((insight, index) => (
                <motion.div
                  key={insight.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 rounded-xl border border-border/50 bg-white"
                >
                  <div className="flex items-start gap-3">
                    <div className={cn(
                      "w-2 h-2 rounded-full mt-2",
                      insight.type === 'opportunity' && "bg-emerald-500",
                      insight.type === 'trend' && "bg-blue-500",
                      insight.type === 'optimization' && "bg-amber-500",
                      insight.type === 'success' && "bg-purple-500"
                    )} />
                    <div className="flex-1">
                      <p className="text-sm text-foreground">{insight.insight}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="outline" className="text-[10px]">
                          {insight.type}
                        </Badge>
                        <Badge variant="outline" className={cn(
                          "text-[10px]",
                          insight.impact === 'high' ? "border-emerald-200 text-emerald-700" : "border-amber-200 text-amber-700"
                        )}>
                          {insight.impact} impact
                        </Badge>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
