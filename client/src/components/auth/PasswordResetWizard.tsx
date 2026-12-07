/**
 * @file PasswordResetWizard.tsx
 * @description 3-Step Self-Service Password Reset Wizard with Real-Time Verification Token Handling.
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Key, Lock, Eye, EyeOff, ArrowLeft, ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordMeter, evaluatePassword } from "./PasswordMeter";
import { useToast } from "@/hooks/use-toast";
import type { AuthViewMode } from "./types";

interface PasswordResetWizardProps {
  onSuccess: (updatedUsername: string) => void;
  onCancel: () => void;
}

export const PasswordResetWizard: React.FC<PasswordResetWizardProps> = ({ onSuccess, onCancel }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [emailOrUsername, setEmailOrUsername] = useState("shivam");
  const [resetToken, setResetToken] = useState("");
  const [code, setCode] = useState("");
  const [demoCodeHint, setDemoCodeHint] = useState("123456");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  // STEP 1: Dispatch Reset Code
  const handleStep1 = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailOrUsername.trim()) return;

    setIsLoading(true);
    try {
      const response = await fetch("/api/dev/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailOrUsername: emailOrUsername.trim() }),
      });

      const data = await response.json();
      if (response.ok) {
        setResetToken(data.resetToken || "");
        if (data.demoCode) {
          setDemoCodeHint(data.demoCode);
          setCode(data.demoCode);
        } else {
          setCode("123456");
        }
        setStep(2);
        toast({
          title: "Reset Code Dispatched",
          description: `Verification dispatched! Demo code: ${data.demoCode || "123456"}`,
        });
      } else {
        toast({
          title: "Request Error",
          description: data.message || "Unable to initiate reset.",
          variant: "destructive",
        });
      }
    } catch {
      toast({
        title: "Connection Error",
        description: "Failed to connect to password recovery service.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // STEP 2: Verify Code
  const handleStep2 = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;

    setIsLoading(true);
    try {
      const response = await fetch("/api/dev/verify-reset-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resetToken,
          code: code.trim(),
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setStep(3);
        toast({
          title: "Security Token Confirmed",
          description: "Identity verified. Define your new password.",
        });
      } else {
        toast({
          title: "Invalid Verification Code",
          description: data.message || "Code invalid or expired. Try 123456.",
          variant: "destructive",
        });
      }
    } catch {
      toast({
        title: "Verification Error",
        description: "Could not confirm security token.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // STEP 3: Persist New Password
  const handleStep3 = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword) return;

    if (newPassword !== confirmNewPassword) {
      toast({
        title: "Password Mismatch",
        description: "New passwords do not match. Please verify.",
        variant: "destructive",
      });
      return;
    }

    const analysis = evaluatePassword(newPassword);
    if (analysis.count < 3) {
      toast({
        title: "Password Too Weak",
        description: "New password must fulfill at least 3 security requirements.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/dev/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          emailOrUsername: emailOrUsername.trim(),
          newPassword,
          resetToken,
          code: code.trim(),
        }),
      });

      const data = await response.json();
      if (response.ok) {
        toast({
          title: "Password Successfully Reset",
          description: "New credentials active! You may now sign in.",
        });
        onSuccess(emailOrUsername.trim());
      } else {
        toast({
          title: "Reset Failed",
          description: data.message || "Could not update password.",
          variant: "destructive",
        });
      }
    } catch {
      toast({
        title: "Persistence Error",
        description: "Unable to save new credentials.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      key="password-reset-wizard"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="space-y-5 text-left"
    >
      {/* 3-Step Progress Stepper - Zero-pill discipline */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { num: 1, label: "Identity" },
          { num: 2, label: "Verification" },
          { num: 3, label: "New Password" },
        ].map((s) => {
          const isDone = step > s.num;
          const isCurrent = step === s.num;
          return (
            <div key={s.num} className="space-y-1.5 text-center">
              <div
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isDone ? "bg-emerald-400" : isCurrent ? "bg-cyan-400" : "bg-zinc-800"
                }`}
              />
              <span
                className={`text-[11px] font-mono block ${
                  isCurrent ? "text-cyan-400 font-bold" : isDone ? "text-emerald-400 font-medium" : "text-zinc-600"
                }`}
              >
                {s.num}. {s.label}
              </span>
            </div>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {/* STEP 1 FORM */}
        {step === 1 && (
          <motion.form
            key="step-1"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 6 }}
            onSubmit={handleStep1}
            className="space-y-4"
          >
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white font-outfit">Step 1: Identify Account</h4>
              <p className="text-xs text-zinc-400">
                Enter your username or registered email address to receive a one-time verification token.
              </p>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="reset-identity" className="text-xs font-semibold text-zinc-300 block">
                Username or Registered Email <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500 pointer-events-none" />
                <Input
                  id="reset-identity"
                  type="text"
                  placeholder="e.g. shivam or getuser.shivam@gmail.com"
                  value={emailOrUsername}
                  onChange={(e) => setEmailOrUsername(e.target.value)}
                  className="pl-10 bg-zinc-950 border-zinc-800 text-white rounded-xl min-h-[44px] text-xs sm:text-sm focus-visible:ring-2 focus-visible:ring-cyan-500"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold min-h-[44px] rounded-xl transition shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
                  Generating Token...
                </span>
              ) : (
                <>
                  <span>Dispatch Verification Code</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </motion.form>
        )}

        {/* STEP 2 FORM */}
        {step === 2 && (
          <motion.form
            key="step-2"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 6 }}
            onSubmit={handleStep2}
            className="space-y-4"
          >
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white font-outfit">Step 2: Enter Verification Token</h4>
              <p className="text-xs text-zinc-400">
                A 6-digit challenge code was issued for account{" "}
                <strong className="text-zinc-200">{emailOrUsername}</strong>.
              </p>
            </div>

            <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 flex items-center justify-between">
              <span className="text-zinc-400">Universal Demo Token:</span>
              <strong className="text-cyan-400 font-mono text-sm tracking-wider">{demoCodeHint}</strong>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="reset-code" className="text-xs font-semibold text-zinc-300 block">
                6-Digit Security Code <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <Key className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500 pointer-events-none" />
                <Input
                  id="reset-code"
                  type="text"
                  inputMode="numeric"
                  placeholder="123456"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="pl-10 text-center font-mono text-lg tracking-widest bg-zinc-950 border-zinc-800 text-white rounded-xl min-h-[44px] focus-visible:ring-2 focus-visible:ring-cyan-500"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(1)}
                className="border-zinc-800 bg-zinc-950 text-zinc-300 hover:text-white min-h-[44px] rounded-xl text-xs"
              >
                <ArrowLeft className="w-3.5 h-3.5 mr-1.5" /> Back
              </Button>

              <Button
                type="submit"
                disabled={isLoading}
                className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold min-h-[44px] rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-cyan-500/20"
              >
                {isLoading ? "Checking..." : "Verify Code"} <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          </motion.form>
        )}

        {/* STEP 3 FORM */}
        {step === 3 && (
          <motion.form
            key="step-3"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 6 }}
            onSubmit={handleStep3}
            className="space-y-4"
          >
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white font-outfit">Step 3: Define New Password</h4>
              <p className="text-xs text-zinc-400">
                Choose a new, resilient master password satisfying enterprise entropy criteria.
              </p>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="new-reset-pass" className="text-xs font-semibold text-zinc-300 block">
                New Security Password <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500 pointer-events-none" />
                <Input
                  id="new-reset-pass"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="pl-10 pr-10 bg-zinc-950 border-zinc-800 text-white rounded-xl min-h-[44px] text-xs sm:text-sm focus-visible:ring-2 focus-visible:ring-cyan-500"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-zinc-500 hover:text-zinc-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <PasswordMeter password={newPassword} />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="confirm-reset-pass" className="text-xs font-semibold text-zinc-300 block">
                Confirm New Password <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500 pointer-events-none" />
                <Input
                  id="confirm-reset-pass"
                  type={showPassword ? "text" : "password"}
                  placeholder="Re-enter new password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  className="pl-10 pr-10 bg-zinc-950 border-zinc-800 text-white rounded-xl min-h-[44px] text-xs sm:text-sm focus-visible:ring-2 focus-visible:ring-cyan-500"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-bold min-h-[44px] rounded-xl transition shadow-lg shadow-emerald-400/20 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
                  Updating Credentials...
                </span>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Update Password &amp; Sign In</span>
                </>
              )}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={onCancel}
        className="w-full flex items-center justify-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 pt-2 transition"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Cancel &amp; Return to Sign In</span>
      </button>
    </motion.div>
  );
};
