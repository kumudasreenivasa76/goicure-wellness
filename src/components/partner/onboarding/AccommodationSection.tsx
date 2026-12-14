import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { RetreatAccommodation } from "@/types/retreatOnboarding";
import {
  ACCOMMODATION_TYPES,
  ENVIRONMENTS,
  PROPERTY_AMENITIES,
  HOUSE_RULES,
} from "@/types/retreatOnboarding";

interface AccommodationSectionProps {
  data: RetreatAccommodation;
  updateData: (updates: Partial<RetreatAccommodation>) => void;
}

export const AccommodationSection = ({ data, updateData }: AccommodationSectionProps) => {
  const toggleArrayItem = (field: keyof RetreatAccommodation, value: string) => {
    const arr = data[field] as string[];
    if (arr.includes(value)) {
      updateData({ [field]: arr.filter((v) => v !== value) });
    } else {
      updateData({ [field]: [...arr, value] });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-outfit text-xl font-semibold tracking-[-0.01em] text-[#0F2F25]">Accommodation</h2>
        <p className="text-muted-foreground">Describe your property and facilities</p>
      </div>

      {/* Property Details */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Property Details</CardTitle>
          <CardDescription>Basic information about your accommodation</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Accommodation Type *</Label>
              <Select
                value={data.accommodation_type}
                onValueChange={(v) => updateData({ accommodation_type: v })}
              >
                <SelectTrigger className="mt-1.5">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {ACCOMMODATION_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Property Name</Label>
              <Input
                value={data.property_name}
                onChange={(e) => updateData({ property_name: e.target.value })}
                placeholder="e.g., Shanti Retreat Center"
                className="mt-1.5"
              />
            </div>
          </div>

          <div>
            <Label>Property Description</Label>
            <Textarea
              value={data.property_description}
              onChange={(e) => updateData({ property_description: e.target.value })}
              placeholder="Describe your property, its history, architecture, and unique features..."
              className="mt-1.5 min-h-[120px]"
            />
          </div>

          <div>
            <Label className="mb-3 block">Environment</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {ENVIRONMENTS.map((env) => (
                <div
                  key={env}
                  className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors ${
                    data.environment.includes(env)
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-muted-foreground"
                  }`}
                  onClick={() => toggleArrayItem("environment", env)}
                >
                  <Checkbox checked={data.environment.includes(env)} />
                  <Label className="cursor-pointer font-normal">{env}</Label>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Amenities */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Property Amenities</CardTitle>
          <CardDescription>Facilities available at your property</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {PROPERTY_AMENITIES.map((amenity) => (
              <div
                key={amenity}
                className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors ${
                  data.amenities.includes(amenity)
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-muted-foreground"
                }`}
                onClick={() => toggleArrayItem("amenities", amenity)}
              >
                <Checkbox checked={data.amenities.includes(amenity)} />
                <Label className="cursor-pointer font-normal text-sm">{amenity}</Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* House Rules */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">House Rules</CardTitle>
          <CardDescription>Rules and policies guests must follow</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {HOUSE_RULES.map((rule) => (
              <div
                key={rule}
                className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors ${
                  data.house_rules.includes(rule)
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-muted-foreground"
                }`}
                onClick={() => toggleArrayItem("house_rules", rule)}
              >
                <Checkbox checked={data.house_rules.includes(rule)} />
                <Label className="cursor-pointer font-normal">{rule}</Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
