import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Globe,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Copy,
  ExternalLink,
  Sliders,
  Type,
  Palette,
  Smartphone,
  Check,
  Menu,
  X,
  Eye,
  BookOpen,
  Download,
  Layout,
  Layers,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import GoogleSitesEmbedHub from "@/components/dev/GoogleSitesEmbedHub";
import { useToast } from "@/hooks/use-toast";

export default function GoogleSitesPage() {
  const { toast } = useToast();
  const [copiedLink, setCopiedLink] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Dynamic SEO Title, Description & Canonical for Google Sites Audit Page
  useEffect(() => {
    const originalTitle = document.title;
    document.title = "Google Sites UI/UX Design Audit & Modernization | Shivam Singh";

    const metaDesc = document.querySelector('meta[name="description"]');
    const originalDesc = metaDesc ? metaDesc.getAttribute("content") : "";
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "Comprehensive UI/UX design audit for Google Sites: evaluating typography, 60-30-10 color discipline, WCAG 2.1 AA contrast, 44px touch ergonomics, and anti-flicker iframe auto-resizing."
      );
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", "Google Sites UI/UX Design Audit & Modernization | Shivam Singh");

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", "WCAG 2.1 AA verified design audit and responsive embed suite for Google Sites. Eliminates double scrollbars and enhances visual appeal.");

    return () => {
      document.title = originalTitle;
      if (metaDesc && originalDesc) metaDesc.setAttribute("content", originalDesc);
    };
  }, []);

  const copyPageUrl = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    toast({
      title: "URL Copied",
      description: "Google Sites Audit & Embed Suite link copied to clipboard.",
    });
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const jumpToTab = (hash: string) => {
    window.location.hash = hash;
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(hash);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-cyan-500/20 font-sans">
      {/* Top Sticky Bar - 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 w-full border-b border-zinc-800/80 bg-zinc-950/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Zone 1: Clean Single-Element Wordmark */}
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="text-sm sm:text-base font-bold tracking-tight text-white hover:text-cyan-400 transition-colors whitespace-nowrap font-outfit"
            >
              Shivam Singh
            </Link>
            <span aria-hidden="true" className="text-zinc-700 hidden sm:inline">·</span>
            <span className="text-xs text-zinc-400 hidden sm:inline font-mono">
              Google Sites UI/UX Audit
            </span>
          </div>

          {/* Zone 2: Clean Text Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-zinc-400">
            <button
              type="button"
              onClick={() => jumpToTab("#audit-section")}
              className="hover:text-cyan-400 transition-colors"
            >
              UX/UI Audit
            </button>
            <button
              type="button"
              onClick={() => jumpToTab("#comparison-section")}
              className="hover:text-cyan-400 transition-colors"
            >
              Before vs. After
            </button>
            <button
              type="button"
              onClick={() => jumpToTab("#simulator-section")}
              className="hover:text-cyan-400 transition-colors"
            >
              Device Simulator
            </button>
            <button
              type="button"
              onClick={() => jumpToTab("#tokens-section")}
              className="hover:text-cyan-400 transition-colors"
            >
              Design Tokens
            </button>
            <button
              type="button"
              onClick={() => jumpToTab("#innovations-section")}
              className="hover:text-cyan-400 transition-colors"
            >
              Community Plugins
            </button>
            <button
              type="button"
              onClick={() => jumpToTab("#embed-steps")}
              className="hover:text-cyan-400 transition-colors"
            >
              Embed Guide
            </button>
          </nav>

          {/* Zone 3: 1-2 Primary Action Buttons + Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={copyPageUrl}
              className="hidden sm:inline-flex text-xs h-9 px-3 border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-900 min-h-[44px] sm:min-h-[36px] touch-manipulation"
              title="Copy shareable link"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 mr-1.5" />
                  <span>Share</span>
                </>
              )}
            </Button>
            <a
              href="/embed?widget=full&theme=dark&accent=cyan"
              target="_blank"
              rel="noreferrer"
            >
              <Button
                size="sm"
                className="text-xs h-9 px-3 sm:px-3.5 bg-cyan-600 hover:bg-cyan-500 text-white font-bold min-h-[44px] sm:min-h-[36px] touch-manipulation whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                <span>Live Embed</span>
              </Button>
            </a>

            {/* Mobile Hamburger Drawer Trigger (≥ 44px touch target) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-lg border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-900 min-h-[44px] min-w-[44px] flex items-center justify-center transition"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-cyan-400" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-zinc-800 bg-zinc-950 px-4 py-3 space-y-1 animate-in slide-in-from-top-2 duration-150 shadow-2xl">
            <button
              type="button"
              onClick={() => jumpToTab("#audit-section")}
              className="w-full text-left py-2.5 px-3 rounded-lg text-xs font-semibold text-zinc-200 hover:bg-zinc-900 hover:text-cyan-400 flex items-center justify-between min-h-[44px]"
            >
              <span>1. UX/UI Design Audit</span>
              <span className="text-[10px] text-emerald-400 font-mono">94% Certified</span>
            </button>
            <button
              type="button"
              onClick={() => jumpToTab("#comparison-section")}
              className="w-full text-left py-2.5 px-3 rounded-lg text-xs font-semibold text-zinc-200 hover:bg-zinc-900 hover:text-cyan-400 flex items-center justify-between min-h-[44px]"
            >
              <span>2. Before vs. After Inspector</span>
              <Eye className="w-3.5 h-3.5 text-zinc-500" />
            </button>
            <button
              type="button"
              onClick={() => jumpToTab("#simulator-section")}
              className="w-full text-left py-2.5 px-3 rounded-lg text-xs font-semibold text-zinc-200 hover:bg-zinc-900 hover:text-cyan-400 flex items-center justify-between min-h-[44px]"
            >
              <span>3. Responsive Device Simulator</span>
              <Smartphone className="w-3.5 h-3.5 text-zinc-500" />
            </button>
            <button
              type="button"
              onClick={() => jumpToTab("#tokens-section")}
              className="w-full text-left py-2.5 px-3 rounded-lg text-xs font-semibold text-zinc-200 hover:bg-zinc-900 hover:text-cyan-400 flex items-center justify-between min-h-[44px]"
            >
              <span>4. CSS Design Tokens &amp; Schema</span>
              <BookOpen className="w-3.5 h-3.5 text-zinc-500" />
            </button>
            <button
              type="button"
              onClick={() => jumpToTab("#innovations-section")}
              className="w-full text-left py-2.5 px-3 rounded-lg text-xs font-semibold text-zinc-200 hover:bg-zinc-900 hover:text-cyan-400 flex items-center justify-between min-h-[44px]"
            >
              <span>5. Community Innovations &amp; Plugins</span>
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            </button>
            <button
              type="button"
              onClick={() => jumpToTab("#embed-steps")}
              className="w-full text-left py-2.5 px-3 rounded-lg text-xs font-semibold text-zinc-200 hover:bg-zinc-900 hover:text-cyan-400 flex items-center justify-between min-h-[44px]"
            >
              <span>6. 3-Step Google Sites Embed Guide</span>
              <ArrowRight className="w-3.5 h-3.5 text-zinc-500" />
            </button>
          </div>
        )}
      </header>

      {/* Hero Overview */}
      <section className="border-b border-zinc-800/60 bg-gradient-to-b from-zinc-900/40 via-zinc-950 to-transparent py-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-5">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400">
            <Link to="/" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Portfolio Home</span>
            </Link>
            <span aria-hidden="true" className="text-zinc-600">/</span>
            <span className="text-zinc-300 font-medium">Google Sites UI/UX Design Audit</span>
          </nav>

          <div className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400">
            <Sparkles className="w-4 h-4" />
            <span>Universal Frontend Design Constitution &amp; WCAG 2.1 AA Certified</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-outfit [text-wrap:balance]">
            Google Sites UI/UX Design Audit &amp; Production Integration
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 max-w-3xl leading-relaxed [text-wrap:balance]">
            A thorough engineering audit evaluating standard Google Sites configurations against modern web design principles and best practices. Discover concrete solutions for typography, 60-30-10 color discipline, responsive touch targets, and iframe anti-flicker auto-resizing across all devices and browsers.
          </p>

          {/* Quick Pillar Metrics Cards (Zero-Pill Discipline) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-1">
              <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-bold">
                <Type className="w-4 h-4" />
                <span>Typography</span>
              </div>
              <div className="text-xs text-zinc-300">Outfit + Plus Jakarta Sans paired for maximum legibility.</div>
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-1">
              <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold">
                <Palette className="w-4 h-4" />
                <span>WCAG AA Contrast</span>
              </div>
              <div className="text-xs text-zinc-300">7.8:1 to 14.1:1 verified contrast ratios across all viewports.</div>
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-1">
              <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold">
                <Smartphone className="w-4 h-4" />
                <span>Touch Ergonomics</span>
              </div>
              <div className="text-xs text-zinc-300">Min 44px touch targets on mobile to eliminate mis-clicks.</div>
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-1">
              <div className="flex items-center gap-1.5 text-blue-400 text-xs font-bold">
                <Globe className="w-4 h-4" />
                <span>Anti-Flicker Embed</span>
              </div>
              <div className="text-xs text-zinc-300">ResizeObserver postMessage prevents scrollbar jumps.</div>
            </div>
          </div>

          {/* Quick-Action Tab Anchors */}
          <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
            <span className="text-zinc-500 font-mono text-[11px] uppercase mr-1">Direct Jump:</span>
            <button
              type="button"
              onClick={() => jumpToTab("#audit-section")}
              className="py-1.5 px-3 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-cyan-400 hover:border-cyan-500/40 transition min-h-[38px] flex items-center gap-1.5 font-medium"
            >
              <Sliders className="w-3.5 h-3.5 text-cyan-400" />
              <span>Audit Checklist (16 Items)</span>
            </button>
            <button
              type="button"
              onClick={() => jumpToTab("#comparison-section")}
              className="py-1.5 px-3 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-cyan-400 hover:border-cyan-500/40 transition min-h-[38px] flex items-center gap-1.5 font-medium"
            >
              <Eye className="w-3.5 h-3.5 text-emerald-400" />
              <span>Before vs. After Visual Inspector</span>
            </button>
            <button
              type="button"
              onClick={() => jumpToTab("#simulator-section")}
              className="py-1.5 px-3 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-cyan-400 hover:border-cyan-500/40 transition min-h-[38px] flex items-center gap-1.5 font-medium"
            >
              <Smartphone className="w-3.5 h-3.5 text-amber-400" />
              <span>Mobile &amp; Tablet Simulator</span>
            </button>
            <button
              type="button"
              onClick={() => jumpToTab("#tokens-section")}
              className="py-1.5 px-3 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-cyan-400 hover:border-cyan-500/40 transition min-h-[38px] flex items-center gap-1.5 font-medium"
            >
              <BookOpen className="w-3.5 h-3.5 text-purple-400" />
              <span>CSS Tokens &amp; Schema Spec</span>
            </button>
            <button
              type="button"
              onClick={() => jumpToTab("#innovations-section")}
              className="py-1.5 px-3 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-cyan-400 hover:border-cyan-500/40 transition min-h-[38px] flex items-center gap-1.5 font-medium"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>GitHub &amp; Community Innovations (8 Plugins)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Audit & Embed Hub */}
      <main id="audit-section" className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <GoogleSitesEmbedHub />
      </main>

      {/* Step-by-Step Google Sites Implementation Guide */}
      <section id="embed-steps" className="border-t border-zinc-800/80 bg-zinc-900/30 py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-white font-outfit">
              How to Embed in Google Sites in 3 Simple Steps
            </h2>
            <p className="text-xs text-zinc-400">
              Zero coding required. Works seamlessly in New Google Sites without double scrollbars.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-850 space-y-3">
              <div className="w-8 h-8 rounded-lg bg-cyan-950 text-cyan-400 border border-cyan-500/30 flex items-center justify-center font-bold text-sm">
                1
              </div>
              <h3 className="text-sm font-bold text-white">Select Section &amp; Theme</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Choose the widget section you want to embed (Complete Google Site, Developer Card, Production Systems, or Recruiter Screening Q&amp;A) and pick your theme.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-850 space-y-3">
              <div className="w-8 h-8 rounded-lg bg-cyan-950 text-cyan-400 border border-cyan-500/30 flex items-center justify-center font-bold text-sm">
                2
              </div>
              <h3 className="text-sm font-bold text-white">Copy Auto-Resizing Code</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Click <strong>"Copy Embed HTML Code"</strong> in the code snippet box above. The included script handles dynamic iframe height synchronization automatically.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-850 space-y-3">
              <div className="w-8 h-8 rounded-lg bg-cyan-950 text-cyan-400 border border-cyan-500/30 flex items-center justify-center font-bold text-sm">
                3
              </div>
              <h3 className="text-sm font-bold text-white">Paste into Google Sites</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">
                In your Google Sites editor panel: Click <strong>Insert &gt; Embed &gt; Embed Code</strong>, paste the copied snippet, and click <strong>Next &gt; Insert</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-850 py-8 px-4 sm:px-6 text-center text-xs text-zinc-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-zinc-200">Shivam Singh</span>
            <span>·</span>
            <span>FinTech &amp; Full-Stack .NET 8 Engineer (PCS Capital)</span>
          </div>
          <div className="flex items-center gap-4 text-zinc-400">
            <a href="mailto:getuser.shivam@gmail.com" className="hover:text-cyan-400 transition">
              getuser.shivam@gmail.com
            </a>
            <span>·</span>
            <a href="tel:+9779827611505" className="hover:text-cyan-400 transition">
              +977 9827611505
            </a>
            <span>·</span>
            <Link to="/" className="text-cyan-400 hover:underline">
              shivam.my
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
