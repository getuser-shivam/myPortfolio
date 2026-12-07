/**
 * @file skills.tsx
 * @description Technical Skills & Competencies Matrix.
 * Displays interactive proficiency ratings, category filters, and live search
 * across C#, .NET 8, React, PostgreSQL, FinTech Security, and DevOps.
 */

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Monitor,
  Server,
  Cloud,
  GitGraph,
  Smartphone,
  CreditCard,
  Search,
  Check,
  Copy,
  Sparkles,
  Bot,
  ExternalLink,
  ChevronRight,
  X,
  Code2,
  Database,
  Layers,
  Cpu,
  Terminal,
  ShieldCheck,
  Workflow
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/animations";

export interface SkillDetail {
  id: string;
  name: string;
  category: "backend" | "fintech" | "database" | "frontend" | "devops";
  categoryLabel: string;
  level: number;
  experienceYears: string;
  icon: any;
  summary: string;
  productionUse: string;
  keyHighlights: string[];
  tags: string[];
}

const ALL_SKILLS: SkillDetail[] = [
  // Backend & .NET Architecture
  {
    id: "csharp-dotnet",
    name: "C# (.NET 8/7/6) & ASP.NET Core Web API",
    category: "backend",
    categoryLabel: "Backend & .NET",
    level: 98,
    experienceYears: "4 Years Full-Time",
    icon: Cpu,
    summary: "Production backbone for high-throughput enterprise financial services and capital market platforms.",
    productionUse: "PCS Capital (ISO 9001:2015) — OPENEND & MUFFINS CAPMAN",
    keyHighlights: [
      "Engineered high-performance RESTful APIs with minimal APIs and controller architectures in .NET 8",
      "Memory efficiency using ReadOnlySpan<T>, value tasks, and async/await state-machine optimizations",
      "Robust middleware pipelines for JWT auth, structured Serilog logging, and global exception handling"
    ],
    tags: [".NET 8", "C# 12", "ASP.NET Core", "REST APIs", "Microservices"]
  },
  {
    id: "clean-arch-cqrs",
    name: "Clean Architecture & CQRS (MediatR)",
    category: "backend",
    categoryLabel: "Backend & .NET",
    level: 95,
    experienceYears: "4 Years Full-Time",
    icon: Layers,
    summary: "Decoupled domain-centric design isolating business logic from databases and UI frameworks.",
    productionUse: "Modular system breakdown across 9 independent financial domain modules.",
    keyHighlights: [
      "Implemented Command-Query Separation via MediatR with pipeline behaviors for validation and transaction scopes",
      "Pure Domain-Driven Design (DDD) with rich entities, aggregates, and domain events",
      "FluentValidation integration ensuring 100% strict payload sanitization before execution"
    ],
    tags: ["Clean Architecture", "CQRS", "MediatR", "DDD", "Design Patterns"]
  },
  {
    id: "ef-core-dapper",
    name: "Entity Framework Core & Dapper ORM",
    category: "backend",
    categoryLabel: "Backend & .NET",
    level: 94,
    experienceYears: "4 Years Full-Time",
    icon: Database,
    summary: "Hybrid persistence model balancing developer velocity and ultra-fast financial query execution.",
    productionUse: "Dapper for high-frequency financial ledgers (<50ms) and EF Core for complex relational writes.",
    keyHighlights: [
      "Sub-50ms query execution on high-volume trade ledgers using Dapper parameterized SQL",
      "EF Core migrations, compiled queries, and AsNoTracking() read optimizations",
      "Optimistic and pessimistic concurrency control to prevent double-allocation"
    ],
    tags: ["Dapper", "EF Core", "ORM", "Query Tuning", "High-Throughput"]
  },
  {
    id: "hangfire-orchestration",
    name: "Hangfire Background Task Orchestration",
    category: "backend",
    categoryLabel: "Backend & .NET",
    level: 92,
    experienceYears: "4 Years Full-Time",
    icon: Workflow,
    summary: "Distributed scheduling and worker orchestration for mission-critical recurring financial workflows.",
    productionUse: "Automated daily NAV calculations, SIP payment sweeps, and end-of-day reconciliation.",
    keyHighlights: [
      "Configured recurrent cron triggers and durable background queues with SQL Server persistence",
      "Automatic retry policies with exponential backoff and failed transaction alerts",
      "Real-time Hangfire dashboard monitoring secured with role-based authorization"
    ],
    tags: ["Hangfire", "Distributed Workers", "Cron Jobs", "Reconciliation", "Automation"]
  },

  // FinTech & Capital Markets
  {
    id: "mutual-funds-lifecycle",
    name: "Mutual Funds (Unit Purchase, SIP, DRIP)",
    category: "fintech",
    categoryLabel: "FinTech & Capital",
    level: 96,
    experienceYears: "4 Years Full-Time",
    icon: CreditCard,
    summary: "Complete financial lifecycle management for institutional and open-end mutual fund products.",
    productionUse: "Deployed across Nepal's leading commercial and merchant banks (NIMB, Siddhartha, NMB, NIC Asia).",
    keyHighlights: [
      "Engineered unit allocation mathematics preventing fractional unit rounding errors",
      "Automated SIP (Systematic Investment Plans) recurring debit mandates and ledger schedules",
      "Automated DRIP (Dividend Reinvestment Plans) compounding dividends directly into portfolio units"
    ],
    tags: ["Mutual Funds", "SIP", "DRIP", "NAV", "Capital Markets"]
  },
  {
    id: "payment-gateways",
    name: "Payment Gateways (ConnectIPS, Khalti, eSewa)",
    category: "fintech",
    categoryLabel: "FinTech & Capital",
    level: 98,
    experienceYears: "4 Years Full-Time",
    icon: ShieldCheck,
    summary: "Secure multi-rail payment integrations powering digital investor transactions across Nepal.",
    productionUse: "Authored Payment-API library supporting ConnectIPS, Khalti, eSewa, IMEPay, and NPS.",
    keyHighlights: [
      "Digital certificate signing, tokenization, and SHA-256 HMAC payload verification",
      "Zero-loss webhook listeners and background status polling for network drop resilience",
      "Strict transaction idempotency and distributed lock mechanisms against double-charging"
    ],
    tags: ["ConnectIPS", "Khalti", "eSewa", "IMEPay", "Payment-API", "Idempotency"]
  },
  {
    id: "nav-idempotent-ledgers",
    name: "NAV Calculation & Idempotent Ledgers",
    category: "fintech",
    categoryLabel: "FinTech & Capital",
    level: 94,
    experienceYears: "4 Years Full-Time",
    icon: Server,
    summary: "Real-time Net Asset Value (NAV) determination and audit-proof financial double-entry bookkeeping.",
    productionUse: "Daily market-close valuation engines for open-end mutual funds at PCS Capital.",
    keyHighlights: [
      "Automated ledger balancing verifying assets, liabilities, and total active units outstanding",
      "Immutable transaction audit logs preventing retrospective record alteration",
      "Compliant with Securities Board of Nepal (SEBON) regulatory reporting rules"
    ],
    tags: ["NAV", "Double-Entry Ledger", "Audit Trails", "SEBON", "Compliance"]
  },
  {
    id: "iso-quality-standards",
    name: "ISO 9001:2015 Compliance & Audit Trails",
    category: "fintech",
    categoryLabel: "FinTech & Capital",
    level: 90,
    experienceYears: "4 Years Full-Time",
    icon: ShieldCheck,
    summary: "Standardized enterprise engineering discipline, defect prevention, and technical governance.",
    productionUse: "All software produced under certified ISO 9001:2015 processes at PCS Capital.",
    keyHighlights: [
      "Rigorous code review standards, unit test coverage, and documentation practices",
      "Complete 8-page system handover and transition protocol (PCS/HANDOVER/2026/001)",
      "Continuous process improvement and regulatory data retention compliance"
    ],
    tags: ["ISO 9001:2015", "Quality Governance", "Code Audits", "Documentation"]
  },

  // Database & Storage Systems
  {
    id: "mssql-tuning",
    name: "MS SQL Server (T-SQL, Query Tuning, SPs)",
    category: "database",
    categoryLabel: "Database Systems",
    level: 96,
    experienceYears: "4 Years Full-Time",
    icon: Database,
    summary: "High-performance relational persistence, stored procedure architectures, and index tuning.",
    productionUse: "Core database for OPENEND & MUFFINS CAPMAN platforms handling millions of records.",
    keyHighlights: [
      "Query execution plan analysis, index optimization (covering, non-clustered, filtered indices)",
      "Complex transactional stored procedures with TRY...CATCH transaction rollbacks",
      "Database partitioning and historical archive strategies for audit ledgers"
    ],
    tags: ["MS SQL Server", "T-SQL", "Stored Procedures", "Query Plans", "Indexes"]
  },
  {
    id: "postgresql-schemas",
    name: "PostgreSQL & Database Schemas",
    category: "database",
    categoryLabel: "Database Systems",
    level: 90,
    experienceYears: "3+ Years",
    icon: Database,
    summary: "Open-source relational architecture with JSONB storage, constraints, and ACID guarantees.",
    productionUse: "Modern microservices and client-facing web application persistence.",
    keyHighlights: [
      "Normalized relational schema modeling with foreign key integrity and custom domains",
      "JSONB querying and indexing for semi-structured transaction metadata",
      "Connection pooling with PgBouncer for high-concurrency client applications"
    ],
    tags: ["PostgreSQL", "JSONB", "Relational Design", "ACID", "PgBouncer"]
  },
  {
    id: "three-tier-distributed-locks",
    name: "Three-tier Architecture Caching & Distributed Locks",
    category: "database",
    categoryLabel: "Database Systems",
    level: 88,
    experienceYears: "3+ Years",
    icon: Cloud,
    summary: "Sub-millisecond in-memory data store for cache-aside patterns and distributed synchronization.",
    productionUse: "Used for distributed transaction locking, rate limiting, and frequent lookup caching.",
    keyHighlights: [
      "RedLock algorithm implementation to prevent concurrent operations on the same user portfolio",
      "Cache invalidation patterns ensuring zero stale pricing data in NAV calculations",
      "Distributed session storage and API rate limiting middleware"
    ],
    tags: ["Three-tier Architecture", "Distributed Caching", "RedLock", "In-Memory", "Performance"]
  },
  {
    id: "ipo-etl-migration",
    name: "High-Volume IPO Data ETL & Migrations",
    category: "database",
    categoryLabel: "Database Systems",
    level: 92,
    experienceYears: "4 Years Full-Time",
    icon: Terminal,
    summary: "Batch processing and schema migration scripts for hundreds of thousands of IPO records.",
    productionUse: "Engineered Python Tkinter migration toolkit and high-speed T-SQL batch import pipelines.",
    keyHighlights: [
      "Zero-data-loss bulk insert pipelines handling 100K+ investor records without lock escalation",
      "Data reconciliation algorithms verifying record counts and monetary balances post-migration",
      "Automated schema translation from legacy ADO.NET portals to modern Clean Architecture schemas"
    ],
    tags: ["ETL", "Data Migration", "Python Scripts", "Batch Processing", "Zero Loss"]
  },

  // Frontend & Web Frameworks
  {
    id: "react-nextjs",
    name: "React 18 & Next.js",
    category: "frontend",
    categoryLabel: "Web & Frontend",
    level: 94,
    experienceYears: "4 Years",
    icon: Monitor,
    summary: "Reactive customer portals and back-office management interfaces for capital markets.",
    productionUse: "Customer web clients for mutual fund investment, KYC verification, and transaction tracking.",
    keyHighlights: [
      "Server-side rendering (SSR), static generation (SSG), and client-side state hydration in Next.js",
      "Complex form handling with React Hook Form, Zod validation, and multi-step investor onboarding",
      "Responsive, accessible design using Tailwind CSS and accessible component primitives"
    ],
    tags: ["React 18", "Next.js", "State Management", "Tailwind CSS", "TypeScript"]
  },
  {
    id: "typescript-modern",
    name: "TypeScript & ES6+",
    category: "frontend",
    categoryLabel: "Web & Frontend",
    level: 92,
    experienceYears: "4 Years",
    icon: GitGraph,
    summary: "Strong type safety across frontend and API boundary layers for enterprise software.",
    productionUse: "Unified TypeScript models mirroring .NET DTO contracts across full-stack applications.",
    keyHighlights: [
      "Strict type configurations, discriminated unions, and generic reusable utility types",
      "API contract synchronization using automated OpenAPI/Swagger client generation",
      "Async pipeline composition and reactive event-driven code"
    ],
    tags: ["TypeScript", "Type Safety", "Generics", "OpenAPI", "Full-Stack"]
  },

  // DevOps & Cloud
  {
    id: "azure-cicd-docker",
    name: "Azure DevOps CI/CD & Docker",
    category: "devops",
    categoryLabel: "DevOps & Cloud",
    level: 89,
    experienceYears: "3+ Years",
    icon: Cloud,
    summary: "Containerization and continuous deployment pipelines for reliable cloud and on-premise releases.",
    productionUse: "Multi-stage Docker builds and Azure Pipelines for automated test execution and IIS deployment.",
    keyHighlights: [
      "Multi-stage Dockerfile configurations optimizing container footprint for ASP.NET Core apps",
      "Automated build and release pipelines in Azure DevOps with environment gates",
      "Configuration management and environment variable secret injection"
    ],
    tags: ["Docker", "Azure DevOps", "CI/CD", "Containers", "IIS Deployment"]
  },
  {
    id: "python-automation",
    name: "Python Automation & DevOps Tooling",
    category: "devops",
    categoryLabel: "DevOps & Cloud",
    level: 90,
    experienceYears: "4 Years",
    icon: Terminal,
    summary: "Production desktop DevOps suites, release automation tools, AI prompt chaining engines, and headless browser automation.",
    productionUse: "Engineered 'Muffins Manager' (IIS release & automated rollback) and open-source 'Auto-Prompt GUI' (AI prompt chaining orchestrator).",
    keyHighlights: [
      "Muffins Manager: Automated .NET build artifact packaging, multi-env config switching, IIS recycling, and <30s automated rollback",
      "Auto-Prompt GUI: Sequential prompt chaining across AI editors (Windsurf, Antigravity) with floating HUD (StepOverlay) and Windows UIA",
      "Playwright browser session management, headless test runners, and automated GitHub PR/issue synchronization",
      "Cross-platform desktop GUIs with Tkinter (zero external dependencies) and automated database sync workflows"
    ],
    tags: ["Python", "Muffins Manager", "Auto-Prompt GUI", "Playwright", "Windows UIA", "Tkinter", "IIS Automation", "DevOps"]
  }
];

export default function Skills() {
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSkill, setSelectedSkill] = useState<SkillDetail | null>(null);
  const [copiedStack, setCopiedStack] = useState(false);

  const categories = [
    { id: "all", label: "All Skills", count: ALL_SKILLS.length },
    { id: "backend", label: "Backend & .NET", count: ALL_SKILLS.filter(s => s.category === "backend").length },
    { id: "fintech", label: "FinTech & Payments", count: ALL_SKILLS.filter(s => s.category === "fintech").length },
    { id: "database", label: "Database & Cache", count: ALL_SKILLS.filter(s => s.category === "database").length },
    { id: "frontend", label: "Web & Frontend", count: ALL_SKILLS.filter(s => s.category === "frontend").length },
    { id: "devops", label: "DevOps & Cloud", count: ALL_SKILLS.filter(s => s.category === "devops").length },
  ];

  const filteredSkills = useMemo(() => {
    return ALL_SKILLS.filter((skill) => {
      const matchesCategory = selectedCategory === "all" || skill.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        skill.name.toLowerCase().includes(query) ||
        skill.summary.toLowerCase().includes(query) ||
        skill.productionUse.toLowerCase().includes(query) ||
        skill.tags.some(tag => tag.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleCopyTechStack = () => {
    const text = `# Shivam Singh - Technical Skills Matrix (4 Years Production)
- **Backend**: C# (.NET 8/7/6), ASP.NET Core Web API, Clean Architecture, CQRS (MediatR), Hangfire, Dapper, EF Core
- **FinTech**: Mutual Funds (Unit Purchase, SIP, DRIP, NAV), ConnectIPS, Khalti, eSewa, Idempotent Ledgers, ISO 9001:2015
- **Databases**: MS SQL Server (T-SQL, Query Tuning), PostgreSQL, Three-tier Architecture Distributed Caching, High-Volume ETL
- **Frontend**: React 18, Next.js 14, TypeScript, Tailwind CSS, Component Libraries
- **Cloud & DevOps**: Docker, Azure DevOps CI/CD, Python Automation Scripts, IIS Deployments
Contact: getuser.shivam@gmail.com | +977 9827611505 | Kathmandu, Nepal`;

    navigator.clipboard.writeText(text);
    setCopiedStack(true);
    toast({
      title: "Technical Stack Copied!",
      description: "Complete technical matrix copied to your clipboard in recruiter-ready markdown.",
    });
    setTimeout(() => setCopiedStack(false), 2500);
  };

  const handleAskAiAboutSkill = (skill: SkillDetail) => {
    setSelectedSkill(null);
    window.dispatchEvent(
      new CustomEvent("open-ai-chat", {
        detail: {
          prompt: `Can you explain Shivam's production experience with ${skill.name}, including his work at PCS Capital and specific engineering highlights?`
        }
      })
    );
  };

  return (
    <section id="skills" className="py-20 relative bg-zinc-950/60">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-12 sm:mb-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <div className="text-xs font-semibold tracking-wider text-cyan-400 uppercase mb-3 flex items-center justify-center gap-2">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>Interactive Technical Matrix</span>
          </div>
          <motion.h2 className="text-4xl md:text-5xl font-outfit font-semibold tracking-tight mb-4 text-zinc-100" variants={fadeInUp}>
            Developer Skills & Tech Matrix
          </motion.h2>
          <motion.p className="text-base sm:text-lg text-zinc-400 max-w-3xl mx-auto leading-relaxed" variants={fadeInUp}>
            4 years of production-verified enterprise skills across ASP.NET Core 8, FinTech Capital Markets, Distributed Caching, and Reactive Web Applications. Click any skill for deep production proof.
          </motion.p>
        </motion.div>

        {/* Operational Toolbar: Search + Recruiter Export */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          {/* Live Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
            <Input
              type="text"
              placeholder="Search skill, tool or tag (e.g. Dapper, Redis)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Filter skills by keyword or tag"
              className="pl-10 pr-9 py-2.5 bg-zinc-900/80 border-zinc-800 text-zinc-200 placeholder:text-zinc-500 rounded-xl text-xs sm:text-sm min-h-[44px] focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                aria-label="Clear skill search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white p-1 min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Quick Stats & Recruiter Action */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
            <span className="text-xs text-zinc-400 font-mono">
              Showing <strong className="text-cyan-400">{filteredSkills.length}</strong> of {ALL_SKILLS.length} skills
            </span>
            <Button
              size="sm"
              onClick={handleCopyTechStack}
              className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs min-h-[44px] px-4 rounded-xl shadow-md shadow-cyan-500/10 flex items-center gap-1.5 transition-all touch-manipulation focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {copiedStack ? (
                <>
                  <Check size={14} />
                  <span>Copied Tech Stack!</span>
                </>
              ) : (
                <>
                  <Copy size={14} />
                  <span>Copy Recruiter Stack</span>
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-3 mb-8 -mx-2 px-2 touch-pan-x" role="tablist" aria-label="Skills categories">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 border touch-manipulation min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                  isActive
                    ? "bg-white text-zinc-950 border-white font-bold shadow-sm"
                    : "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                    isActive ? "bg-zinc-900/15 text-zinc-950 font-bold" : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        {filteredSkills.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-3xl border border-zinc-800/80 bg-zinc-900/20">
            <Search className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
            <h4 className="text-base font-medium text-zinc-300 mb-1">No matching skills found</h4>
            <p className="text-xs text-zinc-500 mb-4">No results matched "{searchQuery}". Try searching for ".NET", "SQL", "React", or "FinTech".</p>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="text-xs border-zinc-700 text-zinc-300 hover:text-white"
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {filteredSkills.map((skill) => {
              const SkillIcon = skill.icon || Code2;
              return (
                <motion.div
                  key={skill.id}
                  onClick={() => setSelectedSkill(skill)}
                  className="p-6 rounded-3xl border border-zinc-800/80 bg-zinc-900/30 hover:bg-zinc-900/60 hover:border-cyan-500/40 transition-all duration-300 group cursor-pointer flex flex-col justify-between relative overflow-hidden shadow-sm"
                  variants={scaleIn}
                  whileHover={{ y: -4 }}
                >
                  <div>
                    {/* Top Row: Icon + Category Badge + Level */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-zinc-950 flex items-center justify-center border border-zinc-800 group-hover:border-cyan-500/40 group-hover:bg-cyan-500/10 transition-colors shrink-0">
                        <SkillIcon className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <Badge
                          variant="outline"
                          className="border-zinc-800 text-zinc-400 text-[10px] font-mono uppercase bg-zinc-950/80"
                        >
                          {skill.categoryLabel}
                        </Badge>
                        <span className="text-xs font-mono font-bold text-cyan-400">{skill.level}% Mastery</span>
                      </div>
                    </div>

                    {/* Skill Title & Summary */}
                    <h4 className="text-base font-bold text-zinc-100 group-hover:text-cyan-300 transition-colors mb-2 leading-snug">
                      {skill.name}
                    </h4>
                    <p className="text-xs text-zinc-400 leading-relaxed mb-4 line-clamp-2">
                      {skill.summary}
                    </p>

                    {/* Progress Bar */}
                    <div className="w-full bg-zinc-800/50 rounded-full h-1.5 overflow-hidden mb-4">
                      <div
                        className="bg-gradient-to-r from-cyan-500 to-emerald-400 h-1.5 rounded-full transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>

                  {/* Bottom Row: Tags + Click to Inspect Indicator */}
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {skill.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-400"
                        >
                          {tag}
                        </span>
                      ))}
                      {skill.tags.length > 3 && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-zinc-950 text-zinc-500">
                          +{skill.tags.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-2 border-t border-zinc-800/60 group-hover:text-cyan-400 transition-colors">
                      <span>{skill.experienceYears}</span>
                      <span className="flex items-center gap-1 font-medium group-hover:translate-x-0.5 transition-transform">
                        Inspect Details <ChevronRight size={12} />
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* Skill Details Modal */}
        <AnimatePresence>
          {selectedSkill && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.2 }}
                className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-2xl relative max-h-[90vh] overflow-y-auto no-scrollbar"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedSkill(null)}
                  className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800/60 transition-colors"
                >
                  <X size={18} />
                </button>

                {/* Modal Header */}
                <div className="flex items-start gap-4 mb-6 pr-8">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                    <Cpu size={24} />
                  </div>
                  <div>
                    <Badge className="bg-cyan-500/10 border-cyan-500/30 text-cyan-300 text-[10px] mb-1.5 uppercase font-mono">
                      {selectedSkill.categoryLabel}
                    </Badge>
                    <h3 className="text-xl sm:text-2xl font-bold font-outfit text-white">
                      {selectedSkill.name}
                    </h3>
                  </div>
                </div>

                {/* Metric Summary Grid */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80">
                    <span className="text-[10px] uppercase font-mono text-zinc-500 block mb-1">Production Mastery</span>
                    <strong className="text-base text-cyan-400 font-mono">{selectedSkill.level}% (Lead Level)</strong>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80">
                    <span className="text-[10px] uppercase font-mono text-zinc-500 block mb-1">Production Tenure</span>
                    <strong className="text-base text-emerald-400">{selectedSkill.experienceYears}</strong>
                  </div>
                </div>

                {/* Production Context */}
                <div className="mb-6 p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80">
                  <p className="text-xs uppercase tracking-wider font-mono text-zinc-400 font-semibold mb-1">
                    Where Shivam Used This in Production:
                  </p>
                  <p className="text-sm text-zinc-200 font-medium">
                    {selectedSkill.productionUse}
                  </p>
                </div>

                {/* Concrete Deliverables & Proof */}
                <div className="mb-6">
                  <p className="text-xs uppercase tracking-wider font-mono text-zinc-400 font-semibold mb-3">
                    Key Architectural Deliverables:
                  </p>
                  <ul className="space-y-2.5">
                    {selectedSkill.keyHighlights.map((hl, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                        <Check size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {selectedSkill.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="bg-zinc-900 border-zinc-800 text-zinc-300 text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-zinc-800/80">
                  <Button
                    onClick={() => handleAskAiAboutSkill(selectedSkill)}
                    className="bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs h-10 px-4 rounded-xl flex-1 flex items-center justify-center gap-2 shadow-md shadow-purple-600/20"
                  >
                    <Bot size={15} />
                    <span>Ask Shivam AI About This</span>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setSelectedSkill(null)}
                    className="border-zinc-800 text-zinc-400 hover:text-white rounded-xl text-xs h-10 px-4"
                  >
                    Close
                  </Button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

