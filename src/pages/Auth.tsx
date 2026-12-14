import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useAuth, DEMO_EMAIL, DEMO_PASSWORD } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { z } from 'zod';
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Loader2,
  ArrowLeft
} from 'lucide-react';

// Import background image
import heroImage from '@/assets/partner-hero-retreat.jpg';
import logo from '@/assets/goiretreat-logo.png';

// Validation schemas
const emailSchema = z.string().email('Please enter a valid email address').max(255);
const passwordSchema = z.string().min(8, 'Password must be at least 8 characters');
const nameSchema = z.string().min(2, 'Name must be at least 2 characters').max(100);

const Auth = () => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    agreeToTerms: false
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const { signIn, signUp, signInWithGoogle, signInAsDemo, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleForgotPassword = async () => {
    const email = formData.email.trim();
    if (!emailSchema.safeParse(email).success) {
      toast.error('Enter your email address above first, then click Forgot?');
      return;
    }
    if (email.toLowerCase() === DEMO_EMAIL) {
      toast.info(`The demo account password is ${DEMO_PASSWORD}`);
      return;
    }
    setIsLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setIsLoading(false);
    if (error) {
      toast.error(
        error.status === 429
          ? 'Too many requests. Please wait a minute and try again.'
          : error.message || 'Failed to send reset link'
      );
      return;
    }
    toast.success(`If an account exists for ${email}, a reset link is on its way.`);
  };
  
  const from = (location.state as any)?.from?.pathname || '/';

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate(from, { replace: true });
    }
  }, [user, navigate, from]);

  const validateField = (name: string, value: string) => {
    try {
      switch (name) {
        case 'email':
          emailSchema.parse(value);
          break;
        case 'password':
          passwordSchema.parse(value);
          break;
        case 'fullName':
          nameSchema.parse(value);
          break;
      }
      setErrors(prev => ({ ...prev, [name]: '' }));
      return true;
    } catch (err) {
      if (err instanceof z.ZodError) {
        setErrors(prev => ({ ...prev, [name]: err.issues[0].message }));
      }
      return false;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    setFormData(prev => ({ ...prev, [name]: newValue }));
    
    if (type !== 'checkbox') {
      validateField(name, value);
    }
  };

  const handleDemoSignIn = () => {
    signInAsDemo();
    toast.success('Signed in with the demo account');
    navigate(from, { replace: true });
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      emailSchema.parse(formData.email);
      passwordSchema.parse(formData.password);
    } catch (err) {
      if (err instanceof z.ZodError && err.issues.length > 0) {
        toast.error(err.issues[0].message);
        setIsLoading(false);
        return;
      }
    }

    const { error } = await signIn(formData.email, formData.password);
    
    if (error) {
      toast.error(error.message || 'Sign in failed. Please check your credentials.');
    } else {
      toast.success('Welcome back!');
      navigate(from, { replace: true });
    }
    
    setIsLoading(false);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Validation
    try {
      emailSchema.parse(formData.email);
      passwordSchema.parse(formData.password);
      if (mode === 'signup') {
        nameSchema.parse(formData.fullName);
      }
    } catch (err) {
      if (err instanceof z.ZodError && err.issues.length > 0) {
        toast.error(err.issues[0].message);
        setIsLoading(false);
        return;
      }
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords don't match");
      setIsLoading(false);
      return;
    }

    if (!formData.agreeToTerms) {
      toast.error('Please agree to the terms and conditions');
      setIsLoading(false);
      return;
    }

    const { error } = await signUp(formData.email, formData.password, {
      full_name: formData.fullName
    });

    if (error) {
      if (error.message.includes('already registered')) {
        toast.error('This email is already registered. Please sign in instead.');
      } else {
        toast.error(error.message || 'Sign up failed. Please try again.');
      }
    } else {
      toast.success('Account created! Please check your email to verify your account.');
    }
    
    setIsLoading(false);
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    const { error } = await signInWithGoogle();
    if (error) {
      toast.error('Google sign in failed. Please try again.');
    }
    setIsLoading(false);
  };

  return (
    <div className="relative min-h-screen flex items-start sm:items-center justify-center px-4 py-10 font-jakarta">
      <img src={heroImage} alt="" className="fixed inset-0 w-full h-full object-cover" />
      <div className="fixed inset-0 bg-white/10" />

      <div className="relative z-10 w-full max-w-[460px] rounded-[32px] bg-white/95 backdrop-blur-md shadow-2xl px-7 py-8 sm:px-11 sm:py-9">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="flex justify-center mt-2 mb-7">
          <button onClick={() => navigate('/')} aria-label="GoiRetreat home">
            <img src={logo} alt="GoiRetreat" className="h-11" />
          </button>
        </div>

          <div className="w-full">
            {/* Mode Toggle */}
            <div className="flex gap-1 p-1 bg-neutral-100 rounded-xl mb-8">
              <button
                onClick={() => setMode('signin')}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${
                  mode === 'signin'
                    ? 'bg-white shadow-sm text-[#174D3A]'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setMode('signup')}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${
                  mode === 'signup'
                    ? 'bg-white shadow-sm text-[#174D3A]'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Sign Up
              </button>
            </div>

            <AnimatePresence mode="wait">
              {mode === 'signin' ? (
                <motion.div
                  key="signin"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="mb-7 text-center">
                    <h1 className="font-outfit text-[32px] leading-[1.1] font-semibold tracking-[-0.02em] text-[#0F2F25] mb-3">
                      Welcome back
                    </h1>
                    <p className="text-[15px] leading-relaxed text-neutral-600">
                      Sign in to continue your wellness journey
                    </p>
                  </div>

                  <form onSubmit={handleSignIn} className="space-y-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="signin-email" className="text-sm font-semibold text-neutral-900">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="signin-email"
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="pl-11 h-12 rounded-xl border-neutral-300 bg-white text-[15px] placeholder:text-neutral-400 focus-visible:ring-1 focus-visible:ring-[#174D3A] focus-visible:ring-offset-0 focus-visible:border-[#174D3A]"
                          required
                        />
                      </div>
                      {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between">
                        <Label htmlFor="signin-password" className="text-sm font-semibold text-neutral-900">Password</Label>
                        <button 
                          type="button" 
                          className="text-xs font-semibold text-[#174D3A] hover:underline"
                          onClick={handleForgotPassword}
                        >
                          Forgot?
                        </button>
                      </div>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="signin-password"
                          name="password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          value={formData.password}
                          onChange={handleInputChange}
                          className="pl-11 pr-11 h-12 rounded-xl border-neutral-300 bg-white text-[15px] placeholder:text-neutral-400 focus-visible:ring-1 focus-visible:ring-[#174D3A] focus-visible:ring-offset-0 focus-visible:border-[#174D3A]"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <Button type="submit" className="w-full h-12 rounded-xl text-base font-semibold text-white bg-[#174D3A] hover:bg-[#123E2F]" disabled={isLoading}>
                      {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Sign In'}
                    </Button>
                  </form>

                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-neutral-200" />
                    </div>
                    <div className="relative flex justify-center">
                      <span className="bg-white px-3 text-sm text-neutral-500">or</span>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    className="w-full h-12 rounded-xl text-[15px] font-semibold bg-white border-neutral-300 text-neutral-900 hover:bg-neutral-50"
                    onClick={handleGoogleSignIn}
                    disabled={isLoading}
                  >
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Continue with Google
                  </Button>

                  <Button
                    type="button"
                    variant="secondary"
                    className="w-full h-12 mt-3 rounded-xl text-[15px] font-semibold bg-white border-[#174D3A] text-[#174D3A] hover:bg-[#174D3A]/5 hover:text-[#174D3A]"
                    onClick={handleDemoSignIn}
                    disabled={isLoading}
                  >
                    Try the demo account
                  </Button>
                  <p className="text-xs text-muted-foreground text-center mt-2">
                    Demo login: {DEMO_EMAIL} / {DEMO_PASSWORD}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="signup"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="mb-7 text-center">
                    <h1 className="font-outfit text-[32px] leading-[1.1] font-semibold tracking-[-0.02em] text-[#0F2F25] mb-3">
                      Create account
                    </h1>
                    <p className="text-[15px] leading-relaxed text-neutral-600">
                      Start your wellness journey today
                    </p>
                  </div>

                  <form onSubmit={handleSignUp} className="space-y-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="fullName" className="text-sm font-semibold text-neutral-900">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="fullName"
                          name="fullName"
                          placeholder="John Doe"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          className="pl-11 h-12 rounded-xl border-neutral-300 bg-white text-[15px] placeholder:text-neutral-400 focus-visible:ring-1 focus-visible:ring-[#174D3A] focus-visible:ring-offset-0 focus-visible:border-[#174D3A]"
                          required
                        />
                      </div>
                      {errors.fullName && <p className="text-xs text-destructive">{errors.fullName}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="signup-email" className="text-sm font-semibold text-neutral-900">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="signup-email"
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="pl-11 h-12 rounded-xl border-neutral-300 bg-white text-[15px] placeholder:text-neutral-400 focus-visible:ring-1 focus-visible:ring-[#174D3A] focus-visible:ring-offset-0 focus-visible:border-[#174D3A]"
                          required
                        />
                      </div>
                      {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="signup-password" className="text-sm font-semibold text-neutral-900">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="signup-password"
                          name="password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Min. 8 characters"
                          value={formData.password}
                          onChange={handleInputChange}
                          className="pl-11 pr-11 h-12 rounded-xl border-neutral-300 bg-white text-[15px] placeholder:text-neutral-400 focus-visible:ring-1 focus-visible:ring-[#174D3A] focus-visible:ring-offset-0 focus-visible:border-[#174D3A]"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="confirmPassword" className="text-sm font-semibold text-neutral-900">Confirm Password</Label>
                      <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className="px-4 h-12 rounded-xl border-neutral-300 bg-white text-[15px] placeholder:text-neutral-400 focus-visible:ring-1 focus-visible:ring-[#174D3A] focus-visible:ring-offset-0 focus-visible:border-[#174D3A]"
                        required
                      />
                    </div>

                    <div className="flex items-start gap-2">
                      <Checkbox
                        className="mt-0.5 border-neutral-400 data-[state=checked]:bg-[#174D3A] data-[state=checked]:border-[#174D3A] data-[state=checked]:text-white"
                        id="agreeToTerms"
                        name="agreeToTerms"
                        checked={formData.agreeToTerms}
                        onCheckedChange={(checked) => 
                          setFormData(prev => ({ ...prev, agreeToTerms: checked === true }))
                        }
                      />
                      <label htmlFor="agreeToTerms" className="text-xs text-muted-foreground leading-tight">
                        I agree to the <a href="/terms" className="[font-size:inherit] font-semibold text-[#174D3A] hover:underline">Terms</a> and{' '}
                        <a href="/privacy" className="[font-size:inherit] font-semibold text-[#174D3A] hover:underline">Privacy Policy</a>
                      </label>
                    </div>

                    <Button type="submit" className="w-full h-12 rounded-xl text-base font-semibold text-white bg-[#174D3A] hover:bg-[#123E2F]" disabled={isLoading}>
                      {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Create Account'}
                    </Button>
                  </form>

                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-neutral-200" />
                    </div>
                    <div className="relative flex justify-center">
                      <span className="bg-white px-3 text-sm text-neutral-500">or</span>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    className="w-full h-12 rounded-xl text-[15px] font-semibold bg-white border-neutral-300 text-neutral-900 hover:bg-neutral-50"
                    onClick={handleGoogleSignIn}
                    disabled={isLoading}
                  >
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Continue with Google
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="text-center text-xs text-muted-foreground mt-8">
              By continuing, you agree to our{' '}
              <a href="/terms" className="[font-size:inherit] font-semibold text-[#174D3A] hover:underline">Terms</a> &{' '}
              <a href="/privacy" className="[font-size:inherit] font-semibold text-[#174D3A] hover:underline">Privacy Policy</a>
            </p>
          </div>
      </div>
    </div>
  );
};

export default Auth;
