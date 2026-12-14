import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Sparkles, 
  ThumbsUp, 
  ThumbsDown, 
  MessageSquare, 
  TrendingUp,
  RefreshCw,
  Star
} from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const SUPABASE_URL = "https://zrgpjylzfqipfsgqczaz.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpyZ3BqeWx6ZnFpcGZzZ3FjemF6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgzMDAxNDAsImV4cCI6MjA3Mzg3NjE0MH0.Agc4bUU4Bh1NZVila3HHICHLBsgCwQMUA5MZERaAEAo";

interface ReviewSummary {
  summary_text: string;
  sentiment_score: number;
  pros: string[];
  cons: string[];
  key_themes: string[];
  review_count: number;
}

interface AIReviewSummaryProps {
  retreatId: string;
  className?: string;
}

export const AIReviewSummary = ({ retreatId, className }: AIReviewSummaryProps) => {
  const [summary, setSummary] = useState<ReviewSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    fetchSummary();
  }, [retreatId]);

  const fetchSummary = async () => {
    setIsLoading(true);
    try {
      // First check if we have a cached summary
      const { data: cached } = await supabase
        .from("ai_review_summaries")
        .select("*")
        .eq("retreat_id", retreatId)
        .single();

      if (cached) {
        setSummary({
          summary_text: cached.summary_text || "",
          sentiment_score: cached.sentiment_score || 0,
          pros: cached.pros || [],
          cons: cached.cons || [],
          key_themes: cached.key_themes || [],
          review_count: cached.review_count || 0,
        });
      }
    } catch (error) {
      console.error("Error fetching review summary:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const generateSummary = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch(`${SUPABASE_URL}/functions/v1/ai-review-analyzer`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ retreatId }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate summary");
      }

      const data = await response.json();
      setSummary(data.summary);
      toast.success("Review summary generated!");
    } catch (error) {
      console.error("Error generating summary:", error);
      toast.error("Couldn't generate summary. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const getSentimentColor = (score: number) => {
    if (score >= 0.7) return "text-green-600 bg-green-100";
    if (score >= 0.4) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  const getSentimentLabel = (score: number) => {
    if (score >= 0.8) return "Excellent";
    if (score >= 0.6) return "Very Good";
    if (score >= 0.4) return "Good";
    return "Mixed";
  };

  if (isLoading) {
    return (
      <Card className={className}>
        <CardHeader>
          <Skeleton className="h-6 w-48" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-20 w-full" />
          <div className="flex gap-2">
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-6 w-16" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!summary) {
    return (
      <Card className={className}>
        <CardContent className="py-8 text-center">
          <Sparkles className="h-10 w-10 text-primary/40 mx-auto mb-3" />
          <h4 className="font-medium mb-2">AI Review Summary</h4>
          <p className="text-sm text-muted-foreground mb-4">
            Get an AI-powered analysis of all reviews for this retreat
          </p>
          <Button onClick={generateSummary} disabled={isGenerating}>
            {isGenerating ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Analyzing Reviews...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 mr-2" />
                Generate Summary
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card className={`border-primary/20 ${className}`}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Review Summary
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="gap-1">
                <MessageSquare className="h-3 w-3" />
                {summary.review_count} reviews
              </Badge>
              <Badge className={getSentimentColor(summary.sentiment_score)}>
                <TrendingUp className="h-3 w-3 mr-1" />
                {getSentimentLabel(summary.sentiment_score)}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Summary Text */}
          <p className="text-sm text-muted-foreground leading-relaxed">
            {summary.summary_text}
          </p>

          {/* Pros and Cons */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* Pros */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-green-600">
                <ThumbsUp className="h-4 w-4" />
                <span className="text-sm font-medium">What guests love</span>
              </div>
              <ul className="space-y-1">
                {summary.pros.slice(0, 4).map((pro, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <Star className="h-3 w-3 text-green-500 mt-1 flex-shrink-0" />
                    {pro}
                  </li>
                ))}
              </ul>
            </div>

            {/* Cons */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-amber-600">
                <ThumbsDown className="h-4 w-4" />
                <span className="text-sm font-medium">Room for improvement</span>
              </div>
              <ul className="space-y-1">
                {summary.cons.slice(0, 4).map((con, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-amber-500 mt-0.5">•</span>
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Key Themes */}
          {summary.key_themes.length > 0 && (
            <div className="pt-2 border-t">
              <p className="text-xs text-muted-foreground mb-2">Most mentioned topics:</p>
              <div className="flex flex-wrap gap-2">
                {summary.key_themes.map((theme, i) => (
                  <Badge key={i} variant="secondary" className="text-xs">
                    {theme}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Refresh Button */}
          <div className="pt-2 flex justify-end">
            <Button
              variant="ghost"
              size="sm"
              onClick={generateSummary}
              disabled={isGenerating}
              className="text-xs"
            >
              <RefreshCw className={`h-3 w-3 mr-1 ${isGenerating ? 'animate-spin' : ''}`} />
              Refresh Analysis
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default AIReviewSummary;
