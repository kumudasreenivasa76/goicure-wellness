import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, X, FileText, BookOpen, GraduationCap, Gift } from "lucide-react";
import { motion } from "framer-motion";
import type { RetreatAbout } from "@/types/retreatOnboarding";
import { useAISuggestions } from "@/hooks/useAISuggestions";
import AISuggestionButton from "@/components/partner/AISuggestionButton";

interface AboutSectionProps {
  data: RetreatAbout;
  updateData: (updates: Partial<RetreatAbout>) => void;
}

export const AboutSection = ({ data, updateData }: AboutSectionProps) => {
  const [newLearn, setNewLearn] = useState("");
  const [newTakeHome, setNewTakeHome] = useState("");
  const { isLoading, loadingField, suggestDescription, suggestPhilosophy, getSuggestion } = useAISuggestions();

  const addItem = (field: "what_youll_learn" | "what_guests_take_home", value: string, setter: (v: string) => void) => {
    if (value.trim()) {
      updateData({ [field]: [...data[field], value.trim()] });
      setter("");
    }
  };

  const removeItem = (field: "what_youll_learn" | "what_guests_take_home", index: number) => {
    updateData({ [field]: data[field].filter((_, i) => i !== index) });
  };

  const handleSuggestDescription = async () => {
    const suggestion = await suggestDescription();
    if (suggestion) updateData({ description: suggestion });
  };

  const handleSuggestPhilosophy = async () => {
    const suggestion = await suggestPhilosophy();
    if (suggestion) updateData({ program_philosophy: suggestion });
  };

  const handleSuggestLearnings = async () => {
    const suggestion = await getSuggestion(
      "what_youll_learn",
      "Generate 5 key learnings or experiences guests will gain from this retreat. Return as a comma-separated list of concise bullet points."
    );
    if (suggestion) {
      const items = suggestion.split(',').map(h => h.trim()).filter(Boolean);
      updateData({ what_youll_learn: [...data.what_youll_learn, ...items] });
    }
  };

  const handleSuggestTakeaways = async () => {
    const suggestion = await getSuggestion(
      "what_guests_take_home",
      "Generate 5 tangible and intangible takeaways guests will have after the retreat. Return as a comma-separated list."
    );
    if (suggestion) {
      const items = suggestion.split(',').map(h => h.trim()).filter(Boolean);
      updateData({ what_guests_take_home: [...data.what_guests_take_home, ...items] });
    }
  };

  const wordCount = data.description.split(/\s+/).filter(Boolean).length;
  const philosophyWordCount = data.program_philosophy.split(/\s+/).filter(Boolean).length;

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="font-outfit text-xl font-semibold tracking-[-0.01em] text-[#0F2F25]">About the Retreat</h2>
          <p className="text-muted-foreground">Tell the story of your retreat and what guests will experience</p>
        </div>
      </div>

      {/* Main Description */}
      <Card className="border-2 overflow-hidden">
        <CardHeader className="">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Retreat Description *</CardTitle>
            </div>
            <AISuggestionButton
              onClick={handleSuggestDescription}
              isLoading={loadingField === "description"}
              tooltip="Generate a compelling description"
            />
          </div>
          <CardDescription>A comprehensive description of your retreat (minimum 200 words recommended)</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <Textarea
            value={data.description}
            onChange={(e) => updateData({ description: e.target.value })}
            placeholder="Describe your retreat in detail. Include the setting, atmosphere, daily experience, and what makes it unique..."
            className="min-h-[200px] text-base leading-relaxed"
          />
          <div className="flex items-center justify-between mt-2">
            <p className="text-xs text-muted-foreground">
              {wordCount} words
            </p>
            <div className="flex items-center gap-2">
              {wordCount < 200 && (
                <Badge variant="outline" className="text-amber-600 border-amber-300">
                  Add {200 - wordCount} more words
                </Badge>
              )}
              {wordCount >= 200 && (
                <Badge variant="outline" className="text-[#174D3A] border-[#174D3A]/30">
                  Great length!
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Program Philosophy */}
      <Card className="border-2 overflow-hidden">
        <CardHeader className="">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Program Philosophy</CardTitle>
            </div>
            <AISuggestionButton
              onClick={handleSuggestPhilosophy}
              isLoading={loadingField === "philosophy"}
              tooltip="Generate philosophy statement"
            />
          </div>
          <CardDescription>The underlying philosophy or approach of your retreat</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <Textarea
            value={data.program_philosophy}
            onChange={(e) => updateData({ program_philosophy: e.target.value })}
            placeholder="Describe the philosophy behind your program. What principles guide your approach to wellness?"
            className="min-h-[120px] text-base leading-relaxed"
          />
          <p className="text-xs text-muted-foreground mt-2">
            {philosophyWordCount} words
          </p>
        </CardContent>
      </Card>

      {/* What You'll Learn */}
      <Card className="border-2 overflow-hidden">
        <CardHeader className="">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" />
              <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">What You'll Learn / Experience</CardTitle>
            </div>
            <AISuggestionButton
              onClick={handleSuggestLearnings}
              isLoading={loadingField === "what_youll_learn"}
              tooltip="Generate learning outcomes"
            />
          </div>
          <CardDescription>Key learnings and experiences guests will gain</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div className="flex gap-2">
            <Input
              value={newLearn}
              onChange={(e) => setNewLearn(e.target.value)}
              placeholder="e.g., Nervous system regulation techniques"
              className="h-11"
              onKeyPress={(e) => e.key === "Enter" && addItem("what_youll_learn", newLearn, setNewLearn)}
            />
            <Button variant="outline" size="icon" className="h-11 w-11" onClick={() => addItem("what_youll_learn", newLearn, setNewLearn)}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          {data.what_youll_learn.length > 0 && (
            <div className="space-y-2">
              {data.what_youll_learn.map((item, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg border"
                >
                  <span className="text-sm">{item}</span>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => removeItem("what_youll_learn", idx)}>
                    <X className="h-4 w-4" />
                  </Button>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* What Guests Take Home */}
      <Card className="border-2 overflow-hidden">
        <CardHeader className="">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Gift className="h-5 w-5 text-primary" />
              <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">What Guests Take Home</CardTitle>
            </div>
            <AISuggestionButton
              onClick={handleSuggestTakeaways}
              isLoading={loadingField === "what_guests_take_home"}
              tooltip="Generate takeaway items"
            />
          </div>
          <CardDescription>Tangible and intangible takeaways from the retreat</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div className="flex gap-2">
            <Input
              value={newTakeHome}
              onChange={(e) => setNewTakeHome(e.target.value)}
              placeholder="e.g., Personalized wellness plan"
              className="h-11"
              onKeyPress={(e) => e.key === "Enter" && addItem("what_guests_take_home", newTakeHome, setNewTakeHome)}
            />
            <Button variant="outline" size="icon" className="h-11 w-11" onClick={() => addItem("what_guests_take_home", newTakeHome, setNewTakeHome)}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          {data.what_guests_take_home.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {data.what_guests_take_home.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <Badge variant="secondary" className="gap-1 py-1.5 px-3 text-sm">
                    {item}
                    <button onClick={() => removeItem("what_guests_take_home", idx)} className="ml-1 hover:text-destructive">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
