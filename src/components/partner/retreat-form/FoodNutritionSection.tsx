import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { 
  UtensilsCrossed, Plus, X, Upload, ChefHat
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const MEAL_TYPES = ["Vegan", "Vegetarian", "Plant-Based", "Ayurvedic", "Mixed"];
const NUTRITION_PHILOSOPHIES = ["Ayurvedic", "Anti-Inflammatory", "Gut Healing", "Longevity"];
const MEALS_INCLUDED = ["Breakfast", "Lunch", "Dinner", "Snacks", "Juices"];
const DINING_STYLES = ["Buffet", "Community Table", "Plated"];

interface FoodData {
  meal_type: string;
  nutrition_philosophy: string;
  meals_included: string[];
  dining_style: string;
  chef_name: string;
  chef_bio: string;
  sample_menu: string;
  food_photos: string[];
}

interface Props {
  data: FoodData;
  updateData: (updates: Partial<FoodData>) => void;
}

export const FoodNutritionSection = ({ data, updateData }: Props) => {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (files: FileList | null) => {
    if (!files) return;
    setUploading(true);
    try {
      const urls: string[] = [];
      for (const file of Array.from(files)) {
        const fileName = `food/${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${file.name.split('.').pop()}`;
        const { error } = await supabase.storage.from('retreat-images').upload(fileName, file);
        if (error) throw error;
        const { data: urlData } = supabase.storage.from('retreat-images').getPublicUrl(fileName);
        urls.push(urlData.publicUrl);
      }
      updateData({ food_photos: [...(data.food_photos || []), ...urls] });
      toast.success("Photos uploaded");
    } catch (error) {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const removePhoto = (index: number) => {
    updateData({ food_photos: (data.food_photos || []).filter((_, i) => i !== index) });
  };

  const toggleMeal = (meal: string) => {
    const current = data.meals_included || [];
    updateData({
      meals_included: current.includes(meal)
        ? current.filter(m => m !== meal)
        : [...current, meal]
    });
  };

  return (
    <div className="space-y-6">
      {/* 8.1 Meal Program */}
      <Card className="border-2 border-primary/10">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <UtensilsCrossed className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">8.1 Meal Program</CardTitle>
              <CardDescription>Configure your dining options</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Meal Type *</Label>
              <Select value={data.meal_type || ""} onValueChange={(v) => updateData({ meal_type: v })}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  {MEAL_TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Nutrition Philosophy</Label>
              <Select value={data.nutrition_philosophy || ""} onValueChange={(v) => updateData({ nutrition_philosophy: v })}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  {NUTRITION_PHILOSOPHIES.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Meals Included</Label>
            <div className="flex flex-wrap gap-2">
              {MEALS_INCLUDED.map(meal => (
                <Badge
                  key={meal}
                  variant={data.meals_included?.includes(meal) ? "default" : "outline"}
                  className="cursor-pointer py-2 px-4"
                  onClick={() => toggleMeal(meal)}
                >
                  {meal}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Dining Style</Label>
            <Select value={data.dining_style || ""} onValueChange={(v) => updateData({ dining_style: v })}>
              <SelectTrigger className="w-48"><SelectValue placeholder="Select" /></SelectTrigger>
              <SelectContent>
                {DINING_STYLES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* 8.2 Food Details */}
      <Card className="border-2 border-primary/10">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <ChefHat className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">8.2 Food Details</CardTitle>
              <CardDescription>Chef information and menu</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Chef / Nutrition Lead Name</Label>
              <Input
                placeholder="Enter name"
                value={data.chef_name || ""}
                onChange={(e) => updateData({ chef_name: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Chef Bio</Label>
            <Textarea
              placeholder="About the chef..."
              value={data.chef_bio || ""}
              onChange={(e) => updateData({ chef_bio: e.target.value })}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label>Sample Menu</Label>
            <Textarea
              placeholder="Describe your typical menu..."
              value={data.sample_menu || ""}
              onChange={(e) => updateData({ sample_menu: e.target.value })}
              rows={4}
            />
          </div>

          <Separator />

          <div className="space-y-3">
            <Label>Food Photos * <span className="text-muted-foreground font-normal">(Min 2 required)</span></Label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleImageUpload(e.target.files)}
            />
            <div className="flex flex-wrap gap-3">
              <AnimatePresence>
                {data.food_photos?.map((photo, i) => (
                  <motion.div
                    key={photo}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="relative w-32 h-24 rounded-lg overflow-hidden border"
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
                className="w-32 h-24 rounded-lg border-2 border-dashed border-muted-foreground/30 flex flex-col items-center justify-center gap-1 hover:border-primary/50 transition-colors"
                disabled={uploading}
              >
                {uploading ? (
                  <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full" />
                ) : (
                  <>
                    <Upload className="h-6 w-6 text-muted-foreground" />
                    <span className="text-xs">Add</span>
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
