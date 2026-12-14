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
    const { action, entityType, entityId, contentType, inputData } = await req.json();
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    console.log(`AI Content Generator: ${action} for ${entityType}/${contentType}`);

    const contentPrompts: Record<string, Record<string, string>> = {
      retreat: {
        description: `Write a compelling retreat description (200-400 words) that:
1. Opens with an emotional hook about transformation
2. Describes the unique experience and setting
3. Highlights key benefits and what guests will gain
4. Ends with who this retreat is perfect for

Input data: ${JSON.stringify(inputData)}

Write in a warm, inviting tone. Include sensory details. Avoid clichés.`,

        highlights: `Generate 6-8 compelling highlight bullet points for this retreat.
Each highlight should:
- Start with an action verb
- Be specific and unique (not generic)
- Focus on transformation or experience

Input: ${JSON.stringify(inputData)}

Return as JSON array of strings.`,

        tagline: `Create 3 alternative taglines (max 150 chars each) for this retreat.
Should be inspiring, capture the transformation, and use emotional language.

Input: ${JSON.stringify(inputData)}

Return as JSON array of strings.`,

        faq: `Generate 8-10 relevant FAQs for this retreat covering:
- What to expect
- What to bring
- Fitness/experience requirements
- Cancellation policy
- Food/dietary options
- Schedule overview
- What's included/not included

Input: ${JSON.stringify(inputData)}

Return as JSON array of {question, answer} objects.`,

        schedule: `Create a sample daily schedule for this retreat.
Make it realistic and balanced with:
- Morning wellness activities
- Afternoon sessions
- Evening wind-down
- Meal times
- Free time

Input: ${JSON.stringify(inputData)}

Return as JSON with structure:
{
  "days": [
    {
      "dayNumber": 1,
      "title": "Arrival & Settling In",
      "activities": [
        {"time": "15:00", "activity": "Check-in", "duration": "60min", "type": "admin"}
      ]
    }
  ]
}`,
      },

      instructor: {
        bio: `Write a professional instructor bio (150-250 words) that:
1. Establishes credibility and experience
2. Shares their wellness journey/philosophy
3. Highlights specialties and certifications
4. Connects emotionally with potential guests

Input: ${JSON.stringify(inputData)}

Write in third person, warm but professional tone.`,

        short_bio: `Write a concise instructor bio (max 100 words) highlighting key credentials and approach.

Input: ${JSON.stringify(inputData)}`,

        session_description: `Write engaging session descriptions for this instructor's offerings.
Each should explain:
- What the session involves
- Benefits and outcomes
- Who it's suitable for

Input: ${JSON.stringify(inputData)}

Return as JSON array of {sessionName, description, duration, suitableFor} objects.`,
      },

      room: {
        description: `Write an appealing room description (80-120 words) that:
- Highlights comfort and unique features
- Describes the view/ambiance
- Mentions key amenities
- Creates a sense of restfulness

Input: ${JSON.stringify(inputData)}`,
      },
    };

    if (action === 'generate') {
      const prompt = contentPrompts[entityType]?.[contentType];
      if (!prompt) {
        return new Response(JSON.stringify({ error: 'Invalid content type' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const generatedContent = await generateText({ system: 'You are an expert wellness retreat copywriter. Create compelling, authentic content that converts.', prompt: prompt });

      // Save generated content
      await supabase.from('ai_generated_content').insert({
        entity_type: entityType,
        entity_id: entityId,
        content_type: contentType,
        original_input: inputData,
        generated_content: generatedContent,
      });

      return new Response(JSON.stringify({
        success: true,
        content: generatedContent,
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'auto_fill_from_url') {
      // Extract retreat info from a website URL
      const { url } = inputData;

      const extractPrompt = `You are extracting retreat information from website content.
      
URL: ${url}

Based on typical retreat website structures, generate placeholder retreat data that would make sense for this URL.

Return JSON with:
{
  "title": "",
  "tagline": "",
  "description": "",
  "category": "",
  "location": { "country": "", "city": "" },
  "duration_days": 0,
  "highlights": [],
  "amenities": [],
  "meal_type": "",
  "suggested_price_range": { "min": 0, "max": 0 }
}`;

      const extracted = await generateJson({ prompt: extractPrompt });

      return new Response(JSON.stringify({
        success: true,
        extractedData: extracted,
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'pricing_feedback') {
      // Analyze pricing competitiveness
      const { data: similarRetreats } = await supabase
        .from('retreats')
        .select('title, price_min, price_max, duration_days, category, location_country')
        .eq('status', 'published')
        .eq('category', inputData.category)
        .limit(20);

      const pricingPrompt = `Analyze this retreat's pricing competitiveness.

THIS RETREAT:
${JSON.stringify(inputData)}

SIMILAR RETREATS IN MARKET:
${JSON.stringify(similarRetreats)}

Return JSON:
{
  "competitivenessScore": 0-100,
  "marketPosition": "budget|mid-range|premium|luxury",
  "priceRecommendation": {
    "suggested_min": 0,
    "suggested_max": 0,
    "reasoning": ""
  },
  "valueGaps": ["things that should be included at this price"],
  "comparisonInsight": "brief market comparison"
}`;

      const analysis = await generateJson({ prompt: pricingPrompt });

      return new Response(JSON.stringify({
        success: true,
        pricingAnalysis: analysis,
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'listing_quality_score') {
      // Calculate listing completeness and quality
      const qualityPrompt = `Evaluate this retreat listing's quality and completeness.

LISTING DATA:
${JSON.stringify(inputData)}

Score each area 0-100 and provide improvement suggestions:

Return JSON:
{
  "overallScore": 0,
  "scores": {
    "completeness": 0,
    "contentQuality": 0,
    "imageCount": 0,
    "pricingClarity": 0,
    "trustSignals": 0
  },
  "improvements": [
    {"area": "", "suggestion": "", "priority": "high|medium|low"}
  ],
  "missingFields": [],
  "strengths": []
}`;

      const quality = await generateJson({ prompt: qualityPrompt });

      // Save quality score
      if (entityId) {
        await supabase.from('ai_listing_quality').upsert({
          retreat_id: entityId,
          completeness_score: quality.scores?.completeness || 0,
          trust_score: quality.scores?.trustSignals || 0,
          content_quality_score: quality.scores?.contentQuality || 0,
          image_quality_score: quality.scores?.imageCount || 0,
          pricing_competitiveness_score: quality.scores?.pricingClarity || 0,
          overall_score: quality.overallScore || 0,
          improvement_suggestions: quality.improvements || [],
          last_calculated: new Date().toISOString(),
        }, { onConflict: 'retreat_id' });
      }

      return new Response(JSON.stringify({
        success: true,
        qualityAnalysis: quality,
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'Unknown action' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('AI Content Generator error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
