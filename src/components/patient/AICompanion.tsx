import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sparkles, Send, Heart, Sun, Moon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const mockResponses: Record<string, string> = {
  'yoga': "Tomorrow's yoga session is at 6:30 AM on the main deck, welcoming the sunrise. 🌅 Bring your mat and an open heart. Would you like me to set a reminder?",
  'almond': "Yes, we have almond milk available! 🥛 You can request it at the breakfast buffet or ask our kitchen staff. They're very accommodating with dietary preferences.",
  'ceremony': "For the closing ceremony, we suggest comfortable, flowing clothes in white or light colors. It's a sacred space, so shoulders and knees covered is appreciated. 🙏",
  'jet lag': "Jet lag is completely normal! Here are some gentle tips:\n\n🌙 Get sunlight exposure in the morning\n💧 Stay well hydrated\n🧘 Try gentle stretching before bed\n🍵 Avoid caffeine after 2pm\n\nWould you like a guided relaxation exercise?",
  'emotional': "What you're feeling is completely normal and actually a sign of deep healing. 💚 Retreats often unlock stored emotions. This is safe, this is healing.\n\nWould you like to:\n• Talk to our wellness counselor\n• Try a grounding exercise\n• Simply rest and integrate",
  'default': "I'm here to support you on your journey. 🌿 How can I help you feel more comfortable today?"
};

const findResponse = (query: string): string => {
  const q = query.toLowerCase();
  if (q.includes('yoga') || q.includes('time')) return mockResponses.yoga;
  if (q.includes('almond') || q.includes('milk')) return mockResponses.almond;
  if (q.includes('wear') || q.includes('ceremony') || q.includes('clothes')) return mockResponses.ceremony;
  if (q.includes('jet lag') || q.includes('tired') || q.includes('sleep')) return mockResponses['jet lag'];
  if (q.includes('emotional') || q.includes('crying') || q.includes('sad') || q.includes('feel')) return mockResponses.emotional;
  return mockResponses.default;
};

const suggestedQuestions = [
  "What time is yoga tomorrow?",
  "Is almond milk available?",
  "What should I wear to ceremony?",
];

interface AICompanionProps {
  isExpanded?: boolean;
  onToggle?: () => void;
}

export const AICompanion = ({ isExpanded = false, onToggle }: AICompanionProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! 🌸 I'm your wellness companion. I'm here to answer questions, offer guidance, and support you throughout your retreat journey. How can I help you today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));

    const aiResponse: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: findResponse(content),
      timestamp: new Date()
    };

    setIsTyping(false);
    setMessages(prev => [...prev, aiResponse]);
  };

  return (
    <Card className="border-border/50 shadow-sm overflow-hidden">
      <CardHeader className="pb-3 bg-gradient-to-r from-primary/5 to-primary/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg shadow-primary/20">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <CardTitle className="text-lg font-outfit">AI Companion</CardTitle>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <p className="text-xs text-muted-foreground">Always here for you</p>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        {/* Messages area */}
        <ScrollArea className="h-64 p-4" ref={scrollRef}>
          <div className="space-y-4">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex gap-2",
                  message.role === 'user' ? "justify-end" : "justify-start"
                )}
              >
                {message.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4 text-primary-foreground" />
                  </div>
                )}
                <div className={cn(
                  "max-w-[80%] rounded-2xl px-4 py-2.5",
                  message.role === 'user' 
                    ? "bg-primary text-primary-foreground rounded-tr-sm" 
                    : "bg-muted rounded-tl-sm"
                )}>
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                  <p className={cn(
                    "text-[10px] mt-1",
                    message.role === 'user' ? "text-primary-foreground/70" : "text-muted-foreground"
                  )}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </motion.div>
            ))}
            
            {/* Typing indicator */}
            <AnimatePresence>
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex gap-2"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div className="bg-muted rounded-2xl rounded-tl-sm px-4 py-3">
                    <div className="flex gap-1">
                      <motion.span
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                        className="w-2 h-2 rounded-full bg-primary"
                      />
                      <motion.span
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                        className="w-2 h-2 rounded-full bg-primary"
                      />
                      <motion.span
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                        className="w-2 h-2 rounded-full bg-primary"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollArea>

        {/* Suggested questions */}
        {messages.length <= 2 && (
          <div className="px-4 pb-3">
            <p className="text-xs text-muted-foreground mb-2">Try asking:</p>
            <div className="flex flex-wrap gap-1.5">
              {suggestedQuestions.map((q) => (
                <Button
                  key={q}
                  variant="outline"
                  size="sm"
                  className="text-xs h-7 rounded-full hover:bg-primary/5 hover:border-primary/30"
                  onClick={() => sendMessage(q)}
                >
                  {q}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Input area */}
        <div className="border-t border-border p-3">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex gap-2"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              className="flex-1 rounded-full"
              disabled={isTyping}
            />
            <Button 
              type="submit" 
              size="icon" 
              className="rounded-full bg-primary hover:bg-primary/90"
              disabled={!input.trim() || isTyping}
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>

        {/* Warmth indicators */}
        <div className="px-4 pb-3 flex items-center justify-center gap-4 text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <Heart className="w-3 h-3 text-primary" /> Compassionate
          </span>
          <span className="flex items-center gap-1">
            <Sun className="w-3 h-3 text-primary" /> Culturally aware
          </span>
          <span className="flex items-center gap-1">
            <Moon className="w-3 h-3 text-primary" /> Safe space
          </span>
        </div>
      </CardContent>
    </Card>
  );
};
