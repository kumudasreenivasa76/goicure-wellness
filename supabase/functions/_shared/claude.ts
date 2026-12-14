// Shared Claude API helper for all AI edge functions.
//
// Secrets (set with `supabase secrets set`):
//   ANTHROPIC_API_KEY  required
//   CLAUDE_MODEL       optional, defaults to claude-opus-5-5
import Anthropic from "npm:@anthropic-ai/sdk@^1.20.0";

type Effort = "low" | "medium" | "high" | "xhigh" | "max";

const MODEL = Deno.env.get("CLAUDE_MODEL") ?? "claude-opus-5-5";

// If Claude declines a request on safety grounds, the API re-runs it on a
// fallback model inside the same call. Only these models accept the parameter.
const FALLBACK_BETA = "server-side-fallback-2026-07-01";
const MODELS_WITH_FALLBACKS = new Set([
  "claude-opus-5-5",
  "claude-opus-5",
  "claude-sonnet-5-5",
  "claude-fable-5-2",
  "claude-fable-5-1",
]);

const JSON_INSTRUCTION =
  "Respond with a single valid JSON value only. No markdown code fences, no commentary before or after it.";

const REFUSAL_MESSAGE = "I'm sorry, I can't help with that request.";

export class AIRefusalError extends Error {
  constructor() {
    super("The AI declined to answer this request.");
    this.name = "AIRefusalError";
  }
}

let client: Anthropic | undefined;

function getClient(): Anthropic {
  const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
  if (!apiKey) {
    throw new Error("ANTHROPIC_API_KEY is not configured");
  }
  client ??= new Anthropic({ apiKey });
  return client;
}

function baseParams(system: string | undefined, effort: Effort) {
  return {
    model: MODEL,
    ...(system ? { system } : {}),
    output_config: { effort },
    ...(MODELS_WITH_FALLBACKS.has(MODEL)
      ? { betas: [FALLBACK_BETA], fallbacks: "default" as const }
      : {}),
  };
}

export interface GenerateOptions {
  system?: string;
  /** A single user prompt. Use `messages` instead for a multi-turn history. */
  prompt?: string;
  messages?: Anthropic.Beta.BetaMessageParam[];
  /** Ask for JSON-only output. */
  json?: boolean;
  effort?: Effort;
}

/** One-shot completion. Returns the response text. */
export async function generateText(options: GenerateOptions): Promise<string> {
  const { prompt, json = false, effort = "medium" } = options;
  const messages = options.messages ??
    [{ role: "user" as const, content: prompt ?? "" }];
  const system = json
    ? [options.system, JSON_INSTRUCTION].filter(Boolean).join("\n\n")
    : options.system;

  const message = await getClient().beta.messages.create({
    ...baseParams(system, effort),
    max_tokens: 16000,
    messages,
  });

  if (message.stop_reason === "refusal") {
    throw new AIRefusalError();
  }

  let text = "";
  for (const block of message.content) {
    if (block.type === "text") text += block.text;
  }
  return text;
}

/** One-shot completion parsed as JSON. Returns `fallback` if the text is not valid JSON. */
export async function generateJson<T = any>(
  options: Omit<GenerateOptions, "json">,
  fallback: T = {} as T,
): Promise<T> {
  const text = await generateText({ ...options, json: true });
  return parseJson<T>(text, fallback);
}

/** Parses model output as JSON, tolerating code fences or stray text around it. */
export function parseJson<T = any>(text: string, fallback: T = {} as T): T {
  const cleaned = text.replace(/```(?:json)?/gi, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    // Fall through and try the outermost {...} or [...] span.
  }
  const start = cleaned.search(/[{[]/);
  const end = Math.max(cleaned.lastIndexOf("}"), cleaned.lastIndexOf("]"));
  if (start !== -1 && end > start) {
    try {
      return JSON.parse(cleaned.slice(start, end + 1));
    } catch {
      // Not JSON after all.
    }
  }
  console.error("Could not parse AI response as JSON:", text.slice(0, 500));
  return fallback;
}

/**
 * Turns the chat history sent by the browser into Claude messages.
 * Keeps only user/assistant text turns: a system prompt sent by the client is
 * ignored (the server owns the system prompt), and the UI's opening assistant
 * greeting is dropped because a conversation must start with a user turn.
 */
export function toClaudeMessages(raw: unknown): Anthropic.Beta.BetaMessageParam[] {
  const messages: Anthropic.Beta.BetaMessageParam[] = [];
  if (Array.isArray(raw)) {
    for (const item of raw) {
      const role = item?.role;
      const content = item?.content;
      if (role !== "user" && role !== "assistant") continue;
      if (typeof content !== "string" || !content.trim()) continue;
      if (messages.length === 0 && role === "assistant") continue;
      messages.push({ role, content });
    }
  }
  if (messages.length === 0) {
    throw new Error("No user message provided");
  }
  return messages;
}

/**
 * Streams a chat reply as Server-Sent Events.
 *
 * The frontend chat components read `data: {"choices":[{"delta":{"content":"..."}}]}`
 * lines ending with `data: [DONE]`, so Claude's text deltas are emitted in that shape.
 *
 * Rejects (before any bytes are sent) if the request fails up front, e.g. a bad
 * API key or a rate limit, so callers can still return a proper error status.
 */
export async function streamChatResponse(options: {
  system?: string;
  messages: Anthropic.Beta.BetaMessageParam[];
  headers?: Record<string, string>;
  effort?: Effort;
}): Promise<Response> {
  const stream = getClient().beta.messages.stream({
    ...baseParams(options.system, options.effort ?? "low"),
    max_tokens: 64000,
    messages: options.messages,
  });

  const events = stream[Symbol.asyncIterator]();
  let next = await events.next();

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const sendText = (content: string) => {
        const chunk = JSON.stringify({ choices: [{ delta: { content } }] });
        controller.enqueue(encoder.encode(`data: ${chunk}\n\n`));
      };
      try {
        while (!next.done) {
          const event = next.value;
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            sendText(event.delta.text);
          }
          next = await events.next();
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") {
          sendText(REFUSAL_MESSAGE);
        }
      } catch (error) {
        console.error("Claude stream error:", error);
        sendText("\n\nSorry, something went wrong while generating this reply. Please try again.");
      } finally {
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(body, {
    headers: {
      ...options.headers,
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
    },
  });
}

/** Maps an error from a Claude call to an HTTP error response. */
export function aiErrorResponse(error: unknown, headers: Record<string, string>): Response {
  let status = 500;
  let message = error instanceof Error ? error.message : "Unknown error";

  if (error instanceof Anthropic.RateLimitError) {
    status = 429;
    message = "Rate limits exceeded, please try again later.";
  } else if (
    error instanceof Anthropic.AuthenticationError ||
    error instanceof Anthropic.PermissionDeniedError
  ) {
    message = "AI service is not configured correctly.";
  } else if (error instanceof Anthropic.APIError) {
    status = 502;
    message = "AI service error";
  } else if (error instanceof AIRefusalError) {
    status = 422;
  }

  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { ...headers, "Content-Type": "application/json" },
  });
}
