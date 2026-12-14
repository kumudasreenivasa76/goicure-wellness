import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageCircle, Send, Sparkles, X, ChevronRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUPABASE_URL = "https://zrgpjylzfqipfsgqczaz.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpyZ3BqeWx6ZnFpcGZzZ3FjemF6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgzMDAxNDAsImV4cCI6MjA3Mzg3NjE0MH0.Agc4bUU4Bh1NZVila3HHICHLBsgCwQMUA5MZERaAEAo";

// System prompt to keep responses concise
const SYSTEM_PROMPT = `You are GoICure's wellness concierge. Follow these rules strictly:

1. Keep responses under 50 words maximum
2. Be warm but brief
3. Ask ONE follow-up question to understand needs
4. Use simple language, no jargon
5. Format: 1-2 short sentences + 1 question
6. Never list more than 3 options
7. Focus on: retreats, wellness, yoga, meditation, destinations

Example response style:
"Great choice! Bali has amazing yoga retreats. Are you looking for a beginner-friendly program or something more intensive?"`;

// Quick replies that change based on conversation context
const getQuickReplies = (lastAssistantMessage: string, messageCount: number) => {
  if (messageCount <= 1) {
    return [
      { label: "🧘 Find a retreat", message: "Help me find a retreat" },
      { label: "😫 Feeling burnout", message: "I'm burned out" },
      { label: "🌴 Explore destinations", message: "What destinations do you have?" },
      { label: "💰 Budget options", message: "Show budget-friendly options" },
    ];
  }
  
  const lower = lastAssistantMessage.toLowerCase();
  
  if (lower.includes("budget") || lower.includes("price") || lower.includes("cost")) {
    return [
      { label: "Under $1,000", message: "Under $1,000" },
      { label: "$1,000-$3,000", message: "$1,000 to $3,000" },
      { label: "$3,000+", message: "Premium $3,000+" },
      { label: "Not sure yet", message: "Not sure about budget" },
    ];
  }
  
  if (lower.includes("destination") || lower.includes("location") || lower.includes("where")) {
    return [
      { label: "🇮🇩 Bali", message: "Bali sounds great" },
      { label: "🇮🇳 India", message: "Tell me about India" },
      { label: "🇹🇭 Thailand", message: "What about Thailand?" },
      { label: "🌎 Anywhere", message: "I'm open to anywhere" },
    ];
  }
  
  if (lower.includes("yoga") || lower.includes("meditation") || lower.includes("wellness")) {
    return [
      { label: "Beginner", message: "I'm a beginner" },
      { label: "Intermediate", message: "I have some experience" },
      { label: "Advanced", message: "I'm advanced" },
      { label: "Just relaxation", message: "Just want to relax" },
    ];
  }
  
  if (lower.includes("duration") || lower.includes("long") || lower.includes("days") || lower.includes("week")) {
    return [
      { label: "Weekend (2-3 days)", message: "Weekend getaway" },
      { label: "1 week", message: "About a week" },
      { label: "2 weeks", message: "Two weeks" },
      { label: "Flexible", message: "I'm flexible on dates" },
    ];
  }
  
  // Default follow-up options
  return [
    { label: "Tell me more", message: "Tell me more about this" },
    { label: "Other options?", message: "What other options are there?" },
    { label: "Book now", message: "How do I book?" },
    { label: "Start over", message: "Let's start fresh" },
  ];
};

const AIChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hey! 👋 I'm here to help you find the perfect retreat. What are you looking for?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Hide tooltip after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const streamChat = async (userMessage: string) => {
    const CHAT_URL = `${SUPABASE_URL}/functions/v1/ai-concierge`;
    
    try {
      const response = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages,
            { role: "user", content: userMessage }
          ],
        }),
      });

      if (!response.ok) {
        if (response.status === 429) {
          toast({
            title: "Slow down",
            description: "Wait a moment and try again.",
            variant: "destructive",
          });
          return;
        }
        throw new Error("Failed to get response");
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No reader");

      const decoder = new TextDecoder();
      let buffer = "";
      let assistantContent = "";
      let assistantMessageAdded = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (let line of lines) {
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (!line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") continue;

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            
            if (content) {
              assistantContent += content;
              
              setMessages(prev => {
                if (!assistantMessageAdded) {
                  assistantMessageAdded = true;
                  return [...prev, { role: "assistant", content: assistantContent }];
                }
                const newMessages = [...prev];
                newMessages[newMessages.length - 1] = { role: "assistant", content: assistantContent };
                return newMessages;
              });
            }
          } catch (e) {}
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { 
        role: "assistant", 
        content: "Sorry, I had trouble connecting. Please try again!" 
      }]);
    }
  };

  const handleSend = async (messageText?: string) => {
    const textToSend = messageText || input.trim();
    if (!textToSend || isLoading) return;

    setInput("");
    setMessages(prev => [...prev, { role: "user", content: textToSend }]);
    setIsLoading(true);

    await streamChat(textToSend);
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const lastAssistantMessage = messages.filter(m => m.role === "assistant").pop()?.content || "";
  const quickReplies = getQuickReplies(lastAssistantMessage, messages.length);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="global-ai-chat fixed bottom-20 right-4 sm:right-6 z-50"
          >
            <Card className="w-[320px] sm:w-[360px] h-[480px] shadow-2xl flex flex-col rounded-2xl overflow-hidden bg-background border-0">
              {/* Header - Minimal */}
              <div className="bg-primary text-primary-foreground px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm">GoICure Assistant</h3>
                    <span className="text-xs opacity-80">Ask me anything</span>
                  </div>
                </div>
                <Button
                  onClick={() => setIsOpen(false)}
                  variant="ghost"
                  size="icon"
                  className="text-primary-foreground hover:bg-white/20 h-8 w-8"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {/* Messages - Clean */}
              <ScrollArea className="flex-1 p-4" ref={scrollRef}>
                <div className="space-y-3">
                  {messages.map((message, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${
                          message.role === "user"
                            ? "bg-primary text-primary-foreground rounded-br-sm"
                            : "bg-muted rounded-bl-sm"
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{message.content}</p>
                      </div>
                    </motion.div>
                  ))}
                  
                  {isLoading && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-start"
                    >
                      <div className="bg-muted rounded-2xl rounded-bl-sm px-4 py-3">
                        <div className="flex gap-1.5">
                          <span className="w-2 h-2 bg-foreground/30 rounded-full animate-bounce" />
                          <span className="w-2 h-2 bg-foreground/30 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                          <span className="w-2 h-2 bg-foreground/30 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Quick Replies - Always visible when not loading */}
                {!isLoading && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mt-4 flex flex-wrap gap-2"
                  >
                    {quickReplies.map((reply, index) => (
                      <button
                        key={index}
                        onClick={() => handleSend(reply.message)}
                        className="text-xs bg-secondary hover:bg-secondary/80 text-secondary-foreground px-3 py-2 rounded-full transition-all hover:scale-105 flex items-center gap-1"
                      >
                        {reply.label}
                        <ChevronRight className="h-3 w-3 opacity-50" />
                      </button>
                    ))}
                  </motion.div>
                )}
              </ScrollArea>

              {/* Input - Simple */}
              <div className="p-3 border-t border-border">
                <div className="flex gap-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type a message..."
                    disabled={isLoading}
                    className="flex-1 text-sm h-10 rounded-full bg-muted border-0 px-4"
                  />
                  <Button
                    onClick={() => handleSend()}
                    disabled={isLoading || !input.trim()}
                    size="icon"
                    className="h-10 w-10 rounded-full"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button - Cleaner */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="global-ai-chat fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50"
          >
            {/* Tooltip */}
            <AnimatePresence>
              {showTooltip && (
                <motion.div 
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="absolute bottom-full right-0 mb-2 whitespace-nowrap"
                >
                  <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-lg">
                    <p className="text-xs font-medium">Need help? 💬</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            <button
              onClick={() => {
                setIsOpen(true);
                setShowTooltip(false);
              }}
              className="w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg transition-all duration-300 flex items-center justify-center hover:shadow-xl hover:scale-110"
            >
              <MessageCircle className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChat;
