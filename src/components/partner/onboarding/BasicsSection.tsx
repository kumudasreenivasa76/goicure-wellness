import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { 
  X, Plus, Users, Calendar, Languages, Heart, Activity, 
  Accessibility, Clock, Star, Target, CheckCircle2, Leaf, Brain,
  Dumbbell, Sunrise, UserCircle, Users2, Volume2, Smartphone, Microscope, TreePine
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { RetreatBasics } from "@/types/retreatOnboarding";
import {
  RETREAT_TYPES,
  LANGUAGES,
  IDEAL_FOR,
  FITNESS_LEVELS,
  AGE_REQUIREMENTS,
  MOBILITY_LEVELS,
  HIGHLIGHT_PRESETS,
} from "@/types/retreatOnboarding";
import { useAISuggestions } from "@/hooks/useAISuggestions";
import AISuggestionButton from "@/components/partner/AISuggestionButton";

interface BasicsSectionProps {
  data: RetreatBasics;
  updateData: (updates: Partial<RetreatBasics>) => void;
}

// Retreat type icons - using Lucide icons instead of emojis
const retreatTypeIcons: Record<string, any> = {
  "Yoga Retreat": Activity,
  "Wellness Retreat": Heart,
  "Meditation Retreat": Brain,
  "Detox & Cleanse": Leaf,
  "Ayurveda Retreat": Leaf,
  "Spiritual Retreat": Star,
  "Fitness Retreat": Dumbbell,
  "Mental Health / Burnout": Sunrise,
  "Women's Retreat": UserCircle,
  "Men's Retreat": UserCircle,
  "Couples Retreat": Users2,
  "Silent Retreat": Volume2,
  "Digital Detox": Smartphone,
  "Longevity / Biohacking": Microscope,
  "Nature Immersion": TreePine,
};

export const BasicsSection = ({ data, updateData }: BasicsSectionProps) => {
  const [customHighlight, setCustomHighlight] = useState("");
  const { isLoading, loadingField, suggestTitle, suggestTagline, suggestHighlights } = useAISuggestions();

  const handleSuggestTitle = async () => {
    const suggestion = await suggestTitle({
      retreatType: data.retreat_types,
      duration: data.duration_days,
      existingContent: { tagline: data.tagline }
    });
    if (suggestion) updateData({ title: suggestion });
  };

  const handleSuggestTagline = async () => {
    const suggestion = await suggestTagline({
      retreatType: data.retreat_types,
      duration: data.duration_days,
      existingContent: { title: data.title }
    });
    if (suggestion) updateData({ tagline: suggestion });
  };

  const handleSuggestHighlights = async () => {
    const suggestion = await suggestHighlights({
      retreatType: data.retreat_types,
      duration: data.duration_days,
      existingContent: { title: data.title, tagline: data.tagline }
    });
    if (suggestion) {
      const highlights = suggestion.split(',').map(h => h.trim()).filter(Boolean);
      updateData({ highlights: [...data.highlights, ...highlights] });
    }
  };

  const toggleArrayItem = (field: keyof RetreatBasics, value: string) => {
    const arr = data[field] as string[];
    if (arr.includes(value)) {
      updateData({ [field]: arr.filter((v) => v !== value) });
    } else {
      updateData({ [field]: [...arr, value] });
    }
  };

  const addCustomHighlight = () => {
    if (customHighlight.trim() && !data.highlights.includes(customHighlight.trim())) {
      updateData({ highlights: [...data.highlights, customHighlight.trim()] });
      setCustomHighlight("");
    }
  };

  // Calculate completion percentage for this section
  const completionItems = [
    data.title.length > 0,
    data.retreat_types.length > 0,
    data.duration_days > 0,
    data.max_guests > 0,
    data.languages.length > 0,
    data.highlights.length >= 3,
  ];
  const completionPercentage = Math.round((completionItems.filter(Boolean).length / completionItems.length) * 100);

  return (
    <div className="space-y-8">
      {/* Section Header with Progress */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <h2 className="font-outfit text-xl font-semibold tracking-[-0.01em] text-[#0F2F25]">Retreat Basics</h2>
          <p className="text-muted-foreground">Define your retreat identity and core details</p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-muted/50 border">
          <div className="text-sm font-medium text-muted-foreground">Section Progress</div>
          <div className="w-24 h-2 rounded-full bg-muted overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completionPercentage}%` }}
              className="h-full bg-primary rounded-full"
            />
          </div>
          <span className="text-sm font-bold text-primary">{completionPercentage}%</span>
        </div>
      </div>

      {/* 1.1 Retreat Identity */}
      <Card className="border-2 overflow-hidden">
        <CardHeader className="">
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900 flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            1.1 Retreat Identity
          </CardTitle>
          <CardDescription>Basic information that defines your retreat</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          {/* Title and Tagline */}
          <div className="grid grid-cols-1 gap-5">
            <div>
              <div className="flex items-center justify-between">
                <Label htmlFor="title" className="text-sm font-medium flex items-center gap-2">
                  Retreat Title *
                  {data.title && <CheckCircle2 className="h-4 w-4 text-[#174D3A]" />}
                </Label>
                <AISuggestionButton
                  onClick={handleSuggestTitle}
                  isLoading={loadingField === "title"}
                  tooltip="Generate a compelling title"
                />
              </div>
              <Input
                id="title"
                value={data.title}
                onChange={(e) => updateData({ title: e.target.value })}
                placeholder="e.g., 7-Day Yoga & Meditation Retreat"
                className="mt-1.5 h-12 text-lg"
              />
              <p className="text-xs text-muted-foreground mt-1.5">
                Make it descriptive and appealing • {data.title.length}/80 characters
              </p>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <Label htmlFor="tagline" className="text-sm font-medium">Tagline / Subtitle</Label>
                <AISuggestionButton
                  onClick={handleSuggestTagline}
                  isLoading={loadingField === "tagline"}
                  tooltip="Generate an inspiring tagline"
                />
              </div>
              <Input
                id="tagline"
                value={data.tagline}
                onChange={(e) => updateData({ tagline: e.target.value })}
                placeholder="e.g., Transform your body and mind in paradise"
                className="mt-1.5 h-11"
              />
            </div>
          </div>

          {/* Retreat Types - Interactive Grid */}
          <div>
            <Label className="text-sm font-medium flex items-center gap-2 mb-3">
              <Target className="h-4 w-4 text-muted-foreground" />
              Retreat Type (Select all that apply) *
            </Label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
              {RETREAT_TYPES.map((type) => {
                const isSelected = data.retreat_types.includes(type);
                const IconComponent = retreatTypeIcons[type] || Star;
                return (
                  <motion.button
                    key={type}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => toggleArrayItem("retreat_types", type)}
                    className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all text-left ${
                      isSelected
                        ? "border-primary bg-primary/10 shadow-sm"
                        : "border-border hover:border-primary/50 hover:bg-muted/50"
                    }`}
                  >
                    <IconComponent className={`h-4 w-4 ${isSelected ? "text-primary" : "text-muted-foreground"}`} />
                    <span className={`text-xs font-medium ${isSelected ? "text-primary" : "text-foreground"}`}>
                      {type.replace(" Retreat", "").replace(" / ", "/")}
                    </span>
                  </motion.button>
                );
              })}
            </div>
            {data.retreat_types.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="text-xs text-muted-foreground">Selected:</span>
                {data.retreat_types.map(type => {
                  const IconComponent = retreatTypeIcons[type] || Star;
                  return (
                    <Badge key={type} variant="secondary" className="gap-1.5 text-xs">
                      <IconComponent className="h-3 w-3" />
                      {type}
                      <button onClick={() => toggleArrayItem("retreat_types", type)} className="ml-1 hover:text-destructive">
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  );
                })}
              </div>
            )}
          </div>

          {/* Duration & Group Size - Visual Sliders */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4 p-5 rounded-xl border bg-muted/30">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  Duration
                </Label>
                <Badge variant="outline" className="font-mono">
                  {data.duration_days} days / {data.duration_nights} nights
                </Badge>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs text-muted-foreground">Days</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateData({ duration_days: Math.max(1, data.duration_days - 1) })}
                    >
                      -
                    </Button>
                    <Input
                      type="number"
                      min={1}
                      value={data.duration_days}
                      onChange={(e) => updateData({ duration_days: parseInt(e.target.value) || 1 })}
                      className="h-10 text-center font-bold"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateData({ duration_days: data.duration_days + 1 })}
                    >
                      +
                    </Button>
                  </div>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Nights</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateData({ duration_nights: Math.max(0, data.duration_nights - 1) })}
                    >
                      -
                    </Button>
                    <Input
                      type="number"
                      min={0}
                      value={data.duration_nights}
                      onChange={(e) => updateData({ duration_nights: parseInt(e.target.value) || 0 })}
                      className="h-10 text-center font-bold"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateData({ duration_nights: data.duration_nights + 1 })}
                    >
                      +
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4 p-5 rounded-xl border bg-muted/30">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" />
                  Group Size
                </Label>
                <Badge variant="outline" className="font-mono">
                  {data.min_guests} - {data.max_guests} guests
                </Badge>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs text-muted-foreground">Minimum</Label>
                  <Input
                    type="number"
                    min={1}
                    value={data.min_guests}
                    onChange={(e) => updateData({ min_guests: parseInt(e.target.value) || 1 })}
                    className="mt-1 h-10 text-center font-bold"
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Maximum</Label>
                  <Input
                    type="number"
                    min={1}
                    value={data.max_guests}
                    onChange={(e) => updateData({ max_guests: parseInt(e.target.value) || 1 })}
                    className="mt-1 h-10 text-center font-bold"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Start dates */}
          <div className="space-y-2">
            <Label>Start dates</Label>
            <p className="text-xs text-muted-foreground">
              Add each date guests can arrive. The end date is worked out from the number of days. Leave empty if dates are on request.
            </p>
            <div className="flex flex-wrap gap-2">
              {(data.start_dates ?? []).map((date, index) => (
                <div key={index} className="flex items-center gap-1">
                  <input
                    type="date"
                    aria-label={`Start date ${index + 1}`}
                    value={date}
                    min={new Date().toISOString().slice(0, 10)}
                    onChange={(e) => {
                      const next = [...(data.start_dates ?? [])];
                      next[index] = e.target.value;
                      updateData({ start_dates: next });
                    }}
                    className="w-40 border px-3"
                  />
                  <button
                    type="button"
                    aria-label={`Remove start date ${index + 1}`}
                    onClick={() => updateData({ start_dates: (data.start_dates ?? []).filter((_, i) => i !== index) })}
                    className="h-10 w-9 rounded-lg text-lg leading-none text-neutral-500 hover:bg-neutral-100 hover:text-red-600"
                  >
                    ×
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => updateData({ start_dates: [...(data.start_dates ?? []), ""] })}
                className="h-10 rounded-lg border border-dashed border-neutral-300 px-4 text-sm font-medium text-neutral-700 hover:border-[#174D3A] hover:text-[#174D3A]"
              >
                + Add a date
              </button>
            </div>
          </div>

          {/* Languages */}
          <div>
            <Label className="text-sm font-medium flex items-center gap-2 mb-3">
              <Languages className="h-4 w-4 text-muted-foreground" />
              Languages Spoken
            </Label>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map((lang) => {
                const isSelected = data.languages.includes(lang);
                return (
                  <motion.button
                    key={lang}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleArrayItem("languages", lang)}
                    className={`px-4 py-2 rounded-full border-2 text-sm font-medium transition-all ${
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {lang}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 1.2 Guest Fit & Eligibility */}
      <Card className="border-2 overflow-hidden">
        <CardHeader className="">
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900 flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" />
            1.2 Guest Fit & Eligibility
          </CardTitle>
          <CardDescription>Who is this retreat best suited for?</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          {/* Ideal For */}
          <div>
            <Label className="text-sm font-medium mb-3 block">Ideal For</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {IDEAL_FOR.map((item) => {
                const isSelected = data.ideal_for.includes(item);
                return (
                  <motion.button
                    key={item}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => toggleArrayItem("ideal_for", item)}
                    className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                      isSelected
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50 hover:bg-muted/50"
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      isSelected ? "border-primary bg-primary" : "border-muted-foreground"
                    }`}>
                      {isSelected && <CheckCircle2 className="h-3 w-3 text-primary-foreground" />}
                    </div>
                    <span className={`text-sm font-medium ${isSelected ? "text-primary" : ""}`}>{item}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Fitness, Age, Mobility */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl border bg-muted/30">
              <Label className="text-sm font-medium flex items-center gap-2 mb-3">
                <Activity className="h-4 w-4 text-primary" />
                Fitness Level
              </Label>
              <Select value={data.fitness_level} onValueChange={(v) => updateData({ fitness_level: v })}>
                <SelectTrigger className="h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {FITNESS_LEVELS.map((level) => (
                    <SelectItem key={level} value={level}>{level}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="p-4 rounded-xl border bg-muted/30">
              <Label className="text-sm font-medium flex items-center gap-2 mb-3">
                <Users className="h-4 w-4 text-primary" />
                Age Requirement
              </Label>
              <Select value={data.age_requirement} onValueChange={(v) => updateData({ age_requirement: v })}>
                <SelectTrigger className="h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {AGE_REQUIREMENTS.map((age) => (
                    <SelectItem key={age} value={age}>{age}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="p-4 rounded-xl border bg-muted/30">
              <Label className="text-sm font-medium flex items-center gap-2 mb-3">
                <Accessibility className="h-4 w-4 text-primary" />
                Mobility Level
              </Label>
              <Select value={data.mobility_level} onValueChange={(v) => updateData({ mobility_level: v })}>
                <SelectTrigger className="h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {MOBILITY_LEVELS.map((mobility) => (
                    <SelectItem key={mobility} value={mobility}>{mobility}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 1.3 Retreat Highlights */}
      <Card className="border-2 overflow-hidden">
        <CardHeader className="">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900 flex items-center gap-2">
                <Star className="h-5 w-5 text-primary" />
                1.3 Retreat Highlights
              </CardTitle>
              <CardDescription>
                What makes this retreat special? (Select 6-10 highlights)
                <span className={`ml-2 font-medium ${
                  data.highlights.length >= 6 ? "text-[#174D3A]" : 
                  data.highlights.length >= 3 ? "text-amber-600" : "text-muted-foreground"
                }`}>
                  {data.highlights.length}/10 selected
                </span>
              </CardDescription>
            </div>
            <AISuggestionButton
              onClick={handleSuggestHighlights}
              isLoading={loadingField === "highlights"}
              tooltip="Generate unique highlights"
            />
          </div>
        </CardHeader>
        <CardContent className="space-y-5 pt-6">
          {/* Preset Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {HIGHLIGHT_PRESETS.map((highlight) => {
              const isSelected = data.highlights.includes(highlight);
              return (
                <motion.button
                  key={highlight}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleArrayItem("highlights", highlight)}
                  disabled={!isSelected && data.highlights.length >= 10}
                  className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all text-left ${
                    isSelected
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50 hover:bg-muted/50 disabled:opacity-50 disabled:cursor-not-allowed"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-lg flex items-center justify-center ${
                    isSelected ? "bg-primary text-primary-foreground" : "bg-muted"
                  }`}>
                    {isSelected ? <CheckCircle2 className="h-3 w-3" /> : <Star className="h-3 w-3" />}
                  </div>
                  <span className={`text-sm font-medium ${isSelected ? "text-primary" : ""}`}>{highlight}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Custom Highlight Input */}
          <div className="flex gap-2">
            <Input
              value={customHighlight}
              onChange={(e) => setCustomHighlight(e.target.value)}
              placeholder="Add custom highlight..."
              onKeyPress={(e) => e.key === "Enter" && addCustomHighlight()}
              className="h-11"
              disabled={data.highlights.length >= 10}
            />
            <Button 
              variant="outline" 
              onClick={addCustomHighlight} 
              className="h-11 px-4"
              disabled={data.highlights.length >= 10 || !customHighlight.trim()}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add
            </Button>
          </div>

          {/* Selected Highlights Preview */}
          {data.highlights.length > 0 && (
            <div className="p-4 rounded-xl bg-muted/30 border">
              <Label className="text-sm font-medium mb-3 block">Selected Highlights</Label>
              <div className="flex flex-wrap gap-2">
                <AnimatePresence>
                  {data.highlights.map((highlight) => (
                    <motion.div
                      key={highlight}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                    >
                      <Badge variant="secondary" className="gap-2 py-1.5 px-3 text-sm">
                        <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                        {highlight}
                        <button 
                          onClick={() => toggleArrayItem("highlights", highlight)}
                          className="ml-1 hover:text-destructive"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};