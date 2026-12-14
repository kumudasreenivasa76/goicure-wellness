import { useEffect, useRef, useState } from "react";
import { ArrowUp, Loader2 } from "lucide-react";
import type { MiniSite } from "@/lib/miniSite";

const SUPABASE_URL = "https://zrgpjylzfqipfsgqczaz.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpyZ3BqeWx6ZnFpcGZzZ3FjemF6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgzMDAxNDAsImV4cCI6MjA3Mzg3NjE0MH0.Agc4bUU4Bh1NZVila3HHICHLBsgCwQMUA5MZERaAEAo";

type Message = { role: "user" | "assistant"; content: string; fromPolicy?: boolean };

interface Props {
  site: MiniSite;
}

/**
 * Chat box on a partner's mini site. Tapping a policy chip answers straight
 * from the partner's own policy text. Typed questions go to the AI helper,
 * which is given the same page content to answer from.
 */
export function MiniSiteAssistant({ site }: Props) {
  const greeting = site.assistantGreeting || "Hello! Ask me anything about the retreat or our policies.";
  const [messages, setMessages] = useState<Message[]>([{ role: "assistant", content: greeting }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const policies = site.policies.filter((p) => p.title.trim() && p.text.trim());

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const showPolicy = (id: string) => {
    const policy = policies.find((p) => p.id === id);
    if (!policy || busy) return;
    setMessages((prev) => [
      ...prev,
      { role: "user", content: `What is your ${policy.title.toLowerCase()} policy?` },
      { role: "assistant", content: policy.text, fromPolicy: true },
    ]);
  };

  const fallbackReply = () => {
    const contact = [site.contactEmail && `email ${site.contactEmail}`, site.whatsapp && `WhatsApp ${site.whatsapp}`]
      .filter(Boolean)
      .join(" or ");
    return `Sorry, I can't answer typed questions right now.${
      policies.length ? " You can tap a policy above to read it." : ""
    }${contact ? ` For anything else, reach us by ${contact}.` : ""}`;
  };

  const send = async () => {
    const question = input.trim();
    if (!question || busy) return;

    const history: Message[] = [...messages, { role: "user", content: question }];
    setMessages(history);
    setInput("");
    setBusy(true);

    let reply = "";
    const render = () =>
      setMessages([...history, { role: "assistant", content: reply }]);

    try {
      const response = await fetch(`${SUPABASE_URL}/functions/v1/mini-site-assistant`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          apikey: SUPABASE_ANON_KEY,
        },
        body: JSON.stringify({
          site: {
            name: site.name,
            tagline: site.tagline,
            about: site.about,
            location: site.location,
            bookingUrl: site.bookingUrl,
            contactEmail: site.contactEmail,
            whatsapp: site.whatsapp,
            assistantName: site.assistantName,
            assistantTone: site.assistantTone,
            assistantFacts: site.assistantFacts,
            links: site.links,
            policies: site.policies,
          },
          messages: history.map(({ role, content }) => ({ role, content })),
        }),
      });

      if (!response.ok || !response.body) throw new Error(`Assistant returned ${response.status}`);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const rawLine of lines) {
          const line = rawLine.replace(/\r$/, "");
          if (!line.startsWith("data: ")) continue;
          const payload = line.slice(6).trim();
          if (payload === "[DONE]") continue;
          try {
            const content = JSON.parse(payload).choices?.[0]?.delta?.content;
            if (content) {
              reply += content;
              render();
            }
          } catch {
            // Ignore a partial line; the rest arrives in the next chunk.
          }
        }
      }

      if (!reply) throw new Error("Empty reply");
    } catch (error) {
      console.error("Mini site assistant:", error);
      reply = reply ? `${reply}\n\n(The answer was cut off. Please ask again.)` : fallbackReply();
      render();
    } finally {
      setBusy(false);
    }
  };

  const assistantName = site.assistantName || "Assistant";

  return (
    <section className="rounded-[24px] border border-neutral-200 bg-white overflow-hidden" aria-label={`Ask ${assistantName}`}>
      <header className="flex items-center gap-3 px-5 py-4 border-b border-neutral-200">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--ms,#174D3A)] font-outfit text-base font-semibold text-white">
          {assistantName.charAt(0).toUpperCase()}
        </span>
        <div className="text-left">
          <p className="font-outfit text-[17px] font-semibold leading-tight text-[#0F2F25]">Ask {assistantName}</p>
          <p className="text-xs text-neutral-500">AI helper for {site.name || "this retreat"}. Answers come from this page.</p>
        </div>
      </header>

      <div ref={scrollRef} className="max-h-80 min-h-[140px] overflow-y-auto px-5 py-4 space-y-3" aria-live="polite">
        {messages.map((message, i) => (
          <div key={i} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
            <p
              className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-left text-sm leading-relaxed ${
                message.role === "user"
                  ? "rounded-br-md bg-[var(--ms,#174D3A)] text-white"
                  : "rounded-bl-md bg-neutral-100 text-neutral-800"
              }`}
            >
              {message.content}
            </p>
          </div>
        ))}
        {busy && messages[messages.length - 1]?.role === "user" && (
          <div className="flex justify-start">
            <span className="rounded-2xl rounded-bl-md bg-neutral-100 px-4 py-3">
              <Loader2 className="h-4 w-4 animate-spin text-neutral-500" />
            </span>
          </div>
        )}
      </div>

      {policies.length > 0 && (
        <div className="flex gap-2 overflow-x-auto px-5 pb-3">
          {policies.map((policy) => (
            <button
              key={policy.id}
              type="button"
              onClick={() => showPolicy(policy.id)}
              disabled={busy}
              className="shrink-0 rounded-full border border-neutral-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-700 hover:border-[var(--ms,#174D3A)] hover:text-[var(--ms,#174D3A)] transition-colors disabled:opacity-50"
            >
              {policy.title}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
        className="flex items-center gap-2 border-t border-neutral-200 px-3 py-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={500}
          placeholder="Type your question"
          aria-label="Your question"
          className="h-11 flex-1 rounded-xl border border-neutral-300 bg-white px-4 text-[15px] text-neutral-900 placeholder:text-neutral-400 focus:border-[var(--ms,#174D3A)] focus:outline-none focus:ring-1 focus:ring-[var(--ms,#174D3A)]"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          aria-label="Send"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--ms,#174D3A)] text-white hover:brightness-90 transition-colors disabled:opacity-40"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      </form>
      <p className="px-5 pb-4 text-[11px] leading-snug text-neutral-400">
        AI answers can be wrong. The written policies on this page are the ones that apply.
      </p>
    </section>
  );
}
