import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { aiErrorResponse, generateText } from "../_shared/claude.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface IntakeData {
  primary_reasons: string[];
  stress_level: number;
  free_text_intent: string;
  urgency: string;
  physical_comfort: string[];
  mental_comfort: string[];
  mobility_level: string;
  food_preferences: string[];
  retreat_styles: string[];
  location_types: string[];
  destination_preferences: string[];
  group_preference: string;
  languages: string[];
  budget_range: string;
  duration_preference: string;
  travel_willingness: string;
  companion_status: string;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const intakeData: IntakeData = await req.json();
    const systemPrompt = `You are a wellness retreat matching AI for GoIRetreat. Analyze the user's intake form data and provide personalized recommendations.

Based on the intake data, you must return a JSON response with these fields:
1. wellness_score: number 0-100 (higher = better wellness readiness)
2. stress_burnout_level: "low" | "moderate" | "high" | "critical"
3. recommended_retreat_types: array of 3-5 retreat types that best match
4. key_insights: array of 2-3 personalized insights about their needs
5. suggested_duration: string (e.g., "7-14 days recommended")
6. suggested_locations: array of 2-3 ideal destination types
7. urgency_recommendation: string explaining how soon they should book
8. safety_considerations: array of any health/comfort considerations (can be empty)
9. personalized_message: A warm, empathetic 2-3 sentence summary for the user

Retreat types to choose from:
- Yoga & Meditation
- Ayurveda & Detox
- Spa & Relaxation
- Mental Wellness
- Spiritual Retreat
- Nature Immersion
- Fitness & Adventure
- Silent Retreat
- Women's Wellness
- Corporate Wellness
- Luxury Retreat
- Budget-Friendly
- Trauma Healing
- Digital Detox

Return ONLY valid JSON, no markdown or explanations.`;

    const userPrompt = `Analyze this wellness retreat intake form:

PRIMARY GOALS: ${intakeData.primary_reasons?.join(", ") || "Not specified"}
STRESS LEVEL: ${intakeData.stress_level || "Not specified"}/5
FREE TEXT INTENT: "${intakeData.free_text_intent || "Not provided"}"
URGENCY: ${intakeData.urgency || "Not specified"}

PHYSICAL COMFORT NEEDS: ${intakeData.physical_comfort?.join(", ") || "None specified"}
MENTAL/EMOTIONAL NEEDS: ${intakeData.mental_comfort?.join(", ") || "None specified"}
MOBILITY LEVEL: ${intakeData.mobility_level || "Not specified"}
DIETARY PREFERENCES: ${intakeData.food_preferences?.join(", ") || "None specified"}

RETREAT STYLE PREFERENCES: ${intakeData.retreat_styles?.join(", ") || "Not specified"}
LOCATION TYPE PREFERENCES: ${intakeData.location_types?.join(", ") || "Not specified"}
DESTINATION PREFERENCES: ${intakeData.destination_preferences?.join(", ") || "Anywhere"}
GROUP SIZE PREFERENCE: ${intakeData.group_preference || "Not specified"}
LANGUAGES: ${intakeData.languages?.join(", ") || "English"}

BUDGET: ${intakeData.budget_range || "Not specified"}
DURATION: ${intakeData.duration_preference || "Flexible"}
TRAVEL WILLINGNESS: ${intakeData.travel_willingness || "Not specified"}
TRAVELING WITH: ${intakeData.companion_status || "Not specified"}

Provide your analysis as JSON.`;

    console.log("Calling Claude for intake analysis...");

    const content = await generateText({ system: systemPrompt, prompt: userPrompt, json: true });
    
    if (!content) {
      throw new Error("No content in AI response");
    }

    console.log("AI Response:", content);

    // Parse the JSON response
    let analysis;
    try {
      // Remove any markdown code blocks if present
      const cleanContent = content.replace(/```json\n?|\n?```/g, "").trim();
      analysis = JSON.parse(cleanContent);
    } catch (parseError) {
      console.error("Failed to parse AI response:", parseError);
      // Return a default analysis if parsing fails
      analysis = {
        wellness_score: 65,
        stress_burnout_level: intakeData.stress_level >= 4 ? "high" : intakeData.stress_level >= 3 ? "moderate" : "low",
        recommended_retreat_types: ["Yoga & Meditation", "Spa & Relaxation", "Nature Immersion"],
        key_insights: [
          "Based on your responses, you would benefit from a calming, restorative experience.",
          "A retreat focused on stress relief and mental clarity is recommended."
        ],
        suggested_duration: "7-10 days recommended",
        suggested_locations: intakeData.location_types?.length ? intakeData.location_types.slice(0, 3) : ["Beach", "Mountains"],
        urgency_recommendation: "We recommend booking within the next 1-2 months for optimal results.",
        safety_considerations: [],
        personalized_message: "Based on your responses, we've identified retreats that align with your wellness goals. Taking time for self-care is an important step, and we're here to help you find the perfect experience."
      };
    }

    return new Response(JSON.stringify(analysis), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error("Intake analysis error:", error);
    return aiErrorResponse(error, corsHeaders);
  }
});
