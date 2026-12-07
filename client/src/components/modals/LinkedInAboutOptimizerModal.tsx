/**
 * @file LinkedInAboutOptimizerModal.tsx
 * @description LinkedIn Profile & 'About' Section Copywriting Optimizer.
 * Generates high-impact, keyword-optimized LinkedIn summary variants targeting
 * FinTech, .NET 8, and Senior Engineering roles with 1-click clipboard copying.
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Linkedin,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  AlertCircle,
  FileText,
  CheckCircle2,
  TrendingUp,
  Cpu,
  Layers,
  Code2,
  Briefcase
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

export interface LinkedInAboutVariant {
  id: string;
  name: string;
  badge: string;
  badgeColor: string;
  description: string;
  hookLine: string;
  content: string;
}

export const LINKEDIN_ABOUT_VARIANTS: LinkedInAboutVariant[] = [
  {
    id: "magnetic-architect",
    name: "The Elite FinTech Architect",
    badge: "Most Magnetic ⭐",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/40",
    description: "High-stakes storytelling hook that grips readers in the first 2 lines. Combines institutional scale, zero-loss financial integrity, and technical mastery.",
    hookLine: "When thousands of investors trust a platform with their savings, there is zero tolerance for a dropped transaction or a 500ms lag. That is the standard I build for.",
    content: `When thousands of retail investors commit their savings into mutual fund schemes, there is zero tolerance for a dropped database transaction, a floating-point calculation error, or a 500ms lag. 

That is the high-stakes standard I have engineered for every single day over the past 4 years.

I'm Shivam Singh — a Full-Stack Engineer who turns complex financial regulations and massive transactional volumes into resilient, lightning-fast .NET 8 backends and intuitive React/TypeScript web engines.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🏛️ THE ARENA: CRITICAL FINTECH INFRASTRUCTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
At Professional Computer System (PCS Capital, ISO 9001:2015), I architect the core software engines that power Nepal’s capital markets and asset management giants — including NIMB Capital, Nabil Invest, NIC Asia Capital, Siddhartha Capital, and Sanima.

My systems don’t just run; they settle national wealth:
▸ OPENEND Mutual Fund Platform: Engineered the complete unit-purchase, SIP, and redemption pipelines managing billions in institutional portfolio assets.
▸ Multi-Rail Payment Orchestration: Designed the regional Payment-API client library integrating ConnectIPS, Khalti, and eSewa — achieving 100% reconciliation accuracy and zero dropped SIP collections.
▸ High-Throughput NAV & Unit Allocation: Cut mission-critical report runtimes from minutes to sub-second batch jobs using T-SQL index tuning and Dapper high-concurrency queries.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⚡ ARCHITECTURAL FIREPOWER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
I don't follow dogmas; I design pragmatic, high-throughput architectures:
• Clean Architecture & CQRS: Decoupled domain models using MediatR pipelines, validation behaviors, and centralized exception shields.
• Hybrid Data Strategy: Entity Framework Core for rich business aggregates paired with hand-crafted Dapper micro-ORM queries for latency-sensitive financial ledgers.
• Asynchronous Resilience: Hangfire distributed worker clusters and Three-tier Architecture caching for self-healing payment webhook processing and automated dividend reinvestment (DRIP).
• Modern, Reactive Web: Type-safe, fluid frontends engineered in React 18, Next.js, and TypeScript that give portfolio managers and retail investors immediate clarity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📊 BY THE NUMBERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• 4+ Years of uninterrupted, verified enterprise production deployments
• 8+ National Tier-1 Banking & Capital Institutions powered
• Sub-50ms database response times across millions of mutual fund units
• 99.9% automated payment reconciliation rate across 3 national gateways

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🛠️ CORE ARSENAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Backend: C# • .NET 8 • ASP.NET Core Web API • CQRS • MediatR • Microservices
• Frontend: React 18 • TypeScript • Next.js • Tailwind CSS • Modern State
• Data & Caching: SQL Server (T-SQL, Stored Procs, Profiler) • Dapper • EF Core • Three-tier Architecture
• Background & DevOps: Hangfire • Docker • REST APIs • CI/CD • Linux
• Domain: Mutual Funds (SIP, SWP, DRIP, NAV) • Payment Gateways • Capital Markets

"Code is cheap. Architecture that safeguards people's money and scales under pressure is rare."

Open to High-Impact Full-Stack, Backend, and .NET Engineering roles (Remote / Relocation / Hybrid).

📩 Let's build something remarkable: getuser.shivam@gmail.com
🔗 Portfolio & Live Systems: linkedin.com/in/getuser-shivam`
  },
  {
    id: "craftsman-story",
    name: "The Master Craftsman",
    badge: "Story-Driven",
    badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/40",
    description: "Deep narrative tracing the journey from mastering bare-metal web mechanics to architecting decoupled, distributed .NET 8 enterprise backends.",
    hookLine: "Software engineering is not about writing more code — it's about building systems you would trust with your own life savings.",
    content: `Software engineering is not about writing more code — it's about building systems you would trust with your own life savings.

My name is Shivam Singh. Over the past 4 years at Professional Computer System (PCS Capital), I have evolved from hands-on work with foundational web architectures into leading the technical execution of enterprise mutual fund systems across Nepal's financial sector.

Here is how that journey shaped the way I build software today:

1. THE FOUNDATIONS TAUGHT ME DISCIPLINE
Working directly with low-level data access, relational algebra, and raw HTTP protocols taught me things you cannot learn from modern frameworks alone:
• How memory allocations compound under concurrency
• Why data normalization and lock granularity prevent race conditions
• How every single database round-trip costs money and user trust

2. MODERNIZING ENTERPRISE ECOSYSTEMS
I took those hard-won fundamentals and applied them to modern distributed architecture:
• Rebuilt monolithic flows into decoupled ASP.NET Core (.NET 8) Web APIs with Clean Architecture and CQRS.
• Engineered hybrid persistence: Entity Framework Core where domain expressiveness matters; hand-optimized Dapper SQL for sub-50ms audit queries.
• Replaced clunky legacy interfaces with lightning-fast, type-safe SPAs using React 18, TypeScript, and modern design systems.

3. MISSION-CRITICAL FINTECH IMPACT
Today, the software I write directly powers capital market operations for the country's most respected financial institutions:
• OPENEND Mutual Fund Platform (NIMB, Nabil, NIC Asia, Siddhartha)
• Regional Payment Middleware (ConnectIPS, Khalti, eSewa)
• Clustered background workers (Hangfire) orchestrating daily NAV valuations and automatic SIP debits without human intervention.

CORE CAPABILITIES:
C# • .NET 8 • ASP.NET Core • React • TypeScript • SQL Server • EF Core • Dapper • CQRS • MediatR • Three-tier Architecture • Hangfire • Docker

I value engineering teams that take pride in clean craftsmanship, high testability, and solving hard business problems.

Reach out to discuss engineering, FinTech architecture, or opportunities:
getuser.shivam@gmail.com | linkedin.com/in/getuser-shivam`
  },
  {
    id: "executive-cto",
    name: "Executive & Recruiter Grade",
    badge: "High-Status / ATS",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
    description: "Laser-focused, authoritative layout built for CTOs, VPs of Engineering, and senior technical recruiters looking for proven enterprise ownership.",
    hookLine: "Senior Full-Stack Engineer | .NET 8 • React • TypeScript | 4 Years Scaling National FinTech Platforms",
    content: `Senior Full-Stack Engineer | .NET 8 • React • TypeScript | 4 Years Scaling National FinTech Platforms

EXECUTIVE SUMMARY
Full-Stack Software Engineer with 4 years of verified production experience architecting enterprise financial systems, high-concurrency payment rails, and customer-facing wealth platforms at Professional Computer System (PCS Capital, ISO 9001:2015). Proven record delivering end-to-end mission-critical software for Tier-1 financial institutions including NIMB, Nabil, NIC Asia, and Siddhartha Capital.

CORE COMPETENCIES & IMPACT
▸ Enterprise System Architecture: Designed core services for OPENEND Mutual Fund and MUFFINS CAPMAN suites handling hundreds of thousands of investor units and automated NAV distribution.
▸ Financial Rails & Payment Gateways: Authored the universal Payment-API library integrating ConnectIPS, eSewa, and Khalti with idempotent webhooks, distributed locks, and automated ledger reconciliation.
▸ Performance Engineering: Optimized heavy financial reporting pipelines from minutes down to sub-second responses via T-SQL indexing, partition awareness, and Dapper query mapping.
▸ Full-Stack Delivery: Built responsive investor portals and internal institutional dashboards combining React 18, Next.js, and TypeScript with secure, role-based backend authorization.

TECHNICAL MATRIX
• Languages: C# (.NET 8 / .NET Core), TypeScript, JavaScript, SQL (T-SQL)
• Backend Architecture: ASP.NET Core Web API, Clean Architecture, CQRS, MediatR, Microservices, Dependency Injection
• Frontend Engineering: React 18, Next.js, TypeScript, Tailwind CSS, Modern State Management
• Database & Caching: Microsoft SQL Server, PostgreSQL, Three-tier Architecture, Dapper Micro-ORM, Entity Framework Core
• Reliability & Infrastructure: Hangfire Worker Pools, Docker, CI/CD, Postman, Linux, Git

PROFESSIONAL STATUS & MOBILITY
• Verified 4-Year Full-Time Tenure at PCS Capital
• Open to Full-Stack, Backend, and .NET Specialist roles (Remote, Hybrid, or Global Relocation)
• Direct Inquiries: getuser.shivam@gmail.com
• Profile: linkedin.com/in/getuser-shivam`
  }
];

interface LinkedInAboutOptimizerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LinkedInAboutOptimizerModal({
  open,
  onOpenChange
}: LinkedInAboutOptimizerModalProps) {
  const { toast } = useToast();
  const [selectedVariantId, setSelectedVariantId] = useState<string>("magnetic-architect");
  const [copied, setCopied] = useState<boolean>(false);
  const [expandedPreview, setExpandedPreview] = useState<boolean>(false);

  const currentVariant =
    LINKEDIN_ABOUT_VARIANTS.find(v => v.id === selectedVariantId) ||
    LINKEDIN_ABOUT_VARIANTS[0];

  const characterCount = currentVariant.content.length;
  const maxChars = 2600; // LinkedIn limit

  const handleCopy = () => {
    navigator.clipboard.writeText(currentVariant.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);

    toast({
      title: `Copied "${currentVariant.name}" to clipboard!`,
      description: "Now click 'Open LinkedIn About Editor' and paste into your LinkedIn profile.",
    });
  };

  const openLinkedInProfile = () => {
    window.open("https://www.linkedin.com/in/getuser-shivam", "_blank", "noopener,noreferrer");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl bg-zinc-950/98 backdrop-blur-2xl border border-zinc-800 text-white p-0 overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-blue-950/70 via-zinc-900 to-zinc-950 border-b border-zinc-800/80 shrink-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#0A66C2] flex items-center justify-center text-white shadow-lg shadow-blue-600/30 shrink-0">
                <Linkedin className="w-6 h-6 fill-current" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <DialogTitle className="text-xl font-bold text-white">
                    LinkedIn About Section Optimizer
                  </DialogTitle>
                  <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-[10px]">
                    Zero HTML • ATS Ready
                  </Badge>
                </div>
                <DialogDescription className="text-xs text-zinc-400 mt-0.5">
                  Clean, high-impact replacements for your current LinkedIn bio that fix broken HTML tags and highlight your 4 years of verified .NET &amp; FinTech experience.
                </DialogDescription>
              </div>
            </div>

            <Button
              size="sm"
              onClick={openLinkedInProfile}
              className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs gap-1.5 h-8 px-3 shrink-0"
            >
              <span>View Your LinkedIn</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>

        {/* Why the current one broke (Notice Box) */}
        <div className="px-6 py-3 bg-amber-950/30 border-b border-amber-500/20 flex items-start gap-2.5 text-xs text-amber-200/90 shrink-0">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="leading-normal">
            <strong>Why your previous bio showed raw tags:</strong> LinkedIn&apos;s About text box does <em>not</em> render HTML (<code className="px-1 py-0.2 rounded bg-amber-900/40 text-amber-300">&lt;pre&gt;</code>, <code className="px-1 py-0.2 rounded bg-amber-900/40 text-amber-300">&lt;b&gt;</code>) or Markdown code blocks. The variants below use clean native Unicode bullet points (<code className="px-1 py-0.2 rounded bg-amber-900/40 text-amber-300">•</code>) and strategic spacing that render cleanly on mobile and desktop.
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Variant Selector Tabs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {LINKEDIN_ABOUT_VARIANTS.map((variant) => {
              const isSelected = selectedVariantId === variant.id;
              return (
                <button
                  key={variant.id}
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={`p-4 rounded-2xl border text-left transition-all relative ${
                    isSelected
                      ? "bg-gradient-to-b from-blue-950/40 to-zinc-900/90 border-blue-500/60 shadow-lg shadow-blue-950/40"
                      : "bg-zinc-900/40 border-zinc-800/80 hover:bg-zinc-900/70 text-zinc-400"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className={`text-xs font-bold ${isSelected ? "text-white" : "text-zinc-300"}`}>
                      {variant.name}
                    </span>
                    <Badge variant="outline" className={`text-[10px] py-0 px-1.5 ${variant.badgeColor}`}>
                      {variant.badge}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed">
                    {variant.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* LinkedIn Live Preview Card */}
          <div className="rounded-2xl bg-zinc-900/80 border border-zinc-800 overflow-hidden shadow-xl">
            {/* LinkedIn Mockup Header */}
            <div className="px-5 py-3.5 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#0A66C2] flex items-center justify-center text-white text-xs font-bold">
                  in
                </div>
                <div>
                  <div className="text-xs font-semibold text-white flex items-center gap-2">
                    <span>LinkedIn About Preview</span>
                    <span className="text-[10px] text-zinc-500">• Exact Appearance</span>
                  </div>
                  <div className="text-[10px] text-zinc-400">
                    Headline: <span className="text-cyan-400 font-mono">Full Stack Engineer | .NET Core • React • TypeScript | Mutual Fund &amp; Financial Systems Developer</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[11px] font-mono text-zinc-400">
                  {characterCount} / {maxChars} chars
                </span>
                <Button
                  size="sm"
                  onClick={handleCopy}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs h-8 px-3.5 gap-1.5 shadow-md"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? "Copied to Clipboard!" : "Copy for LinkedIn"}</span>
                </Button>
              </div>
            </div>

            {/* LinkedIn Preview Content Body */}
            <div className="p-5 sm:p-6 bg-zinc-950/60 font-sans text-zinc-200 text-sm leading-relaxed whitespace-pre-wrap selection:bg-blue-500/30">
              {/* Above the fold teaser */}
              <div className="relative">
                {!expandedPreview ? (
                  <>
                    <div className="line-clamp-4">
                      {currentVariant.content}
                    </div>
                    <button
                      onClick={() => setExpandedPreview(true)}
                      className="mt-1 text-xs text-indigo-400 hover:text-indigo-300 font-semibold inline-flex items-center gap-1 cursor-pointer"
                    >
                      ...see more (Recruiter view)
                    </button>
                  </>
                ) : (
                  <>
                    <div>{currentVariant.content}</div>
                    <button
                      onClick={() => setExpandedPreview(false)}
                      className="mt-3 text-xs text-zinc-500 hover:text-zinc-400 font-semibold block cursor-pointer"
                    >
                      Show less
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Quick Copy-Paste Action Bar */}
          <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs text-zinc-400 space-y-0.5 text-center sm:text-left">
              <p className="font-semibold text-zinc-200">Ready to update your LinkedIn?</p>
              <p className="text-[11px]">Click &quot;Copy Bio&quot; below, then open LinkedIn, click the pencil icon next to &quot;About&quot;, and paste.</p>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button
                onClick={handleCopy}
                className="flex-1 sm:flex-none bg-[#0A66C2] hover:bg-[#084e96] text-white font-semibold text-xs px-5 h-9 gap-2 shadow-lg shadow-blue-900/30"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? "Bio Copied!" : "1-Click Copy Bio"}</span>
              </Button>

              <Button
                variant="outline"
                onClick={openLinkedInProfile}
                className="border-zinc-700 hover:bg-zinc-800 text-zinc-300 text-xs h-9 px-3 gap-1.5"
              >
                <span>Go to LinkedIn Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
