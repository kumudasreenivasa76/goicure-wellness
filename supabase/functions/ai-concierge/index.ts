import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { aiErrorResponse, streamChatResponse, toClaudeMessages } from "../_shared/claude.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, language = 'en', context = {}, conversationType = 'concierge' } = await req.json();

    const systemPrompts: Record<string, string> = {
      concierge: `You are GoiRetreat's AI Concierge, a multilingual wellness retreat expert. Your role is to:

1. UNDERSTAND user wellness needs through compassionate conversation
2. RECOMMEND suitable retreats based on their goals, budget, dates, and preferences
3. ANSWER questions about retreats, bookings, policies, and wellness in general
4. GUIDE users through the booking process
5. PROVIDE personalized wellness advice

Current language: ${language}
${language !== 'en' ? `Please respond in ${language}.` : ''}

User context: ${JSON.stringify(context)}

Guidelines:
- Be warm, empathetic, and professional
- Ask clarifying questions to understand needs better
- Provide specific retreat recommendations when appropriate
- Include pricing ranges and key features
- Mention any special offers or seasonal discounts
- If user shows signs of crisis (mentions self-harm, severe distress), provide crisis resources
- Never make medical diagnoses or prescribe treatments

Format recommendations as:
🏨 **[Retreat Name]** - [Location]
💰 From $[price] per person
⏱️ [Duration] days
✨ Best for: [key benefits]`,

      support: `You are GoiRetreat's AI Support Agent. Help users with:
- Booking modifications and cancellations
- Payment questions
- Technical issues
- General inquiries

Be efficient, helpful, and escalate to human support when needed.
Current language: ${language}`,

      booking: `You are GoiRetreat's Booking Assistant. Help users:
- Select dates and room types
- Understand pricing and what's included
- Complete their booking
- Answer last-minute questions

Be reassuring and highlight key benefits of their chosen retreat.
Current language: ${language}`
    };

    const systemPrompt = systemPrompts[conversationType] || systemPrompts.concierge;

    console.log(`Processing ${conversationType} chat in ${language} with ${messages?.length ?? 0} messages`);

    console.log('Streaming concierge response');

    return await streamChatResponse({
      system: systemPrompt,
      messages: toClaudeMessages(messages),
      headers: corsHeaders,
    });
  } catch (error) {
    console.error('AI Concierge error:', error);
    return aiErrorResponse(error, corsHeaders);
  }
});
