import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Sparkles, Send, Wand2, TrendingUp, Target, BarChart3,
  FileText, MessageSquare, Lightbulb, RefreshCw, Copy,
  CheckCircle, DollarSign, Users, MapPin, Calendar
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const aiModes = [
  { id: 'analyzer', label: 'Performance Analyzer', icon: BarChart3, description: 'Analyze underperforming listings' },
  { id: 'copywriter', label: 'Copywriter', icon: FileText, description: 'Generate marketing content' },
  { id: 'pricing', label: 'Pricing Advisor', icon: DollarSign, description: 'Optimize pricing strategies' },
  { id: 'growth', label: 'Growth Planner', icon: TrendingUp, description: 'Create account growth plans' },
];

const recentSuggestions = [
  { id: '1', partner: 'Bali Wellness Sanctuary', type: 'pricing', suggestion: 'Increase 5-day package by 12% — high demand detected for this duration', impact: '+$4,200/mo' },
  { id: '2', partner: 'Kerala Ayurveda Center', type: 'growth', suggestion: 'Add corporate wellness package — growing B2B interest in region', impact: '+15 bookings/mo' },
  { id: '3', partner: 'Costa Rica Detox', type: 'content', suggestion: 'Update listing photos — current images 18 months old', impact: '+8% conversion' },
];

const marketInsights = [
  { region: 'Costa Rica', trend: 'up', change: '+34%', category: 'Wellness Retreats' },
  { region: 'Bali', trend: 'stable', change: '+2%', category: 'Yoga' },
  { region: 'Portugal', trend: 'up', change: '+28%', category: 'Digital Detox' },
  { region: 'Thailand', trend: 'down', change: '-5%', category: 'Meditation' },
];

export function AIPartnerAssistant() {
  const [activeMode, setActiveMode] = useState('analyzer');
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [response, setResponse] = useState('');

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setTimeout(() => {
      if (activeMode === 'analyzer') {
        setResponse(`## Performance Analysis: Bali Wellness Sanctuary

### Key Findings:
1. **Conversion Rate**: 8.2% (Above average)
2. **Booking Trend**: ↑ 15% month-over-month
3. **Price Position**: Mid-range for category

### Opportunities Identified:
- **High-Value Segment**: Women 28-45, mindfulness-focused
- **Underutilized Dates**: Mid-week sessions (40% lower occupancy)
- **Upsell Potential**: Airport transfers, private sessions

### Recommendations:
1. Create mid-week discount package (10-15% off)
2. Bundle airport transfers with 7-day packages
3. Add private yoga session add-on ($150/session)

**Projected Impact**: +$6,400/month additional revenue`);
      } else if (activeMode === 'copywriter') {
        setResponse(`## Marketing Copy Generated

**Headline Options:**
1. "Discover Inner Peace in Bali's Sacred Wellness Sanctuary"
2. "Transform Your Life: 7 Days of Authentic Balinese Healing"
3. "Escape to Paradise – Where Ancient Wisdom Meets Modern Wellness"

**Description:**
Nestled in the heart of Ubud's lush rainforest, our sanctuary offers an authentic journey of transformation. Experience traditional Balinese healing rituals, daily yoga practice, and organic farm-to-table cuisine in an atmosphere of profound serenity.

**Key Selling Points:**
• Certified Balinese healers with 20+ years experience
• Organic meals from our on-site permaculture garden
• Small groups (max 12 guests) for personalized attention
• Airport transfers and visa support included

**CTA:** "Begin Your Transformation – Reserve Your Spot Today"`);
      } else if (activeMode === 'pricing') {
        setResponse(`## Pricing Strategy Recommendation

**Current Pricing:**
- 5-Day Package: $1,850/person
- 7-Day Package: $2,450/person
- 14-Day Package: $4,200/person

**Market Analysis:**
Your 7-day package is 8% below market average for similar quality retreats. Demand data shows high interest in this duration.

**Recommended Adjustments:**

| Package | Current | Suggested | Change |
|---------|---------|-----------|--------|
| 5-Day | $1,850 | $1,950 | +5.4% |
| 7-Day | $2,450 | $2,695 | +10% |
| 14-Day | $4,200 | $4,495 | +7% |

**New Package Suggestion:**
- Weekend Escape (3-Day): $1,195
- Targets: Local market, first-time guests

**Revenue Impact Projection:**
Conservative: +$8,400/month
Optimistic: +$14,200/month`);
      } else {
        setResponse(`## 90-Day Growth Plan

### Phase 1: Foundation (Days 1-30)
- ✅ Optimize listing photos and copy
- ✅ Implement dynamic pricing for peak/off-peak
- ✅ Set up retargeting campaigns

### Phase 2: Expansion (Days 31-60)
- 🎯 Launch corporate wellness package
- 🎯 Partner with 3 yoga influencers
- 🎯 Create 5-day beginner-friendly variant

### Phase 3: Scale (Days 61-90)
- 🚀 Upgrade to Pro subscription
- 🚀 Launch featured listing campaign
- 🚀 Introduce loyalty program

**Target Metrics:**
- Bookings: 45 → 68 (+51%)
- Revenue: $42K → $67K (+60%)
- Reviews: 4.7 → 4.9 rating`);
      }
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* AI Modes */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {aiModes.map((mode) => (
          <Card 
            key={mode.id}
            className={cn(
              "border-border/50 cursor-pointer hover:shadow-md transition-all",
              activeMode === mode.id && "ring-2 ring-primary bg-primary/5"
            )}
            onClick={() => setActiveMode(mode.id)}
          >
            <CardContent className="p-4 text-center">
              <mode.icon className={cn(
                "h-8 w-8 mx-auto mb-2",
                activeMode === mode.id ? "text-primary" : "text-muted-foreground"
              )} />
              <h3 className="font-medium text-sm">{mode.label}</h3>
              <p className="text-xs text-muted-foreground mt-1">{mode.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main AI Interface */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-blue-600" />
                AI Partner Success Assistant
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Textarea
                  placeholder={
                    activeMode === 'analyzer' ? "Enter partner name or listing to analyze..." :
                    activeMode === 'copywriter' ? "Describe what you need written (listing description, email, social post)..." :
                    activeMode === 'pricing' ? "Enter partner name to get pricing recommendations..." :
                    "Enter partner name to create a growth plan..."
                  }
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-24"
                />
                <div className="flex justify-between items-center">
                  <div className="flex gap-2">
                    <Badge variant="outline" className="text-xs">
                      Mode: {aiModes.find(m => m.id === activeMode)?.label}
                    </Badge>
                  </div>
                  <Button onClick={handleGenerate} disabled={isGenerating || !prompt.trim()} className="gap-2">
                    {isGenerating ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Wand2 className="h-4 w-4" />
                        Generate
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {response && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-lg bg-gradient-to-br from-blue-50 to-transparent border"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium">AI Response</span>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => { navigator.clipboard.writeText(response); toast.success('Copied!'); }}>
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="prose prose-sm max-w-none">
                    <pre className="whitespace-pre-wrap font-sans text-sm">{response}</pre>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" onClick={() => toast.success('Applied to partner profile')}>
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Apply
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => toast.info('Sending to partner...')}>
                      <Send className="h-4 w-4 mr-1" />
                      Share with Partner
                    </Button>
                    <Button variant="ghost" size="sm" onClick={handleGenerate}>
                      <RefreshCw className="h-4 w-4 mr-1" />
                      Regenerate
                    </Button>
                  </div>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Recent Suggestions */}
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-amber-500" />
                AI Suggestions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentSuggestions.map((item) => (
                <div key={item.id} className="p-3 rounded-lg border bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer" onClick={() => { setPrompt(item.partner); toast.info('Partner loaded'); }}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium">{item.partner}</span>
                    <Badge variant="outline" className="text-[10px] text-emerald-600 border-emerald-300">
                      {item.impact}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{item.suggestion}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Market Insights */}
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-emerald-500" />
                Market Trends
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {marketInsights.map((insight, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3 w-3 text-muted-foreground" />
                    <div>
                      <span className="text-sm font-medium">{insight.region}</span>
                      <p className="text-xs text-muted-foreground">{insight.category}</p>
                    </div>
                  </div>
                  <Badge className={cn(
                    "text-xs",
                    insight.trend === 'up' && "bg-emerald-100 text-emerald-700",
                    insight.trend === 'down' && "bg-rose-100 text-rose-700",
                    insight.trend === 'stable' && "bg-slate-100 text-slate-600"
                  )}>
                    {insight.change}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
