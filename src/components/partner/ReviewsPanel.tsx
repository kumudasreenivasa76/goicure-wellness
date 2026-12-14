import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { 
  Star, MessageSquare, TrendingUp, Sparkles, 
  ThumbsUp, ThumbsDown, Send, Wand2, Filter
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface Review {
  id: string;
  guestName: string;
  guestAvatar?: string;
  rating: number;
  date: string;
  content: string;
  retreat: string;
  replied: boolean;
  sentiment: 'positive' | 'neutral' | 'negative';
}

const mockReviews: Review[] = [
  {
    id: '1',
    guestName: 'Sarah M.',
    rating: 5,
    date: '2025-01-02',
    content: 'Absolutely transformative experience! The morning yoga sessions overlooking the rice terraces were magical. The facilitators were incredibly knowledgeable and caring. Will definitely return!',
    retreat: 'Mindful Yoga Retreat',
    replied: false,
    sentiment: 'positive'
  },
  {
    id: '2',
    guestName: 'Michael T.',
    rating: 4,
    date: '2024-12-28',
    content: 'Great retreat overall. The accommodations were beautiful and the food was excellent. Only suggestion would be to have more varied meditation techniques. Still highly recommend!',
    retreat: 'Ayurvedic Healing Journey',
    replied: true,
    sentiment: 'positive'
  },
  {
    id: '3',
    guestName: 'Emma L.',
    rating: 3,
    date: '2024-12-20',
    content: 'The location was stunning but the schedule felt a bit rushed. Would have appreciated more free time for personal reflection. The evening sessions were wonderful though.',
    retreat: 'Mindful Yoga Retreat',
    replied: false,
    sentiment: 'neutral'
  }
];

const trendingThemes = [
  { theme: 'Morning Yoga', count: 24, sentiment: 'positive' },
  { theme: 'Food Quality', count: 18, sentiment: 'positive' },
  { theme: 'Facilitators', count: 15, sentiment: 'positive' },
  { theme: 'Schedule Pacing', count: 8, sentiment: 'neutral' },
  { theme: 'WiFi', count: 5, sentiment: 'negative' },
];

export function ReviewsPanel() {
  const [reviews] = useState<Review[]>(mockReviews);
  const [activeReply, setActiveReply] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [isGeneratingReply, setIsGeneratingReply] = useState(false);

  const overallRating = 4.7;
  const totalReviews = 156;

  const handleAIReply = (reviewId: string) => {
    setIsGeneratingReply(true);
    setActiveReply(reviewId);
    
    setTimeout(() => {
      setReplyContent("Thank you so much for your thoughtful review! We're thrilled that the morning yoga sessions resonated with you - they're truly one of our most cherished offerings. Your feedback means the world to us, and we can't wait to welcome you back for another transformative journey. 🙏");
      setIsGeneratingReply(false);
    }, 1500);
  };

  const handleSendReply = () => {
    toast.success('Reply sent successfully!');
    setActiveReply(null);
    setReplyContent('');
  };

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-100">
                <Star className="h-5 w-5 text-amber-600 fill-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{overallRating}</p>
                <p className="text-xs text-muted-foreground">Overall Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-100">
                <MessageSquare className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{totalReviews}</p>
                <p className="text-xs text-muted-foreground">Total Reviews</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-100">
                <ThumbsUp className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">92%</p>
                <p className="text-xs text-muted-foreground">Positive</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-primary/10">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">+12%</p>
                <p className="text-xs text-muted-foreground">This Month</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Reviews List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Recent Reviews</h3>
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
          </div>

          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-border/50">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={review.guestAvatar} />
                        <AvatarFallback>{review.guestName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{review.guestName}</p>
                        <p className="text-xs text-muted-foreground">{review.retreat}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={cn(
                              "h-4 w-4",
                              i < review.rating ? "text-amber-500 fill-amber-500" : "text-muted"
                            )}
                          />
                        ))}
                      </div>
                      <Badge variant="outline" className={cn(
                        "text-[10px]",
                        review.sentiment === 'positive' && "border-emerald-200 text-emerald-700",
                        review.sentiment === 'neutral' && "border-amber-200 text-amber-700",
                        review.sentiment === 'negative' && "border-rose-200 text-rose-700"
                      )}>
                        {review.sentiment}
                      </Badge>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4">{review.content}</p>

                  {activeReply === review.id ? (
                    <div className="space-y-3 pt-3 border-t">
                      <Textarea
                        placeholder="Write your response..."
                        value={replyContent}
                        onChange={(e) => setReplyContent(e.target.value)}
                        className="min-h-20"
                      />
                      <div className="flex justify-between">
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-2"
                          onClick={() => handleAIReply(review.id)}
                          disabled={isGeneratingReply}
                        >
                          <Wand2 className={cn("h-4 w-4", isGeneratingReply && "animate-spin")} />
                          AI Suggest
                        </Button>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" onClick={() => setActiveReply(null)}>
                            Cancel
                          </Button>
                          <Button size="sm" className="gap-2" onClick={handleSendReply}>
                            <Send className="h-4 w-4" />
                            Send
                          </Button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between pt-3 border-t">
                      <span className="text-xs text-muted-foreground">
                        {new Date(review.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      {review.replied ? (
                        <Badge variant="secondary" className="text-xs">Replied</Badge>
                      ) : (
                        <Button variant="outline" size="sm" className="gap-2" onClick={() => setActiveReply(review.id)}>
                          <MessageSquare className="h-4 w-4" />
                          Reply
                        </Button>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* AI Sentiment Summary */}
          <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-transparent">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-medium flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                AI Sentiment Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p className="mb-3">
                "Guests consistently praise your morning yoga sessions and the quality of facilitators. Consider featuring these in your marketing."
              </p>
              <p>
                "A few mentions of schedule pacing - you might want to add more free time blocks."
              </p>
            </CardContent>
          </Card>

          {/* Trending Themes */}
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-medium">Trending Themes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {trendingThemes.map((theme, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50">
                  <div className="flex items-center gap-2">
                    {theme.sentiment === 'positive' && <ThumbsUp className="h-4 w-4 text-emerald-500" />}
                    {theme.sentiment === 'neutral' && <span className="h-4 w-4 rounded-full bg-amber-500" />}
                    {theme.sentiment === 'negative' && <ThumbsDown className="h-4 w-4 text-rose-500" />}
                    <span className="text-sm">{theme.theme}</span>
                  </div>
                  <Badge variant="secondary" className="text-xs">{theme.count}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
