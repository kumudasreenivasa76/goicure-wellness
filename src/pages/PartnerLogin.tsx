import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Mail, Lock, Eye, EyeOff, Loader2, ArrowRight, ArrowLeft, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { isValidEmail } from '@/lib/passwordRules';
import { useAuth, DEMO_EMAIL, DEMO_PASSWORD } from '@/contexts/AuthContext';
import logo from '@/assets/goiretreat-logo.png';
import heroImage from '@/assets/partner-hero-retreat.jpg';
import { motion } from 'framer-motion';

const GREEN = '#174D3A';
const INPUT_CLASS =
  'h-12 rounded-xl border-neutral-300 bg-white text-[15px] placeholder:text-neutral-400 focus-visible:ring-1 focus-visible:ring-[#174D3A] focus-visible:ring-offset-0 focus-visible:border-[#174D3A]';
const PRIMARY_BUTTON =
  'w-full h-12 rounded-xl text-base font-semibold text-white bg-[#174D3A] hover:bg-[#123E2F]';
const RESEND_WAIT = 60;

type View = 'signin' | 'forgot' | 'sent';

const PartnerLogin = () => {
  const navigate = useNavigate();
  const { signInAsDemo } = useAuth();

  const handleDemoSignIn = () => {
    signInAsDemo();
    toast.success('Signed in with the demo account');
    navigate('/partner/dashboard');
  };
  const [view, setView] = useState<View>('signin');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [resendIn, setResendIn] = useState(0);

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((n) => n - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error('Please enter email and password');
      return;
    }

    if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
      handleDemoSignIn();
      return;
    }

    setIsLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) throw error;

      if (data.user) {
        toast.success('Welcome back!');
        navigate('/partner/dashboard');
      }
    } catch (error: any) {
      console.error('Login error:', error);
      if (error.message?.includes('Invalid login credentials')) {
        toast.error('Invalid email or password');
      } else if (error.message?.includes('Email not confirmed')) {
        toast.error('Please verify your email first');
      } else {
        toast.error(error.message || 'Failed to sign in');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const sendResetLink = async (e?: React.FormEvent) => {
    e?.preventDefault();

    if (!isValidEmail(email)) {
      toast.error('Please enter a valid email address');
      return;
    }
    if (resendIn > 0) return;

    setIsLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/partner/reset-password`,
      });

      if (error) throw error;

      setResendIn(RESEND_WAIT);
      if (view === 'sent') toast.success('Reset link sent again');
      setView('sent');
    } catch (error: any) {
      console.error('Reset link error:', error);
      if (error.status === 429 || /rate limit|security purposes/i.test(error.message || '')) {
        toast.error('Too many requests. Please wait a minute and try again.');
      } else {
        toast.error(error.message || 'Failed to send reset link');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const backToSignIn = () => {
    setPassword('');
    setView('signin');
  };

  const heading = {
    signin: { label: 'Partner sign in', title: 'Welcome back', text: 'Sign in to manage your retreats, bookings and guests.' },
    forgot: { label: 'Reset password', title: 'Forgot your password?', text: "Enter your account email and we'll send you a link to set a new one." },
    sent: { label: 'Reset password', title: 'Check your inbox', text: '' },
  }[view];

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-10 font-jakarta">
      <img src={heroImage} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-white/10" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 w-full max-w-[460px] rounded-[32px] bg-white/95 backdrop-blur-md shadow-2xl px-7 py-9 sm:px-11 sm:py-10"
      >
        {/* Logo */}
        <div className="flex justify-center mb-7">
          <button onClick={() => navigate('/')} aria-label="GoiRetreat home">
            <img src={logo} alt="GoiRetreat" className="h-11" />
          </button>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] mb-3" style={{ color: GREEN }}>
            {heading.label}
          </p>
          <h1
            className={`font-outfit leading-[1.1] font-semibold tracking-[-0.02em] ${view === 'signin' ? 'text-[34px]' : 'text-[28px]'}`}
            style={{ color: '#0F2F25' }}
          >
            {heading.title}
          </h1>
          <div className="mx-auto mt-4 mb-4 h-[2px] w-10 rounded-full" style={{ backgroundColor: GREEN }} />
          {view === 'sent' ? (
            <div className="space-y-3">
              <p className="text-[15px] leading-relaxed text-neutral-600">We sent a password reset link to</p>
              <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-1.5 text-sm font-semibold text-neutral-900">
                <Mail className="h-4 w-4 shrink-0" style={{ color: GREEN }} />
                <span className="truncate">{email.trim()}</span>
              </p>
            </div>
          ) : (
            <p className="text-[15px] leading-relaxed text-neutral-600 max-w-[300px] mx-auto">{heading.text}</p>
          )}
        </div>

        {view === 'signin' && (
          <>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-sm font-semibold text-neutral-900">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-neutral-500" />
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    className={`pl-12 ${INPUT_CLASS}`}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-sm font-semibold text-neutral-900">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-neutral-500" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    className={`pl-12 pr-12 ${INPUT_CLASS}`}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-900 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-[18px] h-[18px]" /> : <Eye className="w-[18px] h-[18px]" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2.5">
                  <Checkbox
                    id="remember"
                    checked={rememberMe}
                    onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                    className="h-[18px] w-[18px] rounded-[5px] border-neutral-400 data-[state=checked]:bg-[#174D3A] data-[state=checked]:border-[#174D3A] data-[state=checked]:text-white"
                  />
                  <label htmlFor="remember" className="text-sm text-neutral-600 cursor-pointer">
                    Remember me
                  </label>
                </div>
                <button
                  type="button"
                  className="text-sm font-semibold hover:underline"
                  style={{ color: GREEN }}
                  onClick={() => setView('forgot')}
                >
                  Forgot password?
                </button>
              </div>

              <Button type="submit" className={`${PRIMARY_BUTTON} mt-3`} disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in
                    <ArrowRight className="w-[18px] h-[18px] ml-2" />
                  </>
                )}
              </Button>
            </form>

            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 border-t border-neutral-200" />
              <span className="text-sm text-neutral-500">New to GoiRetreat?</span>
              <div className="flex-1 border-t border-neutral-200" />
            </div>

            <Button
              variant="outline"
              className="w-full h-12 rounded-xl text-base font-semibold bg-white border-[#174D3A] text-[#174D3A] hover:bg-[#174D3A]/5 hover:text-[#174D3A]"
              onClick={() => navigate('/partner/onboard')}
            >
              Create partner account
            </Button>

            <div className="mt-5 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 px-4 py-3.5">
              <div className="flex items-center justify-between gap-3">
                <div className="text-left">
                  <p className="text-sm font-semibold text-neutral-900">Just looking around?</p>
                  <p className="mt-0.5 text-xs text-neutral-500">
                    {DEMO_EMAIL} · {DEMO_PASSWORD}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleDemoSignIn}
                  className="shrink-0 h-9 px-4 rounded-full bg-white border border-[#174D3A] text-[13px] font-semibold text-[#174D3A] hover:bg-[#174D3A]/5 transition-colors"
                >
                  Try the demo
                </button>
              </div>
            </div>
          </>
        )}

        {view === 'forgot' && (
          <form onSubmit={sendResetLink} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="reset-email" className="text-sm font-semibold text-neutral-900">Email</Label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-neutral-500" />
                <Input
                  id="reset-email"
                  type="email"
                  autoComplete="email"
                  autoFocus
                  placeholder="you@company.com"
                  className={`pl-12 ${INPUT_CLASS}`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <Button type="submit" className={PRIMARY_BUTTON} disabled={isLoading || resendIn > 0}>
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Sending...
                </>
              ) : resendIn > 0 ? (
                `Send again in ${resendIn}s`
              ) : (
                'Send reset link'
              )}
            </Button>

            <button
              type="button"
              onClick={backToSignIn}
              className="w-full flex items-center justify-center gap-2 text-sm font-semibold hover:underline"
              style={{ color: GREEN }}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to sign in
            </button>
          </form>
        )}

        {view === 'sent' && (
          <div className="space-y-5">
            <ol className="border-y border-neutral-200 py-5">
              {[
                { title: 'Open the email', detail: 'Look for a message from GoiRetreat.' },
                { title: 'Click the reset link', detail: 'It works once and expires in about an hour.' },
                { title: 'Set your new password', detail: 'Then you go straight to your dashboard.' },
              ].map((step, i, all) => (
                <li key={step.title} className="relative flex gap-4 pb-5 last:pb-0">
                  {i < all.length - 1 && (
                    <span className="absolute left-[13px] top-7 bottom-0 w-px bg-neutral-200" aria-hidden="true" />
                  )}
                  <span
                    className="relative flex h-[27px] w-[27px] shrink-0 items-center justify-center rounded-full border bg-white font-outfit text-[13px] font-semibold"
                    style={{ borderColor: GREEN, color: GREEN }}
                  >
                    {i + 1}
                  </span>
                  <div className="pt-0.5 text-left">
                    <p className="text-[15px] font-semibold leading-snug text-neutral-900">{step.title}</p>
                    <p className="mt-0.5 text-[13px] leading-snug text-neutral-500">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="space-y-3">
              <p className="text-center text-[13px] leading-snug text-neutral-500">
                <span className="font-semibold text-neutral-800">Nothing yet?</span> Give it a minute, then check your spam folder.
              </p>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => sendResetLink()}
                  disabled={resendIn > 0 || isLoading}
                  className="h-11 rounded-xl border border-[#174D3A] bg-white text-sm font-semibold text-[#174D3A] hover:bg-[#174D3A]/5 transition-colors disabled:border-neutral-200 disabled:text-neutral-400 disabled:hover:bg-white disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Sending...' : resendIn > 0 ? `Resend in ${resendIn}s` : 'Resend link'}
                </button>
                <button
                  type="button"
                  onClick={backToSignIn}
                  className="h-11 rounded-xl bg-[#174D3A] text-sm font-semibold text-white hover:bg-[#123E2F] transition-colors"
                >
                  Back to sign in
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setView('forgot')}
              className="w-full text-[13px] text-neutral-500 hover:text-neutral-900"
            >
              Used a different email? <span className="font-semibold underline underline-offset-2" style={{ color: GREEN }}>Change it</span>
            </button>
          </div>
        )}

        {/* Security Badge */}
        <div className="flex items-center justify-center gap-2 mt-7 text-sm text-neutral-500">
          <ShieldCheck className="w-4 h-4" />
          <span>Secured with SSL encryption</span>
        </div>
      </motion.div>
    </div>
  );
};

export default PartnerLogin;
