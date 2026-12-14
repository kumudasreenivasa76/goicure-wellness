import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Megaphone, Sparkles, Target, Globe, DollarSign, 
  Calendar, ChevronRight, Play, Pause, BarChart3, 
  Eye, MousePointer, Users, ArrowRight, Wand2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface Campaign {
  id: string;
  name: string;
  type: string;
  status: 'active' | 'paused' | 'completed' | 'draft';
  budget: number;
  spent: number;
  impressions: number;
  clicks: number;
  conversions: number;
  startDate: string;
  endDate: string;
}

const mockCampaigns: Campaign[] = [
  {
    id: '1',
    name: 'Spring Yoga Retreat Promo',
    type: 'Featured Placement',
    status: 'active',
    budget: 500,
    spent: 234,
    impressions: 12450,
    clicks: 892,
    conversions: 23,
    startDate: '2025-01-01',
    endDate: '2025-01-31'
  },
  {
    id: '2',
    name: 'Bali Wellness Campaign',
    type: 'Category Boost',
    status: 'active',
    budget: 300,
    spent: 156,
    impressions: 8920,
    clicks: 445,
    conversions: 12,
    startDate: '2025-01-05',
    endDate: '2025-01-25'
  },
  {
    id: '3',
    name: 'Holiday Special',
    type: 'Seasonal Promotion',
    status: 'completed',
    budget: 200,
    spent: 200,
    impressions: 15600,
    clicks: 1234,
    conversions: 45,
    startDate: '2024-12-01',
    endDate: '2024-12-31'
  }
];

const campaignTypes = [
  'Featured Placement',
  'Category Boost',
  'City Spotlight',
  'Seasonal Promotion',
  'Deals Banner',
  'Email Highlight',
  'Sponsored Stories'
];

const targetingOptions = {
  countries: ['United States', 'Canada', 'United Kingdom', 'Germany', 'Australia'],
  goals: ['Stress Relief', 'Yoga & Meditation', 'Detox', 'Weight Loss', 'Spiritual Growth'],
  styles: ['Luxury', 'Budget', 'Adventure', 'Traditional', 'Modern'],
  ages: ['18-25', '26-35', '36-45', '46-55', '55+']
};

export function CampaignsPanel() {
  const [showBuilder, setShowBuilder] = useState(false);
  const [campaigns] = useState<Campaign[]>(mockCampaigns);
  const [builderStep, setBuilderStep] = useState(1);
  const [campaignGoal, setCampaignGoal] = useState('bookings');
  const [campaignType, setCampaignType] = useState('');
  const [budget, setBudget] = useState([200]);
  const [duration, setDuration] = useState([14]);
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [isAIGenerating, setIsAIGenerating] = useState(false);

  const handleAIGenerate = () => {
    setIsAIGenerating(true);
    toast.info('AI is generating your campaign...');
    setTimeout(() => {
      setIsAIGenerating(false);
      toast.success('Campaign draft generated!');
      setShowBuilder(true);
      setBuilderStep(5);
    }, 2500);
  };

  const handlePublish = () => {
    toast.success('Campaign published successfully!');
    setShowBuilder(false);
    setBuilderStep(1);
  };

  const getStatusColor = (status: Campaign['status']) => {
    switch (status) {
      case 'active': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'paused': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'completed': return 'bg-slate-100 text-slate-600 border-slate-200';
      default: return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-lg font-semibold">Ads & Campaigns</h2>
          <p className="text-sm text-muted-foreground">Promote your retreats to reach more guests</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2" onClick={handleAIGenerate} disabled={isAIGenerating}>
            <Wand2 className={cn("h-4 w-4", isAIGenerating && "animate-spin")} />
            Create with AI
          </Button>
          <Button className="gap-2" onClick={() => setShowBuilder(true)}>
            <Megaphone className="h-4 w-4" />
            New Campaign
          </Button>
        </div>
      </div>

      {/* Campaign Builder Modal */}
      <AnimatePresence>
        {showBuilder && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card className="border-primary/20 shadow-lg">
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Create Campaign</CardTitle>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((step) => (
                      <div
                        key={step}
                        className={cn(
                          "w-8 h-1 rounded-full transition-colors",
                          step <= builderStep ? "bg-primary" : "bg-muted"
                        )}
                      />
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                {builderStep === 1 && (
                  <div className="space-y-4">
                    <h3 className="font-medium">Choose your goal</h3>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { id: 'bookings', label: 'More Bookings', icon: Calendar },
                        { id: 'awareness', label: 'More Awareness', icon: Eye },
                        { id: 'promote', label: 'Promote Retreat', icon: Megaphone }
                      ].map((goal) => (
                        <button
                          key={goal.id}
                          onClick={() => setCampaignGoal(goal.id)}
                          className={cn(
                            "p-4 rounded-xl border text-center transition-all",
                            campaignGoal === goal.id 
                              ? "border-primary bg-primary/5" 
                              : "border-border hover:border-primary/50"
                          )}
                        >
                          <goal.icon className="h-6 w-6 mx-auto mb-2 text-primary" />
                          <p className="text-sm font-medium">{goal.label}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {builderStep === 2 && (
                  <div className="space-y-4">
                    <h3 className="font-medium">Choose placement</h3>
                    <Select value={campaignType} onValueChange={setCampaignType}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select campaign type" />
                      </SelectTrigger>
                      <SelectContent>
                        {campaignTypes.map((type) => (
                          <SelectItem key={type} value={type}>{type}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {builderStep === 3 && (
                  <div className="space-y-4">
                    <h3 className="font-medium">Target Audience</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm text-muted-foreground mb-2">Countries</Label>
                        <div className="space-y-2">
                          {targetingOptions.countries.map((country) => (
                            <div key={country} className="flex items-center gap-2">
                              <Checkbox 
                                id={country}
                                checked={selectedCountries.includes(country)}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setSelectedCountries([...selectedCountries, country]);
                                  } else {
                                    setSelectedCountries(selectedCountries.filter(c => c !== country));
                                  }
                                }}
                              />
                              <label htmlFor={country} className="text-sm">{country}</label>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm text-muted-foreground mb-2">Wellness Goals</Label>
                        <div className="space-y-2">
                          {targetingOptions.goals.slice(0, 5).map((goal) => (
                            <div key={goal} className="flex items-center gap-2">
                              <Checkbox id={goal} />
                              <label htmlFor={goal} className="text-sm">{goal}</label>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {builderStep === 4 && (
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Label>Budget</Label>
                        <span className="text-sm font-medium">${budget[0]}</span>
                      </div>
                      <Slider
                        value={budget}
                        onValueChange={setBudget}
                        min={50}
                        max={1000}
                        step={50}
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Label>Duration</Label>
                        <span className="text-sm font-medium">{duration[0]} days</span>
                      </div>
                      <Slider
                        value={duration}
                        onValueChange={setDuration}
                        min={7}
                        max={30}
                        step={1}
                      />
                    </div>
                  </div>
                )}

                {builderStep === 5 && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-muted/50 border border-border">
                      <h4 className="font-medium mb-2">AI Generated Campaign Preview</h4>
                      <div className="space-y-3 text-sm">
                        <div>
                          <p className="text-muted-foreground">Headline</p>
                          <p className="font-medium">"Heal. Reset. Reconnect."</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Description</p>
                          <p>Join our 7-day Ayurvedic detox retreat in Kerala. Transform your wellness journey with ancient wisdom and modern comfort.</p>
                        </div>
                        <div className="flex items-center gap-4 pt-2 border-t">
                          <div>
                            <p className="text-muted-foreground">Est. Reach</p>
                            <p className="font-medium">12,500+</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Est. ROI</p>
                            <p className="font-medium text-emerald-600">3.2x</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-between mt-6 pt-4 border-t">
                  <Button 
                    variant="outline" 
                    onClick={() => builderStep === 1 ? setShowBuilder(false) : setBuilderStep(builderStep - 1)}
                  >
                    {builderStep === 1 ? 'Cancel' : 'Back'}
                  </Button>
                  {builderStep < 5 ? (
                    <Button onClick={() => setBuilderStep(builderStep + 1)} className="gap-2">
                      Next <ChevronRight className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button onClick={handlePublish} className="gap-2 bg-emerald-600 hover:bg-emerald-700">
                      Publish Campaign <ArrowRight className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Campaigns */}
      <div className="space-y-4">
        <h3 className="font-medium">Your Campaigns</h3>
        {campaigns.map((campaign, index) => (
          <motion.div
            key={campaign.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Megaphone className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">{campaign.name}</h4>
                      <p className="text-xs text-muted-foreground">{campaign.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={getStatusColor(campaign.status)}>
                      {campaign.status}
                    </Badge>
                    {campaign.status === 'active' && (
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Pause className="h-4 w-4" />
                      </Button>
                    )}
                    {campaign.status === 'paused' && (
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Play className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4 p-3 rounded-lg bg-muted/50">
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Impressions</p>
                    <p className="font-semibold">{campaign.impressions.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Clicks</p>
                    <p className="font-semibold">{campaign.clicks.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Conversions</p>
                    <p className="font-semibold">{campaign.conversions}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Spent</p>
                    <p className="font-semibold">${campaign.spent} / ${campaign.budget}</p>
                  </div>
                </div>

                <div className="mt-3">
                  <div className="w-full bg-muted rounded-full h-1.5">
                    <div 
                      className="bg-primary h-1.5 rounded-full transition-all"
                      style={{ width: `${(campaign.spent / campaign.budget) * 100}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
