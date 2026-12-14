import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Percent, Gift, Clock, Tag } from "lucide-react";
import { useNavigate } from "react-router-dom";

const SpecialOffersSection = () => {
  const navigate = useNavigate();

  const offers = [
    {
      icon: Tag,
      title: "Flash Sale",
      subtitle: "Limited Time Only",
      description: "Up to 30% off on selected retreats. Book within 48 hours!",
      cta: "View Deals",
      badge: "ENDS SOON"
    },
    {
      icon: Percent,
      title: "Early Bird Special",
      subtitle: "Book in Advance",
      description: "Save 20% when you book 3+ months ahead. Best prices guaranteed.",
      cta: "Explore Retreats",
      badge: "SAVE 20%"
    },
    {
      icon: Gift,
      title: "Refer & Earn",
      subtitle: "Share the Wellness",
      description: "Invite friends and get $100 credit for each booking. Win-win!",
      cta: "Get Started",
      badge: "$100 CREDIT"
    },
    {
      icon: Clock,
      title: "Last Minute Deals",
      subtitle: "Spontaneous Escape",
      description: "Flexible dates? Grab amazing deals on retreats starting soon.",
      cta: "See Availability",
      badge: "BARGAIN"
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <Badge variant="secondary" className="mb-4">
            Special Offers
          </Badge>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            Exclusive Deals & Promotions
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Don't miss out on these limited-time wellness retreat offers
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {offers.map((offer, index) => (
            <Card 
              key={index}
              className="group bg-card border hover:border-primary/30 hover:shadow-md transition-all duration-300"
            >
              <CardContent className="p-5">
                {/* Badge */}
                <Badge variant="outline" className="mb-4 text-xs font-medium">
                  {offer.badge}
                </Badge>

                {/* Icon */}
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <offer.icon className="w-5 h-5 text-primary" />
                </div>

                {/* Content */}
                <h3 className="font-semibold text-foreground mb-1">
                  {offer.title}
                </h3>
                <p className="text-xs text-primary font-medium mb-2">
                  {offer.subtitle}
                </p>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {offer.description}
                </p>

                {/* CTA Button */}
                <Button 
                  onClick={() => navigate('/search')}
                  variant="outline"
                  size="sm"
                  className="w-full"
                >
                  {offer.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialOffersSection;
