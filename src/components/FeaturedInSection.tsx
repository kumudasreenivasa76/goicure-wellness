import { Card } from '@/components/ui/card';
import forbesImg from '@/assets/media-forbes.jpg';
import cnnImg from '@/assets/media-cnn.jpg';
import condeNastImg from '@/assets/media-conde-nast.jpg';
import timesImg from '@/assets/media-times.jpg';
import vogueImg from '@/assets/media-vogue.jpg';
import travelLeisureImg from '@/assets/media-travel-leisure.jpg';

const FeaturedInSection = () => {
  const mediaLogos = [
    { name: "Forbes", tagline: "Best Wellness Platform 2024", image: forbesImg },
    { name: "CNN Travel", tagline: "Top 10 Wellness Websites", image: cnnImg },
    { name: "Condé Nast", tagline: "Editor's Pick", image: condeNastImg },
    { name: "The Times", tagline: "Transforming Wellness Travel", image: timesImg },
    { name: "Vogue", tagline: "Best Retreat Marketplace", image: vogueImg },
    { name: "Travel + Leisure", tagline: "Must-Use Travel Platform", image: travelLeisureImg }
  ];

  return (
    <div className="relative py-12 overflow-hidden bg-background/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-6">
            As Featured In
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {mediaLogos.map((media, index) => (
            <Card 
              key={index}
              className="glass-card border-2 border-white/50 hover:shadow-md transition-all duration-300 hover:-translate-y-1 group overflow-hidden"
            >
              <div className="p-6 text-center">
                <div className="aspect-video w-full mb-3 flex items-center justify-center overflow-hidden rounded-lg bg-white/50 p-4">
                  <img 
                    src={media.image} 
                    alt={media.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="text-xs text-muted-foreground font-medium">
                  {media.tagline}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Trust Bar */}
        <div className="mt-12 text-center">
          <div className="flex flex-wrap items-center justify-center gap-8 text-muted-foreground text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="font-semibold">Trusted by 50,000+ travelers</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-semibold">4.9/5 average rating</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent-light animate-pulse" />
              <span className="font-semibold">ISO certified platform</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedInSection;
