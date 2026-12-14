import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";
import { generateJson, generateText } from "../_shared/claude.ts";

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
    const { query, sessionId, userId } = await req.json();
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    console.log(`Processing natural language search: "${query}"`);

    // Parse natural language query into structured filters
    const parsePrompt = `Parse this natural language retreat search query into structured filters.

QUERY: "${query}"

Extract and return JSON:
{
  "intent": "search|comparison|recommendation|question",
  "filters": {
    "categories": [], // e.g., ["yoga", "detox", "meditation"]
    "location": {
      "country": null,
      "city": null,
      "region": null, // e.g., "asia", "europe", "tropical"
      "environment": [] // e.g., ["beach", "mountain", "forest"]
    },
    "budget": {
      "min": null,
      "max": null,
      "currency": "USD"
    },
    "duration": {
      "minDays": null,
      "maxDays": null
    },
    "dates": {
      "startAfter": null,
      "startBefore": null,
      "flexible": true
    },
    "features": [], // e.g., ["vegan food", "private room", "airport transfer"]
    "fitnessLevel": null, // "beginner", "intermediate", "advanced"
    "idealFor": [] // e.g., ["couples", "solo", "women"]
  },
  "sortBy": "relevance", // relevance, price_low, price_high, rating, popularity
  "clarificationNeeded": null // if query is ambiguous
}

Examples:
- "detox retreat under 2k near mountains" → categories: ["detox"], budget.max: 2000, location.environment: ["mountain"]
- "week-long yoga in Bali for beginners" → categories: ["yoga"], location.country: "Indonesia", location.city: "Bali", duration: {minDays: 7, maxDays: 7}, fitnessLevel: "beginner"`;

    const parsedQuery = await generateJson({ system: 'You are a search query parser. Return only valid JSON.', prompt: parsePrompt });

    // Build Supabase query based on parsed filters
    let retreatQuery = supabase
      .from('retreats')
      .select('id, title, tagline, category, categories, location_country, location_city, price_min, price_max, duration_days, rating, review_count, images, hero_image, highlights, ideal_for, fitness_level, environment')
      .eq('status', 'published');

    const filters = parsedQuery.filters || {};

    // Apply filters
    if (filters.categories?.length) {
      retreatQuery = retreatQuery.or(
        filters.categories.map((c: string) => `category.ilike.%${c}%,categories.cs.{${c}}`).join(',')
      );
    }

    if (filters.location?.country) {
      retreatQuery = retreatQuery.ilike('location_country', `%${filters.location.country}%`);
    }

    if (filters.location?.city) {
      retreatQuery = retreatQuery.ilike('location_city', `%${filters.location.city}%`);
    }

    if (filters.budget?.max) {
      retreatQuery = retreatQuery.lte('price_min', filters.budget.max);
    }

    if (filters.budget?.min) {
      retreatQuery = retreatQuery.gte('price_max', filters.budget.min);
    }

    if (filters.duration?.minDays) {
      retreatQuery = retreatQuery.gte('duration_days', filters.duration.minDays);
    }

    if (filters.duration?.maxDays) {
      retreatQuery = retreatQuery.lte('duration_days', filters.duration.maxDays);
    }

    if (filters.fitnessLevel) {
      retreatQuery = retreatQuery.eq('fitness_level', filters.fitnessLevel);
    }

    // Sort
    switch (parsedQuery.sortBy) {
      case 'price_low':
        retreatQuery = retreatQuery.order('price_min', { ascending: true });
        break;
      case 'price_high':
        retreatQuery = retreatQuery.order('price_max', { ascending: false });
        break;
      case 'rating':
        retreatQuery = retreatQuery.order('rating', { ascending: false });
        break;
      default:
        retreatQuery = retreatQuery.order('rating', { ascending: false });
    }

    retreatQuery = retreatQuery.limit(20);

    const { data: retreats, error } = await retreatQuery;

    if (error) {
      console.error('Search query error:', error);
      throw error;
    }

    // Save search query for analytics
    await supabase.from('ai_search_queries').insert({
      session_id: sessionId,
      user_id: userId || null,
      original_query: query,
      parsed_intent: parsedQuery,
      extracted_filters: filters,
      results_count: retreats?.length || 0,
    });

    // Generate AI response explaining results
    const explainPrompt = `Based on the search "${query}", explain these ${retreats?.length || 0} results briefly.
    
Results: ${JSON.stringify(retreats?.slice(0, 5).map(r => ({ title: r.title, location: r.location_city, price: r.price_min })))}

Give a 1-2 sentence natural explanation of what was found, highlighting the best matches.`;

    const explanation = await generateText({ prompt: explainPrompt });

    console.log(`Search completed: ${retreats?.length} results`);

    return new Response(JSON.stringify({
      success: true,
      query: query,
      parsedIntent: parsedQuery.intent,
      filters: filters,
      clarificationNeeded: parsedQuery.clarificationNeeded,
      explanation,
      results: retreats,
      totalCount: retreats?.length || 0,
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('AI Natural Search error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
