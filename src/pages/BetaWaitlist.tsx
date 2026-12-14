import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { Sparkles, CheckCircle2 } from 'lucide-react';

const betaWaitlistSchema = z.object({
  fullName: z.string()
    .trim()
    .min(2, { message: "Name must be at least 2 characters" })
    .max(100, { message: "Name must be less than 100 characters" }),
  email: z.string()
    .trim()
    .email({ message: "Invalid email address" })
    .max(255, { message: "Email must be less than 255 characters" }),
  countryCity: z.string()
    .trim()
    .max(200, { message: "Location must be less than 200 characters" })
    .optional(),
  reason: z.string()
    .min(1, { message: "Please select a reason" }),
  comfortLevel: z.string()
    .min(1, { message: "Please select your comfort level" }),
  comments: z.string()
    .trim()
    .max(1000, { message: "Comments must be less than 1000 characters" })
    .optional(),
});

type BetaWaitlistFormData = z.infer<typeof betaWaitlistSchema>;

export default function BetaWaitlist() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<BetaWaitlistFormData>({
    resolver: zodResolver(betaWaitlistSchema),
  });

  const onSubmit = async (data: BetaWaitlistFormData) => {
    setIsSubmitting(true);
    
    try {
      // TODO: Uncomment once beta_waitlist table migration is approved and run
      // const { error } = await supabase
      //   .from('beta_waitlist')
      //   .insert([
      //     {
      //       full_name: data.fullName,
      //       email: data.email,
      //       country_city: data.countryCity || null,
      //       reason: data.reason,
      //       comfort_level: data.comfortLevel,
      //       comments: data.comments || null,
      //     },
      //   ]);

      // if (error) throw error;

      // Temporary: Just show success without DB insert
      console.log('Beta waitlist submission:', data);

      setIsSubmitted(true);
      toast.success('Successfully joined the waitlist!');
    } catch (error: any) {
      console.error('Error submitting form:', error);
      toast.error(error.message || 'Failed to submit. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <>
        <Header />
        <div className="min-h-screen pt-20 pb-12 bg-gradient-to-b from-background to-secondary/20">
          <div className="container max-w-2xl mx-auto px-4">
            <Card className="text-center py-12 glass-card">
              <CardContent className="space-y-6">
                <div className="w-20 h-20 mx-auto rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-green-600 dark:text-green-400" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold gradient-text">You're on the list!</h2>
                  <p className="text-muted-foreground text-lg">
                    Thank you for joining the GoiRetreats Beta Waitlist.
                  </p>
                </div>
                <div className="bg-secondary/30 rounded-lg p-6 text-left space-y-2">
                  <h3 className="font-semibold text-lg">What happens next?</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>We'll send you an invitation email with access details</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>You'll get early access to test our AI-powered platform</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Your feedback will help shape the final product</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Beta testers get exclusive lifetime benefits!</span>
                    </li>
                  </ul>
                </div>
                <Button onClick={() => window.location.href = '/'} size="lg">
                  Return to Homepage
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen pt-20 pb-12 bg-gradient-to-b from-background to-secondary/20">
        <div className="container max-w-3xl mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-12 space-y-4 fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Limited Beta Access</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold gradient-text">
              Join the GoiRetreats Beta Waitlist
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get early access to test the new AI-powered wellness retreat platform before we launch.
              This beta is for user testing only — no bookings, no payments.
            </p>
          </div>

          {/* Form Card */}
          <Card className="glass-card hover-lift">
            <CardHeader>
              <CardTitle>Beta Tester Application</CardTitle>
              <CardDescription>
                Fill out this quick form to join our exclusive beta testing community
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    placeholder="Enter your full name"
                    {...register('fullName')}
                    aria-invalid={errors.fullName ? 'true' : 'false'}
                  />
                  {errors.fullName && (
                    <p className="text-sm text-destructive">{errors.fullName.message}</p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    {...register('email')}
                    aria-invalid={errors.email ? 'true' : 'false'}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email.message}</p>
                  )}
                </div>

                {/* Country/City */}
                <div className="space-y-2">
                  <Label htmlFor="countryCity">Country / City (Optional)</Label>
                  <Input
                    id="countryCity"
                    placeholder="e.g., New York, USA"
                    {...register('countryCity')}
                    aria-invalid={errors.countryCity ? 'true' : 'false'}
                  />
                  {errors.countryCity && (
                    <p className="text-sm text-destructive">{errors.countryCity.message}</p>
                  )}
                </div>

                {/* Reason */}
                <div className="space-y-2">
                  <Label htmlFor="reason">Why do you want to join the beta? *</Label>
                  <Select
                    onValueChange={(value) => setValue('reason', value)}
                    value={watch('reason')}
                  >
                    <SelectTrigger id="reason" aria-invalid={errors.reason ? 'true' : 'false'}>
                      <SelectValue placeholder="Select a reason" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="test-platform">I want to test the platform</SelectItem>
                      <SelectItem value="curious-retreats">I'm curious about wellness retreats</SelectItem>
                      <SelectItem value="love-ai">I love AI products and want to try early versions</SelectItem>
                      <SelectItem value="give-feedback">I want to give feedback and help improve</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.reason && (
                    <p className="text-sm text-destructive">{errors.reason.message}</p>
                  )}
                </div>

                {/* Comfort Level */}
                <div className="space-y-2">
                  <Label htmlFor="comfortLevel">How comfortable are you testing early features? *</Label>
                  <Select
                    onValueChange={(value) => setValue('comfortLevel', value)}
                    value={watch('comfortLevel')}
                  >
                    <SelectTrigger id="comfortLevel" aria-invalid={errors.comfortLevel ? 'true' : 'false'}>
                      <SelectValue placeholder="Select your comfort level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="very-comfortable">Very comfortable</SelectItem>
                      <SelectItem value="comfortable">Comfortable</SelectItem>
                      <SelectItem value="beginner">Beginner tester</SelectItem>
                      <SelectItem value="new">New to testing</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.comfortLevel && (
                    <p className="text-sm text-destructive">{errors.comfortLevel.message}</p>
                  )}
                </div>

                {/* Comments */}
                <div className="space-y-2">
                  <Label htmlFor="comments">Any comments or expectations? (Optional)</Label>
                  <Textarea
                    id="comments"
                    placeholder="Share any thoughts, expectations, or questions..."
                    rows={4}
                    {...register('comments')}
                    aria-invalid={errors.comments ? 'true' : 'false'}
                  />
                  {errors.comments && (
                    <p className="text-sm text-destructive">{errors.comments.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Join Beta Waitlist'}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  By submitting this form, you agree to receive beta testing updates and early access information.
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Benefits Section */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <Card className="text-center hover-lift">
              <CardContent className="pt-6">
                <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Early Access</h3>
                <p className="text-sm text-muted-foreground">
                  Be the first to experience our AI-powered platform
                </p>
              </CardContent>
            </Card>
            <Card className="text-center hover-lift">
              <CardContent className="pt-6">
                <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Shape the Product</h3>
                <p className="text-sm text-muted-foreground">
                  Your feedback directly influences development
                </p>
              </CardContent>
            </Card>
            <Card className="text-center hover-lift">
              <CardContent className="pt-6">
                <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Exclusive Benefits</h3>
                <p className="text-sm text-muted-foreground">
                  Beta testers receive special lifetime perks
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
