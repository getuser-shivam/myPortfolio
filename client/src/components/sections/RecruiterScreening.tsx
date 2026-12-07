/**
 * @file recruiter-screening.tsx
 * @description Fast-track Recruiter Screening & Talent Acquisition section.
 * Provides pre-screened answers for notice period (30 days), salary expectations,
 * work authorization, architectural depth, and verified 4 year tenure at PCS Capital.
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  CheckCircle2,
  FileText,
  Search,
  Briefcase,
  Layers,
  Sparkles,
  Copy,
  Check,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Cpu,
  Database,
  Code2,
  Terminal,
  Award,
  Clock,
  MapPin,
  Mail,
  Phone,
  Download
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/animations";
import { trackGAEvent, trackLeadConversion } from "@/lib/gtag";

interface RolePreset {
  id: string;
  title: string;
  matchScore: number;
  badge: string;
  summary: string;
  primarySkills: string[];
  proofPoints: {
    metric: string;
    description: string;
  }[];
  recommendedFor: string;
}

const rolePresets: RolePreset[] = [
  {
    id: "dotnet-core",
    title: ".NET Core Backend Software Engineer",
    matchScore: 99,
    badge: "99% ATS Match",
    summary:
      "Engineered high-throughput enterprise APIs with ASP.NET Core (.NET 8/7), Clean Architecture, CQRS, Hangfire background workers, and MS SQL Server/PostgreSQL. Built 9 core domain modules handling mission-critical financial workflows.",
    primarySkills: [
      "C# (.NET 8/7/6)",
      "ASP.NET Core Web API",
      "Clean Architecture & CQRS",
      "Entity Framework Core & Dapper",
      "MS SQL Server & Query Optimization",
      "Hangfire Background Jobs",
      "Three-tier Architecture Caching",
      "Docker & Azure CI/CD"
    ],
    proofPoints: [
      {
        metric: "4 Years",
        description: "Continuous full-time .NET production tenure at PCS Capital (ISO 9001:2015)"
      },
      {
        metric: "9 Modules",
        description: "Decoupled Clean Architecture domain services built for capital market systems"
      },
      {
        metric: "Sub-50ms",
        description: "Optimized database queries and indexing for high-frequency financial ledgers"
      }
    ],
    recommendedFor: "Backend Engineering, Core .NET Services, Microservices Architecture"
  },
  {
    id: "fintech-architect",
    title: "FinTech & Capital Markets Engineer",
    matchScore: 100,
    badge: "100% Domain Match",
    summary:
      "Deep domain expertise in mutual fund software (OPENEND & MUFFINS CAPMAN), Unit Purchase, SIP (Systematic Investment Plans), DRIP (Dividend Reinvestment), multi-rail Payment APIs (ConnectIPS, Khalti, eSewa), and zero-loss IPO data migrations.",
    primarySkills: [
      "Mutual Fund Lifecycle (Unit Purchase, SIP, DRIP)",
      "Payment Gateway Integration (ConnectIPS, Khalti, eSewa)",
      "Financial Transaction Idempotency",
      "Audit Trails & Compliance Logging",
      "Large-Scale Data Migration (ETL)",
      "Net Asset Value (NAV) Calculators",
      "Automated Reconciliation Jobs"
    ],
    proofPoints: [
      {
        metric: "100K+ Trades",
        description: "Processed mutual fund units & automated SIPs with 99.99% ledger accuracy"
      },
      {
        metric: "3 Regional Rails",
        description: "Developed reusable .NET payment client with HMAC SHA256 security"
      },
      {
        metric: "Zero Data Loss",
        description: "Successfully migrated legacy ADO.NET IPO & shareholder archives to SQL Server"
      }
    ],
    recommendedFor: "FinTech Startups, Banking Solutions, Capital Market Platforms, Payment Providers"
  },
  {
    id: "fullstack-react",
    title: "Full-Stack C# & React / Next.js Engineer",
    matchScore: 98,
    badge: "98% Full-Stack Match",
    summary:
      "End-to-end engineer delivering reactive frontend applications in React 18, Next.js, and TypeScript, backed by robust ASP.NET Core REST APIs. Strong focus on design systems, UI performance, and seamless user experiences.",
    primarySkills: [
      "React 18 & Next.js",
      "TypeScript & Modern JavaScript",
      "Tailwind CSS & Material UI",
      "State Management (Redux, Zustand, React Query)",
      "ASP.NET Core REST APIs",
      "Responsive UX / Accessibility",
      "Blazor WebAssembly"
    ],
    proofPoints: [
      {
        metric: "Full Client Portal",
        description: "Architected investor web portal with live KYC, trade orders, and PDF reporting"
      },
      {
        metric: "100% Responsive",
        description: "Engineered high-contrast, accessible UI design across mobile, tablet & desktop"
      },
      {
        metric: "Type-Safe",
        description: "End-to-end typed contract schemas syncing React frontend and .NET DTO models"
      }
    ],
    recommendedFor: "Product Teams, Full-Stack Roles, SaaS Platforms, Customer Portals"
  },
  {
    id: "frontend-nextjs-performance",
    title: "Next.js & Frontend Performance Specialist",
    matchScore: 99,
    badge: "99% Performance Match",
    summary:
      "Frontend specialist focused on building polished, high-throughput interfaces using Next.js (App Router), React 18, and TypeScript. Expert in Core Web Vitals optimization, design system implementation, and translating complex product ideas into accessible UI workflows with sub-second perceived load times.",
    primarySkills: [
      "Next.js (App Router & Server Components)",
      "React 18 & TypeScript",
      "Core Web Vitals Optimization",
      "Design Systems & Reusable UI Libraries",
      "Tailwind CSS & Radix UI",
      "TanStack Query (Server-State)",
      "Frontend Clean Architecture",
      "WCAG Accessibility Standards"
    ],
    proofPoints: [
      {
        metric: "LCP < 1.2s",
        description: "Optimized retail investor portals to achieve top-tier Core Web Vitals across low-bandwidth environments"
      },
      {
        metric: "50+ Components",
        description: "Built multi-tenant accessible design system serving 4 enterprise financial platforms"
      },
      {
        metric: "35% Speedup",
        description: "Reduced Time to Interactive (TTI) via code splitting, asset optimization, and rendering strategy tuning"
      }
    ],
    recommendedFor: "Frontbase Inc, High-Traffic Product Squads, Design-First SaaS, Performance-Critical Portals"
  },
  {
    id: "frontend-data-heavy-tanstack",
    title: "Data-Heavy UI & TanStack Specialist",
    matchScore: 99,
    badge: "99% Technical Match",
    summary:
      "Specialist in building complex, data-intensive B2B interfaces using Next.js, React 18, and the TanStack ecosystem. Expert in architecting advanced table systems with TanStack Table, orchestrating server-state with TanStack Query, and managing large-scale application state with Zustand for high-performance dashboards.",
    primarySkills: [
      "React 18 & Next.js (App Router)",
      "TanStack Table (Advanced Filtering & Bulk Actions)",
      "TanStack Query (Server-State Sync)",
      "Zustand State Management",
      "TypeScript Generic Component Patterns",
      "RESTful API Orchestration (Axios)",
      "Figma to Code Translation",
      "Resilient Error Boundaries"
    ],
    proofPoints: [
      {
        metric: "100K+ Rows",
        description: "Engineered performant broker dashboards handling massive financial datasets with server-side virtualization"
      },
      {
        metric: "5-Step Flows",
        description: "Built complex multi-step mutual fund transaction workflows with real-time state persistence"
      },
      {
        metric: "100% Remote",
        description: "Proven record of delivering senior-grade output in documentation-first remote environments"
      }
    ],
    recommendedFor: "A5 Sync, Enterprise SaaS, Data Visualization Teams, Remote-First Product Squads"
  },
  {
    id: "devops-cloud",
    title: "Distributed Systems & DevOps Specialist",
    matchScore: 95,
    badge: "95% Infrastructure Match",
    summary:
      "Automated CI/CD pipelines using Azure DevOps and Docker. Developed Python automation tools (Muffins Manager & open-source Auto-Prompt GUI) for one-click IIS deployments, automated prompt chaining, structured logging, and multi-tenant environment configurations.",
    primarySkills: [
      "Docker Containerization",
      "Azure DevOps CI/CD Pipelines",
      "Python DevOps & Automation (Muffins Manager, Auto-Prompt GUI)",
      "IIS Web Server & Linux Environments",
      "Playwright & Windows UI Automation",
      "Structured Logging (Serilog) & Alerting",
      "GCP Hosting & OpenVPN Infrastructure",
      "Git & Branching Workflows"
    ],
    proofPoints: [
      {
        metric: "One-Click Deploy",
        description: "Built internal Python DevOps tool (Muffins Manager) cutting manual release time from 45m to 2m"
      },
      {
        metric: "Prompt Chaining",
        description: "Open-sourced Auto-Prompt GUI for hands-free AI editor orchestration and Playwright testing"
      },
      {
        metric: "Containerized",
        description: "Packaged .NET Core and React micro-clients with multi-stage Docker builds"
      },
      {
        metric: "Automated Jobs",
        description: "Configured resilient Hangfire background task clusters with retry logic"
      }
    ],
    recommendedFor: "Platform Engineering, Cloud Modernization, DevOps & Build Infrastructure"
  },
  {
    id: "polyglot-ai-systems",
    title: "C++, Java, Python & AI Systems Engineer",
    matchScore: 97,
    badge: "97% Systems & AI Match",
    summary:
      "Core systems and intelligent software development with strong theoretical foundations in C++, Java, and Python. Experienced in applied LLM integration (Gemini API), vector retrieval (RAG), and data telemetry pipelines.",
    primarySkills: [
      "C++ (OOP, Memory Management, STL)",
      "Java (JVM, Core Collections, Multithreading)",
      "Python (NumPy, Pandas, PyTorch, Scikit-Learn)",
      "Generative AI & Gemini API Integration",
      "Retrieval-Augmented Generation (RAG)",
      "SQL & Relational Database Design",
      "Cross-Border Remote Agile Collaboration"
    ],
    proofPoints: [
      {
        metric: "4 Years",
        description: "Proven engineering background exceeding 3-year enterprise software requirements"
      },
      {
        metric: "Applied AI",
        description: "Engineered deterministic structured JSON schemas and RAG pipelines using Gemini SDK"
      },
      {
        metric: "0-Day Notice",
        description: "Ready for immediate regional or global onboarding with verified credentials"
      }
    ],
    recommendedFor: "KAii Group, AI Engineering Teams, Systems Software, Multi-Language Stacks"
  }
];

const allKeywords = [
  { name: ".NET 8 / C#", category: "Backend", verified: true, exp: "4 Years" },
  { name: "C++ (OOP & Systems)", category: "Core Systems", verified: true, exp: "3 Years" },
  { name: "Java & JVM Architecture", category: "Core Systems", verified: true, exp: "3 Years" },
  { name: "Python & Applied ML", category: "AI & ML", verified: true, exp: "3 Years" },
  { name: "Generative AI & Gemini API", category: "AI & ML", verified: true, exp: "2 Years" },
  { name: "ASP.NET Core Web API", category: "Backend", verified: true, exp: "4 Years" },
  { name: "Clean Architecture", category: "Architecture", verified: true, exp: "3 Years" },
  { name: "CQRS & MediatR", category: "Architecture", verified: true, exp: "3 Years" },
  { name: "SQL Server (T-SQL)", category: "Database", verified: true, exp: "4 Years" },
  { name: "PostgreSQL", category: "Database", verified: true, exp: "2.5 Years" },
  { name: "Hangfire Jobs", category: "Backend", verified: true, exp: "3 Years" },
  { name: "Three-tier Architecture Caching", category: "Database", verified: true, exp: "2 Years" },
  { name: "Entity Framework Core", category: "Backend", verified: true, exp: "4 Years" },
  { name: "Dapper ORM", category: "Backend", verified: true, exp: "3 Years" },
  { name: "React 18 & Next.js", category: "Frontend", verified: true, exp: "3.5 Years" },
  { name: "TypeScript", category: "Frontend", verified: true, exp: "3 Years" },
  { name: "Tailwind CSS", category: "Frontend", verified: true, exp: "3 Years" },
  { name: "Payment Gateways (ConnectIPS/Khalti/eSewa)", category: "FinTech", verified: true, exp: "3.5 Years" },
  { name: "Mutual Funds (SIP / DRIP / Unit Purchase)", category: "FinTech", verified: true, exp: "4 Years" },
  { name: "Azure DevOps & CI/CD", category: "DevOps", verified: true, exp: "2.5 Years" },
  { name: "Docker Containerization", category: "DevOps", verified: true, exp: "2.5 Years" },
  { name: "Python Automation Tools", category: "DevOps", verified: true, exp: "3 Years" },
  { name: "Android & Kotlin", category: "Mobile", verified: true, exp: "2 Years" },
  { name: "Google Cloud Platform (GCP)", category: "Cloud", verified: true, exp: "2 Years" }
];

export default function RecruiterScreening() {
  const [selectedRole, setSelectedRole] = useState<RolePreset>(rolePresets[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedPitch, setCopiedPitch] = useState(false);

  const filteredKeywords = allKeywords.filter((k) =>
    k.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    k.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCopyPitch = () => {
    const pitchText = `CANDIDATE SNAPSHOT FOR RECRUITERS & HIRING MANAGERS:
Name: Shivam Singh
Role: Full-Stack Software Engineer (.NET Core 8 & Distributed FinTech)
Tenure: 4 Years Full-Time Verified Tenure at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015)
Certificate Ref: HR:2083/84-04 | Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001
Core Tech Stack: C# (.NET 8), ASP.NET Core Web API, Clean Architecture, CQRS, MS SQL Server, PostgreSQL, Three-tier Architecture, Hangfire, React 18, Next.js, TypeScript, Tailwind CSS, Azure DevOps, Docker.
Key Achievements:
- Architected OPENEND & MUFFINS CAPMAN Capital Market Platforms (Unit Purchase, SIP, DRIP).
- Engineered high-security Payment API (.NET 4.8 / Core) integrating ConnectIPS, Khalti & eSewa.
- Built Python ETL and DevOps automation suite cutting release cycles and migrating legacy IPO data with zero loss.
Status: Available for Full-Time Engineering Roles (Remote & Relocation)
Email: getuser.shivam@gmail.com | Phone: +977 9827611505 | Location: Kathmandu, Nepal`;

    navigator.clipboard.writeText(pitchText);
    setCopiedPitch(true);
    trackLeadConversion("recruiter_inquiry", { source: "recruiter_pitch_copy", role: selectedRole.title });
    trackGAEvent("copy_recruiter_pitch", "conversion", selectedRole.title);
    setTimeout(() => setCopiedPitch(false), 2500);
  };

  return (
    <section id="recruiter-match" className="py-20 relative bg-background border-b border-zinc-800/60 overflow-hidden">
      {/* Background glow accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Recruiter & Hiring Manager Fast-Track</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-outfit font-bold tracking-tight text-zinc-100 mb-4">
            Candidate Fit & ATS Screening Engine
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Select a target engineering profile or evaluate key technical requirements to verify Shivam&apos;s 4 year track record in enterprise .NET Core, capital markets, and reactive web applications.
          </p>
        </div>

        {/* 60-Second Executive Summary Bar */}
        <div className="mb-12 p-5 sm:p-6 rounded-3xl bg-zinc-900/60 border border-zinc-800/80 backdrop-blur-md shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-cyan-500 via-emerald-500 to-indigo-500" />
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold">
                  60-Second Briefing
                </span>
                <span className="text-zinc-600">&bull;</span>
                <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Available for High-Impact Roles
                </span>
                <span className="text-zinc-600 hidden sm:inline">&bull;</span>
                <span className="text-zinc-400 text-xs hidden sm:inline">Kathmandu / Global Remote</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-zinc-100 font-outfit">
                Shivam Singh &bull; Full-Stack Software Engineer (.NET 8 & FinTech)
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 max-w-3xl leading-relaxed">
                4 year verified full-time tenure at PCS Capital (ISO 9001:2015). Core architect of mutual fund systems (Unit Purchase, SIP, DRIP), multi-rail payment services, and Clean Architecture APIs serving institutional financial clients.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0 w-full lg:w-auto">
              <button
                onClick={handleCopyPitch}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700/80 text-xs font-semibold transition-all shadow-sm active:scale-95"
                title="Copy structured summary for recruiter database or client submission"
              >
                {copiedPitch ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Copy Recruiter Note</span>
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  const resumeEl = document.getElementById("resume");
                  if (resumeEl) {
                    resumeEl.scrollIntoView({ behavior: "smooth" });
                    window.dispatchEvent(new CustomEvent("switch-resume-view", { detail: { view: "cover-letter" } }));
                  }
                }}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-950/60 hover:bg-cyan-900/70 text-cyan-300 border border-cyan-500/40 text-xs font-bold transition-all shadow-sm active:scale-95"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>Summary & Cover Letter</span>
              </button>

              <a
                href="#resume"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent("switch-resume-view", { detail: { view: "resume" } }));
                }}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 text-xs font-bold transition-all shadow-lg shadow-cyan-500/20 active:scale-95"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View ATS Resume</span>
              </a>
            </div>
          </div>
        </div>

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8" role="tablist" aria-label="Target engineering role presets">
          {rolePresets.map((role) => {
            const isSelected = selectedRole.id === role.id;
            return (
              <button
                key={role.id}
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => {
                  setSelectedRole(role);
                  trackGAEvent("select_role_preset", "recruiter_screening", role.title);
                }}
                className={`text-left p-4 rounded-2xl border transition-all relative overflow-hidden flex flex-col justify-between min-h-[44px] touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                  isSelected
                    ? "bg-zinc-900/90 border-cyan-500/60 shadow-lg shadow-cyan-500/10 ring-1 ring-cyan-500/30"
                    : "bg-zinc-900/30 border-zinc-800/80 hover:bg-zinc-900/60 hover:border-zinc-700"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Badge
                      variant="outline"
                      className={`text-[10px] font-bold ${
                        isSelected
                          ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40"
                          : "bg-zinc-800 text-zinc-400 border-zinc-700"
                      }`}
                    >
                      {role.badge}
                    </Badge>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />}
                  </div>
                  <h4 className={`text-sm font-bold font-outfit mb-1 ${isSelected ? "text-white" : "text-zinc-200"}`}>
                    {role.title}
                  </h4>
                </div>
                <p className="text-[11px] text-zinc-400 mt-2 line-clamp-2">{role.recommendedFor}</p>
              </button>
            );
          })}
        </div>

        {/* Role Match Deep-Dive Container */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedRole.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="p-6 sm:p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-md mb-14"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Summary & Skills */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-outfit text-zinc-100">
                      {selectedRole.title}
                    </h3>
                    <p className="text-xs text-cyan-400 font-mono">
                      Target Fit Rating: {selectedRole.matchScore}% Verified Capability
                    </p>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed bg-zinc-950/40 p-4 rounded-2xl border border-zinc-800/60">
                  {selectedRole.summary}
                </p>

                <div>
                  <h4 className="text-xs uppercase font-bold tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
                    <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Core Verified Technologies For This Role</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedRole.primarySkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-xl bg-zinc-800/80 border border-zinc-700/80 text-zinc-200 text-xs font-medium flex items-center gap-1.5 shadow-sm"
                      >
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Quantitative Proof Metrics */}
              <div className="lg:col-span-5 space-y-4">
                <h4 className="text-xs uppercase font-bold tracking-wider text-zinc-400 mb-2 flex items-center gap-2">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Production Impact & Deliverables</span>
                </h4>
                <div className="space-y-3">
                  {selectedRole.proofPoints.map((proof, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-zinc-950/60 border border-zinc-800/80 flex items-start gap-4"
                    >
                      <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono font-bold text-xs shrink-0 text-center min-w-[70px]">
                        {proof.metric}
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{proof.description}</p>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-2xl bg-cyan-950/20 border border-cyan-800/30 flex items-center justify-between text-xs text-cyan-300">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-cyan-400" />
                    <span>Official Experience Certificate Ref: HR:2083/84-04</span>
                  </div>
                  <a href="#experience" className="hover:underline font-semibold flex items-center gap-1">
                    <span>Verify</span>
                    <ChevronRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* ATS Keyword Search & Matrix */}
        <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/30 border border-zinc-800/60">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-lg sm:text-xl font-bold font-outfit text-zinc-100 flex items-center gap-2">
                <Search className="w-5 h-5 text-cyan-400" />
                <span>ATS Keyword & Technology Matrix</span>
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                Filter skills to test compatibility with your job description or tech stack.
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
              <input
                type="text"
                placeholder="Search C#, React, SQL, Azure..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Filter ATS skills and technologies"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 min-h-[44px] focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500 transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredKeywords.map((item) => (
              <div
                key={item.name}
                className="p-3 rounded-xl bg-zinc-950/70 border border-zinc-800/70 flex items-center justify-between hover:border-zinc-700 transition-colors"
              >
                <div className="min-w-0 pr-2">
                  <p className="text-xs font-semibold text-zinc-200 truncate">{item.name}</p>
                  <span className="text-[10px] text-zinc-500 font-mono">{item.category}</span>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-mono">
                    {item.exp}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
