/**
 * @file Navigation.tsx
 * @description Primary Desktop and Mobile Navigation Bar.
 * Implements a clean 3-zone responsive header (Brand — Core Nav + More — Utility & Primary CTA)
 * with zero horizontal clipping across desktop breakpoints and ergonomic mobile slide-over drawer.
 */

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Palette,
  Check,
  ChevronDown,
  Sparkles,
  GraduationCap,
  Award,
  Cpu,
  BookOpen,
  FileText,
  Layers,
  Building2,
  ShieldCheck,
  Mail,
  MessageSquare,
  Eye,
  Download,
  Loader2,
  Globe,
  Briefcase,
  Zap,
  Search,
  Terminal,
} from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { useActiveSection, useScrollPosition } from "@/hooks/use-scroll";
import { useCandidateProfile } from "@/hooks";
import { CandidateAvatar } from "../common";
import {
  downloadCompiledPdfResume,
  downloadApplicationBundle,
} from "@/utils/generateCvPdf";

const primaryNavItems = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Resume", href: "#resume" },
  { name: "Contact", href: "#contact" },
];

interface NavGroup {
  category: string;
  items: {
    name: string;
    href: string;
    icon: typeof BookOpen;
    description: string;
  }[];
}

const dropdownGroups: NavGroup[] = [
  {
    category: "Recruiter & Career Dossier",
    items: [
      { name: "1-Click Auto-Submit Hub", href: "#auto-submit", icon: Zap, description: "Pre-prepared CVs, cover letters & email drafts for LinkedIn roles" },
      { name: "Recruiter Match Engine", href: "#recruiter-match", icon: Sparkles, description: "Role-specific skill alignment & verified 4-year fit breakdown" },
      { name: "Handover & Clearance", href: "#handover", icon: ShieldCheck, description: "Official Nepal Labor Act clearance, architecture runbook & signatories" },
      { name: "Personalized Cover Letter", href: "#cover-letter", icon: Mail, description: "Tailored cover letters, email applications & ATS resumes" },
      { name: "Company Info & PCS Dossier", href: "#company-info", icon: Building2, description: "Verified PCS Capital employer dossier & target tech firms" },
      { name: "Job Application Suites (12)", href: "action:application-suites", icon: Briefcase, description: "Tailored ATS CVs, Cover Letters & 1-Click Emails for 12 firms" },
      { name: "Company Screening Q&A", href: "#screening", icon: MessageSquare, description: "Ready-to-paste answers for top engineering interviews" },
    ],
  },
  {
    category: "Architecture, Stack & Credentials",
    items: [
      { name: "FinTech Stack & Clients", href: "#professional-stack", icon: Cpu, description: "Production .NET 8, Capital Markets & Payment Gateways showcase" },
      { name: ".NET Library & Roadmap", href: "#dotnet-library", icon: BookOpen, description: "Clean Architecture, Microservices, DDD & Top 20 .NET Books" },
      { name: "Technical Articles", href: "#blog-insights", icon: Layers, description: "In-depth engineering insights & architectural patterns" },
      { name: "Education & Credentials", href: "#education", icon: GraduationCap, description: "B.Tech Computer Science & Engineering academic foundation" },
      { name: "Peer Endorsements", href: "#endorsements", icon: Award, description: "Verified leadership & team recommendations" },
      { name: "Google Tools Suite", href: "/google-suite", icon: Search, description: "Search Console indexation, GA4 Core Web Vitals & Optimize" },
      { name: "Google Sites UX Audit", href: "/google-sites", icon: Globe, description: "WCAG AA design audit & responsive embed snippets" },
      { name: "Developer Console & Admin", href: "/developer", icon: Terminal, description: "Portfolio CMS, secrets, job tracker & diagnostics" },
    ],
  },
];

const mobileNavSections = [
  {
    category: "Profile & Production",
    items: [
      { name: "Home", href: "#home" },
      { name: "About & Philosophy", href: "#about" },
      { name: "4-Yr Experience (PCS Capital)", href: "#experience" },
      { name: "Recruiter Match", href: "#recruiter-match" },
      { name: "Handover & Clearance (0-Day)", href: "#handover" },
      { name: "FinTech Stack & Clients", href: "#professional-stack" },
    ],
  },
  {
    category: "Systems & Architecture",
    items: [
      { name: "Flagship Projects", href: "#projects" },
      { name: "Skills & Tech Matrix", href: "#skills" },
      { name: ".NET Roadmap & Top 20 Books", href: "#dotnet-library" },
      { name: "Google Tools Suite (GSC/GA4)", href: "/google-suite" },
      { name: "Google Sites UX Audit", href: "/google-sites" },
    ],
  },
  {
    category: "Career Dossier",
    items: [
      { name: "1-Click Auto-Submit (LinkedIn)", href: "#auto-submit" },
      { name: "Personalized CV & Cover Letter", href: "#cover-letter" },
      { name: "Company Info & PCS Dossier", href: "#company-info" },
      { name: "Executive CV Summary", href: "#summary" },
      { name: "Official PDF CV (Modal)", href: "action:pdf-preview" },
      { name: "Full ATS Resume", href: "#resume" },
      { name: "Application Suites (12)", href: "action:application-suites" },
      { name: "Company Screening Q&A", href: "#screening" },
      { name: "Education & Degrees", href: "#education" },
      { name: "Peer Endorsements", href: "#endorsements" },
    ],
  },
  {
    category: "Insights & Connect",
    items: [
      { name: "Technical Articles", href: "#blog-insights" },
      { name: "Contact Shivam", href: "#contact" },
    ],
  },
];

interface Theme {
  id: number;
  name: string;
  displayName: string;
  isActive: boolean;
}

function getHeaderScrollOffset() {
  if (typeof window === "undefined") return 80;
  // Account for Navigation (64px) + StickyDownloadBar (~48px) on desktop, or Navigation (56px) on mobile
  return window.innerWidth >= 768 ? 120 : 68;
}

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const activeSection = useActiveSection();
  const scrollY = useScrollPosition();
  const { profile } = useCandidateProfile();
  const moreMenuRef = useRef<HTMLDivElement>(null);
  const themeMenuRef = useRef<HTMLDivElement>(null);

  const handleDownloadResume = () => {
    setIsDownloadingPdf(true);
    try {
      downloadCompiledPdfResume({ profile });
      setDownloadSuccess(true);
      setTimeout(() => {
        setDownloadSuccess(false);
      }, 3000);
    } catch (err) {
      console.error("Resume download error:", err);
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const handleDownloadBundle = () => {
    setIsDownloadingPdf(true);
    try {
      downloadApplicationBundle({ profile });
      setDownloadSuccess(true);
      setTimeout(() => {
        setDownloadSuccess(false);
      }, 3000);
    } catch (err) {
      console.error("Bundle download error:", err);
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  // Close menus on Escape or outside click
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isMobileMenuOpen) setIsMobileMenuOpen(false);
        if (isThemeMenuOpen) setIsThemeMenuOpen(false);
        if (isMoreOpen) setIsMoreOpen(false);
      }
    };
    const handlePointerDown = (e: MouseEvent) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(e.target as Node)) {
        setIsMoreOpen(false);
      }
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target as Node)) {
        setIsThemeMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [isMobileMenuOpen, isThemeMenuOpen, isMoreOpen]);

  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isMobileMenuOpen]);

  const { data: themes = [] } = useQuery<Theme[]>({
    queryKey: ["/api/themes"],
    queryFn: async () => {
      try {
        const res = await fetch("/api/themes");
        if (!res.ok) return [];
        const data = await res.json();
        return Array.isArray(data) ? data : [];
      } catch {
        return [];
      }
    },
  });

  const activateThemeMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`/api/themes/${id}/activate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) {
        throw new Error("Activation requires dev session or fallback");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/themes"] });
      queryClient.invalidateQueries({ queryKey: ["/api/themes/active"] });
      setIsThemeMenuOpen(false);
    },
    onError: async (_err, themeId) => {
      const selected = themes.find((t) => t.id === themeId);
      if (selected) {
        queryClient.setQueryData(["/api/themes/active"], selected);
        setIsThemeMenuOpen(false);
      }
    },
  });

  const scrollToElementById = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = Math.max(
        0,
        element.getBoundingClientRect().top + window.scrollY - getHeaderScrollOffset()
      );
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  const handleNavClick = (href: string) => {
    if (!href) return;

    if (href === "action:pdf-preview") {
      window.dispatchEvent(new CustomEvent("open-cv-pdf-preview"));
      setIsMobileMenuOpen(false);
      return;
    }

    if (href === "action:sajilo-life" || href === "action:application-suites") {
      window.dispatchEvent(new CustomEvent("open-application-modal", { detail: { tab: "suites" } }));
      setIsMobileMenuOpen(false);
      return;
    }

    if (href.startsWith("/")) {
      window.location.href = href;
      setIsMobileMenuOpen(false);
      return;
    }

    if (!href.startsWith("#")) return;

    if (window.location.pathname !== "/") {
      window.location.href = "/" + href;
      return;
    }

    if (href === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setIsMobileMenuOpen(false);
      return;
    }

    const resumeViewMap: Record<string, string> = {
      "#auto-submit": "auto-submit",
      "#auto-prepare": "auto-submit",
      "#linkedin-jobs": "auto-submit",
      "#summary": "summary",
      "#cv-summary": "summary",
      "#resume": "resume",
      "#cover-letter": "cover-letter",
      "#company-info": "company-info",
      "#screening": "screening",
      "#cloudfactory": "screening",
    };

    if (resumeViewMap[href]) {
      window.dispatchEvent(
        new CustomEvent("switch-resume-view", { detail: { view: resumeViewMap[href] } })
      );
      scrollToElementById("resume");
      setIsMobileMenuOpen(false);
      return;
    }

    const targetId = href.replace(/^#/, "").trim();
    if (targetId) {
      try {
        scrollToElementById(targetId);
      } catch (err) {
        console.warn("Navigation scroll target error:", href, err);
      }
    }
    setIsMobileMenuOpen(false);
  };

  const allDropdownHrefs = dropdownGroups.flatMap((g) =>
    g.items.map((i) => i.href.replace(/^#/, ""))
  );
  const isMoreActive = allDropdownHrefs.includes(activeSection);

  return (
    <>
      <motion.header
        role="banner"
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          scrollY > 20
            ? "bg-zinc-950/92 backdrop-blur-xl border-b border-zinc-800/80 shadow-lg shadow-black/40"
            : "bg-zinc-950/80 backdrop-blur-lg border-b border-zinc-800/50"
        }`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav
          aria-label="Main Navigation"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 lg:gap-8"
        >
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            className="flex items-center gap-2.5 cursor-pointer group select-none shrink-0 rounded-xl py-1 pr-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            onClick={() => handleNavClick("#home")}
            title="Back to top"
            aria-label="Shivam Singh - Back to top"
          >
            <CandidateAvatar
              src={profile.photoUrl}
              name={profile.name || "Shivam Singh"}
              size="sm"
              clickable={false}
              showStatusDot={false}
            />
            <span className="text-sm sm:text-base font-bold tracking-tight font-outfit whitespace-nowrap text-zinc-100 group-hover:text-white transition-colors">
              {profile.name || "Shivam Singh"}
            </span>
          </button>

          {/* Zone 2: Concise Single-Line Desktop Navigation Links */}
          <div className="hidden lg:flex items-center justify-center gap-1 xl:gap-2 min-w-0">
            {primaryNavItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <button
                  key={item.name}
                  type="button"
                  className={`text-sm tracking-wide transition-colors duration-200 relative whitespace-nowrap shrink-0 px-3 py-2 rounded-lg min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isActive
                      ? "text-white font-medium"
                      : "text-zinc-400 hover:text-white"
                  }`}
                  onClick={() => handleNavClick(item.href)}
                >
                  {item.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-1 left-3 right-3 h-0.5 bg-cyan-400 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}

            {/* More Dropdown */}
            <div
              ref={moreMenuRef}
              className="relative shrink-0"
              onMouseEnter={() => setIsMoreOpen(true)}
              onMouseLeave={() => setIsMoreOpen(false)}
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={isMoreOpen}
                aria-label="More sections and dossiers"
                className={`flex items-center gap-1 text-sm tracking-wide transition-colors duration-200 relative whitespace-nowrap shrink-0 px-3 py-2 rounded-lg min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isMoreActive || isMoreOpen
                    ? "text-white font-medium"
                    : "text-zinc-400 hover:text-white"
                }`}
                onClick={() => setIsMoreOpen((prev) => !prev)}
              >
                <span>More</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${
                    isMoreOpen ? "rotate-180 text-white" : "text-zinc-500"
                  }`}
                />
                {isMoreActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-1 left-3 right-3 h-0.5 bg-cyan-400 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </button>

              <AnimatePresence>
                {isMoreOpen && (
                  <motion.div
                    role="menu"
                    aria-label="Dossier and architecture navigation"
                    className="absolute right-0 mt-2 w-[340px] bg-zinc-950/98 border border-zinc-800/90 rounded-2xl p-2.5 shadow-2xl backdrop-blur-xl z-50"
                    initial={{ opacity: 0, y: -8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                  >
                    <div className="max-h-[min(460px,70vh)] overflow-y-auto no-scrollbar space-y-3 pb-1">
                      {dropdownGroups.map((group) => (
                        <div key={group.category} className="space-y-1">
                          <div className="text-[11px] font-semibold tracking-wide text-zinc-500 px-2.5 py-1">
                            {group.category}
                          </div>
                          <div className="space-y-0.5">
                            {group.items.map((item) => {
                              const Icon = item.icon;
                              const isActive = activeSection === item.href.substring(1);
                              return (
                                <button
                                  key={item.name}
                                  type="button"
                                  role="menuitem"
                                  onClick={() => {
                                    handleNavClick(item.href);
                                    setIsMoreOpen(false);
                                  }}
                                  className={`w-full flex items-start gap-2.5 p-2 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                                    isActive
                                      ? "bg-zinc-900 text-white"
                                      : "text-zinc-300 hover:text-white hover:bg-zinc-900/70"
                                  }`}
                                >
                                  <div
                                    className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${
                                      isActive
                                        ? "bg-zinc-800 text-cyan-400"
                                        : "bg-zinc-900 border border-zinc-800/80 text-zinc-400"
                                    }`}
                                  >
                                    <Icon size={14} />
                                  </div>
                                  <div className="text-left min-w-0">
                                    <p className="text-xs font-semibold truncate">{item.name}</p>
                                    <p className="text-[11px] text-zinc-500 mt-0.5 leading-snug line-clamp-2">
                                      {item.description}
                                    </p>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Zone 3: Desktop Utility & Single Primary Action */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {/* Compact Theme Selector */}
            <div ref={themeMenuRef} className="relative shrink-0">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={isThemeMenuOpen}
                aria-label="Select color theme palette"
                title="Switch theme palette"
                className="flex items-center justify-center w-9 h-9 rounded-xl border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 bg-zinc-900/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                onClick={() => setIsThemeMenuOpen((prev) => !prev)}
              >
                <Palette size={15} className="text-cyan-400" />
              </button>

              <AnimatePresence>
                {isThemeMenuOpen && (
                  <motion.div
                    role="menu"
                    aria-label="Theme selector options"
                    className="absolute right-0 mt-2 w-56 max-h-[360px] overflow-y-auto bg-zinc-950/98 border border-zinc-800 rounded-2xl p-2 shadow-2xl backdrop-blur-xl z-50"
                    initial={{ opacity: 0, y: -8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                  >
                    <div className="text-[11px] font-semibold text-zinc-400 px-2.5 py-1.5 mb-1 flex items-center justify-between border-b border-zinc-800/80">
                      <span>Theme Palette</span>
                      <span className="text-[10px] text-zinc-500 font-mono tabular-nums">
                        {themes.length}
                      </span>
                    </div>
                    <div className="space-y-1">
                      {themes.map((theme) => (
                        <button
                          key={theme.id}
                          type="button"
                          role="menuitem"
                          onClick={() => activateThemeMutation.mutate(theme.id)}
                          className={`w-full flex items-center justify-between text-xs px-2.5 py-2 rounded-xl text-left transition-colors min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                            theme.isActive
                              ? "bg-zinc-800 text-white font-semibold border border-zinc-700/80"
                              : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"
                          }`}
                        >
                          <span className="truncate">{theme.displayName}</span>
                          {theme.isActive && (
                            <Check size={13} className="text-emerald-400 shrink-0 ml-2" />
                          )}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Subtle Console link on wide desktop */}
            <a
              href="/developer"
              className="hidden xl:inline-flex items-center justify-center text-xs px-3 py-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-900 border border-transparent hover:border-zinc-800 font-medium transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              aria-label="Developer Console"
            >
              Console
            </a>

            {/* Primary CTA: Preview Official PDF CV */}
            <button
              type="button"
              className="inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[38px] shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 active:scale-[0.98]"
              onClick={() => window.dispatchEvent(new CustomEvent("open-cv-pdf-preview"))}
              title="Open interactive Vector PDF CV preview & download"
              aria-label="View Official PDF CV"
            >
              <Eye size={14} className="shrink-0" />
              <span>Preview CV</span>
            </button>
          </div>

          {/* Mobile & Tablet Actions (< lg) */}
          <div className="flex items-center gap-2 lg:hidden shrink-0">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-cv-pdf-preview"))}
              className="text-xs px-3.5 py-2 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-semibold min-h-[40px] flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm active:scale-95 transition-transform"
              aria-label="View Vector PDF CV"
            >
              <FileText size={14} />
              <span>PDF CV</span>
            </button>
            <button
              type="button"
              className="p-2 min-h-[44px] min-w-[44px] rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 hover:border-zinc-700 flex items-center justify-center active:scale-95 transition-transform"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile / Tablet Menu Slide-Over */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            className="fixed inset-0 z-[60] lg:hidden bg-zinc-950/80 backdrop-blur-md flex justify-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              className="bg-zinc-950 border-l border-zinc-800/80 h-full w-[86vw] max-w-sm shadow-2xl overflow-y-auto no-scrollbar flex flex-col justify-between pb-[max(env(safe-area-inset-bottom),0.5rem)]"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-5">
                {/* Mobile Drawer Header */}
                <div className="flex items-center justify-between pb-4 border-b border-zinc-800/80">
                  <div className="flex items-center gap-3 min-w-0">
                    <CandidateAvatar
                      src={profile.photoUrl}
                      name={profile.name || "Shivam Singh"}
                      size="sm"
                      clickable={false}
                      showStatusDot={false}
                    />
                    <div className="min-w-0">
                      <h3 className="font-bold text-sm text-zinc-100 font-outfit truncate">
                        {profile.name || "Shivam Singh"}
                      </h3>
                      <p className="text-[11px] text-zinc-400 truncate">
                        {profile.title || "Full-Stack .NET Engineer"}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2.5 min-h-[44px] min-w-[44px] rounded-xl text-zinc-300 hover:text-white bg-zinc-900 border border-zinc-800 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 shrink-0"
                    aria-label="Close menu"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Categorized Nav Links */}
                <div className="space-y-4 mt-4">
                  {mobileNavSections.map((section) => (
                    <div key={section.category} className="space-y-1">
                      <p className="text-[11px] font-semibold tracking-wide text-zinc-500 px-2.5 py-1">
                        {section.category}
                      </p>
                      <div className="space-y-0.5">
                        {section.items.map((item) => {
                          const isActive = activeSection === item.href.substring(1);
                          return (
                            <button
                              key={item.name}
                              type="button"
                              className={`w-full text-left text-sm font-medium px-3.5 py-2.5 min-h-[44px] rounded-xl transition-colors flex items-center justify-between ${
                                isActive
                                  ? "bg-zinc-900 text-cyan-400 border border-cyan-500/30"
                                  : "text-zinc-300 hover:text-white hover:bg-zinc-900/60"
                              }`}
                              onClick={() => handleNavClick(item.href)}
                            >
                              <span className="truncate">{item.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Theme Selector Mobile */}
                {themes.length > 0 && (
                  <div className="pt-4 mt-4 border-t border-zinc-800/80">
                    <div className="flex items-center justify-between px-2 mb-2">
                      <p className="text-[11px] tracking-wide text-zinc-500 font-semibold">
                        Theme Palette
                      </p>
                      <span className="text-[11px] text-zinc-500 font-mono tabular-nums">
                        {themes.length} Palettes
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 max-h-44 overflow-y-auto pr-1">
                      {themes.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            activateThemeMutation.mutate(t.id);
                            setIsMobileMenuOpen(false);
                          }}
                          className={`flex items-center justify-between text-xs px-3 py-2.5 rounded-xl border transition-colors min-h-[44px] ${
                            t.isActive
                              ? "bg-zinc-800 border-white/50 text-white font-semibold"
                              : "border-zinc-800 text-zinc-400 hover:text-zinc-200 bg-zinc-950/80"
                          }`}
                        >
                          <span className="truncate">{t.displayName}</span>
                          {t.isActive && (
                            <Check size={13} className="text-emerald-400 shrink-0 ml-1" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Drawer Bottom Actions */}
              <div className="p-4 sm:p-5 border-t border-zinc-800/80 bg-zinc-900/40 space-y-2">
                <button
                  type="button"
                  onClick={handleDownloadBundle}
                  disabled={isDownloadingPdf}
                  className="w-full flex items-center justify-center gap-2 text-xs py-3 min-h-[44px] rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold transition-colors active:scale-[0.98]"
                >
                  <Zap size={14} className="fill-current" />
                  <span>Download Bundle (PDF + TXT)</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadResume}
                  disabled={isDownloadingPdf}
                  className={`w-full flex items-center justify-center gap-2 text-xs py-3 min-h-[44px] rounded-xl border font-semibold transition-colors active:scale-[0.98] ${
                    downloadSuccess
                      ? "border-emerald-400 bg-emerald-500/20 text-emerald-300"
                      : "border-zinc-700 bg-zinc-900 text-zinc-100 hover:bg-zinc-800"
                  }`}
                >
                  {isDownloadingPdf ? (
                    <Loader2 size={14} className="animate-spin text-cyan-300" />
                  ) : downloadSuccess ? (
                    <Check size={14} className="text-emerald-400" />
                  ) : (
                    <Download size={14} className="text-cyan-400" />
                  )}
                  <span>
                    {downloadSuccess
                      ? "Resume Downloaded"
                      : isDownloadingPdf
                      ? "Compiling PDF..."
                      : "Download PDF Resume"}
                  </span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleNavClick("#auto-submit")}
                    className="flex items-center justify-center gap-1.5 text-xs py-2.5 px-2 min-h-[44px] rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 font-semibold transition-colors"
                  >
                    <Briefcase size={14} className="text-amber-400" />
                    <span>Auto-Submit</span>
                  </button>
                  <a
                    href="/developer"
                    className="flex items-center justify-center gap-1.5 text-xs py-2.5 px-2 min-h-[44px] rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 font-semibold transition-colors"
                  >
                    <Terminal size={14} className="text-cyan-400" />
                    <span>Dev Console</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
