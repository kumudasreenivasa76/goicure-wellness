import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, TrendingUp, Users, Calendar, RefreshCw, ChevronRight, Lightbulb } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface Suggestion {
  id: string;
  type: 'growth' | 'audience' | 'content' | 'pricing';
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  action?: string;
}

const mockSuggestions: Suggestion[] = [
  {
    id: '1',
    type: 'growth',
    title: 'Add a 5-day retreat option',
    description: 'Demand for shorter retreats is strong. 42% of inquiries are for 5-day options.',
    impact: 'high',
    action: 'Create Package'
  },
  {
    id: '2',
    type: 'audience',
    title: 'Guests from Canada convert 3× higher',
    description: 'Consider targeting Canadian audiences in your next campaign for better ROI.',
    impact: 'high',
    action: 'Target Audience'
  },
  {
    id: '3',
    type: 'content',
    title: 'Feature evening sessions in campaigns',
    description: 'Your evening meditation sessions get the best reviews (4.9★). Highlight them!',
    impact: 'medium',
    action: 'Update Content'
  },
  {
    id: '4',
    type: 'pricing',
    title: 'Optimal pricing window identified',
    description: 'Bookings peak when you price at $189/night. Current: $210/night.',
    impact: 'medium',
    action: 'Adjust Pricing'
  }
];

const impactColors = {
  high: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  medium: 'bg-amber-100 text-amber-700 border-amber-200',
  low: 'bg-slate-100 text-slate-600 border-slate-200'
};

const typeIcons = {
  growth: TrendingUp,
  audience: Users,
  content: Lightbulb,
  pricing: Calendar
};

export function AIGrowthSuggestions() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [suggestions] = useState<Suggestion[]>(mockSuggestions);

  const handleRefresh = () => {
    setIsRefreshing(true);
    toast.info('Analyzing your retreat data...');
    setTimeout(() => {
      setIsRefreshing(false);
      toast.success('AI insights updated!');
    }, 2000);
  };

  const handleAction = (suggestion: Suggestion) => {
    toast.success(`Opening ${suggestion.action}...`);
  };

  return (
    <Card className="border-border/50 bg-gradient-to-br from-primary/5 via-white to-white">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-base font-semibold">AI Growth Suggestions</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Based on your retreat data & guest behavior
              </p>
            </div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-2"
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            <RefreshCw className={cn("h-4 w-4", isRefreshing && "animate-spin")} />
            Refresh
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {suggestions.map((suggestion, index) => {
          const TypeIcon = typeIcons[suggestion.type];
          return (
            <motion.div
              key={suggestion.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group p-4 rounded-xl border border-border/50 bg-white hover:shadow-md hover:border-primary/20 transition-all cursor-pointer"
              onClick={() => handleAction(suggestion)}
            >
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-muted/50">
                  <TypeIcon className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-medium text-foreground">{suggestion.title}</h4>
                    <Badge variant="outline" className={cn("text-[10px]", impactColors[suggestion.impact])}>
                      {suggestion.impact} impact
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {suggestion.description}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </motion.div>
          );
        })}
      </CardContent>
    </Card>
  );
}
