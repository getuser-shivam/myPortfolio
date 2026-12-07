/**
 * @file login.tsx
 * @description Dedicated First-Class Enterprise Login & Authentication Portal.
 * Routes directly from /login and /dev-login.
 * Provides multi-factor authentication (RFC 6238 TOTP), biometric passkeys,
 * 3-step password reset, master key recovery, multi-device viewport testing,
 * and session management.
 */

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth, AuthProvider } from "@/hooks";
import { AuthSuite } from "@/components/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldCheck, ArrowRight, Home, LogOut, CheckCircle2, User, KeyRound, RotateCcw, Lock } from "lucide-react";
import { useSeoMetadata } from "@/hooks";

function LoginContent() {
  const { developer, isLoading, logout } = useAuth();
  const [forceShowAuthSuite, setForceShowAuthSuite] = useState(false);
  const navigate = useNavigate();

  useSeoMetadata({
    title: "Secure Enterprise Login & Developer Console Gateway | Shivam Singh",
    description: "Enterprise user authentication portal featuring RFC 6238 TOTP two-factor authentication, biometric passkeys, 3-step password reset, and master key account recovery.",
    canonicalUrl: "https://shivam.my/login"
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4">
        <div className="relative w-16 h-16 mb-4">
          <div className="w-16 h-16 rounded-full border-2 border-zinc-800 border-t-cyan-400 animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <KeyRound className="w-6 h-6 text-cyan-400 animate-pulse" />
          </div>
        </div>
        <p className="text-xs text-zinc-400 font-mono tracking-wider uppercase animate-pulse">
          Verifying security credentials &amp; session token...
        </p>
      </div>
    );
  }

  // If already authenticated and not explicitly requested to view the login portal
  if (developer && !forceShowAuthSuite) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center p-4 sm:p-6 relative selection:bg-cyan-500 selection:text-black">
        <div className="absolute top-1/4 -left-36 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 -right-36 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <Card className="w-full max-w-md bg-zinc-900/90 border border-zinc-800 shadow-2xl backdrop-blur-md rounded-2xl overflow-hidden">
          <CardHeader className="text-center pb-4 pt-6">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-3 shadow-lg shadow-emerald-500/10">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <CardTitle className="text-xl font-bold text-white font-outfit">
              Active Session Verified
            </CardTitle>
            <CardDescription className="text-xs text-zinc-400">
              Authenticated as <span className="text-cyan-400 font-semibold font-mono">@{developer.username}</span>
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4 pt-2">
            <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Identity:</span>
                <span className="font-semibold text-white font-mono">@{developer.username}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Primary Email:</span>
                <span className="font-mono text-zinc-300">{developer.email || "getuser.shivam@gmail.com"}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Security Clearance:</span>
                <span className="text-emerald-400 font-mono font-medium">Administrator (Full Access)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Session Status:</span>
                <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  TLS 1.3 Encrypted
                </span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <Button
                onClick={() => navigate("/developer")}
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-11 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
              >
                <span>Enter Developer Console</span>
                <ArrowRight className="w-4 h-4" />
              </Button>

              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  onClick={() => navigate("/")}
                  className="border-zinc-800 bg-zinc-950 text-zinc-300 hover:text-white hover:bg-zinc-800 text-xs h-10 rounded-xl flex items-center justify-center gap-1.5"
                >
                  <Home className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Portfolio</span>
                </Button>

                <Button
                  variant="outline"
                  onClick={async () => {
                    await logout();
                  }}
                  className="border-zinc-800 bg-zinc-950 text-rose-300 hover:text-rose-200 hover:bg-rose-950/20 text-xs h-10 rounded-xl flex items-center justify-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </Button>
              </div>

              <button
                type="button"
                onClick={() => setForceShowAuthSuite(true)}
                className="w-full pt-2 text-[11px] text-zinc-500 hover:text-cyan-400 flex items-center justify-center gap-1.5 transition"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Test Login Suite &amp; Auth Simulator</span>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Render the comprehensive, state-of-the-art AuthSuite
  return <AuthSuite />;
}

export default function LoginPage() {
  return (
    <AuthProvider>
      <LoginContent />
    </AuthProvider>
  );
}
