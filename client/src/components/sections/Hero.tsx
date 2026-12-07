/**
 * @file hero.tsx
 * @description Above-the-fold flagship Hero section for Shivam Singh Portfolio.
 * Displays ISO 9001:2015 4-year tenure credentials, interactive contact coordinates,
 * live stats ticker, quick-copy email/phone handlers, and primary conversion CTAs.
 */

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Mail, Phone, Copy, Check, ExternalLink, Bot, Sparkles, MessageSquare, FileText, Zap, Download, Loader2, ShieldCheck, Briefcase, Eye, Database, Layers, Cpu } from "lucide-react";
import { fadeInUp, fadeInUpDelay, staggerContainer } from "@/lib/animations";
import { trackGAEvent, trackFileDownload, trackLeadConversion } from "@/lib/gtag";
import { useToast } from "@/hooks/use-toast";
import { useCandidateProfile } from "@/hooks";
import { useGoogleOptimize } from "@/hooks";
import { CandidateAvatar } from "../common";
import { downloadCompiledPdfResume, downloadAtsTxtResume, downloadApplicationBundle } from "@/utils/generateCvPdf";

interface HeroContent {
  name: string;
  title: string;
  subtitle: string;
  description: string;
  buttons: {
    primary: string;
    secondary: string;
  };
  contact: {
    email: string;
    phone: string;
  };
}

const defaultHeroContent: HeroContent = {
  name: "Shivam Singh",
  title: "Full-Stack & FinTech .NET Software Engineer",
  subtitle: "4 Years continuous full-time production tenure engineering high-throughput ASP.NET Core 8 Clean Architecture APIs, Capital Market Systems (Unit Purchase, SIP, DRIP), Regional Payment Gateways, and Reactive Web Applications.",
  description:
    "Software Engineer specializing in ASP.NET Core (.NET 8), Three-tier Architecture, Clean Architecture, CQRS, MS SQL Server, PostgreSQL, Bootstrap, Knockout.js, and React / Next.js.",
  buttons: {
    primary: "Recruiter Match Engine",
    secondary: "View Experience",
  },
  contact: {
    email: "getuser.shivam@gmail.com",
    phone: "+977 9827611505",
  },
};

export default function Hero() {
  const { toast } = useToast();
  const { profile } = useCandidateProfile();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (heroContent.contact?.email) {
      navigator.clipboard.writeText(heroContent.contact.email);
      setCopiedEmail(true);
      toast({
        title: "Email Copied",
        description: `${heroContent.contact.email} has been copied to your clipboard.`,
      });
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleCopyPhone = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (heroContent.contact?.phone) {
      navigator.clipboard.writeText(heroContent.contact.phone);
      setCopiedPhone(true);
      toast({
        title: "Phone Copied",
        description: `${heroContent.contact.phone} has been copied to your clipboard.`,
      });
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownloadPdfResume = () => {
    setIsDownloadingPdf(true);
    try {
      trackGAEvent("download_pdf_resume_click", "conversion", "Main Action Area Download");
      trackFileDownload("Shivam_Singh_Software_Engineer_Resume_2026.pdf", "pdf");
      const filename = downloadCompiledPdfResume({ profile });
      setDownloadSuccess(true);
      toast({
        title: "Resume Downloaded Successfully",
        description: `Compiled ATS 2-page vector resume (${filename}) served for recruiter review.`,
      });
      setTimeout(() => {
        setDownloadSuccess(false);
      }, 3000);
    } catch (err) {
      console.error("Failed to download PDF resume:", err);
      toast({
        title: "Download Note",
        description: "Opening PDF CV preview viewer...",
        variant: "default",
      });
      window.dispatchEvent(new CustomEvent("open-cv-pdf-preview"));
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const handleDownloadTxtResume = () => {
    try {
      trackGAEvent("download_txt_resume_click", "conversion", "Hero Action Area");
      const filename = downloadAtsTxtResume({ profile });
      toast({
        title: "ATS Plain Text Resume Downloaded",
        description: `Saved ${filename} for ATS applicant systems (Workday, Taleo).`,
      });
    } catch (err) {
      console.error("Failed to download TXT resume:", err);
    }
  };

  const handleDownloadBundleResume = () => {
    setIsDownloadingPdf(true);
    try {
      trackGAEvent("download_bundle_resume_click", "conversion", "Hero Action Area");
      const { pdfFilename, txtFilename } = downloadApplicationBundle({ profile });
      setDownloadSuccess(true);
      toast({
        title: "⚡ Complete Application Bundle Exported! (PDF + TXT)",
        description: `Exported ${pdfFilename} and ${txtFilename} in 1 click.`,
      });
      setTimeout(() => {
        setDownloadSuccess(false);
      }, 3000);
    } catch (err) {
      console.error("Failed to download bundle resume:", err);
      handleDownloadTxtResume();
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = window.innerWidth >= 768 ? 120 : 68;
      const offsetTop = Math.max(0, element.getBoundingClientRect().top + window.scrollY - headerOffset);
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  const [heroContent, setHeroContent] = useState<HeroContent>(defaultHeroContent);
  const { variantId: optimizeCtaVariant, triggerConversion: triggerOptimizeConversion } = useGoogleOptimize("exp_hero_cta_2026");

  useEffect(() => {
    let isMounted = true;
    const fetchHeroContent = async () => {
      try {
        const response = await fetch("/api/portfolio/sections/hero");
        if (!response.ok) return;
        const data = await response.json();
        if (!isMounted) return;
        if (data?.content) {
          const rawContact = data.content.contact || {};
          const cleanEmail =
            rawContact.email === "getuser.shivam@gmail.com" || !rawContact.email
              ? "getuser.shivam@gmail.com"
              : rawContact.email;

          setHeroContent((prev) => ({
            ...prev,
            ...data.content,
            buttons: {
              ...prev.buttons,
              ...(data.content.buttons || {}),
            },
            contact: {
              ...prev.contact,
              ...rawContact,
              email: cleanEmail,
            },
          }));
        }
      } catch (_err) {
        // Fallback to defaultHeroContent gracefully
      }
    };
    fetchHeroContent();
    return () => {
      isMounted = false;
    };
  }, []);

  const nameParts = heroContent.name?.trim().split(" ").filter(Boolean) || [];
  const firstName = nameParts[0] || heroContent.name || "Shivam";
  const remainingName =
    nameParts.length > 1 ? nameParts.slice(1).join(" ") : heroContent.name || "Singh";

  return (
    <section
      id="home"
      className="min-h-[calc(100svh-3.5rem)] md:min-h-[calc(100svh-7rem)] flex items-center justify-center relative overflow-hidden pt-20 pb-12 sm:pt-24 sm:pb-16 md:pt-10 md:pb-14"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[640px] h-[640px] bg-white opacity-[0.015] rounded-full blur-[120px]"
          animate={{ opacity: [0.01, 0.02, 0.01] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 w-full"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        <motion.div variants={fadeInUp} className="max-w-4xl mx-auto">
          {/* Candidate Profile Avatar & Quick Dossier Launcher */}
          <motion.div
            className="flex flex-col items-center justify-center mb-4 sm:mb-5"
            variants={fadeInUp}
          >
            <div className="relative group cursor-pointer">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-500/25 to-emerald-500/25 rounded-full blur-md opacity-60 group-hover:opacity-100 transition-opacity" />
              <CandidateAvatar
                src={profile.photoUrl || "/shivam-photo.jpg"}
                name={profile.name || heroContent.name || "Shivam Singh"}
                size="xl"
                className="shadow-2xl ring-2 ring-zinc-800/80 group-hover:ring-zinc-600 transition-all"
                title="Click to view high-res photo & verified candidate profile"
              />
              <span className="hidden sm:inline-block absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-max px-2.5 py-0.5 rounded-full bg-zinc-950/95 border border-zinc-800 text-[10px] text-cyan-300 font-mono opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
                View Photo &amp; Dossier
              </span>
            </div>
          </motion.div>

          {/* Candidate Availability & Tenure Metadata (Unboxed Clean Typography) */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-zinc-300 mb-4 sm:mb-5 px-2"
            variants={fadeInUp}
          >
            <span className="font-medium text-emerald-400">
              Available for Full-Stack &amp; FinTech Roles
            </span>
            <span aria-hidden="true" className="text-zinc-700 hidden sm:inline">·</span>
            <span className="font-mono text-zinc-400 text-[11px] sm:text-xs tabular-nums">
              3.8+ Yrs FinTech &amp; .NET 8 (~4 Yrs Total Tenure)
            </span>
          </motion.div>

          <motion.h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-outfit font-semibold tracking-tighter mb-2.5 sm:mb-3 leading-[1.08] text-zinc-100 text-balance break-words">
            {firstName} <span className="text-zinc-500">{remainingName}</span>
          </motion.h1>

          <motion.h2 className="text-lg sm:text-2xl md:text-3xl text-zinc-200 mb-3 sm:mb-4 font-light tracking-wide text-balance">
            {heroContent.title}
          </motion.h2>

          <motion.p
            className="text-sm sm:text-base md:text-lg text-zinc-400 mb-5 sm:mb-6 max-w-2xl mx-auto leading-relaxed px-1 text-balance"
            variants={fadeInUpDelay}
          >
            {heroContent.subtitle}
          </motion.p>

          {/* Core Expertise Quick Bar — single balanced horizontal row on desktop */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-2.5 mb-7 sm:mb-8 max-w-4xl mx-auto px-2 border-y border-zinc-800/40 py-3.5"
            variants={fadeInUpDelay}
          >
            {[
              { label: ".NET 8 / C#", icon: Cpu, color: "text-indigo-400" },
              { label: "FinTech & Payments", icon: ShieldCheck, color: "text-emerald-400" },
              { label: "React / Next.js", icon: Bot, color: "text-cyan-400" },
              { label: "SQL Server / PG", icon: Database, color: "text-amber-400" },
              { label: "Clean Architecture", icon: Layers, color: "text-purple-400" },
            ].map((skill, i) => (
              <div key={i} className="flex items-center gap-1.5 group transition-colors whitespace-nowrap">
                <skill.icon className={`w-3.5 h-3.5 ${skill.color} opacity-85 group-hover:opacity-100 transition-opacity shrink-0`} />
                <span className="text-xs font-medium tracking-wide text-zinc-300 group-hover:text-white transition-colors">
                  {skill.label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Primary Action Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-10 w-full max-w-sm sm:max-w-none mx-auto"
            variants={fadeInUpDelay}
          >
            <motion.button
              type="button"
              className="w-full sm:w-auto min-h-[48px] bg-white hover:bg-zinc-100 text-zinc-950 px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base tracking-wide transition-colors duration-200 active:scale-[0.98] flex items-center justify-center gap-2 group shadow-xl shadow-white/10 whitespace-nowrap"
              onClick={() => {
                const ctaLabel =
                  optimizeCtaVariant === "variant_a"
                    ? "Hire Shivam Singh (Full Stack .NET)"
                    : heroContent.buttons?.primary || "Recruiter Match Engine";
                trackGAEvent("click_primary_cta", "conversion", ctaLabel);
                trackLeadConversion("recruiter_inquiry", { variant: optimizeCtaVariant, label: ctaLabel });
                triggerOptimizeConversion("primary_cta_click");
                scrollToSection("recruiter-match");
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-950 shrink-0" />
              <span>
                {optimizeCtaVariant === "variant_a"
                  ? "Hire Full-Stack .NET 8 Engineer"
                  : "Explore Recruiter Dossier"}
              </span>
              <span className="transition-transform inline-block group-hover:translate-x-1">→</span>
            </motion.button>

            <motion.button
              type="button"
              className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-zinc-100 border border-zinc-700 hover:border-zinc-500 hover:bg-zinc-900 transition-colors duration-200 bg-zinc-950/60 backdrop-blur-md active:scale-[0.98] flex items-center justify-center gap-2 shadow-lg shadow-black/20 whitespace-nowrap"
              onClick={() => {
                trackGAEvent("click_secondary_cta", "engagement", "View Experience");
                scrollToSection("experience");
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 shrink-0" />
              <span>4 Yr Verified Experience</span>
            </motion.button>
          </motion.div>

          {/* Quick Access Toolbelt (Secondary Hub) */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 max-w-4xl mx-auto mb-8 sm:mb-10 px-1"
            variants={fadeInUpDelay}
          >
            <div className="text-[11px] font-medium tracking-wide text-zinc-500 w-full mb-1.5 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-zinc-800" />
              <span>Verified Professional Dossier</span>
              <span className="h-px w-8 bg-zinc-800" />
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              <button
                type="button"
                className="min-h-[44px] sm:min-h-[38px] px-4 py-2 rounded-xl font-semibold text-xs text-zinc-950 border border-amber-400/80 bg-amber-400 hover:bg-amber-300 transition-colors flex items-center gap-1.5 shadow-sm active:scale-95 whitespace-nowrap"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent("switch-resume-view", { detail: { view: "auto-submit" } }));
                  scrollToSection("resume");
                }}
                title="1-Click Auto-Submit Hub"
              >
                <Zap className="w-3.5 h-3.5 fill-current shrink-0" />
                <span>1-Click Apply</span>
              </button>

              <button
                type="button"
                className="min-h-[44px] sm:min-h-[38px] px-4 py-2 rounded-xl font-semibold text-xs text-zinc-200 border border-zinc-800 bg-zinc-900/80 hover:border-zinc-600 hover:text-white transition-colors flex items-center gap-1.5 active:scale-95 whitespace-nowrap"
                onClick={handleDownloadPdfResume}
                disabled={isDownloadingPdf}
              >
                {isDownloadingPdf ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                ) : (
                  <Download className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                )}
                <span>{downloadSuccess ? "Downloaded!" : "Download PDF CV"}</span>
              </button>

              <button
                type="button"
                className="min-h-[44px] sm:min-h-[38px] px-4 py-2 rounded-xl font-semibold text-xs text-cyan-300 border border-cyan-900/60 bg-cyan-950/30 hover:border-cyan-400 transition-colors flex items-center gap-1.5 active:scale-95 whitespace-nowrap"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent("open-cv-pdf-preview"));
                }}
              >
                <Eye className="w-3.5 h-3.5 shrink-0" />
                <span>Interactive PDF</span>
              </button>

              <button
                type="button"
                className="min-h-[44px] sm:min-h-[38px] px-4 py-2 rounded-xl font-semibold text-xs text-emerald-400 border border-emerald-900/60 bg-emerald-950/30 hover:border-emerald-400 transition-colors flex items-center gap-1.5 active:scale-95 whitespace-nowrap"
                onClick={() => scrollToSection("handover")}
              >
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>0-Day Clearance</span>
              </button>

              <button
                type="button"
                className="min-h-[44px] sm:min-h-[38px] px-4 py-2 rounded-xl font-semibold text-xs text-purple-300 border border-purple-900/60 bg-purple-950/30 hover:border-purple-400 transition-colors flex items-center gap-1.5 active:scale-95 whitespace-nowrap"
                onClick={() => window.dispatchEvent(new CustomEvent("open-ai-chat"))}
              >
                <Bot className="w-3.5 h-3.5 shrink-0" />
                <span>Ask Shivam AI</span>
              </button>
            </div>
          </motion.div>

          {/* Enhanced Interactive Contact Info */}
          <motion.div
            className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 items-center text-xs sm:text-sm border-t border-zinc-800/60 pt-6 sm:pt-8 w-full max-w-xl mx-auto px-1"
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeInUp}
              className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-2 px-3.5 py-2 min-h-[44px] rounded-xl bg-zinc-900/50 hover:bg-zinc-900/90 border border-zinc-800 hover:border-cyan-500/30 transition-colors duration-200 group"
            >
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex items-center gap-2.5 text-zinc-300 hover:text-white transition-colors min-w-0 flex-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
                title="Click to copy email address"
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-zinc-950 flex items-center justify-center border border-zinc-800 shrink-0 group-hover:border-zinc-600 transition-colors">
                  <Mail className="w-3.5 h-3.5 text-zinc-400" />
                </div>
                <span className="font-mono text-xs sm:text-sm tracking-wide select-all truncate tabular-nums">
                  {heroContent.contact.email}
                </span>
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-zinc-500 shrink-0 opacity-60 group-hover:opacity-100 transition-opacity" />
                )}
              </button>
              <div className="flex items-center gap-1 shrink-0">
                <span className="w-px h-3.5 bg-zinc-800" />
                <a
                  href={`mailto:${heroContent.contact.email}`}
                  onClick={() => trackGAEvent("click_email_launch", "engagement", heroContent.contact.email)}
                  className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-700"
                  title="Open in mail client"
                  aria-label="Send email to Shivam Singh"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-2 px-3.5 py-2 min-h-[44px] rounded-xl bg-zinc-900/50 hover:bg-zinc-900/90 border border-zinc-800 hover:border-cyan-500/30 transition-colors duration-200 group"
            >
              <button
                type="button"
                onClick={handleCopyPhone}
                className="flex items-center gap-2.5 text-zinc-300 hover:text-white transition-colors min-w-0 flex-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
                title="Click to copy phone number"
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-zinc-950 flex items-center justify-center border border-zinc-800 shrink-0 group-hover:border-zinc-600 transition-colors">
                  <Phone className="w-3.5 h-3.5 text-zinc-400" />
                </div>
                <span className="font-mono text-xs sm:text-sm tracking-wide select-all truncate tabular-nums">
                  {heroContent.contact.phone}
                </span>
                {copiedPhone ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-zinc-500 shrink-0 opacity-60 group-hover:opacity-100 transition-opacity" />
                )}
              </button>
              <div className="flex items-center gap-1 shrink-0">
                <span className="w-px h-3.5 bg-zinc-800" />
                <a
                  href={`tel:${heroContent.contact.phone}`}
                  onClick={() => trackGAEvent("click_phone_launch", "engagement", heroContent.contact.phone)}
                  className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-700"
                  title="Call phone number"
                  aria-label="Call Shivam Singh"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
