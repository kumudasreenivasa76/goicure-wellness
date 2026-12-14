import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  MessageCircle, Send, Paperclip, Image, Smile, Phone, 
  Video, MoreVertical, Check, CheckCheck, Clock, Search,
  ArrowLeft, X, Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: Date;
  type: 'text' | 'image' | 'file';
  status: 'sending' | 'sent' | 'delivered' | 'read';
}

interface Conversation {
  id: string;
  retreatName: string;
  retreatImage: string;
  host: {
    id: string;
    name: string;
    avatar: string;
    role: string;
    online: boolean;
    lastSeen?: string;
  };
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: Message[];
}

const mockConversations: Conversation[] = [
  {
    id: '1',
    retreatName: 'Mindful Yoga Retreat',
    retreatImage: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=100',
    host: {
      id: 'host1',
      name: 'Maya Dewi',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      role: 'Lead Facilitator',
      online: true
    },
    lastMessage: 'Looking forward to welcoming you! 🙏',
    lastMessageTime: '2 hours ago',
    unreadCount: 1,
    messages: [
      {
        id: 'm1',
        senderId: 'host1',
        content: "Namaste! I'm so happy you've joined us for the retreat. Is there anything specific you'd like to focus on during your stay?",
        timestamp: new Date(Date.now() - 86400000 * 2),
        type: 'text',
        status: 'read'
      },
      {
        id: 'm2',
        senderId: 'user',
        content: "Hi Maya! I'm really looking forward to it. I'd love to focus on stress relief and maybe try some meditation practices.",
        timestamp: new Date(Date.now() - 86400000),
        type: 'text',
        status: 'read'
      },
      {
        id: 'm3',
        senderId: 'host1',
        content: "That's wonderful! We have some beautiful guided meditations planned. I'll make sure to include you in our sunrise sessions by the rice terraces. 🌅",
        timestamp: new Date(Date.now() - 7200000),
        type: 'text',
        status: 'read'
      },
      {
        id: 'm4',
        senderId: 'host1',
        content: "Looking forward to welcoming you! 🙏",
        timestamp: new Date(Date.now() - 3600000),
        type: 'text',
        status: 'delivered'
      }
    ]
  },
  {
    id: '2',
    retreatName: 'Ayurveda Healing Journey',
    retreatImage: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=100',
    host: {
      id: 'host2',
      name: 'Dr. Arjun Sharma',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
      role: 'Ayurvedic Doctor',
      online: false,
      lastSeen: '3 hours ago'
    },
    lastMessage: 'Please fill out the health questionnaire before arrival',
    lastMessageTime: 'Yesterday',
    unreadCount: 0,
    messages: [
      {
        id: 'm1',
        senderId: 'host2',
        content: "Welcome! I'll be designing a personalized Ayurvedic program for you. Please fill out the health questionnaire before arrival.",
        timestamp: new Date(Date.now() - 86400000),
        type: 'text',
        status: 'read'
      }
    ]
  },
  {
    id: '3',
    retreatName: 'Thermal Springs Healing',
    retreatImage: 'https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?w=100',
    host: {
      id: 'host3',
      name: 'Sigrid Olsen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      role: 'Wellness Director',
      online: true
    },
    lastMessage: 'The Northern Lights have been amazing!',
    lastMessageTime: '3 days ago',
    unreadCount: 0,
    messages: []
  }
];

interface MessengerProps {
  isFullScreen?: boolean;
  onClose?: () => void;
  initialConversationId?: string;
}

export const Messenger = ({ isFullScreen = false, onClose, initialConversationId }: MessengerProps) => {
  const [conversations] = useState<Conversation[]>(mockConversations);
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(
    initialConversationId ? mockConversations.find(c => c.id === initialConversationId) || null : null
  );
  const [message, setMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [localMessages, setLocalMessages] = useState<Message[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeConversation) {
      setLocalMessages(activeConversation.messages);
    }
  }, [activeConversation]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [localMessages]);

  const handleSend = () => {
    if (!message.trim() || !activeConversation) return;

    const newMessage: Message = {
      id: `m${Date.now()}`,
      senderId: 'user',
      content: message.trim(),
      timestamp: new Date(),
      type: 'text',
      status: 'sending'
    };

    setLocalMessages(prev => [...prev, newMessage]);
    setMessage('');

    // Simulate message sent
    setTimeout(() => {
      setLocalMessages(prev => 
        prev.map(m => m.id === newMessage.id ? { ...m, status: 'delivered' as const } : m)
      );
    }, 1000);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const filteredConversations = conversations.filter(c =>
    c.host.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.retreatName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Card className={cn(
      "border-border/50 shadow-sm overflow-hidden",
      isFullScreen && "fixed inset-4 z-50"
    )}>
      <CardHeader className="pb-0 bg-gradient-to-r from-sky-50 to-blue-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-500 flex items-center justify-center shadow-lg shadow-sky-500/20">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-lg font-outfit">Messages</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Chat with your retreat hosts
              </p>
            </div>
          </div>
          {onClose && (
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div className="flex h-[500px]">
          {/* Conversations list */}
          <div className={cn(
            "w-full md:w-80 border-r border-border flex-shrink-0",
            activeConversation && "hidden md:block"
          )}>
            {/* Search */}
            <div className="p-3 border-b border-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            {/* Conversation list */}
            <ScrollArea className="h-[calc(100%-57px)]">
              {filteredConversations.map((conv) => (
                <motion.button
                  key={conv.id}
                  whileHover={{ backgroundColor: 'hsl(var(--muted))' }}
                  onClick={() => setActiveConversation(conv)}
                  className={cn(
                    "w-full flex items-center gap-3 p-3 text-left transition-colors border-b border-border/50",
                    activeConversation?.id === conv.id && "bg-muted"
                  )}
                >
                  <div className="relative">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={conv.host.avatar} />
                      <AvatarFallback>{conv.host.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    {conv.host.online && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-sm truncate">{conv.host.name}</p>
                      <span className="text-xs text-muted-foreground">{conv.lastMessageTime}</span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{conv.retreatName}</p>
                    <p className={cn(
                      "text-sm truncate",
                      conv.unreadCount > 0 ? "font-medium text-foreground" : "text-muted-foreground"
                    )}>
                      {conv.lastMessage}
                    </p>
                  </div>
                  {conv.unreadCount > 0 && (
                    <Badge className="bg-primary text-primary-foreground min-w-5 h-5 flex items-center justify-center">
                      {conv.unreadCount}
                    </Badge>
                  )}
                </motion.button>
              ))}
            </ScrollArea>
          </div>

          {/* Chat area */}
          {activeConversation ? (
            <div className="flex-1 flex flex-col">
              {/* Chat header */}
              <div className="flex items-center gap-3 p-3 border-b border-border bg-white">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="md:hidden"
                  onClick={() => setActiveConversation(null)}
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <Avatar className="h-10 w-10">
                  <AvatarImage src={activeConversation.host.avatar} />
                  <AvatarFallback>{activeConversation.host.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium text-sm">{activeConversation.host.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {activeConversation.host.online ? (
                      <span className="text-emerald-600">Online</span>
                    ) : (
                      `Last seen ${activeConversation.host.lastSeen}`
                    )}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Phone className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Video className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4" ref={scrollRef}>
                <div className="space-y-4">
                  {/* Retreat info */}
                  <div className="text-center py-2">
                    <Badge variant="secondary" className="gap-1">
                      <Sparkles className="w-3 h-3" />
                      {activeConversation.retreatName}
                    </Badge>
                  </div>

                  {localMessages.map((msg, index) => {
                    const isUser = msg.senderId === 'user';
                    const showDate = index === 0 || 
                      formatDate(new Date(localMessages[index - 1].timestamp)) !== formatDate(new Date(msg.timestamp));

                    return (
                      <div key={msg.id}>
                        {showDate && (
                          <div className="text-center my-4">
                            <span className="text-xs text-muted-foreground bg-muted px-3 py-1 rounded-full">
                              {formatDate(new Date(msg.timestamp))}
                            </span>
                          </div>
                        )}
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={cn("flex gap-2", isUser && "justify-end")}
                        >
                          {!isUser && (
                            <Avatar className="h-8 w-8 flex-shrink-0">
                              <AvatarImage src={activeConversation.host.avatar} />
                              <AvatarFallback>{activeConversation.host.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                          )}
                          <div className={cn(
                            "max-w-[75%] rounded-2xl px-4 py-2",
                            isUser 
                              ? "bg-primary text-primary-foreground rounded-tr-sm" 
                              : "bg-muted rounded-tl-sm"
                          )}>
                            <p className="text-sm">{msg.content}</p>
                            <div className={cn(
                              "flex items-center gap-1 mt-1",
                              isUser ? "justify-end" : ""
                            )}>
                              <span className={cn(
                                "text-[10px]",
                                isUser ? "text-primary-foreground/70" : "text-muted-foreground"
                              )}>
                                {formatTime(new Date(msg.timestamp))}
                              </span>
                              {isUser && (
                                msg.status === 'sending' ? (
                                  <Clock className="w-3 h-3 text-primary-foreground/70" />
                                ) : msg.status === 'read' ? (
                                  <CheckCheck className="w-3 h-3 text-sky-300" />
                                ) : (
                                  <Check className="w-3 h-3 text-primary-foreground/70" />
                                )
                              )}
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>

              {/* Message input */}
              <div className="p-3 border-t border-border bg-white">
                <form 
                  onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                  className="flex items-center gap-2"
                >
                  <Button type="button" variant="ghost" size="icon" className="h-9 w-9 flex-shrink-0">
                    <Paperclip className="w-5 h-5" />
                  </Button>
                  <Button type="button" variant="ghost" size="icon" className="h-9 w-9 flex-shrink-0">
                    <Image className="w-5 h-5" />
                  </Button>
                  <Input 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1"
                  />
                  <Button type="button" variant="ghost" size="icon" className="h-9 w-9 flex-shrink-0">
                    <Smile className="w-5 h-5" />
                  </Button>
                  <Button 
                    type="submit" 
                    size="icon" 
                    className="h-9 w-9 flex-shrink-0"
                    disabled={!message.trim()}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
              </div>
            </div>
          ) : (
            <div className="flex-1 hidden md:flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <MessageCircle className="w-16 h-16 mx-auto mb-4 text-muted-foreground/30" />
                <p className="font-medium">Select a conversation</p>
                <p className="text-sm">Choose a host to start chatting</p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
