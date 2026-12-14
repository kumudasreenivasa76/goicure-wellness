import { Shield, Heart, Award, Users, Clock, Globe } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const TrustSection = () => {
  const stats = [
    { value: "500+", label: "Verified Retreats", icon: Shield },
    { value: "50K+", label: "Happy Travelers", icon: Users },
    { value: "4.9/5", label: "Average Rating", icon: Award },
    { value: "24/7", label: "Concierge Support", icon: Clock },
  ];

  const trustBadges = [
    { icon: Shield, text: "Best Price Guarantee" },
    { icon: Heart, text: "Free Cancellation" },
    { icon: Award, text: "Quality Verified" },
    { icon: Globe, text: "Global Coverage" },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Stats Section */}
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">
          <span className="bg-gradient-primary bg-clip-text text-transparent">
            Trusted by Wellness Seekers Worldwide
          </span>
        </h2>
        <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
          Join thousands of travelers who've discovered their perfect wellness journey with us
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <Card 
            key={index}
            className="glass-card border-2 border-white/50 hover:shadow-glow transition-all duration-300 hover:-translate-y-1"
          >
            <CardContent className="p-4 text-center">
              <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-gradient-primary flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <div className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-1">
                {stat.value}
              </div>
              <div className="text-xs font-medium text-muted-foreground">
                {stat.label}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Trust Badges */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {trustBadges.map((badge, index) => (
          <div 
            key={index}
            className="flex items-center gap-2 p-3 glass-card border-2 border-white/50 rounded-lg hover:shadow-md transition-all"
          >
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <badge.icon className="w-4 h-4 text-primary" />
            </div>
            <span className="text-xs font-semibold text-foreground">{badge.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrustSection;
