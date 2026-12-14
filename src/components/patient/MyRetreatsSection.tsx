import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Calendar, MapPin, Clock, Users, Plane, CheckCircle,
  ChevronRight, Star, MessageCircle, Download, CreditCard,
  Sparkles, Heart, Eye
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface Booking {
  id: string;
  retreatName: string;
  retreatImage: string;
  location: string;
  startDate: string;
  endDate: string;
  duration: number;
  status: 'confirmed' | 'pending' | 'upcoming' | 'completed' | 'cancelled';
  price: number;
  currency: string;
  roomType: string;
  guests: number;
  host: {
    name: string;
    avatar: string;
    role: string;
  };
  flightBooked: boolean;
  paymentStatus: 'paid' | 'deposit' | 'pending';
  depositPaid?: number;
  balanceDue?: number;
  balanceDueDate?: string;
}

const mockBookings: Booking[] = [
  {
    id: '1',
    retreatName: 'Mindful Yoga Retreat',
    retreatImage: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400',
    location: 'Ubud, Bali, Indonesia',
    startDate: '2025-03-15',
    endDate: '2025-03-22',
    duration: 7,
    status: 'confirmed',
    price: 1899,
    currency: 'USD',
    roomType: 'Private Garden Villa',
    guests: 1,
    host: {
      name: 'Maya Dewi',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      role: 'Lead Facilitator'
    },
    flightBooked: true,
    paymentStatus: 'deposit',
    depositPaid: 499,
    balanceDue: 1400,
    balanceDueDate: '2025-02-15'
  },
  {
    id: '2',
    retreatName: 'Ayurveda Healing Journey',
    retreatImage: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400',
    location: 'Rishikesh, India',
    startDate: '2025-04-20',
    endDate: '2025-04-30',
    duration: 10,
    status: 'pending',
    price: 1299,
    currency: 'USD',
    roomType: 'Shared Room',
    guests: 1,
    host: {
      name: 'Dr. Arjun Sharma',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
      role: 'Ayurvedic Doctor'
    },
    flightBooked: false,
    paymentStatus: 'pending'
  },
  {
    id: '3',
    retreatName: 'Thermal Springs Healing',
    retreatImage: 'https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?w=400',
    location: 'Blue Lagoon, Iceland',
    startDate: '2025-05-10',
    endDate: '2025-05-15',
    duration: 5,
    status: 'confirmed',
    price: 2499,
    currency: 'USD',
    roomType: 'Luxury Suite',
    guests: 2,
    host: {
      name: 'Sigrid Olsen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      role: 'Wellness Director'
    },
    flightBooked: true,
    paymentStatus: 'paid'
  },
  {
    id: '4',
    retreatName: 'Sacred Valley Detox',
    retreatImage: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=400',
    location: 'Cusco, Peru',
    startDate: '2024-11-10',
    endDate: '2024-11-17',
    duration: 7,
    status: 'completed',
    price: 1699,
    currency: 'USD',
    roomType: 'Private Room',
    guests: 1,
    host: {
      name: 'Carmen Quispe',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100',
      role: 'Shaman & Guide'
    },
    flightBooked: true,
    paymentStatus: 'paid'
  }
];

const statusConfig = {
  confirmed: { label: 'Confirmed', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  pending: { label: 'Pending', color: 'bg-amber-100 text-amber-700 border-amber-200' },
  upcoming: { label: 'Upcoming', color: 'bg-sky-100 text-sky-700 border-sky-200' },
  completed: { label: 'Completed', color: 'bg-violet-100 text-violet-700 border-violet-200' },
  cancelled: { label: 'Cancelled', color: 'bg-rose-100 text-rose-700 border-rose-200' }
};

interface MyRetreatsSectionProps {
  onOpenMessenger?: (booking: Booking) => void;
  onViewDetails?: (booking: Booking) => void;
}

export const MyRetreatsSection = ({ onOpenMessenger, onViewDetails }: MyRetreatsSectionProps) => {
  const [activeTab, setActiveTab] = useState('upcoming');
  
  const upcomingBookings = mockBookings.filter(b => ['confirmed', 'pending'].includes(b.status));
  const pastBookings = mockBookings.filter(b => b.status === 'completed');

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getDaysUntil = (dateStr: string) => {
    const diff = new Date(dateStr).getTime() - new Date().getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-100 to-purple-100 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-violet-600" />
            </div>
            <div>
              <CardTitle className="text-lg font-outfit">My Retreats</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                {upcomingBookings.length} upcoming • {pastBookings.length} completed
              </p>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="upcoming" className="gap-2">
              <Sparkles className="w-4 h-4" />
              Upcoming ({upcomingBookings.length})
            </TabsTrigger>
            <TabsTrigger value="past" className="gap-2">
              <Heart className="w-4 h-4" />
              Past ({pastBookings.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-4">
            {upcomingBookings.length === 0 ? (
              <div className="text-center py-8">
                <Sparkles className="w-12 h-12 mx-auto text-muted-foreground/30 mb-3" />
                <p className="text-muted-foreground">No upcoming retreats</p>
                <Button variant="outline" className="mt-4" onClick={() => toast.info('Redirecting to retreats...')}>
                  Explore Retreats
                </Button>
              </div>
            ) : (
              upcomingBookings.map((booking, index) => (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border border-border rounded-xl overflow-hidden hover:shadow-md transition-shadow"
                >
                  {/* Image header */}
                  <div className="relative h-32 overflow-hidden">
                    <img 
                      src={booking.retreatImage} 
                      alt={booking.retreatName}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    
                    {/* Days until */}
                    {booking.status === 'confirmed' && (
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                        <span className="text-xs font-medium text-foreground">
                          {getDaysUntil(booking.startDate)} days to go ✨
                        </span>
                      </div>
                    )}
                    
                    {/* Status badge */}
                    <Badge className={cn(
                      "absolute top-3 right-3 border",
                      statusConfig[booking.status].color
                    )}>
                      {statusConfig[booking.status].label}
                    </Badge>
                    
                    {/* Title overlay */}
                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-white font-outfit font-medium text-lg truncate">
                        {booking.retreatName}
                      </h3>
                      <div className="flex items-center gap-1 text-white/80 text-sm">
                        <MapPin className="w-3 h-3" />
                        {booking.location}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 space-y-4">
                    {/* Date & details */}
                    <div className="grid grid-cols-3 gap-3 text-sm">
                      <div>
                        <p className="text-xs text-muted-foreground">Dates</p>
                        <p className="font-medium">{formatDate(booking.startDate)}</p>
                        <p className="text-xs text-muted-foreground">to {formatDate(booking.endDate)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Duration</p>
                        <p className="font-medium">{booking.duration} days</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Room</p>
                        <p className="font-medium truncate">{booking.roomType}</p>
                      </div>
                    </div>

                    {/* Host info */}
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={booking.host.avatar} />
                          <AvatarFallback>{booking.host.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{booking.host.name}</p>
                          <p className="text-xs text-muted-foreground">{booking.host.role}</p>
                        </div>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="gap-1"
                        onClick={() => onOpenMessenger?.(booking)}
                      >
                        <MessageCircle className="w-4 h-4" />
                        Message
                      </Button>
                    </div>

                    {/* Status indicators */}
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className={cn(
                        "text-xs",
                        booking.flightBooked ? "border-emerald-300 text-emerald-700 bg-emerald-50" : "border-amber-300 text-amber-700 bg-amber-50"
                      )}>
                        <Plane className="w-3 h-3 mr-1" />
                        {booking.flightBooked ? 'Flight Booked' : 'Book Flight'}
                      </Badge>
                      <Badge variant="outline" className={cn(
                        "text-xs",
                        booking.paymentStatus === 'paid' 
                          ? "border-emerald-300 text-emerald-700 bg-emerald-50"
                          : booking.paymentStatus === 'deposit'
                          ? "border-sky-300 text-sky-700 bg-sky-50"
                          : "border-amber-300 text-amber-700 bg-amber-50"
                      )}>
                        <CreditCard className="w-3 h-3 mr-1" />
                        {booking.paymentStatus === 'paid' && 'Fully Paid'}
                        {booking.paymentStatus === 'deposit' && `$${booking.balanceDue} due ${booking.balanceDueDate}`}
                        {booking.paymentStatus === 'pending' && 'Payment Pending'}
                      </Badge>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-2 border-t border-border/50">
                      <Button 
                        variant="default" 
                        size="sm" 
                        className="flex-1 gap-1"
                        onClick={() => onViewDetails?.(booking)}
                      >
                        <Eye className="w-4 h-4" />
                        View Details
                      </Button>
                      <Button variant="outline" size="sm" className="gap-1" onClick={() => toast.success('Downloading itinerary PDF...')}>
                        <Download className="w-4 h-4" />
                        Itinerary
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </TabsContent>

          <TabsContent value="past" className="space-y-3">
            {pastBookings.map((booking, index) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-4 p-3 rounded-xl border border-border hover:bg-muted/50 transition-colors"
              >
                <img 
                  src={booking.retreatImage}
                  alt={booking.retreatName}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium truncate">{booking.retreatName}</h4>
                  <p className="text-xs text-muted-foreground">{booking.location}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(booking.startDate)} • {booking.duration} days</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" className="gap-1" onClick={() => toast.info('Opening review form...')}>
                    <Star className="w-4 h-4" />
                    Review
                  </Button>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
              </motion.div>
            ))}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
