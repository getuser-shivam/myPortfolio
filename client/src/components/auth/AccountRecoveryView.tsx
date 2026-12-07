/**
 * @file AccountRecoveryView.tsx
 * @description Master Cryptographic Emergency Account Recovery (Fail-Safe Access Restoration).
 */

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Key, Lock, Eye, EyeOff, AlertTriangle, ArrowLeft, CheckCircle2, ShieldCheck, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DEMO_MASTER_RECOVERY_KEY } from "./types";
import { useToast } from "@/hooks/use-toast";

interface AccountRecoveryViewProps {
  onSuccess: () => void;
  onCancel: () => void;
  onRecover: (payload: { email?: string; recoveryKey: string; newPassword: string }) => Promise<boolean>;
}

export const AccountRecoveryView: React.FC<AccountRecoveryViewProps> = ({
  onSuccess,
  onCancel,
  onRecover,
}) => {
  const [email, setEmail] = useState("getuser.shivam@gmail.com");
  const [recoveryKey, setRecoveryKey] = useState(DEMO_MASTER_RECOVERY_KEY);
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleCopyDemoKey = () => {
    navigator.clipboard.writeText(DEMO_MASTER_RECOVERY_KEY);
    setCopiedKey(true);
    toast({
      title: "Master Key Copied",
      description: `${DEMO_MASTER_RECOVERY_KEY} copied to clipboard.`,
    });
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recoveryKey.trim() || !newPassword) return;

    if (newPassword.length < 6) {
      toast({
        title: "Password Too Short",
        description: "New password must be at least 6 characters.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const ok = await onRecover({
        email: email.trim(),
        recoveryKey: recoveryKey.trim(),
        newPassword,
      });
      if (ok) {
        onSuccess();
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.form
      key="account-recovery-form"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      onSubmit={handleSubmit}
      className="space-y-4 text-left"
    >
      {/* Emergency Protocol Banner */}
      <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 space-y-1.5">
        <div className="flex items-center gap-1.5 font-bold">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>Emergency Cryptographic Recovery</span>
        </div>
        <p className="text-[11px] text-amber-200/80 leading-relaxed">
          Use your pre-provisioned master emergency key to bypass lost passwords or unreachable two-factor authentication devices.
        </p>
      </div>

      {/* Target Account Email */}
      <div className="space-y-1.5">
        <label htmlFor="recovery-email" className="text-xs font-semibold text-zinc-300 block">
          Account Email Address
        </label>
        <Input
          id="recovery-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="getuser.shivam@gmail.com"
          className="bg-zinc-950 border-zinc-800 text-white rounded-xl min-h-[44px] text-xs sm:text-sm focus-visible:ring-2 focus-visible:ring-amber-500"
          required
        />
      </div>

      {/* Master Recovery Key */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor="recovery-key" className="text-xs font-semibold text-zinc-300 block">
            Master Recovery Key <span className="text-rose-400">*</span>
          </label>
          <button
            type="button"
            onClick={handleCopyDemoKey}
            className="text-[11px] text-amber-400 hover:text-amber-300 flex items-center gap-1 font-mono transition"
          >
            {copiedKey ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            <span>Copy Demo Key</span>
          </button>
        </div>
        <div className="relative">
          <Key className="absolute left-3.5 top-3.5 w-4 h-4 text-amber-500 pointer-events-none" />
          <Input
            id="recovery-key"
            type="text"
            placeholder="REC-SHIVAM-2026-X89"
            value={recoveryKey}
            onChange={(e) => setRecoveryKey(e.target.value)}
            className="pl-10 font-mono text-xs sm:text-sm bg-zinc-950 border-zinc-800 text-amber-300 uppercase rounded-xl min-h-[44px] focus-visible:ring-2 focus-visible:ring-amber-500"
            required
          />
        </div>
        <p className="text-[11px] text-zinc-500">
          Demo Fail-Safe Key: <code className="text-amber-400 font-bold font-mono">{DEMO_MASTER_RECOVERY_KEY}</code>
        </p>
      </div>

      {/* New Password */}
      <div className="space-y-1.5">
        <label htmlFor="recovery-password" className="text-xs font-semibold text-zinc-300 block">
          Define New Master Password <span className="text-rose-400">*</span>
        </label>
        <div className="relative">
          <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500 pointer-events-none" />
          <Input
            id="recovery-password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter new secure password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="pl-10 pr-10 bg-zinc-950 border-zinc-800 text-white rounded-xl min-h-[44px] text-xs sm:text-sm focus-visible:ring-2 focus-visible:ring-amber-500"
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
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isLoading}
        className="w-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold min-h-[44px] rounded-xl transition shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
            Validating Cryptographic Key...
          </span>
        ) : (
          <>
            <ShieldCheck className="w-4 h-4" />
            <span>Authorize Recovery &amp; Restore Session</span>
          </>
        )}
      </Button>

      <button
        type="button"
        onClick={onCancel}
        className="w-full flex items-center justify-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 pt-2 transition"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Cancel &amp; Return to Sign In</span>
      </button>
    </motion.form>
  );
};
