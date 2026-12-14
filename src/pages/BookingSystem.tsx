import React, { useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { format } from 'date-fns';
import { 
  Calendar,
  Users,
  MapPin,
  Star,
  Clock,
  Shield,
  CreditCard,
  CheckCircle,
  X,
  Plus,
  Minus,
  Info,
  Edit,
  Home,
  DollarSign,
  Lock
} from 'lucide-react';
import heroImage from '@/assets/retreat-yoga.jpg';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const BookingSystem = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const locationState = location.state || {};
  
  const [guestCount, setGuestCount] = useState(locationState.guests || 2);
  const [showAlert, setShowAlert] = useState(true);
  const [selectedAccommodation, setSelectedAccommodation] = useState('twin');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [carbonOffset, setCarbonOffset] = useState(false);
  
  const [bookingDetails, setBookingDetails] = useState({
    startDate: locationState.startDate ? format(new Date(locationState.startDate), "MMM do, yyyy") : 'Nov 14th, 2025',
    endDate: locationState.endDate ? format(new Date(locationState.endDate), "MMM do, yyyy") : 'Nov 16th, 2025',
    guest1Name: '',
    guest2Name: '',
    email: '',
    phone: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
    nameOnCard: '',
    billingAddress: '',
    postalCode: ''
  });

  // Mock retreat data - use data from location state if available
  const retreat = {
    id: 1,
    name: locationState.retreat || '3 Day Nervous System & Immune Boost Yoga Retreat in Poland',
    location: locationState.location || 'Hardy, Arkansas, United States',
    image: locationState.retreatImage || heroImage,
    rating: 4.7,
    reviews: 1918
  };

  const accommodations = [
    { id: 'twin', name: 'Private Twin Room', price: 1350, spotsLeft: 2 }
  ];

  const addons = [
    { id: 'extra-before', name: 'Extra night before retreat', price: 93 },
    { id: 'extra-after', name: 'Extra night after retreat', price: 93 }
  ];

  const basePrice = 1350;
  const depositAmount = 417;
  const dueOnArrival = 933;
  const addonTotal = selectedAddons.reduce((sum, addonId) => {
    const addon = addons.find(a => a.id === addonId);
    return sum + (addon?.price || 0);
  }, 0);
  const totalBookingAmount = basePrice + addonTotal;

  const handleAddonToggle = (addonId: string) => {
    setSelectedAddons(prev => 
      prev.includes(addonId) 
        ? prev.filter(id => id !== addonId)
        : [...prev, addonId]
    );
  };

  const handleBooking = () => {
    console.log('Booking submitted:', {
      retreat: retreat.id,
      guestCount,
      bookingDetails,
      selectedAccommodation,
      selectedAddons,
      totalBookingAmount
    });
    navigate('/booking-confirmation');
  };

  const testimonials = [
    {
      name: 'Kevin (US)',
      initial: 'KE',
      color: 'bg-red-200',
      verified: true,
      text: 'It was very simple to book the retreat and the deposit is refundable if something should come up... That is a big plus!'
    },
    {
      name: 'Caroline Fleming (GB)',
      initial: 'CF',
      color: 'bg-orange-200',
      verified: true,
      text: 'Plus 100% cancellation up to 1 day before booking made it a no brainer!'
    },
    {
      name: 'Mariia (CA)',
      initial: 'MA',
      color: 'bg-green-200',
      verified: true,
      text: 'I find the retreat booking process... easy and quick. All the information provided upon booking is clear and sent promptly.'
    },
    {
      name: 'Adtc Rulez (SG)',
      initial: 'AR',
      color: 'bg-blue-200',
      verified: true,
      text: 'Quick seamless experience booking with a card. No hassles.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Alert Banner */}
        {showAlert && (
          <Alert className="mb-6 bg-orange-50 border-orange-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-orange-600" />
                <AlertDescription className="text-foreground">
                  <span className="font-semibold">Complete your booking now.</span> Many retreats fill fast and places are limited.
                </AlertDescription>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setShowAlert(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Booking Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Heading */}
            <h1 className="text-4xl font-bold text-foreground">Your Reservation</h1>

            {/* Your Trip Section */}
            <Card className="glass-card border-0 shadow-lg">
              <CardContent className="p-6 space-y-6">
                <h2 className="text-2xl font-bold text-foreground">Your trip</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Dates */}
                  <div className="space-y-2">
                    <label className="text-sm text-muted-foreground">Dates</label>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <span className="font-medium">{bookingDetails.startDate} - {bookingDetails.endDate}</span>
                  </div>
                  </div>

                  {/* Number of People */}
                  <div className="space-y-2">
                    <label className="text-sm text-muted-foreground">Number of people</label>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <span className="font-medium">{guestCount} guests</span>
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="h-8 w-8 rounded-full"
                          onClick={() => setGuestCount(Math.max(1, guestCount - 1))}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="h-8 w-8 rounded-full"
                          onClick={() => setGuestCount(guestCount + 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Guest Names */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm text-muted-foreground">Guest Name</label>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <Input
                        placeholder="Enter guest full name"
                        value={bookingDetails.guest1Name}
                        onChange={(e) => setBookingDetails({...bookingDetails, guest1Name: e.target.value})}
                        className="border-0 p-0 focus-visible:ring-0"
                      />
                      <Edit className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </div>

                  {guestCount > 1 && (
                    <div className="space-y-2">
                      <label className="text-sm text-muted-foreground">Guest Name</label>
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <Input
                          placeholder="Enter guest full name (optional)"
                          value={bookingDetails.guest2Name}
                          onChange={(e) => setBookingDetails({...bookingDetails, guest2Name: e.target.value})}
                          className="border-0 p-0 focus-visible:ring-0"
                        />
                        <Edit className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Accommodation */}
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Accommodation</label>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">Private Twin Room: US${accommodations[0].price}</div>
                      <div className="text-sm text-red-600 font-medium">Only {accommodations[0].spotsLeft} spots left!</div>
                    </div>
                    <Edit className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>

                {/* Risk Free Banner */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-green-800">Risk Free: FREE cancellation until Nov 13, 2025</p>
                      <p className="text-sm text-green-700">You get a 100% refund.</p>
                      <p className="text-sm text-green-700">No questions asked. No strings attached.</p>
                    </div>
                    <Button variant="link" className="text-green-700 font-semibold">Full details</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Add-ons Section */}
            <Card className="glass-card border-0 shadow-lg">
              <CardContent className="p-6 space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Add-ons</h2>
                  <p className="text-muted-foreground">Handpicked enhancements: chosen with care, just for you</p>
                </div>

                {addons.map((addon) => (
                  <div key={addon.id} className="flex items-center justify-between p-4 border rounded-lg hover:border-primary/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <Checkbox
                        checked={selectedAddons.includes(addon.id)}
                        onCheckedChange={() => handleAddonToggle(addon.id)}
                      />
                      <span>{addon.name}</span>
                    </div>
                    <span className="font-semibold">US$ {addon.price}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Payment Section */}
            <Card className="glass-card border-0 shadow-lg">
              <CardContent className="p-6 space-y-6">
                <h2 className="text-2xl font-bold text-foreground">Pay now</h2>

                {/* Deposit Info */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <input type="radio" checked readOnly className="mt-1" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-blue-900">Deposit</span>
                        <span className="font-bold text-blue-600">US$ {depositAmount}</span>
                      </div>
                      <p className="text-sm text-blue-700 mt-1">
                        The remaining US$ {dueOnArrival} (total price minus deposit) is due upon arrival.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm text-muted-foreground">Email</label>
                    <Input
                      type="email"
                      placeholder="email@example.com"
                      value={bookingDetails.email}
                      onChange={(e) => setBookingDetails({...bookingDetails, email: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-muted-foreground">Phone number (optional)</label>
                    <div className="flex gap-2">
                      <div className="w-20">
                        <Input placeholder="🇺🇸" disabled className="bg-muted" />
                      </div>
                      <Input
                        placeholder="e.g., +1 234 567 8901"
                        value={bookingDetails.phone}
                        onChange={(e) => setBookingDetails({...bookingDetails, phone: e.target.value})}
                        className="flex-1"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      We'll never share your number. Only used for essential trip communication. <a href="#" className="text-primary">Privacy Policy</a>
                    </p>
                  </div>
                </div>

                <Separator />

                {/* Payment Method */}
                <div>
                  <h3 className="text-xl font-bold mb-4">Pay with</h3>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <Button
                      variant={paymentMethod === 'card' ? 'default' : 'outline'}
                      className="h-12"
                      onClick={() => setPaymentMethod('card')}
                    >
                      <CreditCard className="w-5 h-5 mr-2" />
                      Credit Card
                    </Button>
                    <Button
                      variant={paymentMethod === 'paypal' ? 'default' : 'outline'}
                      className="h-12"
                      onClick={() => setPaymentMethod('paypal')}
                    >
                      PayPal
                    </Button>
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Card Number</label>
                        <Input
                          placeholder="•••• •••• •••• ••••"
                          value={bookingDetails.cardNumber}
                          onChange={(e) => setBookingDetails({...bookingDetails, cardNumber: e.target.value})}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Expiration date (MM/YY)</label>
                          <Input
                            placeholder="MM/YY"
                            value={bookingDetails.expiry}
                            onChange={(e) => setBookingDetails({...bookingDetails, expiry: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Security code</label>
                          <Input
                            placeholder="•••"
                            type="password"
                            maxLength={3}
                            value={bookingDetails.cvv}
                            onChange={(e) => setBookingDetails({...bookingDetails, cvv: e.target.value})}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium">Name on Card</label>
                        <Input
                          placeholder="John Doe"
                          value={bookingDetails.nameOnCard}
                          onChange={(e) => setBookingDetails({...bookingDetails, nameOnCard: e.target.value})}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Billing address</label>
                          <Input
                            placeholder="123 Main street"
                            value={bookingDetails.billingAddress}
                            onChange={(e) => setBookingDetails({...bookingDetails, billingAddress: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Postal Code</label>
                          <Input
                            placeholder="12345"
                            value={bookingDetails.postalCode}
                            onChange={(e) => setBookingDetails({...bookingDetails, postalCode: e.target.value})}
                          />
                        </div>
                      </div>

                      {/* Carbon Offset */}
                      <div className="flex items-start gap-3 p-4 bg-muted/30 rounded-lg">
                        <Checkbox
                          id="carbon"
                          checked={carbonOffset}
                          onCheckedChange={(checked) => setCarbonOffset(checked as boolean)}
                        />
                        <div className="flex-1">
                          <Label htmlFor="carbon" className="font-medium cursor-pointer">
                            Yes, I'd like to add US$5 to offset my journey's carbon emissions
                          </Label>
                          <Info className="w-4 h-4 inline ml-2 text-muted-foreground" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Book Button */}
                <Button
                  onClick={handleBooking}
                  className="w-full h-14 text-lg font-bold bg-cyan-500 hover:bg-cyan-600 text-white"
                >
                  <Lock className="w-5 h-5 mr-2" />
                  Place My 100% Secure Booking Now
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  By clicking on the button above you agree to pay the total price shown and agree to our{' '}
                  <a href="#" className="text-primary">Terms and Conditions</a>,{' '}
                  <a href="#" className="text-primary">Privacy Policy</a>, and{' '}
                  <a href="#" className="text-primary">Cancellation Policies</a>.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Retreat Summary */}
            <Card className="glass-card border-0 shadow-lg sticky top-24">
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-3">
                  <img
                    src={retreat.image}
                    alt={retreat.name}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm leading-tight">{retreat.name}</h3>
                    <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      <span>{retreat.location}</span>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Booking Details */}
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-muted-foreground">Date</p>
                      <p className="font-medium">{bookingDetails.startDate}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-muted-foreground">Number of people</p>
                      <p className="font-medium">{guestCount} guests</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Home className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-muted-foreground">Accommodation</p>
                      <p className="font-medium">Private Twin Room</p>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Price Breakdown */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between font-semibold">
                    <span>Total booking amount</span>
                    <span>US$ {totalBookingAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span className="flex items-center gap-1">
                      Due on Nov 14th, 2025
                      <Info className="w-3 h-3" />
                    </span>
                    <span>US$ {dueOnArrival}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg">
                    <span>Pay now</span>
                    <span>US$ {depositAmount}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Trustpilot Reviews */}
            <Card className="glass-card border-0 shadow-lg">
              <CardContent className="p-6 space-y-4">
                <h3 className="font-bold text-lg">Highlighted reviews from other travelers</h3>
                
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-green-600 text-green-600" />
                  <span className="font-bold">Trustpilot</span>
                </div>

                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-green-600 text-green-600" />
                  ))}
                </div>

                <p className="text-sm font-semibold">
                  TrustScore {retreat.rating} | {retreat.reviews.toLocaleString()} reviews
                </p>

                <Separator />

                <div className="space-y-4">
                  {testimonials.map((testimonial, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full ${testimonial.color} flex items-center justify-center font-bold text-sm`}>
                          {testimonial.initial}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-sm text-cyan-600">{testimonial.name}</span>
                            {testimonial.verified && (
                              <div className="flex items-center gap-1 text-xs text-green-600">
                                <CheckCircle className="w-3 h-3" />
                                <span>Verified user</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className="w-4 h-4 fill-cyan-500 text-cyan-500" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{testimonial.text}</p>
                      {index < testimonials.length - 1 && <button className="text-primary text-sm font-medium">Read more</button>}
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Benefits */}
                <div className="space-y-2">
                  {[
                    'No booking fees',
                    'Best Price Guarantee',
                    'Free cancellation available',
                    'For every booking, we donate enriched meals to children in need'
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BookingSystem;