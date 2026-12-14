import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import sarahImg from '@/assets/testimonial-sarah.jpg';
import davidImg from '@/assets/testimonial-david.jpg';
import emmaImg from '@/assets/testimonial-emma.jpg';
import michaelImg from '@/assets/testimonial-michael.jpg';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah Martinez",
      location: "New York, USA",
      retreat: "7-Day Yoga Retreat in Bali",
      rating: 5,
      text: "This was hands down the most transformative experience of my life. The instructors were world-class, the accommodation was stunning, and I left feeling completely renewed. Worth every penny!",
      date: "March 2024",
      image: sarahImg
    },
    {
      name: "David Chen",
      location: "London, UK",
      retreat: "Ayurveda Detox in Kerala",
      rating: 5,
      text: "The booking process was seamless and the retreat exceeded all expectations. The personalized Ayurvedic treatments and organic meals were incredible. Already planning my next visit!",
      date: "February 2024",
      image: davidImg
    },
    {
      name: "Emma Thompson",
      location: "Sydney, Australia",
      retreat: "Women's Wellness Retreat",
      rating: 5,
      text: "As a solo female traveler, I felt completely safe and supported. Met amazing women from around the world and learned tools I still use daily. The GoiRetreat team made everything effortless.",
      date: "January 2024",
      image: emmaImg
    },
    {
      name: "Michael Rodriguez",
      location: "Toronto, Canada",
      retreat: "Corporate Wellness Program",
      rating: 5,
      text: "Organized a retreat for our team of 20. The planning support was phenomenal, and the experience brought our team closer together. Best investment in employee wellbeing we've made.",
      date: "December 2023",
      image: michaelImg
    }
  ];

  return (
    <div className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-subtle" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              What Our Travelers Say
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real stories from real people who've transformed their lives through wellness
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="glass-card border-2 border-white/50 hover:shadow-glow transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="mb-4">
                  <Quote className="w-8 h-8 text-primary/30" />
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* Author Info */}
                <div className="flex items-start gap-4">
                  <Avatar className="w-14 h-14 border-2 border-primary/20">
                    <AvatarImage src={testimonial.image} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-bold text-foreground">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                        <Badge variant="outline" className="mt-2 text-xs">
                          {testimonial.retreat}
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {testimonial.date}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;
