import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  CheckCircle,
  Crown,
  Zap,
  Shield,
  Star,
  ArrowRight,
  CreditCard,
  DollarSign,
  Users,
  TrendingUp,
  Award,
  Sparkles
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const PaymentPlans = () => {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState('premium');
  
  const plans = [
    {
      id: 'basic',
      name: 'Basic Partner',
      price: 29,
      period: 'month',
      description: 'Perfect for new wellness providers',
      features: [
        'List up to 3 retreats',
        'Basic listing features',
        'Email support',
        '10% platform commission',
        'Standard analytics'
      ],
      popular: false,
      color: 'from-gray-500 to-gray-600'
    },
    {
      id: 'premium',
      name: 'Premium Partner',
      price: 79,
      period: 'month',
      description: 'For serious wellness professionals',
      features: [
        'Unlimited retreat listings',
        'Featured placement',
        'Priority support',
        '7% platform commission',
        'Advanced analytics',
        'Marketing toolkit',
        'Custom branding'
      ],
      popular: true,
      color: 'from-goicure-blue to-goicure-blue-dark'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 199,
      period: 'month',
      description: 'For large retreat centers',
      features: [
        'Everything in Premium',
        'Dedicated account manager',
        '5% platform commission',
        'White-label solutions',
        'API access',
        'Custom integrations',
        'Revenue optimization',
        'Exclusive partnerships'
      ],
      popular: false,
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId);
  };

  const handleSubscribe = async (plan: typeof plans[0]) => {
    console.log('Subscribing to:', plan);
    
    // TODO: Integrate with Stripe checkout
    // This will create a Stripe checkout session
    // For now, navigate to success page
    
    // Example of what the Stripe integration would look like:
    /*
    try {
      const response = await supabase.functions.invoke('create-checkout', {
        body: {
          priceId: plan.stripePriceId,
          mode: 'subscription'
        }
      });
      
      if (response.data?.url) {
        window.open(response.data.url, '_blank');
      }
    } catch (error) {
      console.error('Payment error:', error);
    }
    */
    
    navigate('/partner-dashboard');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-goicure-blue via-goicure-blue-dark to-purple-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="bg-white/20 text-white border-0 px-6 py-2 text-lg mb-6">
              <Crown className="w-5 h-5 mr-2" />
              Partner Subscription Plans
            </Badge>
            
            <h1 className="font-playfair text-4xl md:text-6xl font-bold mb-6">
              Choose Your Perfect 
              <span className="block text-yellow-300">Partnership Plan</span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
              Join thousands of wellness professionals earning with GoiCure. 
              Select the plan that fits your business goals.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <Card 
              key={plan.id}
              className={`relative hover-lift border-0 shadow-card-primary cursor-pointer transition-all duration-300 ${
                selectedPlan === plan.id ? 'ring-2 ring-goicure-blue scale-105 shadow-glow' : ''
              } ${plan.popular ? 'lg:-mt-4 lg:mb-4' : ''}`}
              onClick={() => handlePlanSelect(plan.id)}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <Badge className="wellness-gradient text-white px-6 py-2 text-lg shadow-lg">
                    <Star className="w-4 h-4 mr-2" />
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center p-8 pb-4">
                <div className={`w-16 h-16 bg-gradient-to-br ${plan.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                  {plan.id === 'basic' && <Shield className="w-8 h-8 text-white" />}
                  {plan.id === 'premium' && <Crown className="w-8 h-8 text-white" />}
                  {plan.id === 'enterprise' && <Sparkles className="w-8 h-8 text-white" />}
                </div>
                
                <CardTitle className="font-playfair text-2xl font-bold text-goicure-blue-dark mb-2">
                  {plan.name}
                </CardTitle>
                <p className="text-muted-foreground mb-6">{plan.description}</p>
                
                <div className="mb-4">
                  <span className="font-playfair text-5xl font-bold text-goicure-blue">${plan.price}</span>
                  <span className="text-muted-foreground">/{plan.period}</span>
                </div>
              </CardHeader>
              
              <CardContent className="px-8 pb-8">
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full ${
                    plan.popular 
                      ? 'wellness-gradient hover:shadow-glow' 
                      : selectedPlan === plan.id
                        ? 'wellness-gradient hover:shadow-glow'
                        : 'border-goicure-blue text-goicure-blue hover:bg-goicure-blue hover:text-white'
                  } py-6 text-lg font-semibold`}
                  variant={plan.popular || selectedPlan === plan.id ? 'default' : 'outline'}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSubscribe(plan);
                  }}
                >
                  <CreditCard className="w-5 h-5 mr-2" />
                  {selectedPlan === plan.id ? 'Subscribe Now' : 'Select Plan'}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Comparison */}
        <Card className="mb-16 border-0 shadow-card-primary">
          <CardHeader>
            <CardTitle className="text-center font-playfair text-2xl text-goicure-blue-dark">
              Compare All Features
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-4 px-4">Features</th>
                    {plans.map((plan) => (
                      <th key={plan.id} className="text-center py-4 px-4">
                        <div className="font-semibold text-goicure-blue-dark">{plan.name}</div>
                        <div className="text-sm text-muted-foreground">${plan.price}/{plan.period}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="space-y-2">
                  {[
                    { feature: 'Retreat Listings', basic: '3', premium: 'Unlimited', enterprise: 'Unlimited' },
                    { feature: 'Platform Commission', basic: '10%', premium: '7%', enterprise: '5%' },
                    { feature: 'Featured Placement', basic: '✗', premium: '✓', enterprise: '✓' },
                    { feature: 'Priority Support', basic: '✗', premium: '✓', enterprise: '✓' },
                    { feature: 'Advanced Analytics', basic: '✗', premium: '✓', enterprise: '✓' },
                    { feature: 'Marketing Toolkit', basic: '✗', premium: '✓', enterprise: '✓' },
                    { feature: 'API Access', basic: '✗', premium: '✗', enterprise: '✓' },
                    { feature: 'Dedicated Manager', basic: '✗', premium: '✗', enterprise: '✓' }
                  ].map((row, index) => (
                    <tr key={index} className="border-b hover:bg-gradient-card">
                      <td className="py-4 px-4 font-medium">{row.feature}</td>
                      <td className="py-4 px-4 text-center">{row.basic}</td>
                      <td className="py-4 px-4 text-center">{row.premium}</td>
                      <td className="py-4 px-4 text-center">{row.enterprise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Benefits Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="text-center hover-lift border-0 shadow-card-primary">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-goicure-blue-dark mb-3">Increase Revenue</h3>
              <p className="text-muted-foreground">
                Partners see an average 300% increase in bookings within the first 3 months
              </p>
            </CardContent>
          </Card>
          
          <Card className="text-center hover-lift border-0 shadow-card-primary">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-goicure-blue-dark mb-3">Global Reach</h3>
              <p className="text-muted-foreground">
                Access to our network of 2.5M+ wellness seekers from 150+ countries
              </p>
            </CardContent>
          </Card>
          
          <Card className="text-center hover-lift border-0 shadow-card-primary">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-goicure-blue-dark mb-3">Expert Support</h3>
              <p className="text-muted-foreground">
                Dedicated success team to help optimize your listings and maximize bookings
              </p>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <Card className="border-0 shadow-card-primary">
          <CardHeader>
            <CardTitle className="text-center font-playfair text-2xl text-goicure-blue-dark">
              Frequently Asked Questions
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-6">
              {[
                {
                  q: "Can I change my plan anytime?",
                  a: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately."
                },
                {
                  q: "What happens if I cancel my subscription?",
                  a: "Your retreats remain listed until the end of your billing period. After that, they'll be unpublished but not deleted."
                },
                {
                  q: "Do you offer annual discounts?",
                  a: "Yes! Save 20% when you choose annual billing for any plan."
                },
                {
                  q: "Is there a setup fee?",
                  a: "No setup fees! Just your monthly subscription and commission on successful bookings."
                }
              ].map((faq, index) => (
                <div key={index} className="border-b pb-4">
                  <h4 className="font-semibold text-goicure-blue-dark mb-2">{faq.q}</h4>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-goicure-blue to-goicure-blue-dark text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="font-playfair text-3xl font-bold mb-4">
            Ready to Start Your Journey?
          </h3>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join GoiCure today and transform your wellness business
          </p>
          
          <Button 
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white/20 backdrop-blur-sm px-8 py-4 text-lg"
            onClick={() => handleSubscribe(plans.find(p => p.id === selectedPlan) || plans[1])}
          >
            <Zap className="w-5 h-5 mr-2" />
            Start Free Trial
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PaymentPlans;