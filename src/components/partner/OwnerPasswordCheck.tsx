import { useCallback, useRef, useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { DEMO_PASSWORD, useAuth } from "@/contexts/AuthContext";

/**
 * Asks the account owner to type their password before a team change.
 *
 *   const { confirmOwner, ownerPasswordDialog } = useOwnerPasswordCheck(ownerId);
 *   if (!(await confirmOwner("invite a teammate"))) return;
 *
 * Render `ownerPasswordDialog` once in the page. Pass the organization's
 * owner id when it is known, so other team members are turned away.
 */
export function useOwnerPasswordCheck(ownerId?: string | null) {
  const { user, isDemo } = useAuth();
  const [open, setOpen] = useState(false);
  const [action, setAction] = useState("change your team");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");
  const resolver = useRef<((ok: boolean) => void) | null>(null);

  const finish = (ok: boolean) => {
    resolver.current?.(ok);
    resolver.current = null;
    setOpen(false);
    setPassword("");
    setShow(false);
    setError("");
  };

  const confirmOwner = useCallback(
    (what = "change your team"): Promise<boolean> => {
      if (!user) {
        toast.error("Sign in as the account owner to change the team.");
        return Promise.resolve(false);
      }
      if (ownerId && user.id !== ownerId) {
        toast.error("Only the account owner can change the team.");
        return Promise.resolve(false);
      }
      setAction(what);
      setOpen(true);
      return new Promise<boolean>((resolve) => {
        resolver.current = resolve;
      });
    },
    [user, ownerId]
  );

  const check = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!user || !password || checking) return;

    setChecking(true);
    setError("");
    let ok = false;

    if (isDemo) {
      ok = password === DEMO_PASSWORD;
    } else if (user.email) {
      // Signing in again with the same email is how the password is checked.
      const { error: signInError } = await supabase.auth.signInWithPassword({ email: user.email, password });
      ok = !signInError;
      if (signInError && !/invalid login credentials/i.test(signInError.message)) {
        setChecking(false);
        setError("Couldn't check your password just now. Please try again.");
        return;
      }
    }

    setChecking(false);
    if (!ok) {
      setError("That password isn't right.");
      setPassword("");
      return;
    }
    finish(true);
  };

  const ownerPasswordDialog = (
    <Dialog open={open} onOpenChange={(next) => !next && finish(false)}>
      <DialogContent className="sm:max-w-sm rounded-xl font-jakarta">
        <form onSubmit={check} className="space-y-5">
          <DialogHeader>
            <DialogTitle className="text-base font-semibold text-neutral-900">Confirm it's you</DialogTitle>
            <DialogDescription className="text-[13px] leading-snug text-neutral-500">
              Enter the account owner's password to {action}.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-1.5">
            <Label htmlFor="owner-password" className="text-[13px] font-medium text-neutral-700">Password</Label>
            <div className="relative">
              <Input
                id="owner-password"
                type={show ? "text" : "password"}
                autoComplete="current-password"
                autoFocus
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError("");
                }}
                aria-invalid={!!error}
                aria-describedby={error ? "owner-password-error" : undefined}
                className={`h-10 rounded-lg pr-10 text-sm focus-visible:ring-1 focus-visible:ring-[#174D3A] focus-visible:ring-offset-0 ${
                  error ? "border-red-400" : "border-neutral-300"
                }`}
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                aria-label={show ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-900"
              >
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {error && (
              <p id="owner-password-error" role="alert" className="text-xs text-red-600">{error}</p>
            )}
            <p className="text-xs text-neutral-500">We ask every time the team is changed.</p>
          </div>

          <DialogFooter className="gap-2 sm:gap-2">
            <Button type="button" variant="outline" className="h-9 rounded-lg text-sm" onClick={() => finish(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!password || checking}
              className="h-9 rounded-lg text-sm font-medium text-white bg-[#174D3A] hover:bg-[#123E2F]"
            >
              {checking && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Confirm
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );

  return { confirmOwner, ownerPasswordDialog };
}
