/**
 * @file LoginForm.tsx
 * @description Enterprise Login Form with Caps Lock Detection, Biometric Passkeys, and Recruiter Sandbox.
 */

import React, { useState } from "react";
import { motion } from "framer-motion";
import { User, Lock, Eye, EyeOff, ArrowRight, AlertTriangle, KeyRound, Sparkles, Fingerprint } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trackGAEvent } from "@/lib/gtag";
import type { AuthViewMode } from "./types";

interface LoginFormProps {
  onSuccess: () => void;
  onRequire2FA: (tempToken: string, demoCode?: string, emailHint?: string) => void;
  onSwitchView: (view: AuthViewMode) => void;
  onOpenPasskeyModal: () => void;
  onInstantLogin: () => Promise<void>;
  onSubmitLogin: (username: string, pass: string, remember: boolean) => Promise<{ success: boolean; requires2FA?: boolean; tempToken?: string; demoCode?: string; emailHint?: string }>;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  onSuccess,
  onRequire2FA,
  onSwitchView,
  onOpenPasskeyModal,
  onInstantLogin,
  onSubmitLogin,
}) => {
  const [username, setUsername] = useState("shivam");
  const [password, setPassword] = useState("password123");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [capsLockActive, setCapsLockActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleKeyDetection = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.getModifierState) {
      setCapsLockActive(e.getModifierState("CapsLock"));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) return;

    setIsLoading(true);
    trackGAEvent("login_attempt", "auth", "form_submit");
    try {
      const res = await onSubmitLogin(username.trim(), password, rememberMe);
      if (res.success) {
        if (res.requires2FA && res.tempToken) {
          trackGAEvent("2fa_challenge_prompted", "auth", "requires_totp");
          onRequire2FA(res.tempToken, res.demoCode, res.emailHint);
        } else {
          trackGAEvent("login_success", "auth", "session_authenticated");
          onSuccess();
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.form
      key="login-form"
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 8 }}
      transition={{ duration: 0.2 }}
      onSubmit={handleSubmit}
      className="space-y-4 text-left"
    >
      {/* Caps Lock Alert Banner */}
      {capsLockActive && (
        <div
          role="alert"
          aria-live="assertive"
          className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2"
        >
          <AlertTriangle className="w-4 h-4 shrink-0 text-amber-400" />
          <span>
            <strong>Caps Lock is active.</strong> Passwords are case-sensitive.
          </span>
        </div>
      )}

      {/* Username or Email Input */}
      <div className="space-y-1.5">
        <label htmlFor="login-username" className="text-xs font-semibold text-zinc-300 flex items-center justify-between">
          <span>Username or Work Email</span>
          <span className="text-[11px] text-zinc-500 font-mono">shivam</span>
        </label>
        <div className="relative">
          <User className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500 pointer-events-none" />
          <Input
            id="login-username"
            type="text"
            autoComplete="username"
            placeholder="shivam or getuser.shivam@gmail.com"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="pl-10 bg-zinc-950 border-zinc-800 text-white placeholder:text-zinc-500 rounded-xl min-h-[44px] text-xs sm:text-sm focus-visible:ring-2 focus-visible:ring-cyan-500"
            required
          />
        </div>
      </div>

      {/* Password Input */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor="login-password" className="text-xs font-semibold text-zinc-300 block">
            Security Password
          </label>
          <button
            type="button"
            onClick={() => onSwitchView("reset")}
            className="text-xs text-cyan-400 hover:text-cyan-300 font-medium transition focus-visible:outline-none focus-visible:underline"
          >
            Forgot Password?
          </button>
        </div>
        <div className="relative">
          <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500 pointer-events-none" />
          <Input
            id="login-password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={handleKeyDetection}
            onKeyUp={handleKeyDetection}
            className="pl-10 pr-10 bg-zinc-950 border-zinc-800 text-white placeholder:text-zinc-500 rounded-xl min-h-[44px] text-xs sm:text-sm focus-visible:ring-2 focus-visible:ring-cyan-500"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3.5 top-3.5 text-zinc-500 hover:text-zinc-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-500 rounded p-0.5"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Options Row: Remember Me & Emergency Recovery */}
      <div className="flex items-center justify-between pt-1 text-xs">
        <label className="flex items-center gap-2 cursor-pointer text-zinc-400 hover:text-zinc-200 select-none">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="w-4 h-4 rounded border-zinc-700 bg-zinc-950 text-cyan-500 focus:ring-cyan-500 cursor-pointer"
          />
          <span>Remember this browser</span>
        </label>

        <button
          type="button"
          onClick={() => onSwitchView("recover")}
          className="text-zinc-400 hover:text-cyan-400 flex items-center gap-1.5 transition text-xs focus-visible:outline-none focus-visible:underline"
        >
          <KeyRound className="w-3.5 h-3.5 text-amber-400" />
          <span>Master Recovery Key</span>
        </button>
      </div>

      {/* Primary Submit Button */}
      <Button
        type="submit"
        disabled={isLoading}
        className="w-full mt-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-zinc-950 font-bold min-h-[44px] rounded-xl transition shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-cyan-300"
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
            Authenticating Session...
          </span>
        ) : (
          <>
            <span>Sign In to Console</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </Button>

      {/* Secondary Fast-Pass Action Bar */}
      <div className="pt-3 border-t border-zinc-800/80 grid grid-cols-2 gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={onInstantLogin}
          disabled={isLoading}
          className="min-h-[40px] px-3 rounded-xl border-zinc-800 bg-zinc-950 hover:bg-zinc-850 text-zinc-300 hover:text-white text-xs flex items-center justify-center gap-1.5 focus-visible:ring-2 focus-visible:ring-cyan-500"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>1-Click Sandbox</span>
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={onOpenPasskeyModal}
          disabled={isLoading}
          className="min-h-[40px] px-3 rounded-xl border-zinc-800 bg-zinc-950 hover:bg-zinc-850 text-zinc-300 hover:text-white text-xs flex items-center justify-center gap-1.5 focus-visible:ring-2 focus-visible:ring-cyan-500"
        >
          <Fingerprint className="w-3.5 h-3.5 text-cyan-400" />
          <span>Biometric Passkey</span>
        </Button>
      </div>
    </motion.form>
  );
};
