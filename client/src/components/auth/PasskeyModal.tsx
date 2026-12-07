/**
 * @file PasskeyModal.tsx
 * @description Biometric Passkey / WebAuthn FIDO2 Simulation Modal with Hardware Signature Verification.
 */

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Fingerprint, ShieldCheck, CheckCircle2, X, Smartphone, Key, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface PasskeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  onAuthenticatePasskey: () => Promise<boolean>;
}

export const PasskeyModal: React.FC<PasskeyModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  onAuthenticatePasskey,
}) => {
  const [phase, setPhase] = useState<"idle" | "scanning" | "verifying" | "success" | "error">("idle");
  const [hasWebAuthnSupport, setHasWebAuthnSupport] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (typeof window !== "undefined" && window.PublicKeyCredential) {
      setHasWebAuthnSupport(true);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      setPhase("idle");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const triggerBiometricScan = async () => {
    setPhase("scanning");

    setTimeout(() => {
      setPhase("verifying");
    }, 1000);

    setTimeout(async () => {
      const ok = await onAuthenticatePasskey();
      if (ok) {
        setPhase("success");
        setTimeout(() => {
          onSuccess();
        }, 800);
      } else {
        setPhase("error");
      }
    }, 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="passkey-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-4 text-center text-zinc-100 relative overflow-hidden"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
          aria-label="Close passkey modal"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-1">
          <h3 id="passkey-modal-title" className="font-bold text-white text-base font-outfit">
            Biometric Passkey Authentication
          </h3>
          <p className="text-xs text-zinc-400">
            {hasWebAuthnSupport ? "WebAuthn / FIDO2 Hardware Key Protocol" : "Hardware Biometric Token Emulation"}
          </p>
        </div>

        {/* Biometric Scanner Visualizer */}
        <div className="py-6 flex flex-col items-center justify-center">
          <div className="relative w-28 h-28 flex items-center justify-center">
            {/* Animated Radar Pulse Rings */}
            {phase === "scanning" && (
              <>
                <div className="absolute inset-0 rounded-full border border-cyan-500/40 animate-ping" />
                <div className="absolute inset-2 rounded-full border border-cyan-400/60 animate-pulse" />
              </>
            )}

            {phase === "verifying" && (
              <div className="absolute inset-0 rounded-full border-2 border-emerald-400/40 border-t-emerald-400 animate-spin" />
            )}

            <div
              className={`w-24 h-24 rounded-full flex items-center justify-center border transition-all duration-300 ${
                phase === "success"
                  ? "bg-emerald-500/20 border-emerald-500 text-emerald-400"
                  : phase === "error"
                  ? "bg-rose-500/20 border-rose-500 text-rose-400"
                  : phase === "scanning" || phase === "verifying"
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-lg shadow-cyan-500/30"
                  : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-cyan-400 hover:border-cyan-500/50 cursor-pointer"
              }`}
              onClick={phase === "idle" ? triggerBiometricScan : undefined}
            >
              {phase === "success" ? (
                <CheckCircle2 className="w-12 h-12" />
              ) : (
                <Fingerprint className="w-12 h-12" />
              )}
            </div>
          </div>

          <div className="mt-4 space-y-1">
            <span className="text-xs font-semibold block text-zinc-200">
              {phase === "idle" && "Ready to Scan"}
              {phase === "scanning" && "Scanning Biometric Hardware..."}
              {phase === "verifying" && "Verifying Cryptographic Signature..."}
              {phase === "success" && "Identity Confirmed via FIDO2"}
              {phase === "error" && "Passkey Handshake Interrupted"}
            </span>
            <p className="text-[11px] text-zinc-500 font-mono">
              {phase === "idle" && "Click the sensor icon or button below"}
              {phase === "scanning" && "Touch ID / Windows Hello / YubiKey active"}
              {phase === "verifying" && "Checking public key assertion"}
              {phase === "success" && "Access Granted · Redirecting..."}
              {phase === "error" && "Please re-try or use standard login"}
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="pt-2 flex flex-col gap-2">
          {phase === "idle" && (
            <Button
              onClick={triggerBiometricScan}
              className="w-full bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs min-h-[44px] rounded-xl shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2"
            >
              <Fingerprint className="w-4 h-4" />
              <span>Initiate Biometric Challenge</span>
            </Button>
          )}

          {phase === "error" && (
            <Button
              onClick={triggerBiometricScan}
              className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs min-h-[44px] rounded-xl flex items-center justify-center gap-2"
            >
              <span>Retry Passkey Challenge</span>
            </Button>
          )}

          <Button
            variant="ghost"
            onClick={onClose}
            className="text-xs text-zinc-400 hover:text-white min-h-[38px] rounded-xl"
          >
            Cancel &amp; Use Standard Password
          </Button>
        </div>
      </motion.div>
    </div>
  );
};
