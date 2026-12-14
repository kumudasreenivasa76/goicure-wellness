import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { 
  Building, Plus, X, Upload, Trees, Wifi, Dumbbell
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const PROPERTY_TYPES = [
  "Retreat Center", "Wellness Resort", "Eco-Lodge", "Boutique Hotel",
  "Ashram", "Villa", "Farm Stay"
];

const ENVIRONMENTS = [
  "Forest", "Mountain", "Beach", "Lake", "Desert", "Countryside"
];

const AMENITIES = [
  { id: "yoga_shala", label: "Yoga Shala" },
  { id: "meditation_hall", label: "Meditation Hall" },
  { id: "spa", label: "Spa" },
  { id: "sauna", label: "Sauna" },
  { id: "steam", label: "Steam Room" },
  { id: "cold_plunge", label: "Cold Plunge" },
  { id: "pool", label: "Pool" },
  { id: "gym", label: "Gym" },
  { id: "nature_trails", label: "Nature Trails" },
  { id: "wifi", label: "Wi-Fi" },
  { id: "cowork", label: "Cowork Space" },
  { id: "medical", label: "Medical Room" },
];

const HOUSE_RULES = [
  "Alcohol-Free", "Smoke-Free", "Digital Detox", "Quiet Hours",
  "Adults Only", "Shoes-Off Indoors"
];

interface AccommodationData {
  property_name: string;
  property_type: string;
  environment: string[];
  description: string;
  exterior_photos: string[];
  amenities: string[];
  house_rules: string[];
}

interface Props {
  data: AccommodationData;
  updateData: (updates: Partial<AccommodationData>) => void;
}

export const AccommodationSection = ({ data, updateData }: Props) => {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const urls: string[] = [];
      for (const file of Array.from(files)) {
        const fileName = `property/${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${file.name.split('.').pop()}`;
        const { error } = await supabase.storage.from('retreat-images').upload(fileName, file);
        if (error) throw error;
        const { data: urlData } = supabase.storage.from('retreat-images').getPublicUrl(fileName);
        urls.push(urlData.publicUrl);
      }
      updateData({ exterior_photos: [...(data.exterior_photos || []), ...urls] });
      toast.success("Photos uploaded");
    } catch (error) {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const removePhoto = (index: number) => {
    updateData({ exterior_photos: (data.exterior_photos || []).filter((_, i) => i !== index) });
  };

  const toggleEnvironment = (env: string) => {
    const current = data.environment || [];
    updateData({
      environment: current.includes(env)
        ? current.filter(e => e !== env)
        : [...current, env]
    });
  };

  const toggleAmenity = (amenity: string) => {
    const current = data.amenities || [];
    updateData({
      amenities: current.includes(amenity)
        ? current.filter(a => a !== amenity)
        : [...current, amenity]
    });
  };

  const toggleHouseRule = (rule: string) => {
    const current = data.house_rules || [];
    updateData({
      house_rules: current.includes(rule)
        ? current.filter(r => r !== rule)
        : [...current, rule]
    });
  };

  return (
    <div className="space-y-6">
      {/* 6.1 Property Overview */}
      <Card className="border-2 border-primary/10">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Building className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">6.1 Property Overview</CardTitle>
              <CardDescription>Describe your accommodation</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Property Name *</Label>
              <Input
                placeholder="e.g., Serenity Wellness Resort"
                value={data.property_name || ""}
                onChange={(e) => updateData({ property_name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Property Type *</Label>
              <Select
                value={data.property_type || ""}
                onValueChange={(v) => updateData({ property_type: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {PROPERTY_TYPES.map(t => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Trees className="h-4 w-4" />
              Environment
            </Label>
            <div className="flex flex-wrap gap-2">
              {ENVIRONMENTS.map(env => (
                <Badge
                  key={env}
                  variant={data.environment?.includes(env) ? "default" : "outline"}
                  className="cursor-pointer py-2 px-4"
                  onClick={() => toggleEnvironment(env)}
                >
                  {env}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Property Description</Label>
            <Textarea
              placeholder="Describe your property..."
              value={data.description || ""}
              onChange={(e) => updateData({ description: e.target.value })}
              rows={4}
            />
          </div>

          <Separator />

          <div className="space-y-3">
            <Label>Exterior & Surroundings * <span className="text-muted-foreground font-normal">(Min 3 photos)</span></Label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleImageUpload(e.target.files)}
            />
            <div className="grid grid-cols-4 gap-3">
              <AnimatePresence>
                {data.exterior_photos?.map((photo, i) => (
                  <motion.div
                    key={photo}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="relative aspect-square rounded-lg overflow-hidden border"
                  >
                    <img src={photo} alt="" className="w-full h-full object-cover" />
                    <Button
                      size="icon"
                      variant="destructive"
                      className="absolute top-1 right-1 h-6 w-6"
                      onClick={() => removePhoto(i)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </motion.div>
                ))}
              </AnimatePresence>
              <motion.button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                whileHover={{ scale: 1.02 }}
                className="aspect-square rounded-lg border-2 border-dashed border-muted-foreground/30 flex flex-col items-center justify-center gap-2 hover:border-primary/50 transition-colors"
                disabled={uploading}
              >
                {uploading ? (
                  <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full" />
                ) : (
                  <>
                    <Upload className="h-6 w-6 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Add</span>
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 6.2 Amenities */}
      <Card className="border-2 border-primary/10">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Dumbbell className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">6.2 Amenities</CardTitle>
              <CardDescription>Select available amenities</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
            {AMENITIES.map(amenity => (
              <motion.button
                key={amenity.id}
                type="button"
                onClick={() => toggleAmenity(amenity.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`p-3 rounded-lg border text-sm font-medium transition-all ${
                  data.amenities?.includes(amenity.id)
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border hover:border-primary/50"
                }`}
              >
                {amenity.label}
              </motion.button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 6.3 House Rules */}
      <Card className="border-2 border-primary/10">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
          <CardTitle className="text-lg">6.3 House Rules</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex flex-wrap gap-2">
            {HOUSE_RULES.map(rule => (
              <Badge
                key={rule}
                variant={data.house_rules?.includes(rule) ? "default" : "outline"}
                className="cursor-pointer py-2 px-4"
                onClick={() => toggleHouseRule(rule)}
              >
                {rule}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
