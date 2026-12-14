import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WelcomePanelProps {
  userName: string;
  userInitials: string;
  avatarUrl?: string;
  journeyStage: 'before' | 'during' | 'after';
}

export const WelcomePanel = ({ userName, userInitials, avatarUrl }: WelcomePanelProps) => {
  const firstName = userName.split(' ')[0];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  
  // Mock upcoming retreat data
  const upcomingRetreat = {
    name: 'Mindful Yoga Retreat',
    location: 'Ubud, Bali',
    daysUntil: 45,
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400'
  };

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-border">
      {/* Left: Greeting */}
      <div className="flex items-center gap-4">
        <Avatar className="h-14 w-14 ring-2 ring-primary/20">
          <AvatarImage src={avatarUrl} alt={userName} />
          <AvatarFallback className="bg-primary text-primary-foreground text-lg font-medium">
            {userInitials}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm text-muted-foreground">{greeting}</p>
          <h1 className="text-2xl font-outfit font-semibold text-foreground">{firstName}</h1>
        </div>
      </div>

      {/* Right: Next Retreat Card */}
      <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 border border-border">
        <img 
          src={upcomingRetreat.image} 
          alt={upcomingRetreat.name}
          className="w-16 h-16 rounded-lg object-cover"
        />
        <div className="flex-1 min-w-0">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">Next Retreat</p>
          <p className="font-medium text-foreground truncate">{upcomingRetreat.name}</p>
          <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {upcomingRetreat.location}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {upcomingRetreat.daysUntil} days
            </span>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="shrink-0">
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};
