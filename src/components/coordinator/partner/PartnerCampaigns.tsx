import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Megaphone, Plus, Play, Pause, BarChart3, DollarSign,
  Eye, MousePointer, TrendingUp, Calendar, Target, Sparkles,
  Edit, Trash2, Copy, ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface Campaign {
  id: string;
  name: string;
  partnerName: string;
  type: 'featured' | 'banner' | 'search' | 'email';
  status: 'active' | 'paused' | 'scheduled' | 'ended';
  budget: number;
  spent: number;
  impressions: number;
  clicks: number;
  conversions: number;
  ctr: number;
  startDate: string;
  endDate: string;
}

const campaigns: Campaign[] = [
  { id: '1', name: 'Summer Yoga Special', partnerName: 'Bali Wellness Sanctuary', type: 'featured', status: 'active', budget: 2000, spent: 1245, impressions: 45600, clicks: 1823, conversions: 34, ctr: 4.0, startDate: 'Jan 1', endDate: 'Jan 31' },
  { id: '2', name: 'New Year Detox', partnerName: 'Costa Rica Detox', type: 'banner', status: 'active', budget: 1500, spent: 890, impressions: 32400, clicks: 1296, conversions: 21, ctr: 4.0, startDate: 'Dec 26', endDate: 'Jan 15' },
  { id: '3', name: 'Ayurveda Spring', partnerName: 'Kerala Ayurveda Center', type: 'search', status: 'scheduled', budget: 1000, spent: 0, impressions: 0, clicks: 0, conversions: 0, ctr: 0, startDate: 'Feb 1', endDate: 'Feb 28' },
  { id: '4', name: 'Mountain Escape', partnerName: 'Swiss Mountain Retreat', type: 'email', status: 'paused', budget: 800, spent: 320, impressions: 12000, clicks: 360, conversions: 8, ctr: 3.0, startDate: 'Dec 15', endDate: 'Jan 10' },
];

const typeConfig = {
  featured: { label: 'Featured', color: 'bg-purple-100 text-purple-700' },
  banner: { label: 'Banner', color: 'bg-blue-100 text-blue-700' },
  search: { label: 'Search', color: 'bg-emerald-100 text-emerald-700' },
  email: { label: 'Email', color: 'bg-amber-100 text-amber-700' },
};

const statusConfig = {
  active: { label: 'Active', color: 'bg-emerald-100 text-emerald-700', icon: Play },
  paused: { label: 'Paused', color: 'bg-amber-100 text-amber-700', icon: Pause },
  scheduled: { label: 'Scheduled', color: 'bg-blue-100 text-blue-700', icon: Calendar },
  ended: { label: 'Ended', color: 'bg-slate-100 text-slate-600', icon: BarChart3 },
};

export function PartnerCampaigns() {
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);

  const stats = {
    totalBudget: campaigns.reduce((acc, c) => acc + c.budget, 0),
    totalSpent: campaigns.reduce((acc, c) => acc + c.spent, 0),
    totalImpressions: campaigns.reduce((acc, c) => acc + c.impressions, 0),
    totalConversions: campaigns.reduce((acc, c) => acc + c.conversions, 0),
    activeCampaigns: campaigns.filter(c => c.status === 'active').length,
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Megaphone className="h-4 w-4 text-primary" />
              <span className="text-xs text-muted-foreground">Active</span>
            </div>
            <p className="text-2xl font-bold">{stats.activeCampaigns}</p>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <DollarSign className="h-4 w-4 text-emerald-600" />
              <span className="text-xs text-muted-foreground">Budget</span>
            </div>
            <p className="text-2xl font-bold">${stats.totalBudget.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <DollarSign className="h-4 w-4 text-blue-600" />
              <span className="text-xs text-muted-foreground">Spent</span>
            </div>
            <p className="text-2xl font-bold">${stats.totalSpent.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Eye className="h-4 w-4 text-purple-600" />
              <span className="text-xs text-muted-foreground">Impressions</span>
            </div>
            <p className="text-2xl font-bold">{(stats.totalImpressions / 1000).toFixed(1)}K</p>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Target className="h-4 w-4 text-amber-600" />
              <span className="text-xs text-muted-foreground">Conversions</span>
            </div>
            <p className="text-2xl font-bold">{stats.totalConversions}</p>
          </CardContent>
        </Card>
      </div>

      {/* Actions */}
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">All Campaigns</h2>
        <Button className="gap-2" onClick={() => toast.success('Opening campaign creator...')}>
          <Plus className="h-4 w-4" />
          Create Campaign
        </Button>
      </div>

      {/* Campaigns Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {campaigns.map((campaign, i) => {
          const StatusIcon = statusConfig[campaign.status].icon;
          const spentPercent = (campaign.spent / campaign.budget) * 100;
          
          return (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card 
                className={cn(
                  "border-border/50 hover:shadow-md transition-all cursor-pointer",
                  selectedCampaign?.id === campaign.id && "ring-2 ring-primary"
                )}
                onClick={() => setSelectedCampaign(campaign)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold">{campaign.name}</h3>
                      <p className="text-sm text-muted-foreground">{campaign.partnerName}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={cn("text-[10px]", typeConfig[campaign.type].color)}>
                        {typeConfig[campaign.type].label}
                      </Badge>
                      <Badge className={cn("text-[10px]", statusConfig[campaign.status].color)}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {statusConfig[campaign.status].label}
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Budget</span>
                      <span className="font-medium">${campaign.spent} / ${campaign.budget}</span>
                    </div>
                    <Progress value={spentPercent} className="h-2" />
                  </div>

                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div className="p-2 rounded-lg bg-muted/50">
                      <p className="text-lg font-bold">{(campaign.impressions / 1000).toFixed(1)}K</p>
                      <p className="text-[10px] text-muted-foreground">Views</p>
                    </div>
                    <div className="p-2 rounded-lg bg-muted/50">
                      <p className="text-lg font-bold">{campaign.clicks.toLocaleString()}</p>
                      <p className="text-[10px] text-muted-foreground">Clicks</p>
                    </div>
                    <div className="p-2 rounded-lg bg-muted/50">
                      <p className="text-lg font-bold">{campaign.ctr}%</p>
                      <p className="text-[10px] text-muted-foreground">CTR</p>
                    </div>
                    <div className="p-2 rounded-lg bg-muted/50">
                      <p className="text-lg font-bold">{campaign.conversions}</p>
                      <p className="text-[10px] text-muted-foreground">Conv.</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-3 border-t">
                    <span className="text-xs text-muted-foreground">{campaign.startDate} - {campaign.endDate}</span>
                    <div className="flex gap-1">
                      {campaign.status === 'active' ? (
                        <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); toast.info('Campaign paused'); }}>
                          <Pause className="h-4 w-4" />
                        </Button>
                      ) : campaign.status === 'paused' ? (
                        <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); toast.success('Campaign resumed'); }}>
                          <Play className="h-4 w-4" />
                        </Button>
                      ) : null}
                      <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); toast.info('Opening editor...'); }}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); toast.success('Campaign duplicated'); }}>
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* AI Suggestions */}
      <Card className="border-border/50 bg-gradient-to-br from-blue-50 to-transparent">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-600" />
            AI Campaign Suggestions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3 p-3 rounded-lg bg-white border border-border/50">
            <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2" />
            <div className="flex-1">
              <p className="text-sm">Consider increasing budget for "Summer Yoga Special" - high conversion rate detected</p>
            </div>
            <Button size="sm" variant="outline" onClick={() => toast.success('Budget increase applied')}>Apply</Button>
          </div>
          <div className="flex items-start gap-3 p-3 rounded-lg bg-white border border-border/50">
            <div className="w-2 h-2 rounded-full bg-amber-500 mt-2" />
            <div className="flex-1">
              <p className="text-sm">Mountain Escape campaign paused - recommend A/B testing new creatives</p>
            </div>
            <Button size="sm" variant="outline" onClick={() => toast.info('Opening A/B test setup...')}>Setup Test</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
