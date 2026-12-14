import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { 
  Award, Shield, Heart, TrendingUp, Leaf, CheckCircle2
} from "lucide-react";
import { motion } from "framer-motion";

const TRUST_QUALITY_BADGES = [
  { id: "verified", label: "Verified", icon: Shield },
  { id: "top_rated", label: "Top Rated", icon: Award },
  { id: "guest_favorite", label: "Guest Favorite", icon: Heart },
  { id: "best_seller", label: "Best Seller", icon: TrendingUp },
  { id: "best_value", label: "Best Value", icon: CheckCircle2 },
];

const WELLNESS_FOCUS_BADGES = [
  "Yoga Focused", "Meditation Focused", "Breathwork", "Sound Healing",
  "Trauma-Informed", "Burnout Recovery", "Detox"
];

const STYLE_BADGES = [
  { id: "luxury", label: "Luxury", color: "bg-amber-500/10 text-amber-600 border-amber-500/30" },
  { id: "boutique", label: "Boutique", color: "bg-purple-500/10 text-purple-600 border-purple-500/30" },
  { id: "eco_friendly", label: "Eco-Friendly", color: "bg-green-500/10 text-green-600 border-green-500/30" },
  { id: "sustainable", label: "Sustainable", color: "bg-emerald-500/10 text-emerald-600 border-emerald-500/30" },
  { id: "nature_immersion", label: "Nature Immersion", color: "bg-teal-500/10 text-teal-600 border-teal-500/30" },
  { id: "digital_detox", label: "Digital Detox", color: "bg-sky-500/10 text-sky-600 border-sky-500/30" },
];

interface BadgesData {
  trust_quality: string[];
  wellness_focus: string[];
  style: string[];
}

interface Props {
  data: BadgesData;
  updateData: (updates: Partial<BadgesData>) => void;
}

export const BadgesTagsSection = ({ data, updateData }: Props) => {
  const toggleBadge = (category: 'trust_quality' | 'wellness_focus' | 'style', badge: string) => {
    const current = data[category] || [];
    if (current.includes(badge)) {
      updateData({ [category]: current.filter(b => b !== badge) });
    } else {
      updateData({ [category]: [...current, badge] });
    }
  };

  const totalSelected = 
    (data.trust_quality?.length || 0) + 
    (data.wellness_focus?.length || 0) + 
    (data.style?.length || 0);

  return (
    <div className="space-y-6">
      <Card className="border-2 border-primary/10">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Award className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-lg">Badges & Tags</CardTitle>
              <CardDescription>Add badges to help guests find your retreat</CardDescription>
            </div>
            <Badge variant="outline" className="text-sm">
              {totalSelected} selected
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-8">
          {/* Trust & Quality */}
          <div className="space-y-4">
            <Label className="text-sm font-medium flex items-center gap-2">
              <Shield className="h-4 w-4 text-blue-500" />
              Trust & Quality
            </Label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {TRUST_QUALITY_BADGES.map((badge) => {
                const Icon = badge.icon;
                const isSelected = data.trust_quality?.includes(badge.id);
                return (
                  <motion.button
                    key={badge.id}
                    type="button"
                    onClick={() => toggleBadge('trust_quality', badge.id)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                      isSelected
                        ? "bg-blue-500/10 border-blue-500 text-blue-600"
                        : "bg-card border-border hover:border-blue-500/30"
                    }`}
                  >
                    <Icon className={`h-6 w-6 ${isSelected ? "text-blue-500" : "text-muted-foreground"}`} />
                    <span className="text-xs font-medium">{badge.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Wellness Focus */}
          <div className="space-y-4">
            <Label className="text-sm font-medium flex items-center gap-2">
              <Heart className="h-4 w-4 text-pink-500" />
              Wellness Focus
            </Label>
            <div className="flex flex-wrap gap-2">
              {WELLNESS_FOCUS_BADGES.map((badge) => {
                const isSelected = data.wellness_focus?.includes(badge);
                return (
                  <motion.button
                    key={badge}
                    type="button"
                    onClick={() => toggleBadge('wellness_focus', badge)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Badge
                      variant={isSelected ? "default" : "outline"}
                      className={`py-2 px-4 cursor-pointer transition-all ${
                        isSelected 
                          ? "bg-pink-500 hover:bg-pink-600 border-pink-500" 
                          : "hover:border-pink-500/50"
                      }`}
                    >
                      {badge}
                    </Badge>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Style */}
          <div className="space-y-4">
            <Label className="text-sm font-medium flex items-center gap-2">
              <Leaf className="h-4 w-4 text-green-500" />
              Style & Comfort
            </Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {STYLE_BADGES.map((badge) => {
                const isSelected = data.style?.includes(badge.id);
                return (
                  <motion.button
                    key={badge.id}
                    type="button"
                    onClick={() => toggleBadge('style', badge.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`p-4 rounded-xl border-2 text-sm font-medium transition-all ${
                      isSelected
                        ? badge.color + " border-current"
                        : "bg-card border-border hover:border-primary/30"
                    }`}
                  >
                    {badge.label}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Preview */}
          {totalSelected > 0 && (
            <div className="pt-4 border-t">
              <Label className="text-sm font-medium mb-3 block">Badge Preview</Label>
              <div className="flex flex-wrap gap-2">
                {data.trust_quality?.map((b) => (
                  <Badge key={b} className="bg-blue-500/10 text-blue-600 border-blue-500/30">
                    {TRUST_QUALITY_BADGES.find(x => x.id === b)?.label}
                  </Badge>
                ))}
                {data.wellness_focus?.map((b) => (
                  <Badge key={b} className="bg-pink-500/10 text-pink-600 border-pink-500/30">
                    {b}
                  </Badge>
                ))}
                {data.style?.map((b) => {
                  const badge = STYLE_BADGES.find(x => x.id === b);
                  return badge ? (
                    <Badge key={b} className={badge.color}>
                      {badge.label}
                    </Badge>
                  ) : null;
                })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
