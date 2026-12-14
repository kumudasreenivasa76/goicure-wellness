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
    const { action, entityType, entityId, timeRange = '30d' } = await req.json();
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    console.log(`AI Analytics: ${action} for ${entityType}`);

    if (action === 'demand_forecast') {
      // Get historical booking data
      const { data: bookings } = await supabase
        .from('bookings')
        .select('created_at, total_amount, retreat_id')
        .gte('created_at', new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString());

      const { data: searches } = await supabase
        .from('ai_search_queries')
        .select('created_at, parsed_intent')
        .gte('created_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());

      const forecastPrompt = `Analyze this booking and search data to forecast demand.

BOOKINGS (last 90 days):
${JSON.stringify(bookings?.slice(0, 100))}

SEARCH TRENDS (last 30 days):
${JSON.stringify(searches?.slice(0, 100))}

Return JSON:
{
  "forecast": {
    "nextMonth": {
      "expectedBookings": 0,
      "expectedRevenue": 0,
      "confidence": 0.0-1.0
    },
    "nextQuarter": {
      "expectedBookings": 0,
      "expectedRevenue": 0,
      "confidence": 0.0-1.0
    }
  },
  "trends": {
    "growingCategories": ["yoga", "detox"],
    "decliningCategories": [],
    "emergingLocations": ["Bali"],
    "peakSeasons": ["January", "March"]
  },
  "recommendations": [
    {"action": "increase inventory", "reason": "..."}
  ]
}`;

      const forecast = await generateJson({ system: 'You are a business analytics AI specializing in wellness travel.', prompt: forecastPrompt });

      // Save to analytics table
      await supabase.from('ai_analytics').insert({
        metric_type: 'demand_forecast',
        entity_type: entityType || 'platform',
        entity_id: entityId,
        time_period: timeRange,
        predictions: forecast,
        confidence_score: forecast.forecast?.nextMonth?.confidence,
      });

      return new Response(JSON.stringify({
        success: true,
        forecast,
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'dynamic_pricing') {
      // Get retreat and market data
      const { data: retreat } = await supabase
        .from('retreats')
        .select('*')
        .eq('id', entityId)
        .single();

      const { data: similarRetreats } = await supabase
        .from('retreats')
        .select('price_min, price_max, rating, review_count, category')
        .eq('category', retreat?.category)
        .eq('status', 'published')
        .limit(20);

      const { data: sessions } = await supabase
        .from('retreat_sessions')
        .select('*')
        .eq('retreat_id', entityId)
        .gte('start_date', new Date().toISOString());

      const pricingPrompt = `Generate dynamic pricing recommendations.

RETREAT:
${JSON.stringify(retreat)}

SIMILAR RETREATS:
${JSON.stringify(similarRetreats)}

UPCOMING SESSIONS:
${JSON.stringify(sessions)}

Consider:
- Seasonality (high/low season)
- Occupancy levels
- Competitor pricing
- Day of week effects
- Early bird vs last minute

Return JSON:
{
  "currentPriceAssessment": "underpriced|competitive|overpriced",
  "recommendations": [
    {
      "sessionId": "...",
      "currentPrice": 0,
      "suggestedPrice": 0,
      "reasoning": "...",
      "expectedImpact": "+10% bookings"
    }
  ],
  "seasonalAdjustments": {
    "highSeason": "+15%",
    "lowSeason": "-10%"
  },
  "earlyBirdSuggestion": {
    "discount": "10%",
    "daysBeforeStart": 60
  }
}`;

      const pricing = await generateJson({ prompt: pricingPrompt });

      return new Response(JSON.stringify({
        success: true,
        pricing,
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'conversion_analysis') {
      // Analyze conversion funnel
      const { data: searches } = await supabase
        .from('ai_search_queries')
        .select('*')
        .gte('created_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());

      const { data: quizSessions } = await supabase
        .from('ai_quiz_sessions')
        .select('*')
        .gte('created_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());

      const { data: bookings } = await supabase
        .from('bookings')
        .select('*')
        .gte('created_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());

      const conversionPrompt = `Analyze the conversion funnel and identify drop-off points.

SEARCHES: ${searches?.length || 0}
QUIZ COMPLETIONS: ${quizSessions?.filter(q => q.completed_at)?.length || 0}
BOOKINGS: ${bookings?.length || 0}

SAMPLE DATA:
Searches: ${JSON.stringify(searches?.slice(0, 20))}
Quiz: ${JSON.stringify(quizSessions?.slice(0, 20))}

Return JSON:
{
  "funnelMetrics": {
    "searchToQuiz": 0.0,
    "quizToBooking": 0.0,
    "overallConversion": 0.0
  },
  "dropOffPoints": [
    {"stage": "quiz_step_3", "dropRate": 0.35, "reason": "too many questions"}
  ],
  "recommendations": [
    {"issue": "...", "solution": "...", "expectedImprovement": "..."}
  ],
  "topPerformingPaths": ["search → quiz → booking"],
  "underperformingCategories": []
}`;

      const conversion = await generateJson({ prompt: conversionPrompt });

      return new Response(JSON.stringify({
        success: true,
        conversion,
        rawMetrics: {
          totalSearches: searches?.length,
          quizCompletions: quizSessions?.filter(q => q.completed_at)?.length,
          totalBookings: bookings?.length,
        },
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'Unknown action' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('AI Analytics error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
