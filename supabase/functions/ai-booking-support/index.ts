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
    const { action, bookingId, retreatId, question, context } = await req.json();
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    console.log(`AI Booking Support: ${action}`);

    if (action === 'answer_faq') {
      // Get retreat policies and details
      let retreatData = context?.retreat;
      if (!retreatData && retreatId) {
        const { data } = await supabase
          .from('retreats')
          .select('*')
          .eq('id', retreatId)
          .single();
        retreatData = data;
      }

      const faqPrompt = `Answer this guest question about the retreat booking/policies.

QUESTION: "${question}"

RETREAT DATA:
${JSON.stringify(retreatData)}

Guidelines:
- Be helpful and accurate
- Reference specific policies when applicable
- If unsure, say you'll connect them with the retreat host
- Provide clear, actionable answers
- Be warm but professional

Return JSON:
{
  "answer": "the answer",
  "confidence": 0.0-1.0,
  "relatedTopics": ["cancellation", "payment"],
  "suggestHumanSupport": false,
  "policyReference": null or "specific policy quoted"
}`;

      const faqAnswer = await generateJson({ system: 'You are a helpful booking support assistant for wellness retreats.', prompt: faqPrompt });

      return new Response(JSON.stringify({
        success: true,
        ...faqAnswer,
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'generate_confirmation') {
      // Get booking details
      const { data: booking } = await supabase
        .from('bookings')
        .select(`
          *,
          retreat:retreats(title, location_city, location_country, check_in_time, check_out_time, house_rules),
          session:retreat_sessions(start_date, end_date)
        `)
        .eq('id', bookingId)
        .single();

      if (!booking) {
        return new Response(JSON.stringify({ error: 'Booking not found' }), {
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const confirmationPrompt = `Generate a comprehensive booking confirmation message.

BOOKING DATA:
${JSON.stringify(booking)}

Include:
1. Warm greeting and confirmation
2. Key dates and times
3. Location and directions overview
4. What to bring/pack
5. Pre-arrival checklist
6. Important policies reminder
7. Contact info for questions
8. Travel document reminders if international

Return JSON:
{
  "subject": "email subject line",
  "greeting": "personalized greeting",
  "confirmationSummary": "main booking details",
  "itinerary": {
    "checkIn": "date and time details",
    "checkOut": "date and time details"
  },
  "packingList": ["item1", "item2"],
  "preArrivalChecklist": ["task1", "task2"],
  "importantNotes": ["note1"],
  "contactInfo": "how to reach the retreat"
}`;

      const confirmation = await generateJson({ prompt: confirmationPrompt });

      return new Response(JSON.stringify({
        success: true,
        confirmation,
        booking,
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'triage_support') {
      // Determine priority and category of support request
      const { message, userHistory } = context;

      const triagePrompt = `Triage this customer support request for a wellness retreat booking platform.

MESSAGE: "${message}"

USER HISTORY: ${JSON.stringify(userHistory)}

Determine:
1. Priority (urgent/high/normal/low)
2. Category (booking_change/cancellation/payment/complaint/question/technical)
3. Sentiment (positive/neutral/negative/distressed)
4. Suggested response approach
5. Whether human escalation is needed

Return JSON:
{
  "priority": "normal",
  "category": "question",
  "sentiment": "neutral",
  "suggestedResponse": "brief suggested response",
  "escalateToHuman": false,
  "escalationReason": null,
  "autoResolvable": true,
  "estimatedResolutionTime": "5 minutes"
}`;

      const triage = await generateJson({ prompt: triagePrompt });

      return new Response(JSON.stringify({
        success: true,
        triage,
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'reschedule_assistant') {
      // Help with date changes
      const { currentBooking, preferredDates } = context;

      // Get available sessions
      const { data: sessions } = await supabase
        .from('retreat_sessions')
        .select('*')
        .eq('retreat_id', currentBooking.retreat_id)
        .eq('status', 'available')
        .gt('start_date', new Date().toISOString())
        .order('start_date');

      const reschedulePrompt = `Help this guest reschedule their retreat booking.

CURRENT BOOKING:
${JSON.stringify(currentBooking)}

PREFERRED NEW DATES: ${preferredDates || 'flexible'}

AVAILABLE SESSIONS:
${JSON.stringify(sessions)}

Return JSON:
{
  "canReschedule": true/false,
  "bestMatchSession": {...session data} or null,
  "alternatives": [{...session data}],
  "priceDifference": 0,
  "rescheduleNote": "explanation or guidance",
  "policyNote": "any policy implications"
}`;

      const reschedule = await generateJson({ prompt: reschedulePrompt });

      return new Response(JSON.stringify({
        success: true,
        reschedule,
        availableSessions: sessions,
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'Unknown action' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('AI Booking Support error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
