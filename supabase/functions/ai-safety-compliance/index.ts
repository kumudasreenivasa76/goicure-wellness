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
    const { action, entityType, entityId, data } = await req.json();
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    console.log(`AI Safety & Compliance: ${action} for ${entityType}`);

    if (action === 'fraud_detection') {
      const { booking, user, paymentInfo } = data;

      const fraudPrompt = `Analyze this booking for potential fraud indicators.

BOOKING DATA:
${JSON.stringify(booking)}

USER DATA:
${JSON.stringify(user)}

PAYMENT INFO:
${JSON.stringify(paymentInfo)}

Check for:
1. Velocity patterns (multiple bookings in short time)
2. Location mismatches
3. Unusual booking patterns
4. Payment anomalies
5. Account age vs booking value

Return JSON:
{
  "riskScore": 0-100,
  "riskLevel": "low|medium|high|critical",
  "indicators": [
    {"type": "velocity", "description": "...", "weight": 0.3}
  ],
  "recommendation": "approve|review|decline",
  "additionalVerificationNeeded": false,
  "verificationMethods": []
}`;

      const fraudAnalysis = await generateJson({ system: 'You are a fraud detection system. Be thorough but avoid false positives.', prompt: fraudPrompt });

      // Log if high risk
      if (fraudAnalysis.riskScore > 70) {
        await supabase.from('ai_fraud_alerts').insert({
          alert_type: 'booking_fraud',
          entity_type: 'booking',
          entity_id: entityId,
          user_id: user?.id,
          risk_score: fraudAnalysis.riskScore,
          indicators: fraudAnalysis.indicators,
          status: 'pending',
        });
      }

      return new Response(JSON.stringify({
        success: true,
        fraud: fraudAnalysis,
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'content_moderation') {
      const { content, contentType } = data;

      const moderationPrompt = `Moderate this ${contentType} content for a wellness retreat platform.

CONTENT:
"${content}"

Check for:
1. Unsafe medical claims or advice
2. False advertising
3. Inappropriate content
4. Misleading information
5. Unverified health claims
6. Dangerous activity promotion

Return JSON:
{
  "approved": true/false,
  "flags": [
    {"type": "medical_claim", "severity": "high", "excerpt": "..."}
  ],
  "suggestedRevisions": null or "revised safe version",
  "warnings": [],
  "requiredDisclaimers": []
}`;

      const moderation = await generateJson({ prompt: moderationPrompt });

      // Log flagged content
      if (!moderation.approved) {
        await supabase.from('ai_fraud_alerts').insert({
          alert_type: 'content_moderation',
          entity_type: entityType,
          entity_id: entityId,
          risk_score: moderation.flags?.length > 2 ? 80 : 50,
          indicators: { flags: moderation.flags },
          status: 'pending',
        });
      }

      return new Response(JSON.stringify({
        success: true,
        moderation,
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'safety_screening') {
      // Screen guest wellness intake for safety concerns
      const { intakeData } = data;

      const safetyPrompt = `Screen this wellness intake for safety concerns.

INTAKE DATA:
${JSON.stringify(intakeData)}

Identify:
1. Mental health crisis indicators (immediate risk)
2. Medical contraindications for intensive programs
3. Fitness level mismatches with desired activities
4. Unrealistic expectations that could cause harm
5. Need for medical clearance

Return JSON:
{
  "safetyLevel": "green|yellow|red",
  "concerns": [
    {"type": "mental_health", "severity": "high", "description": "..."}
  ],
  "recommendations": [
    "consult physician before intensive detox"
  ],
  "requiredDisclosures": [],
  "suggestedProgramModifications": [],
  "emergencyResourcesNeeded": false,
  "crisisResources": null or ["988 Suicide Hotline", ...]
}`;

      const safety = await generateJson({ system: 'You are a wellness safety screener. Prioritize guest safety. Never provide medical diagnosis.', prompt: safetyPrompt });

      return new Response(JSON.stringify({
        success: true,
        safety,
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'credential_verification') {
      // Check instructor/practitioner credentials
      const { instructorData } = data;

      const credentialPrompt = `Evaluate these practitioner credentials for completeness.

INSTRUCTOR DATA:
${JSON.stringify(instructorData)}

Check:
1. Required certifications for claimed specialties
2. Experience claims plausibility
3. Missing important credentials
4. Red flags in background

Return JSON:
{
  "completenessScore": 0-100,
  "verifiedClaims": [],
  "unverifiedClaims": [],
  "missingCredentials": [
    {"specialty": "yoga", "recommended": "RYT-200 or equivalent"}
  ],
  "redFlags": [],
  "recommendations": []
}`;

      const credentials = await generateJson({ prompt: credentialPrompt });

      return new Response(JSON.stringify({
        success: true,
        credentials,
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'Unknown action' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('AI Safety & Compliance error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
