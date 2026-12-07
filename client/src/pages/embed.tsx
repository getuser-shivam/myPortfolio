import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Briefcase,
  Code2,
  Mail,
  Send,
  ExternalLink,
  CheckCircle2,
  Terminal,
  Layers,
  MapPin,
  ShieldCheck,
  Award,
  MessageSquare,
  Search,
  ChevronRight,
  Globe,
  Sparkles,
  UserCheck,
  Building,
  Check
} from "lucide-react";
import { Button } from "@/components/ui/button";

type WidgetType = "profile" | "contact" | "projects" | "skills" | "screening" | "full";

const SAMPLE_PROJECTS = [
  {
    id: "pcs-mutual-fund",
    title: "PCS Capital Mutual Fund & NAV Engine",
    category: "FinTech & Capital Markets",
    description: "Enterprise system for mutual fund lifecycle management, daily NAV calculation, automated SIP debits, and NCHL ConnectIPS digital signature integration.",
    tech: [".NET 8", "C#", "SQL Server", "Dapper", "Hangfire", "React 18"],
    status: "Verified Production",
    timeline: "4+ Years Tenure",
    link: "https://shivam.my"
  },
  {
    id: "payment-gateway",
    title: "Digital Payment Gateway Switch",
    category: "Payments & Banking",
    description: "High-throughput asynchronous payment switch orchestrating ConnectIPS, eSewa, and Khalti APIs with double-entry general ledger reconciliation.",
    tech: ["ASP.NET Core Web API", "CQRS", "MediatR", "Three-tier Architecture", "Docker"],
    status: "High-Throughput Switch",
    timeline: "Continuous Production",
    link: "https://shivam.my"
  },
  {
    id: "recruiter-ai-dossier",
    title: "AI Talent Screening & Dossier Engine",
    category: "Full-Stack & Generative AI",
    description: "Agentic platform matching candidate credentials to job descriptions, generating ATS cover letters, and live-solving technical screening prompts.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Gemini 3.8", "SQLite"],
    status: "Live Integration",
    timeline: "Active System",
    link: "https://shivam.my"
  }
];

const SCREENING_QA = [
  {
    q: "How many years of .NET & C# experience do you have?",
    a: "4+ continuous years of verified production experience architecting ASP.NET Core 8 Web APIs, Clean Architecture, CQRS with MediatR, and high-performance financial microservices at PCS Capital.",
    tag: ".NET Core · C#"
  },
  {
    q: "What is your availability and notice period?",
    a: "Available within 30 days. Formal handover and engineering documentation at PCS Capital are already organized, allowing for early partial overlap if required.",
    tag: "30-Day Availability"
  },
  {
    q: "Are you authorized for global remote B2B engagements?",
    a: "Yes, fully authorized for global remote B2B/contractor engagements or Employer of Record (EOR) hiring models with zero visa sponsorship required.",
    tag: "Remote B2B / EOR"
  },
  {
    q: "What are your core technical strengths?",
    a: "Clean Architecture, CQRS, ASP.NET Core, EF Core, Dapper ORM, Microsoft SQL Server, Hangfire background task processing, React 18, TypeScript, and FinTech digital payment integrations.",
    tag: "FinTech Architecture"
  }
];

export default function EmbedPage() {
  const [searchParams] = useSearchParams();
  const widgetParam = (searchParams.get("widget") || "profile").toLowerCase() as WidgetType;
  const themeParam = (searchParams.get("theme") || "dark").toLowerCase();
  const accentParam = (searchParams.get("accent") || "cyan").toLowerCase();
  const fontParam = (searchParams.get("font") || "outfit_jakarta").toLowerCase();
  const radiusParam = (searchParams.get("radius") || "modern").toLowerCase();
  const compactParam = searchParams.get("compact") === "true";

  const containerRef = useRef<HTMLDivElement>(null);

  // Contact Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    company: "",
    honeypot: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  // Projects filter
  const [activeProjectFilter, setActiveProjectFilter] = useState("All");

  // Screening search
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedQAIndex, setSelectedQAIndex] = useState<number | null>(0);

  // Complete Google Site Experience tab
  const [fullWidgetTab, setFullWidgetTab] = useState<"projects" | "screening" | "skills" | "contact">("projects");

  // Auto-resizer postMessage emitter (anti-flicker with padding offset)
  const postResize = () => {
    if (typeof window === "undefined" || !window.parent) return;
    try {
      const height = containerRef.current?.scrollHeight || document.documentElement.scrollHeight || document.body.offsetHeight;
      const width = containerRef.current?.scrollWidth || document.documentElement.scrollWidth;

      window.parent.postMessage(
        {
          type: "GOOGLE_SITES_EMBED_RESIZE",
          widget: widgetParam,
          height: height + 6, // slight margin to prevent scrollbar flicker
          width: width,
          timestamp: Date.now()
        },
        "*"
      );
    } catch (_err) {
      // Ignored for isolated iframe context
    }
  };

  useEffect(() => {
    postResize();

    // ResizeObserver for modern layout transitions
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && containerRef.current) {
      observer = new ResizeObserver(() => {
        postResize();
      });
      observer.observe(containerRef.current);
    }

    // MutationObserver for DOM content changes
    const mutationObs = new MutationObserver(() => {
      postResize();
    });
    if (containerRef.current) {
      mutationObs.observe(containerRef.current, { childList: true, subtree: true, attributes: true });
    }

    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === "REQUEST_EMBED_HEIGHT") {
        postResize();
      }
    };

    window.addEventListener("resize", postResize);
    window.addEventListener("message", handleMessage);

    const timeout = setTimeout(postResize, 350);

    return () => {
      window.removeEventListener("resize", postResize);
      window.removeEventListener("message", handleMessage);
      clearTimeout(timeout);
      if (observer) observer.disconnect();
      mutationObs.disconnect();
    };
  }, [widgetParam, submitStatus, activeProjectFilter, selectedQAIndex, fullWidgetTab]);

  // Handle Contact Form Submit
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) {
      setSubmitStatus("error");
      setStatusMessage("Verification failed.");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || "Google Sites Inbound Inquiry",
          message: formData.message,
          company: formData.company || "Google Sites Visitor"
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitStatus("success");
        setStatusMessage("Message sent successfully! Shivam will reply directly to your email.");
        setFormData({ name: "", email: "", subject: "", message: "", company: "", honeypot: "" });
      } else {
        setSubmitStatus("error");
        setStatusMessage(data.error || "Failed to send message. Please try again or email directly.");
      }
    } catch (_err) {
      setSubmitStatus("error");
      setStatusMessage("Network error. Please try again or email getuser.shivam@gmail.com.");
    } finally {
      setIsSubmitting(false);
      setTimeout(postResize, 50);
    }
  };

  // Accent color mapping (following 60-30-10 discipline)
  const getAccentClasses = () => {
    switch (accentParam) {
      case "emerald":
        return {
          text: "text-emerald-400",
          btn: "bg-emerald-600 hover:bg-emerald-500 text-white",
          ring: "focus-visible:ring-2 focus-visible:ring-emerald-500",
          border: "border-emerald-500/30",
          glow: "from-emerald-950/20"
        };
      case "blue":
        return {
          text: "text-sky-400",
          btn: "bg-sky-600 hover:bg-sky-500 text-white",
          ring: "focus-visible:ring-2 focus-visible:ring-sky-500",
          border: "border-sky-500/30",
          glow: "from-sky-950/20"
        };
      case "purple":
        return {
          text: "text-purple-400",
          btn: "bg-purple-600 hover:bg-purple-500 text-white",
          ring: "focus-visible:ring-2 focus-visible:ring-purple-500",
          border: "border-purple-500/30",
          glow: "from-purple-950/20"
        };
      case "amber":
        return {
          text: "text-amber-400",
          btn: "bg-amber-600 hover:bg-amber-500 text-zinc-950 font-bold",
          ring: "focus-visible:ring-2 focus-visible:ring-amber-500",
          border: "border-amber-500/30",
          glow: "from-amber-950/20"
        };
      case "cyan":
      default:
        return {
          text: "text-cyan-400",
          btn: "bg-cyan-600 hover:bg-cyan-500 text-white",
          ring: "focus-visible:ring-2 focus-visible:ring-cyan-500",
          border: "border-cyan-500/30",
          glow: "from-cyan-950/20"
        };
    }
  };

  const accent = getAccentClasses();

  // Dynamic font pairing
  const getFontFamily = () => {
    switch (fontParam) {
      case "clash_satoshi":
        return {
          display: "'Clash Display', 'Outfit', sans-serif",
          body: "'Satoshi', 'Plus Jakarta Sans', sans-serif"
        };
      case "syne_inter":
        return {
          display: "'Syne', 'Outfit', sans-serif",
          body: "'Inter', 'Plus Jakarta Sans', sans-serif"
        };
      case "cabinet_general":
        return {
          display: "'Cabinet Grotesk', 'Outfit', sans-serif",
          body: "'General Sans', 'Plus Jakarta Sans', sans-serif"
        };
      case "outfit_jakarta":
      default:
        return {
          display: "'Outfit', sans-serif",
          body: "'Plus Jakarta Sans', sans-serif"
        };
    }
  };

  const getRadiusClasses = () => {
    switch (radiusParam) {
      case "subtle":
        return {
          card: "rounded-xl",
          inner: "rounded-lg",
          btn: "rounded-md"
        };
      case "curved":
        return {
          card: "rounded-3xl",
          inner: "rounded-2xl",
          btn: "rounded-xl"
        };
      case "modern":
      default:
        return {
          card: "rounded-2xl",
          inner: "rounded-xl",
          btn: "rounded-lg"
        };
    }
  };

  const fonts = getFontFamily();
  const radius = getRadiusClasses();

  // Root theme styling with WCAG AA compliance
  const isLight = themeParam === "light";
  const isTransparent = themeParam === "transparent";

  const rootBg = isTransparent
    ? "bg-transparent text-foreground"
    : isLight
    ? "bg-zinc-50 text-zinc-900 border-zinc-200"
    : "bg-[#09090b] text-zinc-100 border-zinc-800/80";

  // Mathematical radius nesting: r_outer = 1rem (16px), r_inner = 0.75rem (12px), inner padding = 16px
  const cardBg = isLight
    ? "bg-white border-zinc-200 shadow-sm"
    : "bg-zinc-900/90 backdrop-blur-md border-zinc-800/80 shadow-xl shadow-black/40";

  const subtleText = isLight ? "text-zinc-600" : "text-zinc-300";
  const mutedText = isLight ? "text-zinc-500" : "text-zinc-400";
  const inputBg = isLight
    ? "bg-white border-zinc-300 text-zinc-900 placeholder:text-zinc-400"
    : "bg-zinc-950/80 border-zinc-800 text-zinc-100 placeholder:text-zinc-500";

  return (
    <div
      ref={containerRef}
      style={{ fontFamily: fonts.body }}
      className={`min-h-0 w-full ${rootBg} p-3 sm:p-5 font-sans antialiased box-border transition-colors duration-200 selection:bg-cyan-500/20`}
    >
      {/* 1. PROFILE CARD WIDGET */}
      {widgetParam === "profile" && (
        <div className={`w-full max-w-2xl mx-auto rounded-2xl border ${cardBg} p-4 sm:p-6 space-y-4`}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800/60">
            <div className="flex items-center gap-3.5">
              <div className="relative shrink-0">
                <img
                  src="/shivam-photo.jpg"
                  alt="Shivam Singh - Full-Stack FinTech .NET Software Engineer"
                  className="w-14 h-14 rounded-xl object-cover border border-zinc-700/60 shadow-md"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    const fb = e.currentTarget.parentElement?.querySelector(".avatar-fallback");
                    if (fb) (fb as HTMLElement).style.display = "flex";
                  }}
                />
                <div className="avatar-fallback hidden w-14 h-14 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 items-center justify-center text-white font-bold text-xl shadow-md">
                  SS
                </div>
                <div
                  className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-zinc-900 flex items-center justify-center"
                  title="Available for direct engagement"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                </div>
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h2 className="text-base sm:text-lg font-bold tracking-tight text-white [text-wrap:balance]">
                    Shivam Singh
                  </h2>
                  {/* Clean unboxed metadata with subtle dot separator - Anti-Slop Zero Pill discipline */}
                  <span className="text-xs text-emerald-400 font-medium inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Available for Remote / B2B
                  </span>
                </div>
                <p className={`text-xs ${subtleText} font-medium`}>
                  Full-Stack &amp; FinTech .NET Software Engineer
                </p>
                <div className={`flex items-center gap-2 text-xs ${mutedText} pt-0.5 flex-wrap`}>
                  <span className="flex items-center gap-1 text-zinc-300">
                    <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
                    4 Yrs at PCS Capital (ISO 9001:2015)
                  </span>
                  <span aria-hidden="true" className="text-zinc-600">·</span>
                  <span className="flex items-center gap-1 text-zinc-300">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    Kathmandu, Nepal (UTC+5:45)
                  </span>
                </div>
              </div>
            </div>

            {/* Action buttons with min-h-[44px] touch target on mobile */}
            <div className="flex items-center gap-2.5 w-full sm:w-auto pt-1 sm:pt-0">
              <a
                href="https://shivam.my"
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-none"
              >
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full text-xs h-10 sm:h-8.5 px-3.5 border-zinc-700 hover:bg-zinc-800 touch-manipulation min-h-[44px] sm:min-h-[34px] font-medium"
                >
                  <Globe className="w-3.5 h-3.5 mr-1.5 text-cyan-400" />
                  Portfolio
                  <ExternalLink className="w-3 h-3 ml-1 opacity-70" />
                </Button>
              </a>
              <a
                href="https://linkedin.com/in/getuser-shivam"
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-none"
              >
                <Button
                  size="sm"
                  className={`w-full text-xs h-10 sm:h-8.5 px-3.5 ${accent.btn} touch-manipulation min-h-[44px] sm:min-h-[34px] font-medium shadow-sm`}
                >
                  <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                  Connect
                </Button>
              </a>
            </div>
          </div>

          {!compactParam && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
              <div className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-850">
                <div className={`text-[10px] ${mutedText} uppercase tracking-wider font-semibold`}>Core Backend</div>
                <div className="text-xs font-bold text-zinc-100 mt-0.5">.NET 8 &amp; C#</div>
              </div>
              <div className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-850">
                <div className={`text-[10px] ${mutedText} uppercase tracking-wider font-semibold`}>Architecture</div>
                <div className="text-xs font-bold text-zinc-100 mt-0.5">CQRS &amp; Clean Arch</div>
              </div>
              <div className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-850">
                <div className={`text-[10px] ${mutedText} uppercase tracking-wider font-semibold`}>Database &amp; ORM</div>
                <div className="text-xs font-bold text-zinc-100 mt-0.5">SQL Server &amp; Dapper</div>
              </div>
              <div className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-850">
                <div className={`text-[10px] ${mutedText} uppercase tracking-wider font-semibold`}>Frontend</div>
                <div className="text-xs font-bold text-zinc-100 mt-0.5">React 18 &amp; TS</div>
              </div>
            </div>
          )}

          {/* Clean unboxed metadata with dot separators */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 text-xs">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-zinc-300">
              <span>ASP.NET Core 8</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span>Clean Architecture</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span>ConnectIPS Gateways</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span>Hangfire &amp; Three-tier Architecture</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span>Docker</span>
            </div>
            <div className={`flex items-center gap-1.5 ${mutedText} text-[11px]`}>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Verified NEC Engineer</span>
            </div>
          </div>
        </div>
      )}

      {/* 2. INTERACTIVE CONTACT FORM WIDGET */}
      {widgetParam === "contact" && (
        <div className={`w-full max-w-lg mx-auto rounded-2xl border ${cardBg} p-5 sm:p-6 space-y-4`}>
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold tracking-tight text-white flex items-center gap-2 [text-wrap:balance]">
                <Mail className={`w-4 h-4 ${accent.text}`} />
                Direct Engineering Inquiry
              </h3>
              <span className="text-xs font-medium text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Sub-24h Response
              </span>
            </div>
            <p className={`text-xs ${subtleText} max-w-prose`}>
              Send a message straight into Shivam's engineering queue with SQLite persistence.
            </p>
          </div>

          {submitStatus === "success" ? (
            <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-center space-y-2 animate-in fade-in">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
              <div className="text-xs font-bold text-emerald-300">Message Delivered</div>
              <p className="text-[11px] text-zinc-200">{statusMessage}</p>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setSubmitStatus("idle")}
                className="mt-2 text-xs h-9 min-h-[44px] sm:min-h-[36px] border-emerald-500/40 text-emerald-300 hover:bg-emerald-950 touch-manipulation"
              >
                Send Another Message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-3.5">
              {/* Anti-spam honeypot */}
              <input
                type="text"
                value={formData.honeypot}
                onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-200 mb-1">
                    Your Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sarah Connor"
                    className={`w-full text-xs px-3 py-2.5 rounded-lg border ${inputBg} ${accent.ring} focus:outline-none transition min-h-[44px] sm:min-h-[38px]`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-200 mb-1">
                    Email Address <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className={`w-full text-xs px-3 py-2.5 rounded-lg border ${inputBg} ${accent.ring} focus:outline-none transition min-h-[44px] sm:min-h-[38px]`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-200 mb-1">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. FinTech Corp"
                    className={`w-full text-xs px-3 py-2.5 rounded-lg border ${inputBg} ${accent.ring} focus:outline-none transition min-h-[44px] sm:min-h-[38px]`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-200 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Contract, Full-Time, or Consulting"
                    className={`w-full text-xs px-3 py-2.5 rounded-lg border ${inputBg} ${accent.ring} focus:outline-none transition min-h-[44px] sm:min-h-[38px]`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-200 mb-1">
                  Message Details <span className="text-rose-400">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell Shivam about your project, timeline, or engineering role requirements..."
                  className={`w-full text-xs px-3 py-2.5 rounded-lg border ${inputBg} ${accent.ring} focus:outline-none transition`}
                />
              </div>

              {submitStatus === "error" && (
                <div className="text-xs text-rose-400 bg-rose-950/20 border border-rose-500/30 p-2.5 rounded-lg">
                  {statusMessage}
                </div>
              )}

              <Button
                type="submit"
                disabled={isSubmitting}
                className={`w-full text-xs h-11 sm:h-9.5 font-semibold ${accent.btn} shadow-md touch-manipulation min-h-[44px]`}
              >
                <Send className="w-3.5 h-3.5 mr-1.5" />
                {isSubmitting ? "Delivering..." : "Submit Inquiry to Shivam"}
              </Button>
            </form>
          )}

          <div className="pt-2 border-t border-zinc-800/60 flex items-center justify-between text-xs text-zinc-400">
            <span>Direct: getuser.shivam@gmail.com</span>
            <span>Tel: +977 9827611505</span>
          </div>
        </div>
      )}

      {/* 3. PROJECTS GRID WIDGET */}
      {widgetParam === "projects" && (
        <div className={`w-full max-w-3xl mx-auto rounded-2xl border ${cardBg} p-4 sm:p-6 space-y-4`}>
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2 [text-wrap:balance]">
                <Code2 className={`w-4 h-4 ${accent.text}`} />
                Production Systems &amp; Engineering Showcase
              </h3>
              <p className={`text-xs ${subtleText}`}>
                Engineered for high throughput, sub-second financial settlements, and high availability.
              </p>
            </div>
            <a
              href="https://github.com/getuser-shivam"
              target="_blank"
              rel="noreferrer"
            >
              <Button size="sm" variant="outline" className="text-xs h-8.5 px-3 border-zinc-700 min-h-[44px] sm:min-h-[32px] touch-manipulation">
                GitHub Repos
                <ExternalLink className="w-3 h-3 ml-1 opacity-70" />
              </Button>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {SAMPLE_PROJECTS.map((proj) => (
              <div
                key={proj.id}
                className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-850 flex flex-col justify-between space-y-3 hover:border-cyan-500/40 transition"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-cyan-400 text-[11px] tracking-wide uppercase">
                      {proj.category}
                    </span>
                    <span className="text-[11px] text-emerald-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      {proj.status}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-white leading-snug">{proj.title}</h4>
                  <p className="text-xs text-zinc-300 leading-relaxed">{proj.description}</p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-zinc-850">
                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-zinc-400">
                    {proj.tech.map((t, idx) => (
                      <span key={t} className="flex items-center gap-1.5">
                        <span className="text-zinc-300">{t}</span>
                        {idx < proj.tech.length - 1 && <span aria-hidden="true" className="text-zinc-600">·</span>}
                      </span>
                    ))}
                  </div>
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center text-xs font-semibold ${accent.text} hover:underline min-h-[36px] items-center`}
                  >
                    View System Specs
                    <ChevronRight className="w-3 h-3 ml-0.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. RECRUITER SCREENING Q&A WIDGET */}
      {widgetParam === "screening" && (
        <div className={`w-full max-w-2xl mx-auto rounded-2xl border ${cardBg} p-4 sm:p-6 space-y-4`}>
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="space-y-0.5">
              <h3 className="text-sm font-bold text-white flex items-center gap-2 [text-wrap:balance]">
                <Terminal className={`w-4 h-4 ${accent.text}`} />
                Instant Recruiter Screening Q&amp;A
              </h3>
              <p className={`text-xs ${subtleText}`}>
                Verified answers to common hiring team inquiries for Shivam Singh.
              </p>
            </div>
            <div className="text-xs text-cyan-400 font-medium flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              4 Yrs Production Experience
            </div>
          </div>

          <div className="space-y-2.5">
            {SCREENING_QA.map((item, idx) => (
              <div
                key={item.q}
                onClick={() => setSelectedQAIndex(selectedQAIndex === idx ? null : idx)}
                className={`p-3.5 rounded-xl border cursor-pointer transition touch-manipulation ${
                  selectedQAIndex === idx
                    ? "bg-zinc-900 border-cyan-500/50 shadow-md"
                    : "bg-zinc-950/60 border-zinc-850 hover:border-zinc-700"
                }`}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedQAIndex(selectedQAIndex === idx ? null : idx);
                  }
                }}
              >
                <div className="flex items-center justify-between text-xs font-semibold text-zinc-100 gap-2">
                  <span className="flex items-center gap-2.5">
                    <span className="w-5 h-5 rounded-md bg-cyan-500/10 text-cyan-400 flex items-center justify-center text-[10px] font-bold shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{item.q}</span>
                  </span>
                  <span className="text-[11px] text-zinc-400 font-normal shrink-0">
                    {item.tag}
                  </span>
                </div>

                {selectedQAIndex === idx && (
                  <div className="mt-2.5 pt-2.5 border-t border-zinc-800 text-xs text-zinc-200 leading-relaxed animate-in fade-in">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-850 flex items-center justify-between text-xs flex-wrap gap-2">
            <span className="text-zinc-300">Customized interview or architecture question?</span>
            <a
              href="https://shivam.my"
              target="_blank"
              rel="noreferrer"
              className={`font-semibold ${accent.text} hover:underline inline-flex items-center min-h-[36px]`}
            >
              Ask Live AI Assistant
              <ExternalLink className="w-3 h-3 ml-1" />
            </a>
          </div>
        </div>
      )}

      {/* 5. SKILLS & CREDENTIALS WIDGET */}
      {widgetParam === "skills" && (
        <div className={`w-full max-w-2xl mx-auto rounded-2xl border ${cardBg} p-4 sm:p-6 space-y-4`}>
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 [text-wrap:balance]">
              <Award className={`w-4 h-4 ${accent.text}`} />
              Verified Competencies &amp; Credentials
            </h3>
            <span className="text-xs text-emerald-400 font-medium flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Nepal Engineering Council Certified
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-850 space-y-2">
              <div className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5" />
                Backend &amp; Cloud Architecture
              </div>
              <ul className="text-xs text-zinc-300 space-y-1.5">
                <li>• <strong className="text-zinc-100">.NET 8 / C#:</strong> Clean Architecture, CQRS, MediatR</li>
                <li>• <strong className="text-zinc-100">APIs:</strong> ASP.NET Core Web API, RESTful, OpenAPI</li>
                <li>• <strong className="text-zinc-100">Databases:</strong> MS SQL Server, PostgreSQL, Dapper ORM</li>
                <li>• <strong className="text-zinc-100">Async Workflows:</strong> Hangfire, Three-tier Architecture, Background Services</li>
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-850 space-y-2">
              <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                Frontend &amp; Financial Gateways
              </div>
              <ul className="text-xs text-zinc-300 space-y-1.5">
                <li>• <strong className="text-zinc-100">Modern Web:</strong> React 18, TypeScript, Tailwind CSS</li>
                <li>• <strong className="text-zinc-100">Payment Gateways:</strong> ConnectIPS (NCHL API), eSewa, Khalti</li>
                <li>• <strong className="text-zinc-100">FinTech:</strong> Mutual Funds, NAV calculation, SIP debiting</li>
                <li>• <strong className="text-zinc-100">DevOps:</strong> Docker, Git, CI/CD, Nginx reverse proxy</li>
              </ul>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/30 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <div className="text-xs text-zinc-200 leading-snug">
              <strong className="text-white">Official Credentials:</strong> B.Tech in Software Engineering (Sharda University 2020), Registered Nepal Engineering Council (NEC) Professional, 4 Years Verified at PCS Capital (ISO 9001:2015).
            </div>
          </div>
        </div>
      )}

      {/* 6. COMPLETE GOOGLE SITE EXPERIENCE WIDGET */}
      {widgetParam === "full" && (
        <div className={`w-full max-w-3xl mx-auto rounded-2xl border ${cardBg} p-4 sm:p-6 space-y-5`}>
          {/* Header & Identity */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800/60">
            <div className="flex items-center gap-3.5">
              <div className="relative shrink-0">
                <img
                  src="/shivam-photo.jpg"
                  alt="Shivam Singh - Full-Stack FinTech .NET Software Engineer"
                  className="w-14 h-14 rounded-xl object-cover border border-zinc-700/60 shadow-md"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    const fb = e.currentTarget.parentElement?.querySelector(".avatar-fallback");
                    if (fb) (fb as HTMLElement).style.display = "flex";
                  }}
                />
                <div className="avatar-fallback hidden w-14 h-14 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 items-center justify-center text-white font-bold text-xl shadow-md">
                  SS
                </div>
                <div
                  className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-zinc-900 flex items-center justify-center"
                  title="Available for immediate remote engagement"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                </div>
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h2 className="text-base sm:text-lg font-bold tracking-tight text-white [text-wrap:balance]">
                    Shivam Singh
                  </h2>
                  <span className="text-xs text-emerald-400 font-medium inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Available for Remote / B2B
                  </span>
                </div>
                <p className={`text-xs ${subtleText} font-medium`}>
                  Full-Stack &amp; FinTech .NET Software Engineer
                </p>
                <div className={`flex items-center gap-2 text-xs ${mutedText} pt-0.5 flex-wrap`}>
                  <span className="flex items-center gap-1 text-zinc-300">
                    <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
                    4 Yrs at PCS Capital (ISO 9001:2015)
                  </span>
                  <span aria-hidden="true" className="text-zinc-600">·</span>
                  <span className="flex items-center gap-1 text-zinc-300">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    Kathmandu, Nepal (UTC+5:45)
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto pt-1 sm:pt-0">
              <a
                href="https://shivam.my"
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-none"
              >
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full text-xs h-9 px-3 border-zinc-700 hover:bg-zinc-800 touch-manipulation min-h-[44px] sm:min-h-[36px] font-medium"
                >
                  <Globe className="w-3.5 h-3.5 mr-1.5 text-cyan-400" />
                  Full Portfolio
                  <ExternalLink className="w-3 h-3 ml-1 opacity-70" />
                </Button>
              </a>
              <Button
                size="sm"
                onClick={() => setFullWidgetTab("contact")}
                className={`flex-1 sm:flex-none text-xs h-9 px-3.5 ${accent.btn} touch-manipulation min-h-[44px] sm:min-h-[36px] font-medium shadow-sm`}
              >
                <Mail className="w-3.5 h-3.5 mr-1.5" />
                Message
              </Button>
            </div>
          </div>

          {/* Quick Technical Highlights (Zero-Pill Discipline) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-850">
              <div className={`text-[10px] ${mutedText} uppercase tracking-wider font-semibold`}>Core Backend</div>
              <div className="text-xs font-bold text-zinc-100 mt-0.5">.NET 8 &amp; C#</div>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-850">
              <div className={`text-[10px] ${mutedText} uppercase tracking-wider font-semibold`}>Architecture</div>
              <div className="text-xs font-bold text-zinc-100 mt-0.5">Clean Arch &amp; CQRS</div>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-850">
              <div className={`text-[10px] ${mutedText} uppercase tracking-wider font-semibold`}>FinTech Engine</div>
              <div className="text-xs font-bold text-zinc-100 mt-0.5">ConnectIPS &amp; NAV</div>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-850">
              <div className={`text-[10px] ${mutedText} uppercase tracking-wider font-semibold`}>Notice Period</div>
              <div className="text-xs font-bold text-emerald-400 mt-0.5">30-Day Handover</div>
            </div>
          </div>

          {/* Tab Navigation Controls (Touch Targets >= 44px) */}
          <div className="flex items-center gap-1.5 p-1 bg-zinc-950/80 border border-zinc-800 rounded-xl overflow-x-auto">
            <button
              type="button"
              onClick={() => setFullWidgetTab("projects")}
              className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition touch-manipulation min-h-[44px] ${
                fullWidgetTab === "projects"
                  ? "bg-zinc-850 text-cyan-400 border border-cyan-500/40 shadow-sm"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              Systems
            </button>
            <button
              type="button"
              onClick={() => setFullWidgetTab("screening")}
              className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition touch-manipulation min-h-[44px] ${
                fullWidgetTab === "screening"
                  ? "bg-zinc-850 text-cyan-400 border border-cyan-500/40 shadow-sm"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              Screening Q&amp;A
            </button>
            <button
              type="button"
              onClick={() => setFullWidgetTab("skills")}
              className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition touch-manipulation min-h-[44px] ${
                fullWidgetTab === "skills"
                  ? "bg-zinc-850 text-cyan-400 border border-cyan-500/40 shadow-sm"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              Skills &amp; Credentials
            </button>
            <button
              type="button"
              onClick={() => setFullWidgetTab("contact")}
              className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition touch-manipulation min-h-[44px] ${
                fullWidgetTab === "contact"
                  ? "bg-zinc-850 text-cyan-400 border border-cyan-500/40 shadow-sm"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <Send className="w-3.5 h-3.5" />
              Direct Message
            </button>
          </div>

          {/* TAB 1: PRODUCTION SYSTEMS */}
          {fullWidgetTab === "projects" && (
            <div className="space-y-3.5 animate-in fade-in">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Code2 className={`w-3.5 h-3.5 ${accent.text}`} />
                  High-Throughput Production Systems
                </span>
                <span className="text-[11px] text-zinc-400">4+ Years at PCS Capital</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {SAMPLE_PROJECTS.map((proj) => (
                  <div
                    key={proj.id}
                    className="p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-850 flex flex-col justify-between space-y-2.5 hover:border-cyan-500/40 transition"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-cyan-400 font-semibold uppercase">{proj.category}</span>
                        <span className="text-emerald-400 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          {proj.status}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-white">{proj.title}</h4>
                      <p className="text-xs text-zinc-300 leading-relaxed">{proj.description}</p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-zinc-850">
                      <div className="flex flex-wrap items-center gap-x-1.5 text-[11px] text-zinc-400">
                        {proj.tech.map((t, idx) => (
                          <span key={t} className="flex items-center gap-1">
                            <span className="text-zinc-300">{t}</span>
                            {idx < proj.tech.length - 1 && <span aria-hidden="true" className="text-zinc-600">·</span>}
                          </span>
                        ))}
                      </div>
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center text-xs font-semibold ${accent.text} hover:underline min-h-[36px]`}
                      >
                        View Architecture Specs
                        <ChevronRight className="w-3 h-3 ml-0.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: RECRUITER SCREENING */}
          {fullWidgetTab === "screening" && (
            <div className="space-y-3 animate-in fade-in">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Terminal className={`w-3.5 h-3.5 ${accent.text}`} />
                  Instant Recruiter Screening Answers
                </span>
                <span className="text-[11px] text-zinc-400">Pre-Verified Dossier</span>
              </div>
              <div className="space-y-2">
                {SCREENING_QA.map((item, idx) => (
                  <div
                    key={item.q}
                    onClick={() => setSelectedQAIndex(selectedQAIndex === idx ? null : idx)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition touch-manipulation ${
                      selectedQAIndex === idx
                        ? "bg-zinc-900 border-cyan-500/50 shadow-md"
                        : "bg-zinc-950/60 border-zinc-850 hover:border-zinc-700"
                    }`}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedQAIndex(selectedQAIndex === idx ? null : idx);
                      }
                    }}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-zinc-100 gap-2">
                      <span className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-md bg-cyan-500/10 text-cyan-400 flex items-center justify-center text-[10px] font-bold shrink-0">
                          0{idx + 1}
                        </span>
                        <span>{item.q}</span>
                      </span>
                      <span className="text-[11px] text-zinc-400 font-normal shrink-0">
                        {item.tag}
                      </span>
                    </div>

                    {selectedQAIndex === idx && (
                      <div className="mt-2.5 pt-2.5 border-t border-zinc-800 text-xs text-zinc-200 leading-relaxed animate-in fade-in">
                        {item.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: SKILLS & CREDENTIALS */}
          {fullWidgetTab === "skills" && (
            <div className="space-y-3 animate-in fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-850 space-y-2">
                  <div className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5" />
                    Backend &amp; Microservices Architecture
                  </div>
                  <ul className="text-xs text-zinc-300 space-y-1.5">
                    <li>• <strong className="text-zinc-100">.NET 8 / C#:</strong> Clean Architecture, CQRS, MediatR</li>
                    <li>• <strong className="text-zinc-100">APIs:</strong> ASP.NET Core Web API, RESTful, OpenAPI</li>
                    <li>• <strong className="text-zinc-100">Databases:</strong> MS SQL Server, PostgreSQL, Dapper ORM</li>
                    <li>• <strong className="text-zinc-100">Async Workflows:</strong> Hangfire, Three-tier Architecture, Background Services</li>
                  </ul>
                </div>

                <div className="p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-850 space-y-2">
                  <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    Frontend &amp; FinTech Gateways
                  </div>
                  <ul className="text-xs text-zinc-300 space-y-1.5">
                    <li>• <strong className="text-zinc-100">Modern Web:</strong> React 18, TypeScript, Tailwind CSS</li>
                    <li>• <strong className="text-zinc-100">Payment Gateways:</strong> ConnectIPS (NCHL API), eSewa, Khalti</li>
                    <li>• <strong className="text-zinc-100">FinTech:</strong> Mutual Funds, NAV calculation, SIP debiting</li>
                    <li>• <strong className="text-zinc-100">DevOps:</strong> Docker, Git, CI/CD, Nginx reverse proxy</li>
                  </ul>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/30 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <div className="text-xs text-zinc-200 leading-snug">
                  <strong className="text-white">Official Engineering License:</strong> Registered Professional with Nepal Engineering Council (NEC). B.Tech in Software Engineering from Sharda University (2020).
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: DIRECT CONTACT FORM */}
          {fullWidgetTab === "contact" && (
            <div className="space-y-3 animate-in fade-in">
              {submitStatus === "success" ? (
                <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-center space-y-2 animate-in fade-in">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                  <div className="text-xs font-bold text-emerald-300">Message Delivered</div>
                  <p className="text-[11px] text-zinc-200">{statusMessage}</p>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSubmitStatus("idle")}
                    className="mt-2 text-xs h-9 min-h-[44px] sm:min-h-[36px] border-emerald-500/40 text-emerald-300 hover:bg-emerald-950 touch-manipulation"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-3">
                  <input
                    type="text"
                    value={formData.honeypot}
                    onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-zinc-200 mb-1">
                        Your Name <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Technical Recruiter"
                        className={`w-full text-xs px-3 py-2.5 rounded-lg border ${inputBg} ${accent.ring} focus:outline-none transition min-h-[44px] sm:min-h-[38px]`}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-200 mb-1">
                        Work Email <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className={`w-full text-xs px-3 py-2.5 rounded-lg border ${inputBg} ${accent.ring} focus:outline-none transition min-h-[44px] sm:min-h-[38px]`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-200 mb-1">
                      Project or Role Inquiry <span className="text-rose-400">*</span>
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Discuss project requirements, remote engagement, or full-time opportunities..."
                      className={`w-full text-xs px-3 py-2.5 rounded-lg border ${inputBg} ${accent.ring} focus:outline-none transition`}
                    />
                  </div>

                  {submitStatus === "error" && (
                    <div className="text-xs text-rose-400 bg-rose-950/20 border border-rose-500/30 p-2.5 rounded-lg">
                      {statusMessage}
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full text-xs h-11 sm:h-9.5 font-semibold ${accent.btn} shadow-md touch-manipulation min-h-[44px]`}
                  >
                    <Send className="w-3.5 h-3.5 mr-1.5" />
                    {isSubmitting ? "Delivering..." : "Send Message to Shivam"}
                  </Button>
                </form>
              )}
            </div>
          )}

          {/* Footer Contact Bar */}
          <div className="pt-3 border-t border-zinc-800/60 flex flex-wrap items-center justify-between text-xs text-zinc-400 gap-2">
            <span>Direct Email: <a href="mailto:getuser.shivam@gmail.com" className="text-cyan-400 hover:underline">getuser.shivam@gmail.com</a></span>
            <span>Tel: +977 9827611505</span>
          </div>
        </div>
      )}

      {/* Powered by tag */}
      <div className="text-center pt-2">
        <a
          href="https://shivam.my"
          target="_blank"
          rel="noreferrer"
          className="text-xs text-zinc-500 hover:text-zinc-300 transition inline-flex items-center gap-1.5 min-h-[36px]"
        >
          <span>Shivam Singh Engineering Portfolio</span>
          <span aria-hidden="true">·</span>
          <span className="text-cyan-400 font-medium">shivam.my</span>
        </a>
      </div>
    </div>
  );
}
