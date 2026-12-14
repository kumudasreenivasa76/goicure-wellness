import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Sparkles, 
  Heart, 
  MapPin, 
  Clock, 
  AlertTriangle,
  ChevronRight,
  RefreshCw,
  X,
  Target,
  Lightbulb,
  Shield
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AIAnalysisResult } from '@/hooks/useGuestIntake';

interface IntakeResultsProps {
  result: AIAnalysisResult;
  onClose: () => void;
  onStartOver: () => void;
  embedded?: boolean;
}

export const IntakeResults = ({ result, onClose, onStartOver, embedded = false }: IntakeResultsProps) => {
  const navigate = useNavigate();

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-yellow-500';
    if (score >= 40) return 'text-orange-500';
    return 'text-red-500';
  };

  const getStressColor = (level: string) => {
    switch (level) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'moderate': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleBrowseRetreats = () => {
    // Navigate to search with pre-selected filters
    const params = new URLSearchParams();
    if (result.recommended_retreat_types?.length) {
      params.set('category', result.recommended_retreat_types[0]);
    }
    navigate(`/search?${params.toString()}`);
    onClose();
  };

  const resultsCard = (
    <Card className={`border-2 border-primary/20 shadow-2xl overflow-hidden ${embedded ? '' : 'max-h-[90vh] overflow-y-auto'}`}>
          {/* Header */}
          <CardHeader className="bg-gradient-to-r from-primary via-accent to-primary text-white py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-white/20">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <CardTitle className="text-lg">Your Personalized Match</CardTitle>
                  <p className="text-white/80 text-xs">Based on your wellness profile</p>
                </div>
              </div>
              {!embedded && (
                <Button variant="ghost" size="icon" onClick={onClose} className="text-white hover:bg-white/20 h-8 w-8">
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
          </CardHeader>

          <CardContent className="p-4 space-y-4">
            {/* Personalized Message */}
            <div className="bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 rounded-lg p-3 border border-primary/20">
              <p className="text-sm text-foreground leading-relaxed">
                {result.personalized_message}
              </p>
            </div>

            {/* Score Cards */}
            <div className="grid grid-cols-3 gap-2">
              {/* Wellness Score */}
              <Card className="border">
                <CardContent className="p-2 text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Heart className="w-3 h-3 text-primary" />
                    <span className="text-[10px] font-medium text-muted-foreground">Wellness</span>
                  </div>
                  <div className={`text-2xl font-bold ${getScoreColor(result.wellness_score)}`}>
                    {result.wellness_score}
                  </div>
                  <Progress value={result.wellness_score} className="mt-1 h-1" />
                </CardContent>
              </Card>

              {/* Stress Level */}
              <Card className="border">
                <CardContent className="p-2 text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Target className="w-3 h-3 text-primary" />
                    <span className="text-[10px] font-medium text-muted-foreground">Stress</span>
                  </div>
                  <Badge className={`text-xs px-2 py-0.5 ${getStressColor(result.stress_burnout_level)}`}>
                    {result.stress_burnout_level?.charAt(0).toUpperCase() + result.stress_burnout_level?.slice(1)}
                  </Badge>
                </CardContent>
              </Card>

              {/* Duration */}
              <Card className="border">
                <CardContent className="p-2 text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Clock className="w-3 h-3 text-primary" />
                    <span className="text-[10px] font-medium text-muted-foreground">Duration</span>
                  </div>
                  <p className="text-xs font-semibold text-foreground">
                    {result.suggested_duration}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Recommended Retreat Types */}
            <div className="space-y-2">
              <div className="flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-primary" />
                <h3 className="font-semibold text-sm">Recommended Retreats</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {result.recommended_retreat_types?.map((type, index) => (
                  <Badge 
                    key={index} 
                    className="bg-primary/10 text-primary hover:bg-primary/20 py-1 px-2 text-xs cursor-pointer"
                    onClick={() => {
                      navigate(`/search?category=${encodeURIComponent(type)}`);
                      onClose();
                    }}
                  >
                    {type}
                    <ChevronRight className="w-2.5 h-2.5 ml-0.5" />
                  </Badge>
                ))}
              </div>
            </div>

            {/* Key Insights */}
            <div className="space-y-2">
              <div className="flex items-center gap-1">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                <h3 className="font-semibold text-sm">Key Insights</h3>
              </div>
              <div className="space-y-1.5">
                {result.key_insights?.slice(0, 3).map((insight, index) => (
                  <div key={index} className="flex items-start gap-2 bg-muted/50 rounded-md p-2">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-[10px] font-bold text-primary">{index + 1}</span>
                    </div>
                    <p className="text-xs text-foreground">{insight}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Suggested Locations */}
            <div className="space-y-2">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-primary" />
                <h3 className="font-semibold text-sm">Ideal Locations</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {result.suggested_locations?.map((location, index) => (
                  <Badge key={index} variant="outline" className="py-1 px-2 text-xs">
                    {location}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Urgency Recommendation */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-amber-800 text-xs">Booking Recommendation</h4>
                  <p className="text-[11px] text-amber-700 mt-0.5">{result.urgency_recommendation}</p>
                </div>
              </div>
            </div>

            {/* Safety Considerations */}
            {result.safety_considerations?.length > 0 && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-2.5">
                <div className="flex items-start gap-2">
                  <Shield className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-800 text-xs">Comfort Considerations</h4>
                    <ul className="text-[11px] text-blue-700 mt-0.5 space-y-0.5">
                      {result.safety_considerations.slice(0, 2).map((item, index) => (
                        <li key={index}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-2 pt-2">
              <Button 
                size="sm" 
                className="flex-1 gap-1 text-sm"
                onClick={handleBrowseRetreats}
              >
                Browse Retreats
                <ChevronRight className="w-3 h-3" />
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={onStartOver}
                className="gap-1 text-sm"
              >
                <RefreshCw className="w-3 h-3" />
                Restart
              </Button>
            </div>
          </CardContent>
        </Card>
  );

  if (embedded) {
    return resultsCard;
  }

  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-xl my-4"
        onClick={(e) => e.stopPropagation()}
      >
        {resultsCard}
      </motion.div>
    </div>
  );
};
