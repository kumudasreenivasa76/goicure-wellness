import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Search, Send, Wand2, Paperclip, Star, Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface Message {
  id: string;
  sender: string;
  senderType: 'guest' | 'partner' | 'coordinator';
  preview: string;
  time: string;
  unread: boolean;
  priority: 'normal' | 'urgent';
}

const guestMessages: Message[] = [
  { id: '1', sender: 'Sarah Mitchell', senderType: 'guest', preview: 'I\'m feeling nervous about the flight...', time: '10 min ago', unread: true, priority: 'urgent' },
  { id: '2', sender: 'Anna Rodriguez', senderType: 'guest', preview: 'My flight has been delayed again', time: '30 min ago', unread: true, priority: 'urgent' },
  { id: '3', sender: 'Michael Chen', senderType: 'guest', preview: 'The retreat is amazing so far!', time: '2 hours ago', unread: false, priority: 'normal' },
  { id: '4', sender: 'Emma Wilson', senderType: 'guest', preview: 'Quick question about packing', time: '5 hours ago', unread: false, priority: 'normal' },
];

const partnerMessages: Message[] = [
  { id: '1', sender: 'Bali Wellness Sanctuary', senderType: 'partner', preview: 'We have a new certification to upload', time: '1 hour ago', unread: true, priority: 'normal' },
  { id: '2', sender: 'Kerala Ayurveda Center', senderType: 'partner', preview: 'Requesting help with listing optimization', time: '3 hours ago', unread: true, priority: 'normal' },
  { id: '3', sender: 'Swiss Mountain Retreat', senderType: 'partner', preview: 'Payment inquiry for last month', time: '1 day ago', unread: false, priority: 'normal' },
];

interface CoordinatorMessagesProps {
  type: 'guest' | 'partner';
}

export function CoordinatorMessages({ type }: CoordinatorMessagesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [replyText, setReplyText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const messages = type === 'guest' ? guestMessages : partnerMessages;
  const filteredMessages = messages.filter(m => 
    m.sender.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAIReply = () => {
    setIsGenerating(true);
    setTimeout(() => {
      if (type === 'guest') {
        setReplyText(`Hi ${selectedMessage?.sender.split(' ')[0]} 🌷

Thank you for reaching out. I completely understand how you're feeling, and I want you to know that you're not alone in this.

Here's what I'd suggest:
• Take a few deep breaths - you've got this
• Our team will be there to greet you
• Feel free to call me anytime if you need reassurance

Would you like to schedule a quick call before your departure?

With warmth,
Your Care Team`);
      } else {
        setReplyText(`Hello,

Thank you for reaching out. I'd be happy to help you with this.

I'll review your request and get back to you with a detailed response within 24 hours. In the meantime, please let me know if you have any other questions.

Best regards,
Partner Success Team`);
      }
      setIsGenerating(false);
      toast.success('AI reply generated!');
    }, 1500);
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6 h-[calc(100vh-200px)] min-h-96">
      {/* Message List */}
      <Card className="border-border/50 lg:col-span-1 flex flex-col">
        <div className="p-4 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search messages..." 
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <div className="flex-1 overflow-auto">
          {filteredMessages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={cn(
                "p-4 border-b cursor-pointer hover:bg-muted/50 transition-colors",
                selectedMessage?.id === message.id && "bg-muted",
                message.unread && "bg-primary/5"
              )}
              onClick={() => setSelectedMessage(message)}
            >
              <div className="flex items-start gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback>{message.sender.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={cn("text-sm font-medium truncate", message.unread && "font-semibold")}>
                      {message.sender}
                    </span>
                    {message.priority === 'urgent' && (
                      <Badge variant="destructive" className="text-[10px]">Urgent</Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{message.preview}</p>
                  <span className="text-[10px] text-muted-foreground">{message.time}</span>
                </div>
                {message.unread && (
                  <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Message Detail */}
      <Card className="border-border/50 lg:col-span-2 flex flex-col">
        {selectedMessage ? (
          <>
            <div className="p-4 border-b flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback>{selectedMessage.sender.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-medium">{selectedMessage.sender}</h3>
                  <p className="text-xs text-muted-foreground">{selectedMessage.time}</p>
                </div>
              </div>
              {selectedMessage.priority === 'urgent' && (
                <Badge variant="destructive">Urgent</Badge>
              )}
            </div>

            <div className="flex-1 p-4 overflow-auto">
              <div className="bg-muted/50 rounded-lg p-4 max-w-lg">
                <p className="text-sm">{selectedMessage.preview}</p>
              </div>
            </div>

            <div className="p-4 border-t space-y-3">
              <Textarea
                placeholder="Type your reply..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="min-h-24"
              />
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2" onClick={handleAIReply} disabled={isGenerating}>
                    <Wand2 className={cn("h-4 w-4", isGenerating && "animate-spin")} />
                    AI {type === 'guest' ? 'Empathy' : 'Professional'} Reply
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                </div>
                <Button className="gap-2" onClick={() => toast.success('Message sent!')}>
                  <Send className="h-4 w-4" />
                  Send
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-muted-foreground">
            Select a conversation to view
          </div>
        )}
      </Card>
    </div>
  );
}
