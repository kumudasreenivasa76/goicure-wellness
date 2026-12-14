import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { 
  Play, Pause, Volume2, VolumeX, Heart, Sparkles,
  MapPin, Calendar, MessageCircle, ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface HostWelcomeProps {
  hostName?: string;
  hostAvatar?: string;
  hostRole?: string;
  retreatName?: string;
  retreatLocation?: string;
  startDate?: string;
  welcomeMessage?: string;
  videoUrl?: string;
  videoThumbnail?: string;
  onMessageHost?: () => void;
}

export const HostWelcome = ({
  hostName = 'Maya Dewi',
  hostAvatar = 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
  hostRole = 'Lead Facilitator',
  retreatName = 'Mindful Yoga Retreat',
  retreatLocation = 'Ubud, Bali',
  startDate = '2025-03-15',
  welcomeMessage = "Namaste! I'm so excited to welcome you to our sacred space in Bali. This journey you're about to embark on is truly special - a time for deep healing, self-discovery, and reconnection with your true essence.\n\nPlease don't hesitate to reach out if you have any questions before your arrival. I'm here to support you every step of the way.\n\nWith love and light,\nMaya 🙏",
  videoUrl,
  videoThumbnail = 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600',
  onMessageHost
}: HostWelcomeProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showFullMessage, setShowFullMessage] = useState(false);

  const daysUntil = Math.ceil((new Date(startDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  return (
    <Card className="border-border/50 shadow-sm overflow-hidden">
      <CardHeader className="pb-3 bg-gradient-to-r from-primary/5 to-primary/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg shadow-primary/20">
            <Heart className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <CardTitle className="text-lg font-outfit">Welcome Message</CardTitle>
            <p className="text-xs text-muted-foreground mt-0.5">A personal greeting from your host</p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        {/* Video/Image welcome */}
        <div className="relative aspect-video">
          <img 
            src={videoThumbnail}
            alt="Welcome video thumbnail"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          
          {/* Play button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setIsPlaying(!isPlaying);
              toast.info(isPlaying ? 'Video paused' : 'Playing welcome video...');
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-xl"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 text-primary" />
            ) : (
              <Play className="w-6 h-6 text-primary ml-1" />
            )}
          </motion.button>

          {/* Mute button */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 transition-colors"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>

          {/* Retreat info overlay */}
          <div className="absolute bottom-4 left-4 right-16">
            <Badge className="bg-primary/90 text-primary-foreground border-0 mb-2">
              <Sparkles className="w-3 h-3 mr-1" />
              {daysUntil} days until your retreat
            </Badge>
            <h3 className="text-white font-outfit font-medium text-lg">{retreatName}</h3>
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <MapPin className="w-3 h-3" />
              {retreatLocation}
            </div>
          </div>
        </div>

        {/* Host info and message */}
        <div className="p-4 space-y-4">
          {/* Host card */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar className="h-14 w-14 ring-2 ring-primary/20">
                <AvatarImage src={hostAvatar} />
                <AvatarFallback className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
                  {hostName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-full border-2 border-white flex items-center justify-center"
              >
                <span className="text-[10px] text-primary-foreground">✓</span>
              </motion.div>
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-foreground">{hostName}</h4>
              <p className="text-sm text-muted-foreground">{hostRole}</p>
              <p className="text-xs text-muted-foreground mt-1">Usually responds within 2 hours</p>
            </div>
            <Button 
              size="sm" 
              className="gap-1 bg-primary hover:bg-primary/90"
              onClick={onMessageHost}
            >
              <MessageCircle className="w-4 h-4" />
              Reply
            </Button>
          </div>

          {/* Welcome message */}
          <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
            <p className={cn(
              "text-sm text-foreground leading-relaxed whitespace-pre-line",
              !showFullMessage && "line-clamp-4"
            )}>
              {welcomeMessage}
            </p>
            {welcomeMessage.length > 200 && (
              <button
                onClick={() => setShowFullMessage(!showFullMessage)}
                className="text-sm text-primary hover:text-primary/80 font-medium mt-2 flex items-center gap-1"
              >
                {showFullMessage ? 'Show less' : 'Read more'}
                <ChevronRight className={cn(
                  "w-4 h-4 transition-transform",
                  showFullMessage && "rotate-90"
                )} />
              </button>
            )}
          </div>

          {/* Quick actions */}
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1 gap-2 hover:bg-primary/5 hover:border-primary/30"
              onClick={() => toast.success('Gratitude message sent to host! 💚')}
            >
              <Heart className="w-4 h-4 text-primary" />
              Send Gratitude
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1 gap-2 hover:bg-primary/5 hover:border-primary/30"
              onClick={() => toast.info('Opening call scheduler...')}
            >
              <Calendar className="w-4 h-4" />
              Schedule Call
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
