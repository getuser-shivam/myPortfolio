/**
 * @file TwoFactorSetupModal.tsx
 * @description Modal for Authenticator App Pairing (QR Code, Secret Key, and Emergency Backup Codes).
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import QRCode from "qrcode";
import { QrCode, Copy, Check, Download, X, Smartphone, ShieldCheck, Key } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { BACKUP_CODES, TOTP_SECRET } from "./types";

interface TwoFactorSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TwoFactorSetupModal: React.FC<TwoFactorSetupModalProps> = ({ isOpen, onClose }) => {
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>("");
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedAllCodes, setCopiedAllCodes] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen && !qrCodeDataUrl) {
      const totpUri = `otpauth://totp/ShivamSinghPortfolio:shivam?secret=${TOTP_SECRET}&issuer=ShivamSinghPortfolio`;
      QRCode.toDataURL(totpUri, {
        width: 220,
        margin: 2,
        color: {
          dark: "#09090b",
          light: "#ffffff",
        },
      })
        .then((url: string) => setQrCodeDataUrl(url))
        .catch((err: unknown) => console.error("QR Code Generation Error:", err));
    }
  }, [isOpen, qrCodeDataUrl]);

  if (!isOpen) return null;

  const copySecretKey = () => {
    navigator.clipboard.writeText(TOTP_SECRET);
    setCopiedKey(true);
    toast({
      title: "Secret Key Copied",
      description: "Base32 secret key copied to clipboard.",
    });
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const copyAllBackupCodes = () => {
    navigator.clipboard.writeText(BACKUP_CODES.join("\n"));
    setCopiedAllCodes(true);
    toast({
      title: "Backup Codes Copied",
      description: "All 8 emergency backup codes copied to clipboard.",
    });
    setTimeout(() => setCopiedAllCodes(false), 2000);
  };

  const downloadBackupCodes = () => {
    const textContent = `SHIVAM SINGH ENTERPRISE AUTHENTICATION - EMERGENCY BACKUP CODES
Generated: ${new Date().toISOString()}
Security Protocol: RFC 6238 TOTP
Master Key: REC-SHIVAM-2026-X89

KEEP THESE CODES SECURE. EACH CODE MAY BE USED ONCE TO BYPASS 2FA:
-------------------------------------------------------------------
${BACKUP_CODES.map((code, idx) => `[${idx + 1}] ${code}`).join("\n")}
-------------------------------------------------------------------
In the event of total device loss, enter these codes in the login challenge.`;

    const blob = new Blob([textContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `shivam-portfolio-backup-codes-${new Date().toISOString().split("T")[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Backup Codes Downloaded",
      description: "Saved emergency backup codes to your device.",
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="two-factor-setup-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto no-scrollbar text-left text-zinc-100"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h3 id="two-factor-setup-title" className="font-bold text-white text-sm font-outfit">
                Authenticator App 2FA Setup
              </h3>
              <p className="text-xs text-zinc-400 font-mono">RFC 6238 Time-based One-Time Password</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
            aria-label="Close setup modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 text-xs text-zinc-300">
          <p className="leading-relaxed">
            Scan this QR code using <strong>Google Authenticator</strong>, <strong>Microsoft Authenticator</strong>, or{" "}
            <strong>1Password</strong> to bind your smartphone to this portal.
          </p>

          {/* QR Code Container */}
          <div className="flex flex-col items-center justify-center p-5 bg-white rounded-xl shadow-inner border border-zinc-200">
            {qrCodeDataUrl ? (
              <img
                src={qrCodeDataUrl}
                alt="Authenticator TOTP QR Code"
                className="w-44 h-44 rounded-lg object-contain"
              />
            ) : (
              <div className="w-44 h-44 bg-zinc-100 flex items-center justify-center text-zinc-500 font-mono text-xs">
                Generating QR...
              </div>
            )}
            <span className="text-[11px] text-zinc-600 font-mono mt-2 font-medium">
              otpauth://totp/ShivamSinghPortfolio
            </span>
          </div>

          {/* Manual Base32 Secret Key */}
          <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500 block">
                Manual Entry Secret Key
              </span>
              <strong className="text-cyan-400 font-mono text-sm tracking-widest select-all">{TOTP_SECRET}</strong>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={copySecretKey}
              className="text-xs h-8 px-2.5 border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-white"
            >
              {copiedKey ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="ml-1.5">{copiedKey ? "Copied" : "Copy"}</span>
            </Button>
          </div>

          {/* 8 Emergency Backup Codes */}
          <div className="space-y-2 pt-2 border-t border-zinc-800">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-white text-xs block">Emergency One-Time Backup Codes</span>
                <span className="text-[11px] text-zinc-500">Each single-use code bypasses 2FA in emergencies</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={copyAllBackupCodes}
                  className="text-[11px] text-zinc-400 hover:text-cyan-300 flex items-center gap-1 transition"
                >
                  {copiedAllCodes ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedAllCodes ? "Copied" : "Copy All"}</span>
                </button>
                <button
                  onClick={downloadBackupCodes}
                  className="text-[11px] text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-medium transition"
                >
                  <Download className="w-3 h-3" />
                  <span>Download .txt</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono text-[11px] bg-zinc-950 p-3 rounded-xl border border-zinc-800">
              {BACKUP_CODES.map((code, idx) => (
                <div key={idx} className="text-zinc-300 flex items-center justify-between p-1 bg-zinc-900/60 rounded">
                  <span className="text-zinc-500 text-[10px]">#{idx + 1}</span>
                  <span className="select-all text-cyan-300">{code}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-zinc-800 flex justify-end">
          <Button
            size="sm"
            onClick={onClose}
            className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs rounded-xl px-4 min-h-[36px]"
          >
            I Have Saved These Credentials
          </Button>
        </div>
      </motion.div>
    </div>
  );
};
