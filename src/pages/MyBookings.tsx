import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/contexts/AuthContext';
import { 
  Calendar, Clock, MapPin, Star, ChevronRight, 
  Download, MessageSquare, Plane, CheckCircle2,
  AlertCircle, XCircle, Filter, Search
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const MyBookings = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock booking data - would come from database
  const bookings = [
    {
      id: '1',
      retreatName: 'Mindful Yoga Retreat',
      location: 'Ubud, Bali, Indonesia',
      startDate: '2025-03-15',
      endDate: '2025-03-22',
      duration: '7 days',
      status: 'confirmed',
      price: 1299,
      currency: 'USD',
      guests: 2,
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400',
      flightBooked: true,
      accommodation: 'Private Villa',
      confirmationCode: 'GIC-2025-8742'
    },
    {
      id: '2',
      retreatName: 'Detox & Wellness Program',
      location: 'Rishikesh, India',
      startDate: '2025-04-20',
      endDate: '2025-04-30',
      duration: '10 days',
      status: 'pending',
      price: 899,
      currency: 'USD',
      guests: 1,
      image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400',
      flightBooked: false,
      accommodation: 'Shared Room',
      confirmationCode: 'GIC-2025-9156'
    },
    {
      id: '3',
      retreatName: 'Thermal Springs Healing',
      location: 'Blue Lagoon, Iceland',
      startDate: '2025-05-10',
      endDate: '2025-05-15',
      duration: '5 days',
      status: 'confirmed',
      price: 2199,
      currency: 'USD',
      guests: 2,
      image: 'https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?w=400',
      flightBooked: true,
      accommodation: 'Luxury Suite',
      confirmationCode: 'GIC-2025-7823'
    },
    {
      id: '4',
      retreatName: 'Ayurveda Panchakarma',
      location: 'Kerala, India',
      startDate: '2024-11-01',
      endDate: '2024-11-14',
      duration: '14 days',
      status: 'completed',
      price: 1899,
      currency: 'USD',
      guests: 1,
      image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=400',
      flightBooked: true,
      accommodation: 'Private Room',
      confirmationCode: 'GIC-2024-4521',
      hasReview: false
    },
    {
      id: '5',
      retreatName: 'Mountain Meditation Retreat',
      location: 'Swiss Alps, Switzerland',
      startDate: '2024-09-15',
      endDate: '2024-09-20',
      duration: '5 days',
      status: 'completed',
      price: 2499,
      currency: 'USD',
      guests: 2,
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400',
      flightBooked: true,
      accommodation: 'Mountain Chalet',
      confirmationCode: 'GIC-2024-3298',
      hasReview: true
    },
    {
      id: '6',
      retreatName: 'Beach Yoga Week',
      location: 'Tulum, Mexico',
      startDate: '2024-12-01',
      endDate: '2024-12-08',
      duration: '7 days',
      status: 'cancelled',
      price: 1099,
      currency: 'USD',
      guests: 1,
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400',
      flightBooked: false,
      accommodation: 'Beachfront Bungalow',
      confirmationCode: 'GIC-2024-5612'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200"><CheckCircle2 className="w-3 h-3 mr-1" />Confirmed</Badge>;
      case 'pending':
        return <Badge className="bg-amber-100 text-amber-700 border-amber-200"><AlertCircle className="w-3 h-3 mr-1" />Pending</Badge>;
      case 'completed':
        return <Badge className="bg-primary/10 text-primary border-primary/20"><CheckCircle2 className="w-3 h-3 mr-1" />Completed</Badge>;
      case 'cancelled':
        return <Badge className="bg-red-100 text-red-700 border-red-200"><XCircle className="w-3 h-3 mr-1" />Cancelled</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.retreatName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         booking.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeTab === 'upcoming') {
      return matchesSearch && ['confirmed', 'pending'].includes(booking.status);
    } else if (activeTab === 'past') {
      return matchesSearch && booking.status === 'completed';
    } else if (activeTab === 'cancelled') {
      return matchesSearch && booking.status === 'cancelled';
    }
    return matchesSearch;
  });

  const upcomingCount = bookings.filter(b => ['confirmed', 'pending'].includes(b.status)).length;
  const pastCount = bookings.filter(b => b.status === 'completed').length;
  const cancelledCount = bookings.filter(b => b.status === 'cancelled').length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 via-white to-stone-100/50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Page Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-stone-900 mb-2">My Bookings</h1>
          <p className="text-stone-600">Manage your wellness retreat reservations</p>
        </motion.div>

        {/* Search & Filter */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-stone-400" />
            <Input 
              placeholder="Search bookings..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white border-stone-200"
            />
          </div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-white border border-stone-200 p-1">
            <TabsTrigger value="upcoming" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Upcoming ({upcomingCount})
            </TabsTrigger>
            <TabsTrigger value="past" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Past ({pastCount})
            </TabsTrigger>
            <TabsTrigger value="cancelled" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Cancelled ({cancelledCount})
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-4">
            {filteredBookings.length === 0 ? (
              <Card className="border-stone-200">
                <CardContent className="py-12 text-center">
                  <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="w-8 h-8 text-stone-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-stone-900 mb-2">No bookings found</h3>
                  <p className="text-stone-600 mb-4">
                    {activeTab === 'upcoming' 
                      ? "You don't have any upcoming retreats. Start exploring!" 
                      : activeTab === 'past'
                      ? "You haven't completed any retreats yet."
                      : "No cancelled bookings."}
                  </p>
                  {activeTab === 'upcoming' && (
                    <Button onClick={() => navigate('/search')} className="bg-primary hover:bg-primary/90">
                      Browse Retreats
                    </Button>
                  )}
                </CardContent>
              </Card>
            ) : (
              filteredBookings.map((booking, index) => (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="border-stone-200 hover:border-primary/30 transition-all hover:shadow-md overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex flex-col md:flex-row">
                        {/* Image */}
                        <div className="md:w-48 h-40 md:h-auto relative">
                          <img 
                            src={booking.image} 
                            alt={booking.retreatName}
                            className="w-full h-full object-cover"
                          />
                          {booking.status === 'confirmed' && booking.flightBooked && (
                            <div className="absolute top-2 left-2">
                              <Badge className="bg-white/90 text-primary border-0">
                                <Plane className="w-3 h-3 mr-1" />Flight Booked
                              </Badge>
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 p-5">
                          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2 flex-wrap">
                                {getStatusBadge(booking.status)}
                                <span className="text-xs text-stone-500">#{booking.confirmationCode}</span>
                              </div>
                              <h3 className="text-xl font-semibold text-stone-900">{booking.retreatName}</h3>
                              <div className="flex items-center gap-4 text-sm text-stone-600">
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-4 h-4" />
                                  {booking.location}
                                </span>
                              </div>
                              <div className="flex items-center gap-4 text-sm text-stone-600">
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-4 h-4" />
                                  {new Date(booking.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(booking.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  {booking.duration}
                                </span>
                              </div>
                              <div className="text-sm text-stone-600">
                                <span className="font-medium">{booking.accommodation}</span> · {booking.guests} guest{booking.guests > 1 ? 's' : ''}
                              </div>
                            </div>

                            <div className="flex flex-col items-end gap-2">
                              <div className="text-right">
                                <div className="text-2xl font-bold text-stone-900">${booking.price.toLocaleString()}</div>
                                <div className="text-sm text-stone-500">{booking.currency}</div>
                              </div>
                            </div>
                          </div>

                          <Separator className="my-4" />

                          {/* Actions */}
                          <div className="flex flex-wrap gap-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => navigate(`/retreat/${booking.id}`)}
                              className="border-stone-200 text-stone-700 hover:bg-stone-50"
                            >
                              View Details
                              <ChevronRight className="w-4 h-4 ml-1" />
                            </Button>
                            
                            {booking.status === 'confirmed' && (
                              <>
                                <Button variant="outline" size="sm" className="border-stone-200 text-stone-700 hover:bg-stone-50">
                                  <Download className="w-4 h-4 mr-1" />
                                  Download Voucher
                                </Button>
                                <Button variant="outline" size="sm" className="border-stone-200 text-stone-700 hover:bg-stone-50">
                                  <MessageSquare className="w-4 h-4 mr-1" />
                                  Contact Host
                                </Button>
                              </>
                            )}
                            
                            {booking.status === 'pending' && (
                              <Button size="sm" className="bg-primary hover:bg-primary/90">
                                Complete Payment
                              </Button>
                            )}
                            
                            {booking.status === 'completed' && !booking.hasReview && (
                              <Button size="sm" className="bg-primary hover:bg-primary/90">
                                <Star className="w-4 h-4 mr-1" />
                                Write Review
                              </Button>
                            )}
                            
                            {booking.status === 'completed' && booking.hasReview && (
                              <Button variant="outline" size="sm" className="border-stone-200 text-stone-700 hover:bg-stone-50">
                                <Star className="w-4 h-4 mr-1 text-amber-500 fill-amber-500" />
                                View Review
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            )}
          </TabsContent>
        </Tabs>

        {/* Help Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12"
        >
          <Card className="border-stone-200 bg-gradient-to-r from-primary/5 to-primary/10">
            <CardContent className="py-8 text-center">
              <h3 className="text-xl font-semibold text-stone-900 mb-2">Need help with your booking?</h3>
              <p className="text-stone-600 mb-4">Our wellness concierge team is here to assist you 24/7</p>
              <div className="flex flex-wrap justify-center gap-3">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/5">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Live Chat
                </Button>
                <Button onClick={() => navigate('/help')} className="bg-primary hover:bg-primary/90">
                  Visit Help Center
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default MyBookings;
