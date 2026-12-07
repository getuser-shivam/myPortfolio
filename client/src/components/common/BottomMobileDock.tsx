/**
 * @file BottomMobileDock.tsx
 * @description Mobile Bottom Navigation & Action Dock.
 * Solves mobile floating button overlap by cleanly docking the AI assistant,
 * accessibility controls, and 1-click PDF export triggers into an ergonomic thumb-zone bar.
 */

import { useState } from "react";
import {
  FileText,
  Mail,
  Bot,
  Eye,
  ArrowUp,
  Sparkles,
  Download
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useCandidateProfile } from "@/hooks";
import { downloadCvPdf } from "@/utils/generateCvPdf";

export default function BottomMobileDock() {
  const { profile } = useCandidateProfile();
  const { toast } = useToast();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDownloadCv = () => {
    try {
      const filename = downloadCvPdf({ profile });
      toast({
        title: "Vector PDF CV Downloaded!",
        description: `Saved ${filename}`,
      });
    } catch (_err) {
      toast({
        title: "Download Failed",
        variant: "destructive",
      });
    }
  };

  const handleOpenCoverLetter = () => {
    window.dispatchEvent(
      new CustomEvent("switch-resume-view", { detail: { view: "cover-letter" } })
    );
    const el = document.getElementById("resume") || document.getElementById("cover-letter");
    if (el) {
      const offsetTop = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 68);
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
  };

  const handleOpenA11y = () => {
    const keyboardEvent = new KeyboardEvent("keydown", {
      key: "a",
      altKey: true,
      bubbles: true,
    });
    window.dispatchEvent(keyboardEvent);
  };

  const handleOpenAi = () => {
    window.dispatchEvent(
      new CustomEvent("open-ai-chat", {
        detail: { prompt: "Can you give me an executive overview of Shivam Singh's verified 4-year engineering experience?" },
      })
    );
  };

  return (
    <nav
      aria-label="Mobile Navigation Dock"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-zinc-950/95 backdrop-blur-xl border-t border-zinc-800/90 shadow-[0_-8px_24px_rgba(0,0,0,0.75)] pb-[env(safe-area-inset-bottom)] px-2"
    >
      <div className="grid grid-cols-5 items-center justify-items-center gap-1 max-w-md mx-auto h-14">
        {/* 1. Scroll Top */}
        <button
          type="button"
          onClick={handleScrollTop}
          className="flex flex-col items-center justify-center min-w-[44px] min-h-[44px] text-zinc-400 hover:text-white active:scale-95 transition-all"
          aria-label="Scroll to top of portfolio"
        >
          <ArrowUp size={18} />
          <span className="text-[10px] font-medium tracking-tight mt-0.5 leading-none">Top</span>
        </button>

        {/* 2. Instant PDF CV */}
        <button
          type="button"
          onClick={handleDownloadCv}
          className="flex flex-col items-center justify-center min-w-[44px] min-h-[44px] text-amber-400 hover:text-amber-300 active:scale-95 transition-all"
          aria-label="Download official ATS PDF CV"
        >
          <Download size={18} />
          <span className="text-[10px] font-bold tracking-tight mt-0.5 leading-none">PDF CV</span>
        </button>

        {/* 3. Cover Letter */}
        <button
          type="button"
          onClick={handleOpenCoverLetter}
          className="flex flex-col items-center justify-center min-w-[44px] min-h-[44px] text-cyan-400 hover:text-cyan-300 active:scale-95 transition-all"
          aria-label="View tailored cover letter"
        >
          <Mail size={18} />
          <span className="text-[10px] font-medium tracking-tight mt-0.5 leading-none">Cover</span>
        </button>

        {/* 4. Accessibility Options */}
        <button
          type="button"
          onClick={handleOpenA11y}
          className="flex flex-col items-center justify-center min-w-[44px] min-h-[44px] text-zinc-400 hover:text-white active:scale-95 transition-all"
          aria-label="Toggle accessibility options"
        >
          <Eye size={18} />
          <span className="text-[10px] font-medium tracking-tight mt-0.5 leading-none">Display</span>
        </button>

        {/* 5. Ask AI */}
        <button
          type="button"
          onClick={handleOpenAi}
          className="flex flex-col items-center justify-center min-w-[44px] min-h-[44px] text-emerald-400 hover:text-emerald-300 active:scale-95 transition-all"
          aria-label="Open AI Assistant"
        >
          <div className="relative">
            <Bot size={18} />
            <Sparkles size={8} className="absolute -top-1 -right-1 text-amber-400" />
          </div>
          <span className="text-[10px] font-bold tracking-tight mt-0.5 leading-none">Ask AI</span>
        </button>
      </div>
    </nav>
  );
}
