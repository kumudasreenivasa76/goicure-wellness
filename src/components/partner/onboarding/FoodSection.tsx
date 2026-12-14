import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { uploadRetreatImage, uploadErrorMessage } from "@/lib/retreatImages";
import type { RetreatFood } from "@/types/retreatOnboarding";
import {
  MEAL_TYPES,
  NUTRITION_PHILOSOPHIES,
  MEALS_INCLUDED,
  DINING_STYLES,
} from "@/types/retreatOnboarding";

interface FoodSectionProps {
  data: RetreatFood;
  updateData: (updates: Partial<RetreatFood>) => void;
}

export const FoodSection = ({ data, updateData }: FoodSectionProps) => {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleArrayItem = (field: keyof RetreatFood, value: string) => {
    const arr = data[field] as string[];
    if (arr.includes(value)) {
      updateData({ [field]: arr.filter((v) => v !== value) });
    } else {
      updateData({ [field]: [...arr, value] });
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    const uploadedUrls: string[] = [];

    try {
      for (const file of Array.from(files)) {
        const urlData = { publicUrl: await uploadRetreatImage(file, "food") };

        uploadedUrls.push(urlData.publicUrl);
      }

      updateData({ food_photos: [...data.food_photos, ...uploadedUrls] });
      toast.success(`${uploadedUrls.length} photo(s) uploaded`);
    } catch (error) {
      toast.error(uploadErrorMessage(error));
    } finally {
      setUploading(false);
    }
  };

  const removePhoto = (index: number) => {
    updateData({ food_photos: data.food_photos.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-outfit text-xl font-semibold tracking-[-0.01em] text-[#0F2F25]">Food & Nutrition</h2>
        <p className="text-muted-foreground">Describe your meal program and dining experience</p>
      </div>

      {/* Meal Program */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Meal Program</CardTitle>
          <CardDescription>What type of food do you offer?</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="mb-3 block">Meal Type (Dietary Options)</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {MEAL_TYPES.map((type) => (
                <div
                  key={type}
                  className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors ${
                    data.meal_type.includes(type)
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-muted-foreground"
                  }`}
                  onClick={() => toggleArrayItem("meal_type", type)}
                >
                  <Checkbox checked={data.meal_type.includes(type)} />
                  <Label className="cursor-pointer font-normal">{type}</Label>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Nutrition Philosophy</Label>
              <Select
                value={data.nutrition_philosophy}
                onValueChange={(v) => updateData({ nutrition_philosophy: v })}
              >
                <SelectTrigger className="mt-1.5">
                  <SelectValue placeholder="Select philosophy" />
                </SelectTrigger>
                <SelectContent>
                  {NUTRITION_PHILOSOPHIES.map((phil) => (
                    <SelectItem key={phil} value={phil}>{phil}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Dining Style</Label>
              <Select
                value={data.dining_style}
                onValueChange={(v) => updateData({ dining_style: v })}
              >
                <SelectTrigger className="mt-1.5">
                  <SelectValue placeholder="Select style" />
                </SelectTrigger>
                <SelectContent>
                  {DINING_STYLES.map((style) => (
                    <SelectItem key={style} value={style}>{style}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label className="mb-3 block">Meals Included</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {MEALS_INCLUDED.map((meal) => (
                <div
                  key={meal}
                  className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors ${
                    data.meals_included.includes(meal)
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-muted-foreground"
                  }`}
                  onClick={() => toggleArrayItem("meals_included", meal)}
                >
                  <Checkbox checked={data.meals_included.includes(meal)} />
                  <Label className="cursor-pointer font-normal">{meal}</Label>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Chef & Menu */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Chef & Menu Details</CardTitle>
          <CardDescription>Information about your culinary team and offerings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Chef / Nutrition Lead Name</Label>
              <Input
                value={data.chef_name}
                onChange={(e) => updateData({ chef_name: e.target.value })}
                placeholder="e.g., Chef Maria Santos"
                className="mt-1.5"
              />
            </div>
          </div>

          <div>
            <Label>Chef Bio</Label>
            <Textarea
              value={data.chef_bio}
              onChange={(e) => updateData({ chef_bio: e.target.value })}
              placeholder="Describe your chef's background and culinary philosophy..."
              className="mt-1.5"
            />
          </div>

          <div>
            <Label>Sample Menu</Label>
            <Textarea
              value={data.sample_menu}
              onChange={(e) => updateData({ sample_menu: e.target.value })}
              placeholder="Describe a typical day's menu or highlight popular dishes..."
              className="mt-1.5 min-h-[120px]"
            />
          </div>
        </CardContent>
      </Card>

      {/* Food Photos */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Food Photos</CardTitle>
          <CardDescription>Showcase your meals (minimum 2 recommended)</CardDescription>
        </CardHeader>
        <CardContent>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handlePhotoUpload}
          />
          <Button
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="gap-2"
          >
            <Upload className="h-4 w-4" />
            {uploading ? "Uploading..." : "Add Food Photos"}
          </Button>
          {data.food_photos.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
              {data.food_photos.map((photo, idx) => (
                <div key={idx} className="relative group aspect-video rounded-lg overflow-hidden border">
                  <img src={photo} alt="" className="w-full h-full object-cover" />
                  <button
                    onClick={() => removePhoto(idx)}
                    className="absolute top-2 right-2 p-1 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
