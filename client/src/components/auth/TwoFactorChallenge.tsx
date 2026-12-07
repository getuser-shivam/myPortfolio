/**
 * @file TwoFactorChallenge.tsx
 * @description RFC 6238 TOTP Two-Factor Authentication Challenge with 6-Digit Grid & Backup Codes.
 */

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Smartphone, RotateCcw, QrCode, ArrowLeft, ArrowRight, ShieldCheck, KeyRound, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { trackGAEvent } from "@/lib/gtag";
import type { AuthViewMode } from "./types";

interface TwoFactorChallengeProps {
  tempToken: string;
  demoCodeHint?: string;
  emailHint?: string;
  onVerifySuccess: () => void;
  onSwitchView: (view: AuthViewMode) => void;
  onOpen2FASetupModal: () => void;
  onVerifyCode: (tempToken: string, code: string) => Promise<boolean>;
}

export const TwoFactorChallenge: React.FC<TwoFactorChallengeProps> = ({
  tempToken,
  demoCodeHint = "123456",
  emailHint,
  onVerifySuccess,
  onSwitchView,
  onOpen2FASetupModal,
  onVerifyCode,
}) => {
  const [otpDigits, setOtpDigits] = useState<string[]>(Array(6).fill(""));
  const [useBackupCode, setUseBackupCode] = useState(false);
  const [backupCodeValue, setBackupCodeValue] = useState("");
  const [resendTimer, setResendTimer] = useState(30);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const { toast } = useToast();

  // Focus the first digit input on mount
  useEffect(() => {
    if (!useBackupCode) {
      inputRefs.current[0]?.focus();
    }
  }, [useBackupCode]);

  // Countdown timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const handleDigitChange = (index: number, val: string) => {
    // Only accept numeric digits
    if (!/^\d*$/.test(val)) return;

    const newDigits = [...otpDigits];
    newDigits[index] = val.slice(-1);
    setOtpDigits(newDigits);

    // Auto-advance
    if (val && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").trim().slice(0, 6);
    if (/^\d+$/.test(pasted)) {
      const newDigits = Array(6).fill("");
      pasted.split("").forEach((char, i) => {
        if (i < 6) newDigits[i] = char;
      });
      setOtpDigits(newDigits);
      inputRefs.current[Math.min(pasted.length, 5)]?.focus();
    }
  };

  const autoFillDemoCode = () => {
    const chars = demoCodeHint.split("");
    const newDigits = Array(6).fill("");
    chars.forEach((c, idx) => {
      if (idx < 6) newDigits[idx] = c;
    });
    setOtpDigits(newDigits);
    toast({
      title: "Demo 2FA Code Loaded",
      description: `Loaded demo code: ${demoCodeHint}`,
    });
  };

  const copyDemoCode = () => {
    navigator.clipboard.writeText(demoCodeHint);
    setCopiedCode(true);
    toast({
      title: "Copied Demo Code",
      description: `Code ${demoCodeHint} copied to clipboard.`,
    });
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalCode = useBackupCode ? backupCodeValue.trim() : otpDigits.join("");

    if (!finalCode) {
      toast({
        title: "Verification Code Missing",
        description: "Please enter your 6-digit authenticator code or emergency backup code.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    trackGAEvent("2fa_verify_attempt", "auth", useBackupCode ? "backup_code" : "totp_grid");
    try {
      const ok = await onVerifyCode(tempToken, finalCode);
      if (ok) {
        trackGAEvent("2fa_verify_success", "auth", useBackupCode ? "backup_code" : "totp_grid");
        onVerifySuccess();
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.form
      key="two-factor-challenge"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.2 }}
      onSubmit={handleSubmit}
      className="space-y-5 text-left"
    >
      <div className="text-center space-y-2">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-1">
          <Smartphone className="w-6 h-6" />
        </div>
        <h3 className="text-base font-bold text-white font-outfit">Two-Factor Authentication</h3>
        <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
          {emailHint
            ? `Security code dispatched to device linked with ${emailHint}.`
            : "Enter the 6-digit verification code from your authenticator app."}
        </p>

        {/* Demo Code Assist Banner */}
        <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 flex items-center justify-between">
          <span className="text-zinc-400">Universal Demo Token:</span>
          <div className="flex items-center gap-2">
            <strong className="text-cyan-400 font-mono text-sm tracking-wider">{demoCodeHint}</strong>
            <button
              type="button"
              onClick={copyDemoCode}
              className="p-1 hover:text-white text-zinc-400 rounded"
              title="Copy code"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={autoFillDemoCode}
              className="text-[11px] text-cyan-400 hover:text-cyan-300 font-medium underline"
            >
              Auto-Fill
            </button>
          </div>
        </div>
      </div>

      {!useBackupCode ? (
        <div className="space-y-3">
          {/* 6-Digit OTP Box Grid */}
          <div className="flex items-center justify-center gap-2 sm:gap-3" onPaste={handlePaste}>
            {otpDigits.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => (inputRefs.current[idx] = el)}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={1}
                value={digit}
                onChange={(e) => handleDigitChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className="w-10 sm:w-12 h-12 sm:h-14 text-center text-xl font-mono font-bold bg-zinc-950 border border-zinc-800 text-white rounded-xl focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition touch-manipulation"
                aria-label={`Verification Digit ${idx + 1} of 6`}
              />
            ))}
          </div>

          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => setUseBackupCode(true)}
              className="text-xs text-zinc-400 hover:text-cyan-400 underline underline-offset-4 transition"
            >
              Lost your device? Use an emergency backup code
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="space-y-1.5">
            <label htmlFor="backup-code-input" className="text-xs font-semibold text-zinc-300 block">
              Emergency Backup Code <span className="text-rose-400">*</span>
            </label>
            <Input
              id="backup-code-input"
              type="text"
              placeholder="e.g. BACKUP-9827-611505"
              value={backupCodeValue}
              onChange={(e) => setBackupCodeValue(e.target.value)}
              className="font-mono text-center bg-zinc-950 border-zinc-800 text-cyan-300 rounded-xl min-h-[44px] text-sm focus-visible:ring-2 focus-visible:ring-cyan-500"
            />
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <button
              type="button"
              onClick={() => setBackupCodeValue("BACKUP-9827-611505")}
              className="text-[11px] text-cyan-400 hover:underline font-mono"
            >
              Auto-Fill Demo Backup Code
            </button>
            <button
              type="button"
              onClick={() => setUseBackupCode(false)}
              className="text-[11px] text-zinc-400 hover:text-white underline"
            >
              Return to 6-Digit PIN
            </button>
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div className="space-y-3 pt-2">
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-zinc-950 font-bold min-h-[44px] rounded-xl transition shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-cyan-300"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
              Validating Token...
            </span>
          ) : (
            <>
              <span>Verify &amp; Continue</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </Button>

        <div className="flex items-center justify-between text-xs pt-1">
          <button
            type="button"
            onClick={() => {
              setResendTimer(30);
              toast({
                title: "Security Token Re-dispatched",
                description: `Challenge code: ${demoCodeHint}`,
              });
            }}
            disabled={resendTimer > 0}
            className={`flex items-center gap-1.5 ${
              resendTimer > 0 ? "text-zinc-600 cursor-not-allowed" : "text-cyan-400 hover:text-cyan-300"
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{resendTimer > 0 ? `Resend Token (${resendTimer}s)` : "Resend Token"}</span>
          </button>

          <button
            type="button"
            onClick={onOpen2FASetupModal}
            className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 transition"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>Setup App / QR</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onSwitchView("login")}
          className="w-full flex items-center justify-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 pt-2 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return to Sign In</span>
        </button>
      </div>
    </motion.form>
  );
};
