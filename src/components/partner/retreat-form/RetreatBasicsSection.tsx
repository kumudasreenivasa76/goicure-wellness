import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { 
  Upload, X, Image, Plus, Users, Calendar, Globe, Sparkles, Heart,
  CheckCircle2, Star, Accessibility, UserCircle2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

// Constants
const RETREAT_CATEGORIES = [
  "Yoga Retreat", "Wellness Retreat", "Meditation Retreat", "Detox & Cleanse",
  "Ayurveda", "Spiritual", "Fitness", "Mental Health / Burnout", "Women's",
  "Men's", "Couples", "Silent", "Digital Detox", "Longevity / Biohacking",
  "Nature Immersion", "Corporate / Executive"
];

const LANGUAGES = ["English", "Spanish", "French", "German", "Portuguese", "Hindi"];

const IDEAL_FOR = [
  "Individuals", "Solo Travelers", "Couples", "Friends", 
  "Corporate Groups", "LGBTQ+ Friendly", "Women Only", "Men Only"
];

const FITNESS_LEVELS = ["All Levels", "Beginner", "Intermediate", "Advanced"];
const AGE_REQUIREMENTS = ["18+", "16+ with Guardian", "21+", "No Restriction"];
const MOBILITY_LEVELS = ["Fully Accessible", "Moderate Walking", "Not Wheelchair Accessible"];

const HIGHLIGHT_PRESETS = [
  "Nervous System Reset", "Immune Support", "Deep Rest", "Nature Immersion",
  "Small Groups", "Expert-Led", "Personalized Care", "Sustainable Living", "Community Bonding"
];

interface RetreatBasicsData {
  title: string;
  tagline: string;
  categories: string[];
  custom_category: string;
  duration_days: number;
  duration_nights: number;
  min_guests: number;
  max_guests: number;
  languages: string[];
  other_language: string;
  hero_image: string;
  intro_gallery: string[];
  ideal_for: string[];
  fitness_level: string;
  age_requirement: string;
  mobility_level: string;
  guest_experience_images: string[];
  highlights: string[];
  custom_highlights: string[];
  highlight_images: string[];
}

interface Props {
  data: RetreatBasicsData;
  updateData: (updates: Partial<RetreatBasicsData>) => void;
}

export const RetreatBasicsSection = ({ data, updateData }: Props) => {
  const [uploading, setUploading] = useState<string | null>(null);
  const [customHighlight, setCustomHighlight] = useState("");
  const heroInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const guestInputRef = useRef<HTMLInputElement>(null);
  const highlightInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (
    files: FileList | null,
    field: 'hero_image' | 'intro_gallery' | 'guest_experience_images' | 'highlight_images',
    single = false
  ) => {
    if (!files || files.length === 0) return;
    setUploading(field);

    try {
      const uploadedUrls: string[] = [];
      for (const file of Array.from(files)) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
        const filePath = `retreats/${fileName}`;

        const { error } = await supabase.storage
          .from('retreat-images')
          .upload(filePath, file);

        if (error) throw error;

        const { data: urlData } = supabase.storage
          .from('retreat-images')
          .getPublicUrl(filePath);

        uploadedUrls.push(urlData.publicUrl);
      }

      if (single) {
        updateData({ [field]: uploadedUrls[0] });
      } else {
        updateData({ [field]: [...(data[field] as string[] || []), ...uploadedUrls] });
      }
      toast.success(`Image${uploadedUrls.length > 1 ? 's' : ''} uploaded`);
    } catch (error) {
      toast.error("Failed to upload image");
    } finally {
      setUploading(null);
    }
  };

  const removeImage = (field: 'intro_gallery' | 'guest_experience_images' | 'highlight_images', index: number) => {
    const currentImages = data[field] || [];
    updateData({ [field]: currentImages.filter((_, i) => i !== index) });
  };

  const toggleCategory = (category: string) => {
    const current = data.categories || [];
    if (current.includes(category)) {
      updateData({ categories: current.filter(c => c !== category) });
    } else {
      updateData({ categories: [...current, category] });
    }
  };

  const toggleLanguage = (lang: string) => {
    const current = data.languages || [];
    if (current.includes(lang)) {
      updateData({ languages: current.filter(l => l !== lang) });
    } else {
      updateData({ languages: [...current, lang] });
    }
  };

  const toggleIdealFor = (item: string) => {
    const current = data.ideal_for || [];
    if (current.includes(item)) {
      updateData({ ideal_for: current.filter(i => i !== item) });
    } else {
      updateData({ ideal_for: [...current, item] });
    }
  };

  const toggleHighlight = (highlight: string) => {
    const current = data.highlights || [];
    if (current.includes(highlight)) {
      updateData({ highlights: current.filter(h => h !== highlight) });
    } else if ((current.length + (data.custom_highlights?.length || 0)) < 10) {
      updateData({ highlights: [...current, highlight] });
    } else {
      toast.error("Maximum 10 highlights allowed");
    }
  };

  const addCustomHighlight = () => {
    if (!customHighlight.trim()) return;
    const current = data.custom_highlights || [];
    const totalHighlights = (data.highlights?.length || 0) + current.length;
    if (totalHighlights >= 10) {
      toast.error("Maximum 10 highlights allowed");
      return;
    }
    updateData({ custom_highlights: [...current, customHighlight.trim()] });
    setCustomHighlight("");
  };

  const removeCustomHighlight = (index: number) => {
    const current = data.custom_highlights || [];
    updateData({ custom_highlights: current.filter((_, i) => i !== index) });
  };

  const totalHighlights = (data.highlights?.length || 0) + (data.custom_highlights?.length || 0);

  return (
    <div className="space-y-8">
      {/* 1.1 Retreat Identity */}
      <Card className="border-2 border-primary/10">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">1.1 Retreat Identity</CardTitle>
              <CardDescription>Core information about your retreat</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {/* Title & Tagline */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium">
                Retreat Title <span className="text-destructive">*</span>
              </Label>
              <Input
                placeholder="e.g., 7-Day Transformative Yoga & Meditation Retreat"
                value={data.title || ""}
                onChange={(e) => updateData({ title: e.target.value })}
                className="h-12 text-base"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">
                Tagline / Subtitle <span className="text-muted-foreground text-xs">(Max 120 chars)</span>
              </Label>
              <Input
                placeholder="A short, catchy description of your retreat"
                value={data.tagline || ""}
                onChange={(e) => updateData({ tagline: e.target.value.slice(0, 120) })}
                className="h-11"
                maxLength={120}
              />
              <p className="text-xs text-muted-foreground text-right">
                {(data.tagline?.length || 0)}/120
              </p>
            </div>
          </div>

          <Separator />

          {/* Categories */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">
              Retreat Category <span className="text-destructive">*</span>
              <span className="text-muted-foreground ml-2 font-normal">(Select all that apply)</span>
            </Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {RETREAT_CATEGORIES.map((category) => (
                <motion.button
                  key={category}
                  type="button"
                  onClick={() => toggleCategory(category)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`p-3 rounded-lg border text-sm font-medium transition-all text-left ${
                    data.categories?.includes(category)
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card border-border hover:border-primary/50"
                  }`}
                >
                  {category}
                </motion.button>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Custom category..."
                value={data.custom_category || ""}
                onChange={(e) => updateData({ custom_category: e.target.value })}
                className="max-w-xs"
              />
            </div>
          </div>

          <Separator />

          {/* Duration & Capacity */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Days <span className="text-destructive">*</span>
              </Label>
              <Input
                type="number"
                min={1}
                value={data.duration_days || ""}
                onChange={(e) => {
                  const days = parseInt(e.target.value) || 0;
                  updateData({ 
                    duration_days: days,
                    duration_nights: days > 0 ? days - 1 : 0
                  });
                }}
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium">Nights</Label>
              <Input
                type="number"
                min={0}
                value={data.duration_nights || ""}
                onChange={(e) => updateData({ duration_nights: parseInt(e.target.value) || 0 })}
                className="h-11 bg-muted/50"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium flex items-center gap-2">
                <Users className="h-4 w-4" />
                Min Guests
              </Label>
              <Input
                type="number"
                min={1}
                value={data.min_guests || ""}
                onChange={(e) => updateData({ min_guests: parseInt(e.target.value) || 1 })}
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium">Max Guests</Label>
              <Input
                type="number"
                min={1}
                value={data.max_guests || ""}
                onChange={(e) => updateData({ max_guests: parseInt(e.target.value) || 20 })}
                className="h-11"
              />
            </div>
          </div>

          <Separator />

          {/* Languages */}
          <div className="space-y-3">
            <Label className="text-sm font-medium flex items-center gap-2">
              <Globe className="h-4 w-4" />
              Languages Spoken
            </Label>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map((lang) => (
                <Badge
                  key={lang}
                  variant={data.languages?.includes(lang) ? "default" : "outline"}
                  className="cursor-pointer py-2 px-4"
                  onClick={() => toggleLanguage(lang)}
                >
                  {lang}
                </Badge>
              ))}
            </div>
            <Input
              placeholder="Other languages..."
              value={data.other_language || ""}
              onChange={(e) => updateData({ other_language: e.target.value })}
              className="max-w-xs"
            />
          </div>

          <Separator />

          {/* Hero Image */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">
              Hero / Cover Image <span className="text-destructive">*</span>
              <span className="text-muted-foreground ml-2 font-normal">(Landscape 16:9)</span>
            </Label>
            <input
              ref={heroInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleImageUpload(e.target.files, 'hero_image', true)}
            />
            {data.hero_image ? (
              <div className="relative aspect-video w-full max-w-2xl rounded-xl overflow-hidden border-2 border-primary/20">
                <img
                  src={data.hero_image}
                  alt="Hero"
                  className="w-full h-full object-cover"
                />
                <Button
                  size="icon"
                  variant="destructive"
                  className="absolute top-2 right-2"
                  onClick={() => updateData({ hero_image: "" })}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <motion.button
                type="button"
                onClick={() => heroInputRef.current?.click()}
                whileHover={{ scale: 1.01 }}
                className="w-full max-w-2xl aspect-video rounded-xl border-2 border-dashed border-muted-foreground/30 flex flex-col items-center justify-center gap-3 hover:border-primary/50 transition-colors bg-muted/30"
                disabled={uploading === 'hero_image'}
              >
                {uploading === 'hero_image' ? (
                  <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full" />
                ) : (
                  <>
                    <Upload className="h-10 w-10 text-muted-foreground" />
                    <span className="text-muted-foreground font-medium">Click to upload hero image</span>
                    <span className="text-xs text-muted-foreground">Used for cards, search, ads</span>
                  </>
                )}
              </motion.button>
            )}
          </div>

          {/* Intro Gallery */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">
              Intro Gallery <span className="text-muted-foreground font-normal">(3-5 images, optional)</span>
            </Label>
            <input
              ref={galleryInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleImageUpload(e.target.files, 'intro_gallery')}
            />
            <div className="flex flex-wrap gap-3">
              <AnimatePresence>
                {data.intro_gallery?.map((img, i) => (
                  <motion.div
                    key={img}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="relative w-32 h-24 rounded-lg overflow-hidden border"
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                    <Button
                      size="icon"
                      variant="destructive"
                      className="absolute top-1 right-1 h-6 w-6"
                      onClick={() => removeImage('intro_gallery', i)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </motion.div>
                ))}
              </AnimatePresence>
              {(data.intro_gallery?.length || 0) < 5 && (
                <motion.button
                  type="button"
                  onClick={() => galleryInputRef.current?.click()}
                  whileHover={{ scale: 1.02 }}
                  className="w-32 h-24 rounded-lg border-2 border-dashed border-muted-foreground/30 flex flex-col items-center justify-center gap-1 hover:border-primary/50 transition-colors"
                  disabled={uploading === 'intro_gallery'}
                >
                  {uploading === 'intro_gallery' ? (
                    <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full" />
                  ) : (
                    <>
                      <Plus className="h-6 w-6 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Add</span>
                    </>
                  )}
                </motion.button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 1.2 Guest Fit & Eligibility */}
      <Card className="border-2 border-primary/10">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <UserCircle2 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">1.2 Guest Fit & Eligibility</CardTitle>
              <CardDescription>Define your ideal guests and requirements</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {/* Ideal For */}
          <div className="space-y-3">
            <Label className="text-sm font-medium flex items-center gap-2">
              <Heart className="h-4 w-4" />
              Ideal For
            </Label>
            <div className="flex flex-wrap gap-2">
              {IDEAL_FOR.map((item) => (
                <Badge
                  key={item}
                  variant={data.ideal_for?.includes(item) ? "default" : "outline"}
                  className="cursor-pointer py-2 px-4"
                  onClick={() => toggleIdealFor(item)}
                >
                  {item}
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium flex items-center gap-2">
                <Star className="h-4 w-4" />
                Fitness Level
              </Label>
              <Select
                value={data.fitness_level || ""}
                onValueChange={(v) => updateData({ fitness_level: v })}
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>
                <SelectContent>
                  {FITNESS_LEVELS.map((level) => (
                    <SelectItem key={level} value={level}>{level}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">Age Requirement</Label>
              <Select
                value={data.age_requirement || ""}
                onValueChange={(v) => updateData({ age_requirement: v })}
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Select requirement" />
                </SelectTrigger>
                <SelectContent>
                  {AGE_REQUIREMENTS.map((req) => (
                    <SelectItem key={req} value={req}>{req}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium flex items-center gap-2">
                <Accessibility className="h-4 w-4" />
                Mobility Level
              </Label>
              <Select
                value={data.mobility_level || ""}
                onValueChange={(v) => updateData({ mobility_level: v })}
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>
                <SelectContent>
                  {MOBILITY_LEVELS.map((level) => (
                    <SelectItem key={level} value={level}>{level}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator />

          {/* Guest Experience Images */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">
              Guest Experience Images <span className="text-muted-foreground font-normal">(Up to 3, optional)</span>
            </Label>
            <input
              ref={guestInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleImageUpload(e.target.files, 'guest_experience_images')}
            />
            <div className="flex flex-wrap gap-3">
              <AnimatePresence>
                {data.guest_experience_images?.map((img, i) => (
                  <motion.div
                    key={img}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="relative w-32 h-24 rounded-lg overflow-hidden border"
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                    <Button
                      size="icon"
                      variant="destructive"
                      className="absolute top-1 right-1 h-6 w-6"
                      onClick={() => removeImage('guest_experience_images', i)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </motion.div>
                ))}
              </AnimatePresence>
              {(data.guest_experience_images?.length || 0) < 3 && (
                <motion.button
                  type="button"
                  onClick={() => guestInputRef.current?.click()}
                  whileHover={{ scale: 1.02 }}
                  className="w-32 h-24 rounded-lg border-2 border-dashed border-muted-foreground/30 flex flex-col items-center justify-center gap-1 hover:border-primary/50 transition-colors"
                  disabled={uploading === 'guest_experience_images'}
                >
                  {uploading === 'guest_experience_images' ? (
                    <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full" />
                  ) : (
                    <>
                      <Plus className="h-6 w-6 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Add</span>
                    </>
                  )}
                </motion.button>
              )}
            </div>
            <p className="text-xs text-muted-foreground">Real guests / sessions preferred</p>
          </div>
        </CardContent>
      </Card>

      {/* 1.3 Retreat Highlights */}
      <Card className="border-2 border-primary/10">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <CheckCircle2 className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-lg">1.3 Retreat Highlights</CardTitle>
              <CardDescription>What makes this retreat special (6-10 required)</CardDescription>
            </div>
            <Badge variant={totalHighlights >= 6 ? "default" : "secondary"} className="text-sm">
              {totalHighlights}/10
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {/* Preset Highlights */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Select Highlights</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {HIGHLIGHT_PRESETS.map((highlight) => (
                <motion.button
                  key={highlight}
                  type="button"
                  onClick={() => toggleHighlight(highlight)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`p-3 rounded-lg border text-sm font-medium transition-all flex items-center gap-2 ${
                    data.highlights?.includes(highlight)
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card border-border hover:border-primary/50"
                  }`}
                >
                  <CheckCircle2 className={`h-4 w-4 ${data.highlights?.includes(highlight) ? "opacity-100" : "opacity-0"}`} />
                  {highlight}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Custom Highlights */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Add Custom Highlights</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Enter a custom highlight..."
                value={customHighlight}
                onChange={(e) => setCustomHighlight(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomHighlight())}
                className="flex-1"
              />
              <Button type="button" onClick={addCustomHighlight} disabled={!customHighlight.trim()}>
                <Plus className="h-4 w-4 mr-2" />
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <AnimatePresence>
                {data.custom_highlights?.map((h, i) => (
                  <motion.div
                    key={h}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                  >
                    <Badge variant="secondary" className="py-2 px-3 gap-2">
                      {h}
                      <X className="h-3 w-3 cursor-pointer" onClick={() => removeCustomHighlight(i)} />
                    </Badge>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <Separator />

          {/* Highlight Images */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">
              Highlight Images <span className="text-muted-foreground font-normal">(3-4 optional)</span>
            </Label>
            <input
              ref={highlightInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleImageUpload(e.target.files, 'highlight_images')}
            />
            <div className="flex flex-wrap gap-3">
              <AnimatePresence>
                {data.highlight_images?.map((img, i) => (
                  <motion.div
                    key={img}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="relative w-32 h-24 rounded-lg overflow-hidden border"
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                    <Button
                      size="icon"
                      variant="destructive"
                      className="absolute top-1 right-1 h-6 w-6"
                      onClick={() => removeImage('highlight_images', i)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </motion.div>
                ))}
              </AnimatePresence>
              {(data.highlight_images?.length || 0) < 4 && (
                <motion.button
                  type="button"
                  onClick={() => highlightInputRef.current?.click()}
                  whileHover={{ scale: 1.02 }}
                  className="w-32 h-24 rounded-lg border-2 border-dashed border-muted-foreground/30 flex flex-col items-center justify-center gap-1 hover:border-primary/50 transition-colors"
                  disabled={uploading === 'highlight_images'}
                >
                  {uploading === 'highlight_images' ? (
                    <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full" />
                  ) : (
                    <>
                      <Plus className="h-6 w-6 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Add</span>
                    </>
                  )}
                </motion.button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
