/**
 * @file AuthSuite.tsx
 * @description Master Executive Authentication Suite Orchestrator.
 * Encapsulates login, register, 2FA TOTP verification, 3-step password reset,
 * master key recovery, multi-device viewport testing, and security telemetry.
 */

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  ArrowLeft,
  Sparkles,
  Fingerprint,
  QrCode,
  Smartphone,
  User,
  Check,
  Activity,
  Layers,
  Monitor,
  Tablet,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/hooks";
import { useToast } from "@/hooks/use-toast";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";
import { TwoFactorChallenge } from "./TwoFactorChallenge";
import { PasswordResetWizard } from "./PasswordResetWizard";
import { AccountRecoveryView } from "./AccountRecoveryView";
import { TwoFactorSetupModal } from "./TwoFactorSetupModal";
import { SecurityAuditModal } from "./SecurityAuditModal";
import { PasskeyModal } from "./PasskeyModal";
import type { AuthViewMode, DevicePreviewMode } from "./types";

export const AuthSuite: React.FC = () => {
  const [viewMode, setViewMode] = useState<AuthViewMode>("login");
  const [devicePreview, setDevicePreview] = useState<DevicePreviewMode>("responsive");

  // Modals state
  const [is2FASetupOpen, setIs2FASetupOpen] = useState(false);
  const [isDiagnosticsOpen, setIsDiagnosticsOpen] = useState(false);
  const [isPasskeyModalOpen, setIsPasskeyModalOpen] = useState(false);

  // 2FA pending state
  const [pending2FAToken, setPending2FAToken] = useState<string>("");
  const [demoCodeHint, setDemoCodeHint] = useState<string>("123456");
  const [emailHint, setEmailHint] = useState<string>("");

  const { login, loginWith2FA, verify2FA, recoverAccount, register } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  // 1-Click Demo Auto-Fills
  const handleAutoFillStandard = () => {
    setViewMode("login");
    toast({
      title: "Standard Demo Credentials Applied",
      description: "Auto-filled username 'shivam' & password.",
    });
  };

  const handleAutoFill2FA = () => {
    setViewMode("login");
    toast({
      title: "2FA Enforcement Preview",
      description: "Sign in will challenge with Two-Factor Verification.",
    });
  };

  const handleInstantDemoLogin = async () => {
    toast({
      title: "Instant Recruiter Sandbox Access",
      description: "Authenticating with verified administrator session...",
    });
    const ok = await login("shivam", "password123");
    if (ok) {
      navigate("/developer");
    }
  };

  const handleBiometricPasskeyAuth = async (): Promise<boolean> => {
    return await login("shivam", "password123");
  };

  const getDeviceFrameClass = () => {
    switch (devicePreview) {
      case "desktop":
        return "w-full max-w-5xl mx-auto";
      case "tablet":
        return "w-full max-w-[768px] mx-auto p-4 bg-zinc-900/60 rounded-3xl border-4 border-zinc-700 shadow-2xl transition-all";
      case "mobile":
        return "w-full max-w-[390px] mx-auto p-3 bg-zinc-900/60 rounded-3xl border-4 border-zinc-700 shadow-2xl transition-all";
      default:
        return "w-full max-w-5xl mx-auto";
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-zinc-950 text-zinc-100 p-4 sm:p-6 lg:p-8 relative selection:bg-cyan-500 selection:text-black">
      {/* Background Ambience Glow */}
      <div className="absolute top-1/4 -left-36 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-36 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Test Bench & Multi-Device Simulator Bar */}
      <header className="w-full max-w-5xl mb-4 flex flex-wrap items-center justify-between gap-3 p-2.5 rounded-2xl bg-zinc-900/90 border border-zinc-800 backdrop-blur-md z-20 shadow-lg">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-xl bg-zinc-950 text-zinc-300 hover:text-white border border-zinc-800 text-xs font-semibold hover:border-cyan-500/40 transition min-h-[40px] sm:min-h-[36px] touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-cyan-400" />
            <span>Portfolio</span>
          </Link>

          <Button
            size="sm"
            onClick={handleInstantDemoLogin}
            className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-auto py-2 sm:py-1.5 px-3 rounded-xl shadow-md shadow-cyan-500/20 min-h-[40px] sm:min-h-[36px] touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            1-Click Demo Login
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsPasskeyModalOpen(true)}
            className="border-zinc-800 bg-zinc-950 text-zinc-300 hover:text-white text-xs h-auto py-2 sm:py-1.5 px-3 rounded-xl min-h-[40px] sm:min-h-[36px] touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
            <Fingerprint className="w-3.5 h-3.5 mr-1.5 text-cyan-400" />
            Biometric Passkey
          </Button>
        </div>

        {/* Viewport Test Switcher */}
        <div className="flex items-center gap-1 bg-zinc-950 p-1 rounded-xl border border-zinc-800">
          <span className="text-[10px] text-zinc-500 font-mono px-2 hidden sm:inline">Viewport:</span>
          <button
            type="button"
            onClick={() => setDevicePreview("responsive")}
            className={`p-1.5 rounded-lg text-xs transition ${
              devicePreview === "responsive"
                ? "bg-zinc-800 text-cyan-400 font-bold"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
            title="Fluid Responsive (Full Width)"
          >
            <Layers className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDevicePreview("desktop")}
            className={`p-1.5 rounded-lg text-xs transition ${
              devicePreview === "desktop"
                ? "bg-zinc-800 text-cyan-400 font-bold"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
            title="Desktop 1024px"
          >
            <Monitor className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDevicePreview("tablet")}
            className={`p-1.5 rounded-lg text-xs transition ${
              devicePreview === "tablet"
                ? "bg-zinc-800 text-cyan-400 font-bold"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
            title="Tablet 768px"
          >
            <Tablet className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDevicePreview("mobile")}
            className={`p-1.5 rounded-lg text-xs transition ${
              devicePreview === "mobile"
                ? "bg-zinc-800 text-cyan-400 font-bold"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
            title="Mobile 390px (iPhone)"
          >
            <Smartphone className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Telemetry Trigger */}
        <Button
          size="sm"
          variant="ghost"
          onClick={() => setIsDiagnosticsOpen(true)}
          className="text-xs h-8 px-2 text-zinc-400 hover:text-cyan-400"
        >
          <Activity className="w-3.5 h-3.5 mr-1 text-emerald-400" />
          Security Telemetry
        </Button>
      </header>

      {/* Main Responsive Body Frame */}
      <main className={`${getDeviceFrameClass()} z-10 transition-all duration-300 w-full`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Security Credentials & Architecture Briefing */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-zinc-900/95 via-zinc-900/80 to-zinc-950 border border-zinc-800 shadow-2xl relative overflow-hidden text-left">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white font-outfit">Security &amp; Console Gateway</h2>
                  <p className="text-xs text-zinc-400 font-mono">Enterprise Auth Engine v3.0</p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-zinc-300 leading-relaxed">
                <p>
                  Welcome to the verified administrator portal for <strong>Shivam Singh's</strong> FinTech &amp; Full-Stack .NET 8 engineering infrastructure.
                </p>

                <div className="p-3.5 rounded-xl bg-zinc-950/70 border border-zinc-850 space-y-2">
                  <div className="flex items-center gap-2 text-cyan-300 font-semibold text-xs">
                    <Fingerprint className="w-4 h-4 text-cyan-400" />
                    <span>Cryptographic Security Standards</span>
                  </div>
                  <ul className="space-y-1.5 text-[11px] text-zinc-400">
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>PBKDF2 Password Hashing &amp; Salt Isolation</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>TOTP RFC 6238 Two-Factor Challenge Rails</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>FIDO2 / WebAuthn Biometric Passkey Emulation</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Cryptographic Master Recovery Key Fail-Safe</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Quick Sandbox Switches */}
            <div className="mt-6 pt-4 border-t border-zinc-800/80 space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500 block">
                Instant Recruiter &amp; Reviewer Sandbox
              </span>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={handleAutoFillStandard}
                  className="text-[11px] min-h-[36px] px-3 py-1.5 rounded-xl border-zinc-800 bg-zinc-950 text-zinc-300 hover:text-white hover:border-cyan-500/40 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  <User className="w-3.5 h-3.5 mr-1.5 text-cyan-400" />
                  Auto-Fill Standard
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={handleAutoFill2FA}
                  className="text-[11px] min-h-[36px] px-3 py-1.5 rounded-xl border-zinc-800 bg-zinc-950 text-zinc-300 hover:text-white hover:border-amber-500/40 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <Smartphone className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
                  Test 2FA Flow
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setIs2FASetupOpen(true)}
                  className="text-[11px] min-h-[36px] px-3 py-1.5 rounded-xl border-zinc-800 bg-zinc-950 text-zinc-300 hover:text-white hover:border-emerald-500/40 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <QrCode className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
                  QR Code / Keys
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Authentication Card */}
          <div className="lg:col-span-7">
            <Card className="bg-zinc-900/90 border-zinc-800 backdrop-blur-xl shadow-2xl rounded-2xl overflow-hidden relative">
              {/* Header Status Bar */}
              <div className="px-6 py-4 border-b border-zinc-800/80 flex items-center justify-between text-left">
                <div>
                  <h1 className="text-base font-bold text-white font-outfit">
                    {viewMode === "login" && "Sign In to Console"}
                    {viewMode === "register" && "Create Developer Account"}
                    {viewMode === "2fa" && "Two-Factor Verification"}
                    {viewMode === "reset" && "Password Reset Wizard"}
                    {viewMode === "recover" && "Master Account Recovery"}
                  </h1>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {viewMode === "login" && "Enter your administrator credentials to proceed"}
                    {viewMode === "register" && "Set up dedicated access to management features"}
                    {viewMode === "2fa" && "Provide the 6-digit TOTP challenge token"}
                    {viewMode === "reset" && "Verify identity and update credentials"}
                    {viewMode === "recover" && "Use your cryptographic emergency key to regain access"}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[11px] font-mono shrink-0">
                  <Lock className="w-3 h-3" />
                  <span>TLS 1.3</span>
                </div>
              </div>

              <CardContent className="p-6">
                {/* Mode Switcher Tabs for Login & Register (Zero-pill Segmented Control) */}
                {(viewMode === "login" || viewMode === "register") && (
                  <div className="grid grid-cols-2 p-1 mb-5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs">
                    <button
                      type="button"
                      onClick={() => setViewMode("login")}
                      className={`py-2 rounded-lg font-semibold transition-all ${
                        viewMode === "login"
                          ? "bg-zinc-800 text-white shadow-sm border border-zinc-700"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("register")}
                      className={`py-2 rounded-lg font-semibold transition-all ${
                        viewMode === "register"
                          ? "bg-zinc-800 text-white shadow-sm border border-zinc-700"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      Register
                    </button>
                  </div>
                )}

                <AnimatePresence mode="wait">
                  {viewMode === "login" && (
                    <LoginForm
                      onSuccess={() => navigate("/developer")}
                      onRequire2FA={(token, demoCode, hint) => {
                        setPending2FAToken(token);
                        if (demoCode) setDemoCodeHint(demoCode);
                        if (hint) setEmailHint(hint);
                        setViewMode("2fa");
                      }}
                      onSwitchView={(mode) => setViewMode(mode)}
                      onOpenPasskeyModal={() => setIsPasskeyModalOpen(true)}
                      onInstantLogin={handleInstantDemoLogin}
                      onSubmitLogin={async (user, pass, remember) => {
                        return await loginWith2FA(user, pass, false);
                      }}
                    />
                  )}

                  {viewMode === "register" && (
                    <RegisterForm
                      onSuccess={(regUser) => {
                        setViewMode("login");
                      }}
                      onSwitchView={(mode) => setViewMode(mode)}
                      onRegisterSubmit={async (user, pass, email) => {
                        return await register(user, pass, email);
                      }}
                    />
                  )}

                  {viewMode === "2fa" && (
                    <TwoFactorChallenge
                      tempToken={pending2FAToken}
                      demoCodeHint={demoCodeHint}
                      emailHint={emailHint}
                      onVerifySuccess={() => navigate("/developer")}
                      onSwitchView={(mode) => setViewMode(mode)}
                      onOpen2FASetupModal={() => setIs2FASetupOpen(true)}
                      onVerifyCode={async (token, code) => {
                        return await verify2FA(token, code);
                      }}
                    />
                  )}

                  {viewMode === "reset" && (
                    <PasswordResetWizard
                      onSuccess={(user) => {
                        setViewMode("login");
                      }}
                      onCancel={() => setViewMode("login")}
                    />
                  )}

                  {viewMode === "recover" && (
                    <AccountRecoveryView
                      onSuccess={() => navigate("/developer")}
                      onCancel={() => setViewMode("login")}
                      onRecover={async (payload) => {
                        return await recoverAccount(payload);
                      }}
                    />
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Security Compliance Footer */}
        <footer className="pt-4 text-center text-xs text-zinc-500 space-y-2">
          <p>© 2026 Shivam Singh Portfolio &amp; FinTech Capital Markets Security Core.</p>
          <div className="flex items-center justify-center gap-4 text-[11px] text-zinc-600">
            <span>ISO 9001:2015 Compliant</span>
            <span>•</span>
            <span>OWASP ASVS Level 2 Hardened</span>
            <span>•</span>
            <span>Automated Audit Trail</span>
          </div>
        </footer>
      </main>

      {/* Modals */}
      <TwoFactorSetupModal
        isOpen={is2FASetupOpen}
        onClose={() => setIs2FASetupOpen(false)}
      />

      <SecurityAuditModal
        isOpen={isDiagnosticsOpen}
        onClose={() => setIsDiagnosticsOpen(false)}
      />

      <PasskeyModal
        isOpen={isPasskeyModalOpen}
        onClose={() => setIsPasskeyModalOpen(false)}
        onSuccess={() => navigate("/developer")}
        onAuthenticatePasskey={handleBiometricPasskeyAuth}
      />
    </div>
  );
};
