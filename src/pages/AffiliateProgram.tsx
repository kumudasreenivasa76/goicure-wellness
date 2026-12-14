import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  DollarSign,
  Users,
  TrendingUp,
  Target,
  Award,
  Share2,
  Link2,
  BarChart3,
  Globe,
  Zap,
  Crown,
  Gift,
  Percent,
  Calendar,
  CheckCircle,
  Copy,
  Download,
  Eye,
  MousePointer,
  CreditCard,
  Smartphone,
  Mail,
  MessageSquare,
  Star,
  Rocket,
  Trophy,
  Heart,
  Clock,
  Shield,
  RefreshCw
} from 'lucide-react';
import heroImage from '@/assets/hero-wellness.jpg';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const AffiliateProgram = () => {
  const navigate = useNavigate();
  const [affiliateCode, setAffiliateCode] = useState('');
  const [selectedTier, setSelectedTier] = useState('starter');
  
  // Mock affiliate data
  const affiliateStats = {
    totalEarnings: 12750,
    thisMonth: 2340,
    totalClicks: 15420,
    conversions: 89,
    conversionRate: 5.8,
    pendingCommission: 850
  };

  const recentEarnings = [
    {
      id: 1,
      retreat: '7-Day Mindfulness Retreat',
      customer: 'Sarah J.',
      commission: 195,
      date: '2024-03-20',
      status: 'paid'
    },
    {
      id: 2,
      retreat: 'Thermal Springs Wellness',
      customer: 'Michael C.',
      commission: 374,
      date: '2024-03-18',
      status: 'pending'
    },
    {
      id: 3,
      retreat: 'Ayurvedic Healing Program',
      customer: 'Emma W.',
      commission: 285,
      date: '2024-03-15',
      status: 'paid'
    }
  ];

  const affiliateTiers = [
    {
      name: 'Starter',
      id: 'starter',
      commission: '5%',
      description: 'Perfect for getting started',
      features: [
        'Basic affiliate dashboard',
        'Standard marketing materials',
        'Email support',
        'Monthly payments',
        'Real-time tracking'
      ],
      requirements: 'No minimum requirements'
    },
    {
      name: 'Pro',
      id: 'pro',
      commission: '8%',
      description: 'For serious promoters',
      features: [
        'Everything in Starter',
        'Premium marketing toolkit',
        'Custom landing pages',
        'Priority support',
        'Weekly payments',
        'Advanced analytics'
      ],
      requirements: '$5,000+ monthly sales or 50+ conversions'
    },
    {
      name: 'Elite',
      id: 'elite',
      commission: '12%',
      description: 'Top-tier partnership',
      features: [
        'Everything in Pro',
        'Exclusive retreat access',
        'Personal account manager',
        'Custom commission rates',
        'Daily payments',
        'White-label options'
      ],
      requirements: '$15,000+ monthly sales or 150+ conversions'
    }
  ];

  const marketingMaterials = [
    {
      type: 'Banner Ads',
      formats: ['728x90', '300x250', '160x600'],
      count: 12,
      icon: Eye
    },
    {
      type: 'Social Media Posts',
      formats: ['Instagram', 'Facebook', 'Twitter'],
      count: 24,
      icon: Share2
    },
    {
      type: 'Email Templates',
      formats: ['Newsletter', 'Welcome', 'Promotional'],
      count: 8,
      icon: Mail
    },
    {
      type: 'Landing Pages',
      formats: ['Yoga', 'Spa', 'Wellness'],
      count: 6,
      icon: Globe
    }
  ];

  const copyAffiliateLink = () => {
    const link = `https://goicure.com?ref=${affiliateCode || 'YOURCODE'}`;
    navigator.clipboard.writeText(link);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <div className="relative h-[70vh] bg-cover bg-center" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-4xl px-4">
            <Badge className="wellness-gradient text-white border-0 px-6 py-3 text-lg mb-6">
              <Crown className="w-5 h-5 mr-2" />
              GoiCure Affiliate Program
            </Badge>
            
            <h1 className="font-playfair text-4xl md:text-6xl font-bold mb-6">
              Earn While You 
              <span className="bg-gradient-to-r from-goicure-blue-light to-white bg-clip-text text-transparent block">
                Inspire Wellness
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
              Join thousands of affiliates earning up to 12% commission promoting premium wellness retreats worldwide
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="wellness-gradient hover:shadow-glow px-8 py-4 text-lg"
                onClick={() => document.getElementById('signup')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Rocket className="w-5 h-5 mr-2" />
                Join Now - Free
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/20 px-8 py-4 text-lg backdrop-blur-sm"
                onClick={() => document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <BarChart3 className="w-5 h-5 mr-2" />
                View Dashboard
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card className="text-center hover-lift border-0 shadow-card-primary">
            <CardContent className="p-6">
              <div className="w-12 h-12 wellness-gradient rounded-full flex items-center justify-center mx-auto mb-3">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-playfair text-2xl font-bold text-goicure-blue-dark">$12,750</h3>
              <p className="text-muted-foreground">Total Earnings</p>
            </CardContent>
          </Card>
          
          <Card className="text-center hover-lift border-0 shadow-card-primary">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-playfair text-2xl font-bold text-goicure-blue-dark">5.8%</h3>
              <p className="text-muted-foreground">Conversion Rate</p>
            </CardContent>
          </Card>
          
          <Card className="text-center hover-lift border-0 shadow-card-primary">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <MousePointer className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-playfair text-2xl font-bold text-goicure-blue-dark">15,420</h3>
              <p className="text-muted-foreground">Total Clicks</p>
            </CardContent>
          </Card>
          
          <Card className="text-center hover-lift border-0 shadow-card-primary">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-playfair text-2xl font-bold text-goicure-blue-dark">89</h3>
              <p className="text-muted-foreground">Conversions</p>
            </CardContent>
          </Card>
        </div>

        {/* Commission Tiers */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-goicure-blue-dark mb-4">
              Choose Your Commission Tier
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Higher performance unlocks better rewards and exclusive benefits
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {affiliateTiers.map((tier) => (
              <Card 
                key={tier.id} 
                className={`relative hover-lift border-0 shadow-card-primary cursor-pointer ${
                  selectedTier === tier.id ? 'ring-2 ring-goicure-blue scale-105' : ''
                }`}
                onClick={() => setSelectedTier(tier.id)}
              >
                {tier.id === 'pro' && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="wellness-gradient text-white px-4 py-1">Most Popular</Badge>
                  </div>
                )}
                
                <CardHeader className="text-center p-6">
                  <CardTitle className="font-playfair text-xl font-bold text-goicure-blue-dark mb-2">
                    {tier.name}
                  </CardTitle>
                  <p className="text-muted-foreground mb-4">{tier.description}</p>
                  <div className="mb-2">
                    <span className="font-playfair text-3xl font-bold text-goicure-blue">{tier.commission}</span>
                    <span className="text-muted-foreground"> commission</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{tier.requirements}</p>
                </CardHeader>
                
                <CardContent className="px-6 pb-6">
                  <ul className="space-y-2 mb-6">
                    {tier.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className={`w-full ${
                      tier.id === 'pro' 
                        ? 'wellness-gradient hover:shadow-glow' 
                        : 'border-goicure-blue text-goicure-blue hover:bg-goicure-blue hover:text-white'
                    }`}
                    variant={tier.id === 'pro' ? 'default' : 'outline'}
                  >
                    {selectedTier === tier.id ? 'Current Tier' : 'Select Tier'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Dashboard */}
        <div id="dashboard" className="mb-16">
          <h2 className="font-playfair text-3xl font-bold text-goicure-blue-dark mb-8">Affiliate Dashboard</h2>
          
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="links">My Links</TabsTrigger>
              <TabsTrigger value="materials">Marketing</TabsTrigger>
              <TabsTrigger value="earnings">Earnings</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="hover-lift border-0 shadow-card-primary">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <BarChart3 className="w-5 h-5 mr-2 text-goicure-blue" />
                      Performance This Month
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Earnings</span>
                      <span className="font-bold text-goicure-blue">${affiliateStats.thisMonth.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Clicks</span>
                      <span className="font-bold text-goicure-blue">{(affiliateStats.totalClicks * 0.3).toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Conversions</span>
                      <span className="font-bold text-goicure-blue">{Math.floor(affiliateStats.conversions * 0.4)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Pending Commission</span>
                      <span className="font-bold text-amber-600">${affiliateStats.pendingCommission}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover-lift border-0 shadow-card-primary">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Target className="w-5 h-5 mr-2 text-goicure-blue" />
                      Quick Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <Link2 className="w-4 h-4 mr-2" />
                      Generate New Link
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Download className="w-4 h-4 mr-2" />
                      Download Banners
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share on Social
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <CreditCard className="w-4 h-4 mr-2" />
                      Request Payout
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="links" className="space-y-6">
              <Card className="hover-lift border-0 shadow-card-primary">
                <CardHeader>
                  <CardTitle>Affiliate Links</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Your Affiliate Code</label>
                    <div className="flex gap-2">
                      <Input 
                        value={affiliateCode || 'WELLNESS2024'} 
                        onChange={(e) => setAffiliateCode(e.target.value)}
                        placeholder="Enter your custom code"
                      />
                      <Button onClick={copyAffiliateLink}>
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Generated Link</label>
                    <div className="flex gap-2">
                      <Input 
                        value={`https://goicure.com?ref=${affiliateCode || 'WELLNESS2024'}`} 
                        readOnly 
                        className="bg-gray-50"
                      />
                      <Button onClick={copyAffiliateLink}>
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center text-blue-800">
                      <Zap className="w-4 h-4 mr-2" />
                      <span className="font-medium">Pro Tip:</span>
                    </div>
                    <p className="text-blue-700 text-sm mt-1">
                      Create specific links for different campaigns to track which sources perform best!
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="materials" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {marketingMaterials.map((material) => (
                  <Card key={material.type} className="hover-lift border-0 shadow-card-primary">
                    <CardContent className="p-6 text-center">
                      <material.icon className="w-12 h-12 mx-auto mb-4 text-goicure-blue" />
                      <h3 className="font-semibold text-goicure-blue-dark mb-2">{material.type}</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {material.count} assets available
                      </p>
                      <div className="space-y-2">
                        {material.formats.map((format) => (
                          <Badge key={format} variant="outline" className="text-xs mx-1">
                            {format}
                          </Badge>
                        ))}
                      </div>
                      <Button variant="outline" className="w-full mt-4">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="earnings" className="space-y-6">
              <Card className="hover-lift border-0 shadow-card-primary">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center">
                      <DollarSign className="w-5 h-5 mr-2 text-goicure-blue" />
                      Recent Earnings
                    </span>
                    <Button variant="outline" size="sm">
                      <Calendar className="w-4 h-4 mr-2" />
                      This Month
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentEarnings.map((earning) => (
                      <div key={earning.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gradient-card transition-colors">
                        <div className="flex-1">
                          <h4 className="font-semibold text-goicure-blue-dark">{earning.retreat}</h4>
                          <p className="text-sm text-muted-foreground">Customer: {earning.customer}</p>
                          <p className="text-xs text-muted-foreground">{earning.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-goicure-blue">${earning.commission}</p>
                          <Badge 
                            className={earning.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
                          >
                            {earning.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Signup Form */}
        <div id="signup" className="max-w-2xl mx-auto">
          <Card className="border-0 shadow-glow">
            <CardHeader className="text-center">
              <CardTitle className="font-playfair text-2xl font-bold text-goicure-blue-dark">
                Join the GoiCure Affiliate Program
              </CardTitle>
              <p className="text-muted-foreground">
                Start earning commissions promoting premium wellness retreats today
              </p>
            </CardHeader>
            <CardContent className="p-8">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">First Name *</label>
                    <Input placeholder="Enter your first name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Last Name *</label>
                    <Input placeholder="Enter your last name" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address *</label>
                  <Input type="email" placeholder="your@email.com" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Website/Social Media *</label>
                  <Input placeholder="https://yourwebsite.com" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">How will you promote GoiCure?</label>
                  <Textarea 
                    placeholder="Tell us about your audience and promotional strategy..."
                    rows={4}
                  />
                </div>
                
                <Button className="w-full wellness-gradient hover:shadow-glow text-lg py-6">
                  <Rocket className="w-5 h-5 mr-2" />
                  Apply to Join Program
                </Button>
                
                <p className="text-xs text-center text-muted-foreground">
                  By applying, you agree to our Terms of Service and Privacy Policy. 
                  Applications are typically reviewed within 24 hours.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AffiliateProgram;