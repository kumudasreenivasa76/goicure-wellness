import { useState } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { DashboardHeader } from "@/components/partner/DashboardHeader";
import { PartnerAuthGuard } from "@/components/partner/PartnerAuthGuard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, Search, Send, Paperclip, MoreVertical, Phone, Video, Star, Clock, CheckCheck, Check } from "lucide-react";

// Import real images
import testimonialSarah from "@/assets/testimonial-sarah.jpg";
import testimonialMichael from "@/assets/testimonial-michael.jpg";
import testimonialEmma from "@/assets/testimonial-emma.jpg";
import testimonialDavid from "@/assets/testimonial-david.jpg";

const conversations = [
  {
    id: 1,
    guest: 'Sarah Johnson',
    avatar: testimonialSarah,
    retreat: 'Bali Yoga Retreat',
    lastMessage: 'Thank you for the quick response! I\'ll proceed with the booking.',
    time: '2 min ago',
    unread: 2,
    online: true,
    messages: [
      { id: 1, from: 'guest', text: 'Hi! I\'m interested in your Bali retreat. Do you have availability for March 15-22?', time: '10:30 AM' },
      { id: 2, from: 'host', text: 'Hello Sarah! Yes, we do have availability for those dates. Would you like me to send you more details about the program?', time: '10:45 AM' },
      { id: 3, from: 'guest', text: 'Yes please! Also, are meals included?', time: '10:48 AM' },
      { id: 4, from: 'host', text: 'Absolutely! All meals are included - we serve organic, plant-based cuisine. Here\'s a link to our full itinerary and meal plan.', time: '10:52 AM' },
      { id: 5, from: 'guest', text: 'Thank you for the quick response! I\'ll proceed with the booking.', time: '10:55 AM' },
    ]
  },
  {
    id: 2,
    guest: 'Michael Chen',
    avatar: testimonialMichael,
    retreat: 'Ayurvedic Detox',
    lastMessage: 'Can I get a special diet accommodation?',
    time: '1 hour ago',
    unread: 1,
    online: false,
    messages: [
      { id: 1, from: 'guest', text: 'Hello, I have some dietary restrictions. Can I get a special diet accommodation?', time: '9:30 AM' },
    ]
  },
  {
    id: 3,
    guest: 'Emma Williams',
    avatar: testimonialEmma,
    retreat: 'Corporate Wellness',
    lastMessage: 'The team had an amazing experience!',
    time: 'Yesterday',
    unread: 0,
    online: true,
    messages: [
      { id: 1, from: 'guest', text: 'Just wanted to say thank you! The team had an amazing experience!', time: 'Yesterday' },
      { id: 2, from: 'host', text: 'We\'re so glad to hear that! It was wonderful hosting your team. Please don\'t hesitate to reach out if you\'d like to plan another retreat!', time: 'Yesterday' },
    ]
  },
  {
    id: 4,
    guest: 'David Brown',
    avatar: testimonialDavid,
    retreat: 'Meditation Camp',
    lastMessage: 'What time does the airport pickup arrive?',
    time: '2 days ago',
    unread: 0,
    online: false,
    messages: [
      { id: 1, from: 'guest', text: 'What time does the airport pickup arrive?', time: '2 days ago' },
      { id: 2, from: 'host', text: 'The pickup will be at the arrivals hall at 2 PM. Look for a sign with your name!', time: '2 days ago' },
    ]
  },
];

const PartnerMessages = () => {
  const [selectedConvo, setSelectedConvo] = useState(conversations[0]);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConversations = conversations.filter(c => 
    c.guest.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.retreat.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SidebarProvider>
        <div className="min-h-screen flex w-full bg-gradient-to-br from-background via-background to-muted/30">
          <PartnerSidebar />
          
          <div className="flex-1 flex flex-col min-w-0">
            <DashboardHeader 
              title="Messages" 
              subtitle="Communicate with your guests"
            />

            <main className="flex-1 p-6 overflow-hidden">
              <Card className="h-[calc(100vh-180px)] border-border/50">
                <div className="flex h-full">
                  {/* Conversations List */}
                  <div className="w-[350px] border-r flex flex-col">
                    <div className="p-4 border-b">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                          placeholder="Search conversations..." 
                          className="pl-9"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </div>
                    </div>

                    <Tabs defaultValue="all" className="flex-1 flex flex-col">
                      <TabsList className="mx-4 mt-2">
                        <TabsTrigger value="all" className="flex-1">All</TabsTrigger>
                        <TabsTrigger value="unread" className="flex-1">Unread</TabsTrigger>
                        <TabsTrigger value="starred" className="flex-1">Starred</TabsTrigger>
                      </TabsList>

                      <TabsContent value="all" className="m-0 flex-1">
                        <ScrollArea className="h-[calc(100vh-340px)]">
                          <div className="p-2">
                            {filteredConversations.map((convo) => (
                              <div 
                                key={convo.id}
                                onClick={() => setSelectedConvo(convo)}
                                className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                                  selectedConvo.id === convo.id ? 'bg-primary/10' : 'hover:bg-accent'
                                }`}
                              >
                                <div className="relative">
                                  <Avatar className="h-10 w-10">
                                    <AvatarImage src={convo.avatar} />
                                    <AvatarFallback>{convo.guest.charAt(0)}</AvatarFallback>
                                  </Avatar>
                                  {convo.online && (
                                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-background" />
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between">
                                    <p className="font-medium text-sm truncate">{convo.guest}</p>
                                    <span className="text-xs text-muted-foreground">{convo.time}</span>
                                  </div>
                                  <p className="text-xs text-muted-foreground truncate">{convo.retreat}</p>
                                  <p className="text-sm text-muted-foreground truncate mt-1">{convo.lastMessage}</p>
                                </div>
                                {convo.unread > 0 && (
                                  <Badge className="h-5 min-w-[20px] justify-center">{convo.unread}</Badge>
                                )}
                              </div>
                            ))}
                          </div>
                        </ScrollArea>
                      </TabsContent>

                      <TabsContent value="unread" className="m-0 flex-1">
                        <ScrollArea className="h-[calc(100vh-340px)]">
                          <div className="p-2">
                            {filteredConversations.filter(c => c.unread > 0).map((convo) => (
                              <div 
                                key={convo.id}
                                onClick={() => setSelectedConvo(convo)}
                                className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                                  selectedConvo.id === convo.id ? 'bg-primary/10' : 'hover:bg-accent'
                                }`}
                              >
                                <Avatar className="h-10 w-10">
                                  <AvatarImage src={convo.avatar} />
                                  <AvatarFallback>{convo.guest.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 min-w-0">
                                  <p className="font-medium text-sm">{convo.guest}</p>
                                  <p className="text-sm text-muted-foreground truncate">{convo.lastMessage}</p>
                                </div>
                                <Badge>{convo.unread}</Badge>
                              </div>
                            ))}
                          </div>
                        </ScrollArea>
                      </TabsContent>

                      <TabsContent value="starred" className="m-0 p-8 text-center text-muted-foreground flex-1">
                        No starred conversations
                      </TabsContent>
                    </Tabs>
                  </div>

                  {/* Chat Area */}
                  <div className="flex-1 flex flex-col">
                    {/* Chat Header */}
                    <div className="p-4 border-b flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={selectedConvo.avatar} />
                            <AvatarFallback>{selectedConvo.guest.charAt(0)}</AvatarFallback>
                          </Avatar>
                          {selectedConvo.online && (
                            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-background" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{selectedConvo.guest}</p>
                          <p className="text-sm text-muted-foreground">
                            {selectedConvo.online ? 'Online' : 'Offline'} • {selectedConvo.retreat}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon">
                          <Phone className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Video className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Star className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Messages */}
                    <ScrollArea className="flex-1 p-4">
                      <div className="space-y-4">
                        {selectedConvo.messages.map((msg) => (
                          <div 
                            key={msg.id}
                            className={`flex ${msg.from === 'host' ? 'justify-end' : 'justify-start'}`}
                          >
                            <div className={`max-w-[70%] ${msg.from === 'host' ? 'order-2' : ''}`}>
                              <div className={`p-3 rounded-2xl ${
                                msg.from === 'host' 
                                  ? 'bg-primary text-primary-foreground rounded-br-md' 
                                  : 'bg-muted rounded-bl-md'
                              }`}>
                                <p className="text-sm">{msg.text}</p>
                              </div>
                              <div className={`flex items-center gap-1 mt-1 ${msg.from === 'host' ? 'justify-end' : ''}`}>
                                <span className="text-xs text-muted-foreground">{msg.time}</span>
                                {msg.from === 'host' && <CheckCheck className="h-3 w-3 text-blue-500" />}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>

                    {/* Message Input */}
                    <div className="p-4 border-t">
                      <div className="flex items-end gap-2">
                        <Button variant="ghost" size="icon" className="shrink-0">
                          <Paperclip className="h-4 w-4" />
                        </Button>
                        <Textarea 
                          placeholder="Type a message..." 
                          className="min-h-[44px] max-h-32 resize-none"
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          rows={1}
                        />
                        <Button size="icon" className="shrink-0">
                          <Send className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default PartnerMessages;
