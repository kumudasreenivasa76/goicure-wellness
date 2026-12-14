import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  FileText, BookOpen, Lightbulb, Gift, Image, Plus, X, Upload
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface AboutData {
  description: string;
  philosophy: string;
  what_youll_learn: string[];
  what_you_take_home: string[];
  story_images: string[];
}

interface Props {
  data: AboutData;
  updateData: (updates: Partial<AboutData>) => void;
}

export const AboutRetreatSection = ({ data, updateData }: Props) => {
  const [uploading, setUploading] = useState(false);
  const [newLearnItem, setNewLearnItem] = useState("");
  const [newTakeHomeItem, setNewTakeHomeItem] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);

    try {
      const uploadedUrls: string[] = [];
      for (const file of Array.from(files)) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
        const filePath = `retreats/stories/${fileName}`;

        const { error } = await supabase.storage
          .from('retreat-images')
          .upload(filePath, file);

        if (error) throw error;

        const { data: urlData } = supabase.storage
          .from('retreat-images')
          .getPublicUrl(filePath);

        uploadedUrls.push(urlData.publicUrl);
      }

      updateData({ story_images: [...(data.story_images || []), ...uploadedUrls] });
      toast.success(`${uploadedUrls.length} image(s) uploaded`);
    } catch (error) {
      toast.error("Failed to upload images");
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (index: number) => {
    updateData({ story_images: data.story_images?.filter((_, i) => i !== index) || [] });
  };

  const addLearnItem = () => {
    if (!newLearnItem.trim()) return;
    updateData({ what_youll_learn: [...(data.what_youll_learn || []), newLearnItem.trim()] });
    setNewLearnItem("");
  };

  const removeLearnItem = (index: number) => {
    updateData({ what_youll_learn: data.what_youll_learn?.filter((_, i) => i !== index) || [] });
  };

  const addTakeHomeItem = () => {
    if (!newTakeHomeItem.trim()) return;
    updateData({ what_you_take_home: [...(data.what_you_take_home || []), newTakeHomeItem.trim()] });
    setNewTakeHomeItem("");
  };

  const removeTakeHomeItem = (index: number) => {
    updateData({ what_you_take_home: data.what_you_take_home?.filter((_, i) => i !== index) || [] });
  };

  const descriptionWordCount = data.description?.split(/\s+/).filter(Boolean).length || 0;
  const descriptionSentenceCount = data.description?.split(/[.!?]+/).filter(s => s.trim()).length || 0;
  const descriptionProgress = Math.min((descriptionWordCount / 50) * 100, 100);
  const descriptionSentencesMet = descriptionSentenceCount >= 3;
  
  const philosophyWordCount = data.philosophy?.split(/\s+/).filter(Boolean).length || 0;
  const philosophySentenceCount = data.philosophy?.split(/[.!?]+/).filter(s => s.trim()).length || 0;
  const philosophyProgress = Math.min((philosophyWordCount / 30) * 100, 100);
  const philosophySentencesMet = philosophySentenceCount >= 3;

  return (
    <div className="space-y-6">
      <Card className="border-2 border-primary/10">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">About the Retreat</CardTitle>
              <CardDescription>Tell the story of your retreat experience</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-8">
          {/* Full Description */}
          <div className="space-y-3">
            <Label className="text-sm font-medium flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Full Retreat Description <span className="text-destructive">*</span>
              <span className="text-muted-foreground font-normal text-xs">(Min. 50 words required)</span>
            </Label>
            <Textarea
              placeholder="Describe your retreat in detail. Paint a picture of the experience, the setting, and what makes it transformative..."
              rows={8}
              value={data.description || ""}
              onChange={(e) => updateData({ description: e.target.value })}
              className={`resize-none ${descriptionWordCount < 50 ? "border-amber-500/50 focus-visible:ring-amber-500/50" : "border-green-500/50 focus-visible:ring-green-500/50"}`}
            />
            <div className="space-y-2">
              {/* Progress Bar */}
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-300 ${descriptionWordCount >= 50 && descriptionSentencesMet ? 'bg-green-500' : 'bg-amber-500'}`}
                  style={{ width: `${descriptionProgress}%` }}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className={`text-xs font-medium ${descriptionWordCount < 50 ? "text-amber-500" : "text-green-500"}`}>
                    {descriptionWordCount < 50 ? `${50 - descriptionWordCount} more words needed` : "✓ Word count met"}
                  </p>
                  <p className={`text-xs font-medium ${!descriptionSentencesMet ? "text-amber-500" : "text-green-500"}`}>
                    {!descriptionSentencesMet ? `${3 - descriptionSentenceCount} more sentence(s) needed` : "✓ Sentence count met"}
                  </p>
                </div>
                <div className="text-right space-y-0.5">
                  <p className={`text-xs ${descriptionWordCount < 50 ? "text-amber-500" : "text-green-500"}`}>
                    {descriptionWordCount}/50+ words
                  </p>
                  <p className={`text-xs ${!descriptionSentencesMet ? "text-amber-500" : "text-green-500"}`}>
                    {descriptionSentenceCount}/3+ sentences
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Philosophy */}
          <div className="space-y-3">
            <Label className="text-sm font-medium flex items-center gap-2">
              <Lightbulb className="h-4 w-4" />
              Program Philosophy <span className="text-destructive">*</span>
              <span className="text-muted-foreground font-normal text-xs">(Min. 30 words required)</span>
            </Label>
            <Textarea
              placeholder="What is the guiding philosophy behind your retreat? What principles shape the experience?"
              rows={5}
              value={data.philosophy || ""}
              onChange={(e) => updateData({ philosophy: e.target.value })}
              className={`resize-none ${philosophyWordCount < 30 ? "border-amber-500/50 focus-visible:ring-amber-500/50" : "border-green-500/50 focus-visible:ring-green-500/50"}`}
            />
            <div className="space-y-2">
              {/* Progress Bar */}
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-300 ${philosophyWordCount >= 30 && philosophySentencesMet ? 'bg-green-500' : 'bg-amber-500'}`}
                  style={{ width: `${philosophyProgress}%` }}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className={`text-xs font-medium ${philosophyWordCount < 30 ? "text-amber-500" : "text-green-500"}`}>
                    {philosophyWordCount < 30 ? `${30 - philosophyWordCount} more words needed` : "✓ Word count met"}
                  </p>
                  <p className={`text-xs font-medium ${!philosophySentencesMet ? "text-amber-500" : "text-green-500"}`}>
                    {!philosophySentencesMet ? `${3 - philosophySentenceCount} more sentence(s) needed` : "✓ Sentence count met"}
                  </p>
                </div>
                <div className="text-right space-y-0.5">
                  <p className={`text-xs ${philosophyWordCount < 30 ? "text-amber-500" : "text-green-500"}`}>
                    {philosophyWordCount}/30+ words
                  </p>
                  <p className={`text-xs ${!philosophySentencesMet ? "text-amber-500" : "text-green-500"}`}>
                    {philosophySentenceCount}/3+ sentences
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* What You'll Learn */}
          <div className="space-y-4">
            <Label className="text-sm font-medium flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-amber-500" />
              What You'll Learn <span className="text-destructive">*</span>
            </Label>
            <div className="flex gap-2">
              <Input
                placeholder="e.g., Foundational yoga postures and alignment..."
                value={newLearnItem}
                onChange={(e) => setNewLearnItem(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addLearnItem())}
                className="flex-1"
              />
              <Button type="button" onClick={addLearnItem} disabled={!newLearnItem.trim()}>
                <Plus className="h-4 w-4 mr-2" />
                Add
              </Button>
            </div>
            <div className="space-y-2">
              <AnimatePresence>
                {data.what_youll_learn?.map((item, i) => (
                  <motion.div
                    key={item + i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-amber-500/5 border border-amber-500/20"
                  >
                    <div className="h-6 w-6 rounded-full bg-amber-500/20 flex items-center justify-center text-xs font-medium text-amber-600">
                      {i + 1}
                    </div>
                    <span className="flex-1 text-sm">{item}</span>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-6 w-6"
                      onClick={() => removeLearnItem(i)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <Separator />

          {/* What You Take Home */}
          <div className="space-y-4">
            <Label className="text-sm font-medium flex items-center gap-2">
              <Gift className="h-4 w-4 text-green-500" />
              What You Take Home <span className="text-destructive">*</span>
            </Label>
            <div className="flex gap-2">
              <Input
                placeholder="e.g., A personal wellness plan and journal..."
                value={newTakeHomeItem}
                onChange={(e) => setNewTakeHomeItem(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTakeHomeItem())}
                className="flex-1"
              />
              <Button type="button" onClick={addTakeHomeItem} disabled={!newTakeHomeItem.trim()}>
                <Plus className="h-4 w-4 mr-2" />
                Add
              </Button>
            </div>
            <div className="space-y-2">
              <AnimatePresence>
                {data.what_you_take_home?.map((item, i) => (
                  <motion.div
                    key={item + i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-green-500/5 border border-green-500/20"
                  >
                    <Gift className="h-4 w-4 text-green-500" />
                    <span className="flex-1 text-sm">{item}</span>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-6 w-6"
                      onClick={() => removeTakeHomeItem(i)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <Separator />

          {/* Story Images */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium flex items-center gap-2">
                <Image className="h-4 w-4 text-purple-500" />
                Story Images <span className="text-destructive">*</span>
                <span className="text-muted-foreground font-normal">(Min 3 required)</span>
              </Label>
              <Badge variant={data.story_images?.length >= 3 ? "default" : "secondary"}>
                {data.story_images?.length || 0}/3+ uploaded
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              Upload emotional, human, journey-based images that tell your story
            </p>
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleImageUpload(e.target.files)}
            />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <AnimatePresence>
                {data.story_images?.map((img, i) => (
                  <motion.div
                    key={img}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="relative aspect-square rounded-xl overflow-hidden border-2 border-purple-500/20"
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <Button
                      size="icon"
                      variant="destructive"
                      className="absolute top-2 right-2 h-7 w-7"
                      onClick={() => removeImage(i)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                    <div className="absolute bottom-2 left-2 text-white text-xs font-medium">
                      Story #{i + 1}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              <motion.button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                whileHover={{ scale: 1.02 }}
                className="aspect-square rounded-xl border-2 border-dashed border-purple-500/30 flex flex-col items-center justify-center gap-2 hover:border-purple-500/50 hover:bg-purple-500/5 transition-all"
                disabled={uploading}
              >
                {uploading ? (
                  <div className="animate-spin h-8 w-8 border-2 border-purple-500 border-t-transparent rounded-full" />
                ) : (
                  <>
                    <Upload className="h-8 w-8 text-purple-500/50" />
                    <span className="text-sm text-muted-foreground">Upload Images</span>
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
