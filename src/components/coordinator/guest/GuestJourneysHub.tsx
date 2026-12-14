import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, Filter, MapPin, Calendar, Heart, MessageSquare,
  ChevronRight, Eye, Phone, Mail, AlertTriangle, CheckCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface Guest {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  stage: 'inquiry' | 'booked' | 'preparing' | 'traveling' | 'on-retreat' | 'integration';
  mood: 'calm' | 'anxious' | 'excited' | 'neutral' | 'distressed';
  riskLevel: 'low' | 'medium' | 'high';
  retreat: string;
  location: string;
  arrivalDate: string;
  lastContact: string;
  notes: string;
}

const mockGuests: Guest[] = [
  { id: '1', name: 'Sarah Mitchell', email: 'sarah@email.com', phone: '+1 555-0123', stage: 'traveling', mood: 'anxious', riskLevel: 'medium', retreat: 'Bali Yoga Retreat', location: 'Ubud, Bali', arrivalDate: '2025-01-08', lastContact: '2 hours ago', notes: 'First-time solo traveler, needs reassurance' },
  { id: '2', name: 'Michael Chen', email: 'michael@email.com', phone: '+1 555-0456', stage: 'on-retreat', mood: 'calm', riskLevel: 'low', retreat: 'Kerala Ayurveda', location: 'Kerala, India', arrivalDate: '2025-01-05', lastContact: '1 day ago', notes: 'Day 3 of retreat, positive check-ins' },
  { id: '3', name: 'Emma Wilson', email: 'emma@email.com', phone: '+44 7700-123456', stage: 'preparing', mood: 'excited', riskLevel: 'low', retreat: 'Costa Rica Detox', location: 'Nosara, Costa Rica', arrivalDate: '2025-01-20', lastContact: '3 hours ago', notes: 'All documents ready' },
  { id: '4', name: 'David Park', email: 'david@email.com', phone: '+1 555-0789', stage: 'booked', mood: 'neutral', riskLevel: 'low', retreat: 'Swiss Mountain Wellness', location: 'Zurich, Switzerland', arrivalDate: '2025-02-05', lastContact: '5 days ago', notes: 'Waiting for visa confirmation' },
  { id: '5', name: 'Anna Rodriguez', email: 'anna@email.com', phone: '+34 612-345678', stage: 'traveling', mood: 'distressed', riskLevel: 'high', retreat: 'Iceland Thermal', location: 'Reykjavik, Iceland', arrivalDate: '2025-01-07', lastContact: '30 min ago', notes: 'Flight delayed, feeling overwhelmed' },
];

const stageConfig = {
  inquiry: { label: 'Inquiry', color: 'bg-slate-100 text-slate-700' },
  booked: { label: 'Booked', color: 'bg-blue-100 text-blue-700' },
  preparing: { label: 'Preparing', color: 'bg-amber-100 text-amber-700' },
  traveling: { label: 'Traveling', color: 'bg-purple-100 text-purple-700' },
  'on-retreat': { label: 'On-Retreat', color: 'bg-emerald-100 text-emerald-700' },
  integration: { label: 'Integration', color: 'bg-primary/10 text-primary' },
};

const moodConfig = {
  calm: { label: 'Calm', color: 'border-emerald-300 text-emerald-700' },
  anxious: { label: 'Anxious', color: 'border-amber-300 text-amber-700' },
  excited: { label: 'Excited', color: 'border-blue-300 text-blue-700' },
  neutral: { label: 'Neutral', color: 'border-slate-300 text-slate-600' },
  distressed: { label: 'Distressed', color: 'border-rose-300 text-rose-700' },
};

export function GuestJourneysHub() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedGuest, setSelectedGuest] = useState<Guest | null>(null);

  const filteredGuests = mockGuests.filter(guest => {
    const matchesSearch = guest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          guest.retreat.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'all' || guest.stage === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className="space-y-6">
      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search guests, retreats..." 
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      {/* Stage Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="overflow-x-auto">
          <TabsList className="inline-flex min-w-max">
            <TabsTrigger value="all">All Guests</TabsTrigger>
            <TabsTrigger value="inquiry">Inquiry</TabsTrigger>
            <TabsTrigger value="booked">Booked</TabsTrigger>
            <TabsTrigger value="preparing">Preparing</TabsTrigger>
            <TabsTrigger value="traveling">Traveling</TabsTrigger>
            <TabsTrigger value="on-retreat">On-Retreat</TabsTrigger>
            <TabsTrigger value="integration">Integration</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value={activeTab} className="mt-4">
          <div className="grid lg:grid-cols-2 gap-4">
            {/* Guest List */}
            <div className="space-y-3">
              {filteredGuests.map((guest, index) => (
                <motion.div
                  key={guest.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card 
                    className={cn(
                      "border-border/50 cursor-pointer transition-all hover:shadow-md",
                      selectedGuest?.id === guest.id && "ring-2 ring-primary",
                      guest.riskLevel === 'high' && "border-l-4 border-l-rose-500"
                    )}
                    onClick={() => setSelectedGuest(guest)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={guest.avatar} />
                          <AvatarFallback>{guest.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-medium text-sm truncate">{guest.name}</h3>
                            {guest.riskLevel === 'high' && (
                              <AlertTriangle className="h-4 w-4 text-rose-500 flex-shrink-0" />
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground truncate">{guest.retreat}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge className={cn("text-[10px]", stageConfig[guest.stage].color)}>
                              {stageConfig[guest.stage].label}
                            </Badge>
                            <Badge variant="outline" className={cn("text-[10px]", moodConfig[guest.mood].color)}>
                              {moodConfig[guest.mood].label}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right text-xs text-muted-foreground">
                          <p>{guest.lastContact}</p>
                          <ChevronRight className="h-4 w-4 ml-auto mt-2" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}

              {filteredGuests.length === 0 && (
                <Card className="border-border/50 p-8 text-center">
                  <p className="text-muted-foreground">No guests found</p>
                </Card>
              )}
            </div>

            {/* Guest Detail Panel */}
            {selectedGuest ? (
              <Card className="border-border/50 sticky top-4">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-14 w-14">
                        <AvatarFallback className="text-lg">
                          {selectedGuest.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg">{selectedGuest.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{selectedGuest.retreat}</p>
                      </div>
                    </div>
                    {selectedGuest.riskLevel === 'high' && (
                      <Badge variant="destructive">High Risk</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Contact Info */}
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" size="sm" className="gap-2" onClick={() => toast.info('Opening email...')}>
                      <Mail className="h-4 w-4" />
                      Email
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2" onClick={() => toast.info('Calling...')}>
                      <Phone className="h-4 w-4" />
                      Call
                    </Button>
                  </div>

                  {/* Details */}
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedGuest.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>Arrival: {new Date(selectedGuest.arrivalDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Heart className="h-4 w-4 text-muted-foreground" />
                      <span>Mood: {moodConfig[selectedGuest.mood].label}</span>
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="p-3 rounded-lg bg-muted/50">
                    <p className="text-xs text-muted-foreground mb-1">Notes</p>
                    <p className="text-sm">{selectedGuest.notes}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button className="flex-1 gap-2" onClick={() => toast.success('Opening message composer...')}>
                      <MessageSquare className="h-4 w-4" />
                      Send Message
                    </Button>
                    <Button variant="outline" className="gap-2" onClick={() => toast.info('Opening full profile...')}>
                      <Eye className="h-4 w-4" />
                      Full Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-border/50 p-8 text-center">
                <p className="text-muted-foreground">Select a guest to view details</p>
              </Card>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
