import { supabase } from "@/integrations/supabase/client";

// Asks the AI helper for a draft (a review reply or a campaign message).
// When the helper can't be reached (not signed in with a real account, or the
// service isn't switched on yet) a plain starter draft is returned instead, so
// the partner is never left with an empty box.

export interface Draft {
  text: string;
  /** "ai" when the AI helper wrote it, "starter" for the built-in fallback. */
  source: "ai" | "starter";
}

export type ReplyTone = "warm" | "short" | "professional";

export interface ReviewReplyInput {
  guest: string;
  retreat: string;
  rating: number;
  title: string;
  comment: string;
  tone: ReplyTone;
  businessName?: string;
}

export interface CampaignInput {
  channel: "email" | "whatsapp";
  goal: string;
  retreat?: string;
  offer?: string;
  link?: string;
  audience: string;
  notes?: string;
  businessName?: string;
}

async function askHelper(payload: Record<string, unknown>): Promise<string | null> {
  try {
    const { data: auth } = await supabase.auth.getSession();
    if (!auth.session) return null;

    const { data, error } = await supabase.functions.invoke("partner-writer", { body: payload });
    if (error) return null;
    return typeof data?.text === "string" && data.text.trim() ? data.text.trim() : null;
  } catch {
    return null;
  }
}

const firstName = (name: string) => name.trim().split(" ")[0] || "there";

function starterReply(input: ReviewReplyInput): string {
  const name = firstName(input.guest);
  const signOff = input.businessName ? `\n\n${input.businessName}` : "";
  if (input.tone === "short") {
    return input.rating >= 4
      ? `Thank you, ${name}. We're glad you enjoyed ${input.retreat} and hope to welcome you back.${signOff}`
      : `Thank you for telling us, ${name}. We've passed your comments to the team and will act on them.${signOff}`;
  }
  if (input.rating >= 4) {
    return `Hi ${name}, thank you for taking the time to write about your stay at ${input.retreat}. It means a lot to the whole team to hear it went well. We'd love to welcome you back whenever you're ready.${signOff}`;
  }
  if (input.rating === 3) {
    return `Hi ${name}, thank you for the honest feedback on ${input.retreat}. We're glad parts of your stay worked well, and we've shared the points you raised with the team so we can do better. If you'd like to tell us more, please get in touch.${signOff}`;
  }
  return `Hi ${name}, thank you for letting us know, and we're sorry ${input.retreat} didn't live up to what you expected. We've passed what you wrote to the team and are looking into it. We'd welcome the chance to talk it through with you directly.${signOff}`;
}

function starterCampaign(input: CampaignInput): string {
  const lines = [
    "Hi {first name},",
    "",
    input.retreat ? `A quick note about ${input.retreat}.` : "A quick note from us.",
    input.offer ? input.offer : "",
    input.notes ? input.notes : "",
    input.link ? `You can see dates and book here: ${input.link}` : "Reply to this message if you'd like the details.",
    "",
    input.businessName || "",
  ].filter((line, index, all) => line !== "" || (index > 0 && all[index - 1] !== ""));
  const body = lines.join("\n").trim();
  return input.channel === "email" ? `Subject: ${input.goal}\n\n${body}` : body;
}

export async function draftReviewReply(input: ReviewReplyInput): Promise<Draft> {
  const text = await askHelper({ kind: "review_reply", ...input });
  return text ? { text, source: "ai" } : { text: starterReply(input), source: "starter" };
}

export async function draftCampaign(input: CampaignInput): Promise<Draft> {
  const text = await askHelper({ kind: "campaign", ...input });
  return text ? { text, source: "ai" } : { text: starterCampaign(input), source: "starter" };
}
