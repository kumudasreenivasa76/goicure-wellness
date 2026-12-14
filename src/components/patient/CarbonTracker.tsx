import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Leaf, TreePine, Globe, Heart, Users } from 'lucide-react';

interface CarbonTrackerProps {
  flightEmissions?: number;
  offsetAmount?: number;
  localImpact?: {
    treesPlanted?: number;
    localEmployees?: number;
    communityProjects?: number;
  };
}

export const CarbonTracker = ({ 
  flightEmissions = 1250,
  offsetAmount = 1400,
  localImpact = {
    treesPlanted: 15,
    localEmployees: 23,
    communityProjects: 3
  }
}: CarbonTrackerProps) => {
  const offsetPercentage = Math.min((offsetAmount / flightEmissions) * 100, 100);
  const isFullyOffset = offsetAmount >= flightEmissions;

  return (
    <Card className="border-border/50 shadow-sm overflow-hidden">
      <CardHeader className="pb-3 bg-gradient-to-r from-primary/5 to-primary/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg shadow-primary/20">
            <Leaf className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <CardTitle className="text-lg font-outfit">Carbon & Impact</CardTitle>
            <p className="text-xs text-muted-foreground mt-0.5">Your sustainable journey</p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-6 space-y-4">
        {/* Carbon footprint */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Travel Carbon Footprint</span>
            <span className="font-medium">{flightEmissions} kg CO₂</span>
          </div>
          
          <div className="relative">
            <Progress value={offsetPercentage} className="h-3" />
            {isFullyOffset && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -right-1 -top-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center"
              >
                <span className="text-xs text-primary-foreground">✓</span>
              </motion.div>
            )}
          </div>
          
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-primary">
              {isFullyOffset ? '100% Offset ✨' : `${Math.round(offsetPercentage)}% Offset`}
            </span>
            <span className="text-muted-foreground">{offsetAmount} kg offset</span>
          </div>
        </div>

        {/* How offset works */}
        <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
          <div className="flex items-center gap-2 mb-2">
            <TreePine className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium text-primary">How We Offset</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Your retreat includes carbon offsetting through reforestation projects in Bali and renewable energy initiatives.
          </p>
        </div>

        {/* Local community impact */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Heart className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Community Impact</span>
          </div>
          
          <div className="grid grid-cols-3 gap-2">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-3 rounded-xl bg-primary/5 border border-primary/10 text-center"
            >
              <TreePine className="w-5 h-5 text-primary mx-auto mb-1" />
              <p className="text-lg font-outfit font-semibold text-primary">
                {localImpact.treesPlanted}
              </p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Trees Planted</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-3 rounded-xl bg-primary/5 border border-primary/10 text-center"
            >
              <Users className="w-5 h-5 text-primary mx-auto mb-1" />
              <p className="text-lg font-outfit font-semibold text-primary">
                {localImpact.localEmployees}
              </p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Local Jobs</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="p-3 rounded-xl bg-primary/5 border border-primary/10 text-center"
            >
              <Globe className="w-5 h-5 text-primary mx-auto mb-1" />
              <p className="text-lg font-outfit font-semibold text-primary">
                {localImpact.communityProjects}
              </p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Projects</p>
            </motion.div>
          </div>
        </div>

        {/* Sustainability practices */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">This retreat practices:</p>
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: 'Solar Power', icon: '☀️' },
              { label: 'Rainwater Harvest', icon: '💧' },
              { label: 'Organic Gardens', icon: '🌱' },
              { label: 'Zero Single-Use Plastic', icon: '♻️' },
              { label: 'Local Sourcing', icon: '🏡' },
            ].map((practice) => (
              <span 
                key={practice.label}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-muted text-xs text-muted-foreground"
              >
                {practice.icon} {practice.label}
              </span>
            ))}
          </div>
        </div>

        {/* Feel-good message */}
        <div className="text-center pt-2 border-t border-border/50">
          <p className="text-xs text-muted-foreground italic">
            "Your wellness journey also heals the planet 🌍"
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
