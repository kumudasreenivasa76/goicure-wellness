import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Lock, Eye, EyeOff, Loader2, Check, CheckCircle2, AlertCircle, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { PASSWORD_RULES, isStrongPassword } from '@/lib/passwordRules';
import logo from '@/assets/goiretreat-logo.png';
import heroImage from '@/assets/partner-hero-retreat.jpg';

const GREEN = '#174D3A';
const INPUT_CLASS =
  'pl-12 pr-12 h-12 rounded-xl border-neutral-300 bg-white text-[15px] placeholder:text-neutral-400 focus-visible:ring-1 focus-visible:ring-[#174D3A] focus-visible:ring-offset-0 focus-visible:border-[#174D3A]';
const PRIMARY_BUTTON =
  'w-full h-12 rounded-xl text-base font-semibold text-white bg-[#174D3A] hover:bg-[#123E2F]';

// checking: reading the link; ready: link accepted, show the form;
// invalid: link missing, used or expired; done: password changed.
type Status = 'checking' | 'ready' | 'invalid' | 'done';

const PartnerResetPassword = () => {
  const navigate = useNavigate();
  const isPartner = window.location.pathname.startsWith('/partner');
  const signInPath = isPartner ? '/partner-login' : '/auth';
  const [status, setStatus] = useState<Status>('checking');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    let active = true;
    const settle = (next: Status) => {
      if (active) setStatus((current) => (current === 'checking' ? next : current));
    };

    // Supabase reports a used or expired link in the URL itself.
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    const query = new URLSearchParams(window.location.search);
    if (hash.get('error') || hash.get('error_code') || query.get('error') || query.get('error_code')) {
      setStatus('invalid');
      return;
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session && (event === 'PASSWORD_RECOVERY' || event === 'SIGNED_IN' || event === 'INITIAL_SESSION')) {
        settle('ready');
      }
    });

    // The reset link signs the person in. No session means no valid link.
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        settle('ready');
      } else {
        // Give a link that is still being exchanged a moment to finish.
        setTimeout(() => settle('invalid'), 2500);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const passwordsMatch = password.length > 0 && password === confirmPassword;
  const canSubmit = isStrongPassword(password) && passwordsMatch;

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isStrongPassword(password)) {
      toast.error('Your password does not meet all the requirements yet');
      return;
    }
    if (!passwordsMatch) {
      toast.error('Passwords do not match');
      return;
    }

    setIsLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;

      // Clear the one-time link from the address bar.
      window.history.replaceState(null, '', window.location.pathname);
      setPassword('');
      setConfirmPassword('');
      setStatus('done');
    } catch (error: any) {
      console.error('Password reset error:', error);
      const message: string = error.message || '';
      if (/session|jwt|expired|not authenticated/i.test(message)) {
        setStatus('invalid');
      } else if (/different from the old password|same password/i.test(message)) {
        toast.error('Choose a password you have not used on this account before');
      } else {
        toast.error(message || 'Failed to reset password');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const heading = {
    checking: { title: 'One moment', text: 'Checking your reset link.' },
    ready: { title: 'Set a new password', text: isPartner ? 'Choose a new password for your partner account.' : 'Choose a new password for your account.' },
    invalid: { title: 'This link has expired', text: 'Reset links work once and only for a short time. Request a new one to continue.' },
    done: { title: 'Password updated', text: 'Your new password is saved. You are signed in and ready to go.' },
  }[status];

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-10 font-jakarta">
      <img src={heroImage} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-white/10" />

      <div className="relative z-10 w-full max-w-[460px] rounded-[32px] bg-white/95 backdrop-blur-md shadow-2xl px-7 py-9 sm:px-11 sm:py-10">
        <div className="flex justify-center mb-7">
          <button onClick={() => navigate('/')} aria-label="GoiRetreat home">
            <img src={logo} alt="GoiRetreat" className="h-11" />
          </button>
        </div>

        <div className="text-center mb-8">
          {status === 'done' && (
            <CheckCircle2 className="mx-auto mb-4 h-11 w-11" style={{ color: GREEN }} />
          )}
          {status === 'invalid' && <AlertCircle className="mx-auto mb-4 h-11 w-11 text-amber-600" />}
          {status === 'checking' && (
            <Loader2 className="mx-auto mb-4 h-9 w-9 animate-spin" style={{ color: GREEN }} />
          )}
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] mb-3" style={{ color: GREEN }}>
            Reset password
          </p>
          <h1 className="font-outfit text-[28px] leading-[1.1] font-semibold tracking-[-0.02em]" style={{ color: '#0F2F25' }}>
            {heading.title}
          </h1>
          <div className="mx-auto mt-4 mb-4 h-[2px] w-10 rounded-full" style={{ backgroundColor: GREEN }} />
          <p className="text-[15px] leading-relaxed text-neutral-600 max-w-[320px] mx-auto">{heading.text}</p>
        </div>

        {status === 'ready' && (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-sm font-semibold text-neutral-900">New password</Label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-neutral-500" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  autoFocus
                  placeholder="Create a password"
                  className={INPUT_CLASS}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-900"
                >
                  {showPassword ? <EyeOff className="w-[18px] h-[18px]" /> : <Eye className="w-[18px] h-[18px]" />}
                </button>
              </div>
            </div>

            <ul className="rounded-2xl bg-neutral-100 px-4 py-3 space-y-1.5">
              {PASSWORD_RULES.map((rule) => {
                const met = rule.test(password);
                return (
                  <li key={rule.label} className={`flex items-center gap-2 text-xs ${met ? 'text-neutral-900' : 'text-neutral-500'}`}>
                    <span
                      className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border"
                      style={met ? { backgroundColor: GREEN, borderColor: GREEN } : { borderColor: '#a3a3a3' }}
                    >
                      {met && <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />}
                    </span>
                    {rule.label}
                  </li>
                );
              })}
            </ul>

            <div className="space-y-1.5">
              <Label htmlFor="confirmPassword" className="text-sm font-semibold text-neutral-900">Confirm new password</Label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-neutral-500" />
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Type it again"
                  className={INPUT_CLASS}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-900"
                >
                  {showConfirmPassword ? <EyeOff className="w-[18px] h-[18px]" /> : <Eye className="w-[18px] h-[18px]" />}
                </button>
              </div>
              {confirmPassword.length > 0 && !passwordsMatch && (
                <p className="text-xs text-red-600" role="alert">Passwords do not match yet.</p>
              )}
            </div>

            <Button type="submit" className={`${PRIMARY_BUTTON} mt-2`} disabled={isLoading || !canSubmit}>
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save new password'
              )}
            </Button>
          </form>
        )}

        {status === 'invalid' && (
          <div className="space-y-3">
            <Button className={PRIMARY_BUTTON} onClick={() => navigate(signInPath)}>
              Request a new link
            </Button>
            <p className="text-center text-xs text-neutral-500">
              On the sign-in page, choose the forgot password link.
            </p>
          </div>
        )}

        {status === 'done' && (
          <Button className={PRIMARY_BUTTON} onClick={() => navigate(isPartner ? '/partner/dashboard' : '/')}>
            {isPartner ? 'Go to dashboard' : 'Continue'}
          </Button>
        )}

        {(status === 'ready' || status === 'checking') && (
          <button
            type="button"
            onClick={() => navigate(signInPath)}
            className="mt-5 w-full text-sm text-neutral-600 hover:text-neutral-900"
          >
            Remembered it? <span className="font-semibold underline underline-offset-2" style={{ color: GREEN }}>Sign in</span>
          </button>
        )}

        <div className="flex items-center justify-center gap-2 mt-7 text-sm text-neutral-500">
          <ShieldCheck className="w-4 h-4" />
          <span>Secured with SSL encryption</span>
        </div>
      </div>
    </div>
  );
};

export default PartnerResetPassword;
