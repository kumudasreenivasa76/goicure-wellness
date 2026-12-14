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
    const { action, quizAnswers, sessionId, userId } = await req.json();
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    if (action === 'analyze_quiz') {
      // Get available retreats
      const { data: retreats } = await supabase
        .from('retreats')
        .select('id, title, category, categories, location_country, location_city, price_min, price_max, duration_days, highlights, ideal_for, fitness_level, rating, images, tagline')
        .eq('status', 'published')
        .limit(50);

      // Build AI prompt for matching
      const prompt = `Analyze these quiz answers and match retreats with percentage scores.

QUIZ ANSWERS:
${JSON.stringify(quizAnswers, null, 2)}

AVAILABLE RETREATS:
${JSON.stringify(retreats, null, 2)}

TASK:
1. Calculate a match percentage (0-100%) for each retreat based on:
   - Primary wellness goals alignment (40% weight)
   - Budget fit (20% weight)
   - Duration preference (15% weight)
   - Location preference (10% weight)
   - Fitness/comfort level match (15% weight)

2. Generate personalized recommendations explaining WHY each retreat matches

3. Create a wellness readiness score (0-100) based on:
   - Stress level
   - Travel readiness
   - Health conditions mentioned
   - Urgency of need

4. Flag any safety concerns if detected (intense detox for beginners, etc.)

Return JSON:
{
  "matchedRetreats": [
    {
      "retreatId": "uuid",
      "matchScore": 85,
      "matchReasons": ["reason1", "reason2"],
      "personalizedNote": "This retreat is perfect for you because..."
    }
  ],
  "wellnessReadinessScore": 75,
  "recommendedCategories": ["yoga", "detox"],
  "personalizedPlan": {
    "suggestedDuration": "7 days",
    "focusAreas": ["stress relief", "mindfulness"],
    "prepTips": ["Start with gentle stretching", "..."  ]
  },
  "safetyFlags": []
}`;

      const analysis = await generateJson(
        { system: 'You are an expert wellness retreat matching algorithm. Return only valid JSON.', prompt },
        { matchedRetreats: [], wellnessReadinessScore: 50, recommendedCategories: [], personalizedPlan: {}, safetyFlags: [] },
      );

      // Save to database
      const { data: quizSession, error: saveError } = await supabase
        .from('ai_quiz_sessions')
        .upsert({
          session_id: sessionId,
          user_id: userId || null,
          answers: quizAnswers,
          matched_retreats: analysis.matchedRetreats,
          match_scores: analysis.matchedRetreats.reduce((acc: any, r: any) => ({ ...acc, [r.retreatId]: r.matchScore }), {}),
          recommended_categories: analysis.recommendedCategories,
          personalized_plan: analysis.personalizedPlan,
          completed_at: new Date().toISOString(),
        }, { onConflict: 'session_id' })
        .select()
        .single();

      if (saveError) {
        console.error('Error saving quiz session:', saveError);
      }

      // Update user profile
      await supabase
        .from('ai_user_profiles')
        .upsert({
          session_id: sessionId,
          user_id: userId || null,
          wellness_goals: quizAnswers.primaryReasons || [],
          preferred_categories: analysis.recommendedCategories,
          budget_range: { min: quizAnswers.budgetMin || 0, max: quizAnswers.budgetMax || 10000 },
          wellness_readiness_score: analysis.wellnessReadinessScore,
          stress_level: quizAnswers.stressLevel,
          safety_flags: { concerns: analysis.safetyFlags },
          last_interaction: new Date().toISOString(),
        }, { onConflict: 'session_id' });

      console.log(`Quiz analyzed: ${analysis.matchedRetreats.length} matches, wellness score: ${analysis.wellnessReadinessScore}`);

      return new Response(JSON.stringify({
        success: true,
        ...analysis,
        retreatDetails: retreats?.filter(r => 
          analysis.matchedRetreats.some((m: any) => m.retreatId === r.id)
        )
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'get_next_question') {
      // Adaptive questioning based on previous answers
      const prompt = `Based on these quiz answers, determine the next most relevant question to ask.
      
Current answers: ${JSON.stringify(quizAnswers)}

Return JSON with:
{
  "nextQuestion": {
    "id": "unique_id",
    "text": "Question text",
    "type": "single_select|multi_select|slider|text",
    "options": ["option1", "option2"] // if applicable
  },
  "isComplete": false,
  "skipReason": null // if skipping a standard question
}`;

      const nextQuestion = await generateJson({ system: 'You are an adaptive wellness intake questionnaire. Ask only relevant questions.', prompt });

      return new Response(JSON.stringify(nextQuestion), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'Unknown action' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('AI Retreat Finder error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
