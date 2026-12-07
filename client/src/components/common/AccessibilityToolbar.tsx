/**
 * @file AccessibilityToolbar.tsx
 * @description Google Lighthouse & WCAG 2.1 AA Compliant Accessibility Settings Toolbar.
 * Provides user controls for High Contrast, Reduced Motion, Font Sizing,
 * Enhanced Letter Spacing, and High-Visibility Keyboard Focus Rings.
 */

import { useState, useEffect } from "react";
import { Eye, Type, Sparkles, RotateCcw, Check, X, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface A11ySettings {
  highContrast: boolean;
  reducedMotion: boolean;
  fontSize: "normal" | "large" | "xlarge";
  enhancedSpacing: boolean;
  largeFocusRings: boolean;
}

const DEFAULT_SETTINGS: A11ySettings = {
  highContrast: false,
  reducedMotion: false,
  fontSize: "normal",
  enhancedSpacing: false,
  largeFocusRings: false,
};

export default function AccessibilityToolbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [settings, setSettings] = useState<A11ySettings>(() => {
    try {
      const saved = localStorage.getItem("a11y-user-preferences");
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_SETTINGS;
  });
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  // Apply settings to document root
  useEffect(() => {
    try {
      localStorage.setItem("a11y-user-preferences", JSON.stringify(settings));
    } catch {
      // Ignore storage errors
    }

    const root = document.documentElement;

    // High Contrast
    if (settings.highContrast) {
      root.classList.add("a11y-high-contrast");
    } else {
      root.classList.remove("a11y-high-contrast");
    }

    // Reduced Motion
    if (settings.reducedMotion) {
      root.classList.add("a11y-reduce-motion");
    } else {
      root.classList.remove("a11y-reduce-motion");
    }

    // Font Sizing
    root.classList.remove("a11y-text-lg", "a11y-text-xl");
    if (settings.fontSize === "large") {
      root.classList.add("a11y-text-lg");
    } else if (settings.fontSize === "xlarge") {
      root.classList.add("a11y-text-xl");
    }

    // Enhanced Spacing
    if (settings.enhancedSpacing) {
      root.classList.add("a11y-enhanced-spacing");
    } else {
      root.classList.remove("a11y-enhanced-spacing");
    }

    // Focus Rings
    if (settings.largeFocusRings) {
      root.classList.add("a11y-high-focus");
    } else {
      root.classList.remove("a11y-high-focus");
    }
  }, [settings]);

  // Keyboard shortcut: Alt + A or Option + A
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === "a" || e.key === "A")) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const toggleHighContrast = () => {
    setSettings((prev) => {
      const next = !prev.highContrast;
      setLiveAnnouncement(next ? "High contrast mode enabled" : "High contrast mode disabled");
      return { ...prev, highContrast: next };
    });
  };

  const toggleReducedMotion = () => {
    setSettings((prev) => {
      const next = !prev.reducedMotion;
      setLiveAnnouncement(next ? "Reduced motion mode enabled" : "Reduced motion mode disabled");
      return { ...prev, reducedMotion: next };
    });
  };

  const setFontSize = (size: "normal" | "large" | "xlarge") => {
    setSettings((prev) => {
      setLiveAnnouncement(`Text size adjusted to ${size}`);
      return { ...prev, fontSize: size };
    });
  };

  const toggleEnhancedSpacing = () => {
    setSettings((prev) => {
      const next = !prev.enhancedSpacing;
      setLiveAnnouncement(next ? "Enhanced letter and line spacing enabled" : "Enhanced spacing disabled");
      return { ...prev, enhancedSpacing: next };
    });
  };

  const toggleFocusRings = () => {
    setSettings((prev) => {
      const next = !prev.largeFocusRings;
      setLiveAnnouncement(next ? "High-visibility focus rings enabled" : "Standard focus rings enabled");
      return { ...prev, largeFocusRings: next };
    });
  };

  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
    setLiveAnnouncement("Accessibility settings reset to default");
  };

  return (
    <>
      {/* Screen Reader Live Announcement Region */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* Floating Accessibility Trigger Button (Desktop only; docked on mobile) */}
      <div className="fixed bottom-5 left-4 sm:left-6 z-40 hidden md:block">
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          aria-label="Open Accessibility & Usability Preferences (Keyboard shortcut: Alt+A)"
          title="Accessibility & Usability Settings (Alt+A)"
          className="p-3 rounded-full bg-zinc-950/90 text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-600 shadow-xl backdrop-blur-md transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white flex items-center justify-center group"
        >
          <Eye className="w-5 h-5 transition-transform group-hover:scale-110" />
          <span className="sr-only">Accessibility Preferences</span>
        </button>
      </div>

      {/* Accessibility Options Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Accessibility & Usability Preferences"
          className="fixed inset-x-3 bottom-[72px] sm:inset-auto sm:bottom-20 sm:left-6 z-50 sm:w-96 max-h-[calc(100dvh-9rem)] overflow-y-auto rounded-2xl bg-zinc-950/98 border border-zinc-800 shadow-2xl p-4 sm:p-5 text-white backdrop-blur-xl animate-in fade-in slide-in-from-bottom-5 duration-200"
        >
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Accessibility & UX Options</h3>
                <p className="text-[11px] text-zinc-400">Google Lighthouse & WCAG 2.1 AA</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close accessibility options"
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-4 space-y-3.5 text-xs">
            {/* High Contrast */}
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800">
              <div>
                <p className="font-semibold text-zinc-200">High Contrast Mode</p>
                <p className="text-[11px] text-zinc-400">Increases contrast to 7:1 (WCAG AAA)</p>
              </div>
              <button
                onClick={toggleHighContrast}
                aria-pressed={settings.highContrast}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  settings.highContrast
                    ? "bg-cyan-500 text-black shadow-md font-bold"
                    : "bg-zinc-800 text-zinc-300 hover:text-white"
                }`}
              >
                {settings.highContrast ? "Enabled" : "Off"}
              </button>
            </div>

            {/* Reduced Motion */}
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800">
              <div>
                <p className="font-semibold text-zinc-200">Reduced Motion</p>
                <p className="text-[11px] text-zinc-400">Stops non-essential transitions & animations</p>
              </div>
              <button
                onClick={toggleReducedMotion}
                aria-pressed={settings.reducedMotion}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  settings.reducedMotion
                    ? "bg-cyan-500 text-black shadow-md font-bold"
                    : "bg-zinc-800 text-zinc-300 hover:text-white"
                }`}
              >
                {settings.reducedMotion ? "Enabled" : "Off"}
              </button>
            </div>

            {/* Text Sizing */}
            <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-zinc-200 flex items-center gap-1.5">
                  <Type className="w-3.5 h-3.5 text-cyan-400" />
                  Text Scaling
                </span>
                <span className="text-[11px] text-zinc-400">
                  {settings.fontSize === "normal" ? "100%" : settings.fontSize === "large" ? "115%" : "125%"}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {(["normal", "large", "xlarge"] as const).map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setFontSize(sz)}
                    className={`py-1.5 rounded-lg font-medium text-center transition-all ${
                      settings.fontSize === sz
                        ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 font-bold"
                        : "bg-zinc-800 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {sz === "normal" ? "Default" : sz === "large" ? "Large" : "X-Large"}
                  </button>
                ))}
              </div>
            </div>

            {/* Enhanced Spacing */}
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800">
              <div>
                <p className="font-semibold text-zinc-200">Dyslexia-Friendly Spacing</p>
                <p className="text-[11px] text-zinc-400">Optimizes letter-spacing & line-height</p>
              </div>
              <button
                onClick={toggleEnhancedSpacing}
                aria-pressed={settings.enhancedSpacing}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  settings.enhancedSpacing
                    ? "bg-cyan-500 text-black shadow-md font-bold"
                    : "bg-zinc-800 text-zinc-300 hover:text-white"
                }`}
              >
                {settings.enhancedSpacing ? "Enabled" : "Off"}
              </button>
            </div>

            {/* High-Visibility Focus Rings */}
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800">
              <div>
                <p className="font-semibold text-zinc-200">High-Visibility Focus Rings</p>
                <p className="text-[11px] text-zinc-400">Prominent indicators for keyboard users</p>
              </div>
              <button
                onClick={toggleFocusRings}
                aria-pressed={settings.largeFocusRings}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  settings.largeFocusRings
                    ? "bg-cyan-500 text-black shadow-md font-bold"
                    : "bg-zinc-800 text-zinc-300 hover:text-white"
                }`}
              >
                {settings.largeFocusRings ? "Enabled" : "Off"}
              </button>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between text-xs">
            <button
              onClick={resetSettings}
              className="text-zinc-400 hover:text-white flex items-center gap-1 transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              Reset to Defaults
            </button>
            <span className="text-[10px] text-zinc-500 font-mono">Alt + A to toggle</span>
          </div>
        </div>
      )}
    </>
  );
}
