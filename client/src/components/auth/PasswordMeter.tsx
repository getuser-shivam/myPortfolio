/**
 * @file PasswordMeter.tsx
 * @description Real-time password entropy calculation and 5-point security criteria checklist.
 */

import React from "react";
import { Check, X } from "lucide-react";
import type { PasswordAnalysis } from "./types";

interface PasswordMeterProps {
  password: string;
}

export function evaluatePassword(pass: string): PasswordAnalysis {
  const checks = {
    length: pass.length >= 8,
    uppercase: /[A-Z]/.test(pass),
    lowercase: /[a-z]/.test(pass),
    number: /[0-9]/.test(pass),
    special: /[^A-Za-z0-9]/.test(pass),
  };

  const count = Object.values(checks).filter(Boolean).length;
  let score = 0;
  let label = "Empty";
  let barColor = "bg-zinc-700";
  let textColor = "text-zinc-500";

  if (pass.length > 0) {
    if (count <= 2) {
      score = 25;
      label = "Weak";
      barColor = "bg-rose-500";
      textColor = "text-rose-400";
    } else if (count === 3) {
      score = 50;
      label = "Fair";
      barColor = "bg-amber-500";
      textColor = "text-amber-400";
    } else if (count === 4) {
      score = 75;
      label = "Good";
      barColor = "bg-emerald-500";
      textColor = "text-emerald-400";
    } else {
      score = 100;
      label = "Strong & Resilient";
      barColor = "bg-cyan-400";
      textColor = "text-cyan-300";
    }
  }

  return { checks, count, score, label, barColor, textColor };
}

export const PasswordMeter: React.FC<PasswordMeterProps> = ({ password }) => {
  if (!password) return null;

  const analysis = evaluatePassword(password);

  return (
    <div className="pt-2 space-y-2.5 animate-in fade-in duration-200">
      <div className="flex items-center justify-between text-xs">
        <span className="text-zinc-400">Security Strength:</span>
        <span className={`font-mono font-semibold ${analysis.textColor}`}>
          {analysis.label} ({analysis.score}%)
        </span>
      </div>

      {/* Segmented meter bar */}
      <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden flex gap-1 p-0.5">
        <div
          className={`h-full rounded-full transition-all duration-300 ${analysis.barColor}`}
          style={{ width: `${Math.max(analysis.score, 8)}%` }}
        />
      </div>

      {/* 5-Point Criteria Checklist - Zero-pill discipline */}
      <div className="grid grid-cols-2 gap-x-2 gap-y-1 pt-1 text-[11px]">
        <div className={`flex items-center gap-1.5 ${analysis.checks.length ? "text-emerald-400" : "text-zinc-500"}`}>
          {analysis.checks.length ? <Check className="w-3.5 h-3.5 shrink-0" /> : <X className="w-3.5 h-3.5 shrink-0 text-zinc-600" />}
          <span>8+ characters</span>
        </div>
        <div className={`flex items-center gap-1.5 ${analysis.checks.uppercase ? "text-emerald-400" : "text-zinc-500"}`}>
          {analysis.checks.uppercase ? <Check className="w-3.5 h-3.5 shrink-0" /> : <X className="w-3.5 h-3.5 shrink-0 text-zinc-600" />}
          <span>Uppercase (A-Z)</span>
        </div>
        <div className={`flex items-center gap-1.5 ${analysis.checks.lowercase ? "text-emerald-400" : "text-zinc-500"}`}>
          {analysis.checks.lowercase ? <Check className="w-3.5 h-3.5 shrink-0" /> : <X className="w-3.5 h-3.5 shrink-0 text-zinc-600" />}
          <span>Lowercase (a-z)</span>
        </div>
        <div className={`flex items-center gap-1.5 ${analysis.checks.number ? "text-emerald-400" : "text-zinc-500"}`}>
          {analysis.checks.number ? <Check className="w-3.5 h-3.5 shrink-0" /> : <X className="w-3.5 h-3.5 shrink-0 text-zinc-600" />}
          <span>Number (0-9)</span>
        </div>
        <div className={`col-span-2 flex items-center gap-1.5 ${analysis.checks.special ? "text-emerald-400" : "text-zinc-500"}`}>
          {analysis.checks.special ? <Check className="w-3.5 h-3.5 shrink-0" /> : <X className="w-3.5 h-3.5 shrink-0 text-zinc-600" />}
          <span>Special symbol (!@#$%^&*)</span>
        </div>
      </div>
    </div>
  );
};
