/**
 * @file RegisterForm.tsx
 * @description Enterprise Registration Form with Live Password Entropy & Security Policy Checklist.
 */

import React, { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordMeter, evaluatePassword } from "./PasswordMeter";
import { useToast } from "@/hooks/use-toast";
import type { AuthViewMode } from "./types";

interface RegisterFormProps {
  onSuccess: (registeredUsername: string) => void;
  onSwitchView: (view: AuthViewMode) => void;
  onRegisterSubmit: (username: string, pass: string, email: string) => Promise<boolean>;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({
  onSuccess,
  onSwitchView,
  onRegisterSubmit,
}) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !email.trim() || !password) return;

    if (password !== confirmPassword) {
      toast({
        title: "Password Mismatch",
        description: "The confirmation password does not match. Please verify.",
        variant: "destructive",
      });
      return;
    }

    const analysis = evaluatePassword(password);
    if (analysis.count < 3) {
      toast({
        title: "Security Criteria Not Met",
        description: "Password must satisfy at least 3 security requirements.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const ok = await onRegisterSubmit(username.trim(), password, email.trim());
      if (ok) {
        onSuccess(username.trim());
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.form
      key="register-form"
      initial={{ opacity: 0, x: 8 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      transition={{ duration: 0.2 }}
      onSubmit={handleSubmit}
      className="space-y-4 text-left"
    >
      {/* Username */}
      <div className="space-y-1.5">
        <label htmlFor="reg-username" className="text-xs font-semibold text-zinc-300 block">
          Unique Username <span className="text-rose-400">*</span>
        </label>
        <div className="relative">
          <User className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500 pointer-events-none" />
          <Input
            id="reg-username"
            type="text"
            autoComplete="username"
            placeholder="e.g. shivam.dev"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="pl-10 bg-zinc-950 border-zinc-800 text-white rounded-xl min-h-[44px] text-xs sm:text-sm focus-visible:ring-2 focus-visible:ring-cyan-500"
            required
          />
        </div>
      </div>

      {/* Work Email */}
      <div className="space-y-1.5">
        <label htmlFor="reg-email" className="text-xs font-semibold text-zinc-300 block">
          Enterprise Email <span className="text-rose-400">*</span>
        </label>
        <div className="relative">
          <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500 pointer-events-none" />
          <Input
            id="reg-email"
            type="email"
            autoComplete="email"
            placeholder="developer@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-10 bg-zinc-950 border-zinc-800 text-white rounded-xl min-h-[44px] text-xs sm:text-sm focus-visible:ring-2 focus-visible:ring-cyan-500"
            required
          />
        </div>
      </div>

      {/* Password with live meter */}
      <div className="space-y-1.5">
        <label htmlFor="reg-password" className="text-xs font-semibold text-zinc-300 block">
          Master Password <span className="text-rose-400">*</span>
        </label>
        <div className="relative">
          <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500 pointer-events-none" />
          <Input
            id="reg-password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Create resilient password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pl-10 pr-10 bg-zinc-950 border-zinc-800 text-white rounded-xl min-h-[44px] text-xs sm:text-sm focus-visible:ring-2 focus-visible:ring-cyan-500"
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

        {/* Real-time entropy feedback */}
        <PasswordMeter password={password} />
      </div>

      {/* Confirm Password */}
      <div className="space-y-1.5">
        <label htmlFor="reg-confirm" className="text-xs font-semibold text-zinc-300 block">
          Confirm Password <span className="text-rose-400">*</span>
        </label>
        <div className="relative">
          <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500 pointer-events-none" />
          <Input
            id="reg-confirm"
            type={showConfirmPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Re-enter password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="pl-10 pr-10 bg-zinc-950 border-zinc-800 text-white rounded-xl min-h-[44px] text-xs sm:text-sm focus-visible:ring-2 focus-visible:ring-cyan-500"
            required
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3.5 top-3.5 text-zinc-500 hover:text-zinc-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-500 rounded p-0.5"
            aria-label={showConfirmPassword ? "Hide password" : "Show password"}
          >
            {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isLoading}
        className="w-full mt-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-zinc-950 font-bold min-h-[44px] rounded-xl transition shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-cyan-300"
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
            Provisioning Account...
          </span>
        ) : (
          <>
            <span>Create Developer Credentials</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </Button>
    </motion.form>
  );
};
