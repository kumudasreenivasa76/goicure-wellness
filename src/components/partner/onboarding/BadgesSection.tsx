import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import type { RetreatBadges } from "@/types/retreatOnboarding";
import {
  TRUST_QUALITY_BADGES,
  WELLNESS_FOCUS_BADGES,
  STYLE_COMFORT_BADGES,
} from "@/types/retreatOnboarding";

interface BadgesSectionProps {
  data: RetreatBadges;
  updateData: (updates: Partial<RetreatBadges>) => void;
}

export const BadgesSection = ({ data, updateData }: BadgesSectionProps) => {
  const toggleBadge = (field: keyof RetreatBadges, value: string) => {
    const arr = data[field] as string[];
    if (arr.includes(value)) {
      updateData({ [field]: arr.filter((v) => v !== value) });
    } else {
      updateData({ [field]: [...arr, value] });
    }
  };

  const totalSelected = data.trust_quality.length + data.wellness_focus.length + data.style_comfort.length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-outfit text-xl font-semibold tracking-[-0.01em] text-[#0F2F25]">Badges & Tags</h2>
        <p className="text-muted-foreground">Select badges that describe your retreat ({totalSelected} selected)</p>
      </div>

      {/* Trust & Quality */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Trust & Quality</CardTitle>
          <CardDescription>Badges that build guest confidence</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {TRUST_QUALITY_BADGES.map((badge) => (
              <div 
                key={badge} 
                className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors ${
                  data.trust_quality.includes(badge) 
                    ? "border-primary bg-primary/5" 
                    : "border-border hover:border-muted-foreground"
                }`}
                onClick={() => toggleBadge("trust_quality", badge)}
              >
                <Checkbox
                  checked={data.trust_quality.includes(badge)}
                  onCheckedChange={() => toggleBadge("trust_quality", badge)}
                />
                <Label className="cursor-pointer font-normal">{badge}</Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Wellness Focus */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Wellness Focus</CardTitle>
          <CardDescription>What wellness areas does your retreat specialize in?</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {WELLNESS_FOCUS_BADGES.map((badge) => (
              <div 
                key={badge} 
                className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors ${
                  data.wellness_focus.includes(badge) 
                    ? "border-primary bg-primary/5" 
                    : "border-border hover:border-muted-foreground"
                }`}
                onClick={() => toggleBadge("wellness_focus", badge)}
              >
                <Checkbox
                  checked={data.wellness_focus.includes(badge)}
                  onCheckedChange={() => toggleBadge("wellness_focus", badge)}
                />
                <Label className="cursor-pointer font-normal">{badge}</Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Style & Comfort */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Style & Comfort</CardTitle>
          <CardDescription>The vibe and atmosphere of your retreat</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {STYLE_COMFORT_BADGES.map((badge) => (
              <div 
                key={badge} 
                className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors ${
                  data.style_comfort.includes(badge) 
                    ? "border-primary bg-primary/5" 
                    : "border-border hover:border-muted-foreground"
                }`}
                onClick={() => toggleBadge("style_comfort", badge)}
              >
                <Checkbox
                  checked={data.style_comfort.includes(badge)}
                  onCheckedChange={() => toggleBadge("style_comfort", badge)}
                />
                <Label className="cursor-pointer font-normal">{badge}</Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Selected Badges Preview */}
      {totalSelected > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Selected Badges Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {data.trust_quality.map((badge) => (
                <Badge key={badge} variant="default">{badge}</Badge>
              ))}
              {data.wellness_focus.map((badge) => (
                <Badge key={badge} variant="secondary">{badge}</Badge>
              ))}
              {data.style_comfort.map((badge) => (
                <Badge key={badge} variant="outline">{badge}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
