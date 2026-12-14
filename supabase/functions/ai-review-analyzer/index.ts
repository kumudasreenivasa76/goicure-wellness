import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";
import { generateJson } from "../_shared/claude.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { action, retreatId, reviews } = await req.json();
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    console.log(`AI Review Analyzer: ${action} for retreat ${retreatId}`);

    if (action === 'summarize') {
      // Get reviews for the retreat
      let reviewData = reviews;
      if (!reviewData && retreatId) {
        const { data } = await supabase
          .from('reviews')
          .select('rating, title, comment, created_at')
          .eq('retreat_id', retreatId)
          .eq('status', 'approved')
          .order('created_at', { ascending: false })
          .limit(50);
        reviewData = data;
      }

      if (!reviewData?.length) {
        return new Response(JSON.stringify({
          success: true,
          summary: null,
          message: 'No reviews to summarize'
        }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const prompt = `Analyze these retreat reviews and create a comprehensive summary.

REVIEWS:
${JSON.stringify(reviewData)}

Return JSON:
{
  "summaryText": "2-3 sentence overall summary of guest experience",
  "keyThemes": ["theme1", "theme2", "theme3"],
  "pros": ["pro1", "pro2", "pro3"],
  "cons": ["con1", "con2"],
  "sentimentScore": 0.0-1.0,
  "highlightQuotes": [
    {"quote": "...", "rating": 5}
  ],
  "guestProfile": "typical guest description",
  "bestFor": ["solo travelers", "couples"],
  "notIdealFor": ["families with young children"],
  "valueRating": "excellent|good|fair|poor"
}`;

      const analysis = await generateJson({ system: 'You are a review analyst. Be balanced and honest.', prompt: prompt });

      // Cache the summary
      if (retreatId) {
        await supabase.from('ai_review_summaries').upsert({
          retreat_id: retreatId,
          summary_text: analysis.summaryText,
          key_themes: analysis.keyThemes,
          pros: analysis.pros,
          cons: analysis.cons,
          sentiment_score: analysis.sentimentScore,
          review_count: reviewData.length,
          last_updated: new Date().toISOString(),
        }, { onConflict: 'retreat_id' });
      }

      return new Response(JSON.stringify({
        success: true,
        summary: analysis,
        reviewCount: reviewData.length,
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'moderate') {
      // Check review for inappropriate content
      const { reviewText, rating } = reviews;

      const moderationPrompt = `Moderate this retreat review for appropriateness.

REVIEW TEXT: "${reviewText}"
RATING: ${rating}

Check for:
- Spam or promotional content
- Fake review indicators
- Inappropriate language
- Unsubstantiated claims
- Personal attacks
- Medical advice/claims

Return JSON:
{
  "approved": true/false,
  "flags": ["flag1"],
  "confidence": 0.0-1.0,
  "suggestedEdits": null or "suggested cleaner version",
  "reasoning": "brief explanation"
}`;

      const moderation = await generateJson({ prompt: moderationPrompt });

      return new Response(JSON.stringify({
        success: true,
        moderation,
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'Unknown action' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('AI Review Analyzer error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
