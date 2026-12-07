/**
 * @file projects.tsx
 * @description Enterprise Projects & Architectural Blueprint Sandbox.
 * Features 4 deep systems design archetypes (.NET 8 Clean Architecture, FinTech Idempotency,
 * Dapper Micro-ORM, Distributed Hangfire) with interactive layer explorers and code snippets.
 */

import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  Smartphone,
  CreditCard,
  Plus,
  Github,
  Star,
  GitFork,
  ExternalLink,
  Code2,
  Database,
  Server,
  Cloud,
  Lock,
  Globe,
  ShieldCheck,
  FileCode2,
  Terminal,
  Layers,
  Boxes,
  Cpu,
  Atom,
  Palette,
  Coins,
  BookOpen,
  ArrowUpRight,
  RefreshCw,
  X,
  Check,
  Bot,
  Sparkles,
  Info,
  Search,
  Copy,
  Workflow,
  SlidersHorizontal
} from "lucide-react";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/animations";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import SocialShare from "../common/SocialShare";

export interface TechConfig {
  name: string;
  icon: React.ElementType;
  bgClass: string;
  borderClass: string;
  textClass: string;
  iconClass: string;
}

export function getTechBadgeConfig(rawName: string): TechConfig {
  const name = rawName.trim();
  const lower = name.toLowerCase();

  if (lower.includes("dotnet") || lower.includes(".net") || lower.includes("c#")) {
    return {
      name,
      icon: Cpu,
      bgClass: "bg-purple-500/15 hover:bg-purple-500/25",
      borderClass: "border-purple-500/40",
      textClass: "text-purple-300",
      iconClass: "text-purple-400",
    };
  }

  if (lower.includes("react")) {
    return {
      name,
      icon: Atom,
      bgClass: "bg-sky-500/15 hover:bg-sky-500/25",
      borderClass: "border-sky-500/40",
      textClass: "text-sky-300",
      iconClass: "text-sky-400",
    };
  }

  if (lower.includes("postgres") || lower.includes("postgresql")) {
    return {
      name,
      icon: Database,
      bgClass: "bg-indigo-500/15 hover:bg-indigo-500/25",
      borderClass: "border-indigo-500/40",
      textClass: "text-indigo-300",
      iconClass: "text-indigo-400",
    };
  }

  if (lower.includes("sql") || lower.includes("database")) {
    return {
      name,
      icon: Database,
      bgClass: "bg-blue-500/15 hover:bg-blue-500/25",
      borderClass: "border-blue-500/40",
      textClass: "text-blue-300",
      iconClass: "text-blue-400",
    };
  }

  if (lower.includes("kotlin") || lower.includes("android")) {
    return {
      name,
      icon: Smartphone,
      bgClass: "bg-emerald-500/15 hover:bg-emerald-500/25",
      borderClass: "border-emerald-500/40",
      textClass: "text-emerald-300",
      iconClass: "text-emerald-400",
    };
  }

  if (lower.includes("gcp") || lower.includes("google cloud") || lower.includes("cloud")) {
    return {
      name,
      icon: Cloud,
      bgClass: "bg-amber-500/15 hover:bg-amber-500/25",
      borderClass: "border-amber-500/40",
      textClass: "text-amber-300",
      iconClass: "text-amber-400",
    };
  }

  if (lower.includes("typescript") || lower === "ts") {
    return {
      name,
      icon: FileCode2,
      bgClass: "bg-blue-600/15 hover:bg-blue-600/25",
      borderClass: "border-blue-500/40",
      textClass: "text-blue-300",
      iconClass: "text-blue-400",
    };
  }

  if (lower.includes("vpn") || lower.includes("security") || lower.includes("lock") || lower.includes("jwt") || lower.includes("oauth")) {
    return {
      name,
      icon: ShieldCheck,
      bgClass: "bg-teal-500/15 hover:bg-teal-500/25",
      borderClass: "border-teal-500/40",
      textClass: "text-teal-300",
      iconClass: "text-teal-400",
    };
  }

  if (lower.includes("payment") || lower.includes("khalti") || lower.includes("esewa") || lower.includes("ips") || lower.includes("finance") || lower.includes("mutual")) {
    return {
      name,
      icon: CreditCard,
      bgClass: "bg-rose-500/15 hover:bg-rose-500/25",
      borderClass: "border-rose-500/40",
      textClass: "text-rose-300",
      iconClass: "text-rose-400",
    };
  }

  if (lower.includes("terraform") || lower.includes("hcl") || lower.includes("devops") || lower.includes("infra")) {
    return {
      name,
      icon: Layers,
      bgClass: "bg-orange-500/15 hover:bg-orange-500/25",
      borderClass: "border-orange-500/40",
      textClass: "text-orange-300",
      iconClass: "text-orange-400",
    };
  }

  if (lower.includes("node") || lower.includes("express") || lower.includes("api")) {
    return {
      name,
      icon: Terminal,
      bgClass: "bg-green-500/15 hover:bg-green-500/25",
      borderClass: "border-green-500/40",
      textClass: "text-green-300",
      iconClass: "text-green-400",
    };
  }

  if (lower.includes("tailwind") || lower.includes("vite") || lower.includes("css")) {
    return {
      name,
      icon: Palette,
      bgClass: "bg-cyan-500/15 hover:bg-cyan-500/25",
      borderClass: "border-cyan-500/40",
      textClass: "text-cyan-300",
      iconClass: "text-cyan-400",
    };
  }

  return {
    name,
    icon: Code2,
    bgClass: "bg-zinc-800/60 hover:bg-zinc-700/60",
    borderClass: "border-zinc-700/60",
    textClass: "text-zinc-300",
    iconClass: "text-zinc-400",
  };
}

export interface ArchitectureLayer {
  layer: string;
  stack: string;
  description: string;
}

export interface SpotlightProject {
  id: string;
  title: string;
  subtitle: string;
  category: "dotnet" | "payment" | "web" | "devops" | "mobile" | "fintech";
  categoryLabel: string;
  description: string;
  image: string;
  icon: any;
  technologies: string[];
  architectureLayers: ArchitectureLayer[];
  keyChallengesSolved: string[];
  metrics: { label: string; value: string }[];
  apiEndpoints: string[];
  blogArticleUrl?: string;
  blogArticleTitle?: string;
  githubUrl?: string;
  liveUrl?: string;
}

const spotlightProjects: SpotlightProject[] = [
  {
    id: "openend-mutual-funds",
    title: "OPENEND Mutual Fund Platform",
    subtitle: "High-Throughput Open-Ended Investment Platform (Unit Purchase, SIP, DRIP & Daily NAV)",
    category: "fintech",
    categoryLabel: "FinTech & Capital Markets",
    description: "Flagship production mutual fund online platform at PCS Capital engineered for sovereign capital market asset management. Features high-concurrency online Unit Purchase, automated Systematic Investment Plan (SIP) mandate scheduling, Dividend Reinvestment Plan (DRIP) auto-compounding distributions, and daily Net Asset Value (NAV) recalculations serving over 100K+ unitholders with sub-50ms query response.",
    image: "/blog-mutual-fund-nav.svg",
    icon: TrendingUp,
    technologies: ["C#", ".NET Core", "ASP.NET Core Web API", "React 18", "MS SQL Server", "ConnectIPS NCHL", "Hangfire"],
    architectureLayers: [
      {
        layer: "Application CQRS Pipelines",
        stack: "C# / MediatR & FluentValidation",
        description: "Decoupled command and query pipelines executing AllocateUnitsCommand, ScheduleSipDebitCommand, and ReinvestDripPayoutCommand with atomic transactional consistency.",
      },
      {
        layer: "Daily NAV Calculation Engine",
        stack: "MS SQL Server / Fixed-Point Precision",
        description: "High-accuracy calculation engine recalculating daily Net Asset Value (NAV) across 100K+ unitholders against market close data with sub-50ms query latency.",
      },
      {
        layer: "Payment & Banking Rails",
        stack: "ConnectIPS NCHL Interbank Switch",
        description: "National payment gateway integration with HMAC-SHA256 digital signature validation, idempotency tokens, and zero-drift ledger reconciliation.",
      },
      {
        layer: "Investor & Admin Dashboards",
        stack: "Next.js / React 18 / TypeScript",
        description: "Real-time investor statement generation, interactive dividend histories, unit redemption workflows, and administrative compliance reporting.",
      },
    ],
    keyChallengesSolved: [
      "Eliminated fractional unit allocation rounding slippage across high-volume mutual fund transactions using fixed-decimal arithmetic",
      "Orchestrated nightly automated NAV recalculations across 100K+ accounts with sub-50ms query execution via optimized SQL stored procedures",
      "Engineered recurring SIP debit mandates with automated retry and ConnectIPS webhook status polling for zero-loss reconciliation",
      "Ensured SEBON regulatory compliance with immutable financial ledger audit trails and tamper-evident logs",
    ],
    metrics: [
      { label: "Active Unitholders", value: "100,000+ Investors" },
      { label: "Ledger Latency", value: "<50ms (Dapper & SQL)" },
      { label: "Financial Rail", value: "ConnectIPS NCHL" },
      { label: "Audit Standard", value: "SEBON Compliant" },
    ],
    apiEndpoints: [
      "POST /api/v1/mutual-funds/units/purchase",
      "POST /api/v1/mutual-funds/sip/subscribe",
      "GET /api/v1/mutual-funds/nav/daily-ledger",
      "POST /api/v1/mutual-funds/drip/reinvest",
    ],
    blogArticleUrl: "#blog-mutual-fund-unit-purchase-nav-drip-algorithms",
    blogArticleTitle: "Read Architecture Deep Dive: NAV & DRIP Calculation",
    githubUrl: "https://github.com/getuser-shivam",
    liveUrl: "https://shivam.my",
  },
  {
    id: "muffins-capman",
    title: "MUFFINS CAPMAN",
    subtitle: "Core Capital Market Management System (9 Core Domain Modules & High-Concurrency Ledgers)",
    category: "dotnet",
    categoryLabel: ".NET 8 & Enterprise Architecture",
    description: "Enterprise back-office and middle-office capital market management platform at PCS Capital spanning 9 core domain modules: Portfolio Tracking, Trade Accounting, Investor Ledger, Demat/BOID verification, Corporate Actions, Cash Management, Compliance Reporting, Audit Trails, and Back-Office Settlement.",
    image: "/blog-api-optimization.svg",
    icon: Database,
    technologies: [".NET 8", "C#", "Clean Architecture", "CQRS", "MediatR", "Dapper", "MS SQL Server", "T-SQL"],
    architectureLayers: [
      {
        layer: "Domain Core",
        stack: "Pure C# 12 / DDD Entities",
        description: "Pure business logic without infrastructure dependencies. Houses InvestmentPortfolio, TradeExecution, CapitalGainsTax, and BOIDRegistration aggregate roots.",
      },
      {
        layer: "High-Performance Data Access",
        stack: "Dapper Micro-ORM & EF Core",
        description: "Dapper micro-ORM powering high-throughput sub-50ms financial ledger reports paired with EF Core for complex entity state lifecycle tracking.",
      },
      {
        layer: "Database Optimization",
        stack: "MS SQL Server Execution Plan Tuning",
        description: "Refactored legacy stored procedures, index tuning, covering indexes, and partitioned tables achieving a verified 60% latency reduction.",
      },
      {
        layer: "Compliance & Security",
        stack: "Tamper-Evident Ledger Audit Logs",
        description: "Immutable transactional event log with backward-compatible schemas and automated SEBON regulatory compliance verification.",
      },
    ],
    keyChallengesSolved: [
      "Achieved 60% query latency reduction by refactoring legacy stored procedures and analyzing query execution plans",
      "Enforced ACID transactions across multi-portfolio investor allocations with zero data drift",
      "Decoupled 9 domain modules into modular Clean Architecture layers with isolated unit testing and high maintainability",
      "Authored 8-page comprehensive deployment runbook and formal system architecture documentation",
    ],
    metrics: [
      { label: "Core Modules", value: "9 Domain Modules" },
      { label: "Latency Reduction", value: "60% Query Speedup" },
      { label: "Audited Ledger Rows", value: "100K+ Transactions" },
      { label: "Architecture", value: "Clean Architecture / CQRS" },
    ],
    apiEndpoints: [
      "GET /api/v1/capman/portfolios/{boid}/summary",
      "POST /api/v1/capman/trades/execute-settlement",
      "GET /api/v1/capman/reports/corporate-actions",
      "POST /api/v1/capman/investor/kyc-verify",
    ],
    blogArticleUrl: "#blog-api-optimization",
    blogArticleTitle: "Read Architecture Deep Dive: Query Optimization & Stored Procedures",
    githubUrl: "https://github.com/getuser-shivam",
    liveUrl: "https://shivam.my",
  },
  {
    id: "ird-pan-search",
    title: "IRD PAN Search & Citizen KYC Module",
    subtitle: "Nepal Government Inland Revenue Department (IRD) Real-Time API Integration",
    category: "fintech",
    categoryLabel: "Government Integration & Tax Compliance",
    description: "Sovereign government API integration module connecting enterprise capital market platforms directly to the Nepal Inland Revenue Department (IRD) systems. Automates real-time citizen and corporate PAN verification, investor KYC validation, and tax deduction (TDS) calculations on capital gains and dividend distributions.",
    image: "/blog-payment-security.svg",
    icon: ShieldCheck,
    technologies: ["C#", "RESTful APIs", "Government Integration", "MS SQL Server", "HMAC-SHA256", "Serilog", "Clean Architecture"],
    architectureLayers: [
      {
        layer: "Sovereign Gateway Client",
        stack: "Typed HttpClient & Polly Resilience",
        description: "Fault-tolerant integration against Inland Revenue Department citizen registration endpoints with Polly retry policies and circuit breakers.",
      },
      {
        layer: "Tax Withholding Engine",
        stack: "Automated TDS Calculation Rules",
        description: "Real-time computation of Tax Deducted at Source (TDS) on mutual fund dividends and secondary market capital gains adhering strictly to Nepal fiscal laws.",
      },
      {
        layer: "Bulk Synchronization Worker",
        stack: "Hangfire Background Reconciliation",
        description: "Nightly background synchronization verifying active PAN validity across tens of thousands of shareholder accounts with zero ledger drift.",
      },
      {
        layer: "Data Integrity & Auditing",
        stack: "RFC 7807 & Tamper-Evident Logs",
        description: "Standardized RFC 7807 error responses and structured Serilog audit events preserving full traceability for tax authority reviews.",
      },
    ],
    keyChallengesSolved: [
      "Engineered fault-tolerant integration with Inland Revenue Department endpoints handling transient government network latency",
      "Automated citizen KYC validation ensuring 100% compliance with Nepal anti-money laundering (AML) and tax regulations",
      "Eliminated manual PAN entry errors through real-time taxpayer name, business status, and verification check digits",
      "Maintained zero data drift during high-concurrency bulk shareholder tax certificate reporting runs",
    ],
    metrics: [
      { label: "Tax Authority", value: "Inland Revenue Dept (IRD)" },
      { label: "Verification Latency", value: "<200ms Response" },
      { label: "Tax Computation", value: "100% TDS Accuracy" },
      { label: "Data Integrity", value: "Zero Record Drift" },
    ],
    apiEndpoints: [
      "GET /api/v1/government/ird/pan/{panNumber}",
      "POST /api/v1/government/ird/kyc/verify-citizen",
      "POST /api/v1/government/ird/tax/calculate-tds",
      "POST /api/v1/government/ird/bulk-sync",
    ],
    blogArticleUrl: "#blog-react-typescript-payment-gateway-connectips-security",
    blogArticleTitle: "Read Architecture Deep Dive: Sovereign Integrations & Cryptographic Auth",
    githubUrl: "https://github.com/getuser-shivam",
    liveUrl: "https://shivam.my",
  },
  {
    id: "payment-gateway-library",
    title: "Payment-API Integration Suite (ConnectIPS NCHL)",
    subtitle: "Unified Multi-Rail FinTech Payment Library (.NET 4.8 / .NET 8)",
    category: "payment",
    categoryLabel: "FinTech Payments",
    description: "Centralized banking payment integration engine bridging ConnectIPS (National Payments Interface by NCHL/NRB), Khalti, and eSewa. Designed with strict transaction idempotency, cryptographic HMAC-SHA256 signature verification, and automated settlement reconciliation.",
    image: "/blog-payment-security.svg",
    icon: CreditCard,
    technologies: ["ConnectIPS NCHL", "Khalti", "eSewa", "C#", "REST APIs", "SQL Server", "Security"],
    architectureLayers: [
      {
        layer: "Payment Adapter SPI",
        stack: "Hexagonal Architecture",
        description: "Uniform IPaymentGateway interface abstracting provider-specific tokenization, encryption, and redirect endpoints.",
      },
      {
        layer: "Security & Cryptography",
        stack: "SHA-256 HMAC & Digital Certs",
        description: "Hardware/PFX certificate signing for ConnectIPS interbank transfers, HMAC SHA-256 webhook digest verification.",
      },
      {
        layer: "Reconciliation Engine",
        stack: "Hangfire Worker Cluster",
        description: "Background status reconciliation polling that recovers dropped network callbacks without double-charging.",
      },
      {
        layer: "Ledger Persistence",
        stack: "MS SQL Server / Idempotency Table",
        description: "Enforces single-use idempotency keys before processing transaction state changes.",
      },
    ],
    keyChallengesSolved: [
      "Guaranteed zero double-charge occurrences with unique database idempotency constraints and distributed locks",
      "Implemented seamless multi-gateway fallback routing if one payment provider experiences gateway latency",
      "Engineered automated callback polling recovering 99.9% of dropped webhook events seamlessly",
    ],
    metrics: [
      { label: "Supported Rails", value: "ConnectIPS, Khalti, eSewa" },
      { label: "Idempotency Safety", value: "100% Zero Double-Charge" },
      { label: "Webhook Recovery", value: "<15s Background Sync" },
      { label: "Framework Target", value: ".NET 4.8 & .NET 8" },
    ],
    apiEndpoints: [
      "POST /api/v1/payments/initiate",
      "POST /api/v1/payments/webhooks/connectips",
      "POST /api/v1/payments/webhooks/khalti",
      "GET /api/v1/payments/reconcile/{transactionId}",
    ],
    blogArticleUrl: "#blog-react-typescript-payment-gateway-connectips-security",
    blogArticleTitle: "Read Architecture Deep Dive: ConnectIPS Security & Idempotency",
    githubUrl: "https://github.com/getuser-shivam",
    liveUrl: "https://shivam.my",
  },
  {
    id: "muffins-manager-devops",
    title: "Muffins Manager & DevOps Suite",
    subtitle: "Python DevOps Tool for Automated IIS Deployment & Instant Rollback",
    category: "devops",
    categoryLabel: "DevOps & Server Automation",
    description: "Desktop DevOps deployment suite developed in Python for engineering and operations teams to execute one-click IIS release deployments, automated app pool recycles, web.config transformations, and 30-second automated database/IIS rollbacks across production capital market server nodes.",
    image: "/blog-api-optimization.svg",
    icon: Terminal,
    technologies: ["Python 3", "Tkinter", "IIS Administration", "PowerShell", "Automation", "Windows Server"],
    architectureLayers: [
      {
        layer: "Desktop Control UI",
        stack: "Python 3 / Tkinter GUI",
        description: "Intuitive operator interface with environment selector (Dev, UAT, Production), release diff viewer, and 1-click execution triggers.",
      },
      {
        layer: "IIS Automation Engine",
        stack: "PowerShell & AppCmd Scripts",
        description: "Automated app pool recycling, virtual directory bindings, SSL certificate mapping, and zero-downtime hot swapping.",
      },
      {
        layer: "Snapshot & Rollback",
        stack: "Automated Backup & State Restore",
        description: "Automated pre-deployment state backup enabling complete application and database schema rollback in under 30 seconds upon defect discovery.",
      },
    ],
    keyChallengesSolved: [
      "Reduced release deployment downtime from 45 minutes of manual configuration to under 2 minutes of automated execution",
      "Eliminated configuration human errors across multi-server IIS clusters through template-driven web.config transformations",
      "Enabled non-technical operations staff to safely execute verified rollbacks during emergency maintenance windows",
    ],
    metrics: [
      { label: "Deployment Time", value: "<2 Minutes (vs 45m)" },
      { label: "Rollback Guarantee", value: "<30 Seconds" },
      { label: "Release Tool", value: "Python + PowerShell" },
      { label: "Environment Target", value: "IIS / Windows Server" },
    ],
    apiEndpoints: [
      "CLI: python muffins_manager.py --deploy --env production",
      "CLI: python muffins_manager.py --rollback --version 2.8.4",
    ],
    blogArticleUrl: "#blog-python-etl-shareholder-data-migration-sql-server",
    blogArticleTitle: "Read Architecture Deep Dive: Python Server Automation",
    githubUrl: "https://github.com/getuser-shivam",
  },
  {
    id: "moodle-police-academy",
    title: "Police Academy Moodle LMS Portal",
    subtitle: "Public Sector Learning Management System Module Development (PHP 8 & MySQL)",
    category: "web",
    categoryLabel: "Public Sector & Education Tech",
    description: "Developed and customized learning management portal for a Police Academy on Moodle LMS running in a local XAMPP (Apache, PHP 8, MySQL) environment, engineering custom plugins, course tracking workflows, trainee assessment modules, and optimized relational queries for law enforcement education.",
    image: "/blog-frontend-performance.svg",
    icon: BookOpen,
    technologies: ["PHP 8", "MySQL", "Apache (XAMPP)", "Moodle LMS", "Plugin Architecture", "Relational Schemas"],
    architectureLayers: [
      {
        layer: "Moodle Plugin Core",
        stack: "PHP 8 & Moodle Hook Architecture",
        description: "Custom plugin development extending Moodle's core event-driven hook system for law enforcement curriculum progression.",
      },
      {
        layer: "Relational Database Tier",
        stack: "MySQL Relational Schemas",
        description: "Optimized relational table queries, trainee gradebook indices, and attendance record joins for sub-50ms execution.",
      },
      {
        layer: "Local Server Stack",
        stack: "Apache / XAMPP Environment",
        description: "Robust local development and on-premise deployment stack configured for air-gapped security and law enforcement confidentiality.",
      },
    ],
    keyChallengesSolved: [
      "Engineered bespoke course workflows and trainee progress tracking customized for Police Academy tactical training standards",
      "Optimized relational MySQL queries ensuring responsive trainee assessment reporting on local Apache servers",
      "Preserved strict confidentiality and data sovereignty across on-premise law enforcement trainee records",
    ],
    metrics: [
      { label: "Institution", value: "Police Academy" },
      { label: "Platform", value: "Moodle LMS (PHP 8)" },
      { label: "Database", value: "Optimized MySQL" },
      { label: "Environment", value: "Local XAMPP / Apache" },
    ],
    apiEndpoints: [
      "GET /moodle/mod/custom_police_course/view.php",
      "POST /moodle/local/police_eval/submit_evaluation.php",
    ],
    githubUrl: "https://github.com/getuser-shivam",
  },
  {
    id: "iconvert-cloud",
    title: "iConvert Cloud",
    subtitle: "Local-First Bulk File Converter & Browser AI OCR Suite",
    category: "web",
    categoryLabel: "WebAssembly & AI Tools",
    description: "Free high-speed bulk file transformation platform and intelligent browser AI OCR suite. Processes documents, images, audio, video, and tabular datasets locally inside the client browser with WebAssembly and Web Workers for zero-upload privacy.",
    image: "/blog-frontend-performance.svg",
    icon: Globe,
    technologies: ["Next.js", "React", "WebAssembly (WASM)", "Web Workers", "AI OCR", "Tailwind CSS"],
    architectureLayers: [
      {
        layer: "Execution Engine",
        stack: "WebAssembly (WASM) + Web Workers",
        description: "Zero-server file processing. Format encoding and decoding runs in background threads without blocking main UI.",
      },
      {
        layer: "Browser AI OCR",
        stack: "In-Browser Vision / OCR Neural Models",
        description: "Text extraction from scanned documents and images directly in the browser with high accuracy and zero remote transmission.",
      },
      {
        layer: "Responsive Interface",
        stack: "Next.js / React 18 / Tailwind CSS",
        description: "Drag-and-drop batch queue, format selector matrix, real-time conversion progress, and instant multi-file zip packaging.",
      },
    ],
    keyChallengesSolved: [
      "Achieved 100% data privacy by executing all media format transformations locally in browser memory",
      "Prevented browser UI freezing during multi-hundred-megabyte batch operations via Web Worker threading",
      "Implemented client-side AI OCR extracting tabular data and text from multi-page PDFs with high accuracy",
    ],
    metrics: [
      { label: "Live Domain", value: "iconvert.cloud" },
      { label: "Architecture", value: "Local-First WASM" },
      { label: "Data Privacy", value: "100% Zero-Upload" },
      { label: "Supported Types", value: "Docs, Media, OCR" },
    ],
    apiEndpoints: [
      "POST /worker/convert-media",
      "POST /worker/ocr-extract",
      "POST /worker/batch-package",
    ],
    liveUrl: "https://iconvert.cloud",
    githubUrl: "https://github.com/getuser-shivam",
  },
  {
    id: "nepse-ai",
    title: "NEPSE AI",
    subtitle: "AI Trading Terminal & Real-Time Stock Analytics for Nepal Stock Exchange",
    category: "fintech",
    categoryLabel: "AI & Capital Markets",
    description: "Production AI-powered financial trading terminal and portfolio analytics platform for the Nepal Stock Exchange (NEPSE). Features real-time stock technical analysis, automated chart indicators, and market sentiment tracking.",
    image: "/blog-tanstack-dashboard.svg",
    icon: TrendingUp,
    technologies: ["TypeScript", "Next.js", "React", "Financial Analytics", "Tailwind CSS", "REST APIs"],
    architectureLayers: [
      {
        layer: "Market Feed & Analytics",
        stack: "Next.js / Financial Data APIs",
        description: "Real-time stock ticker, market depth order book, floor sheet streaming, and sub-100ms quote processing.",
      },
      {
        layer: "AI & Technical Indicators",
        stack: "Algorithmic Indicators / Sentiment AI",
        description: "Automated RSI, MACD, Bollinger Bands, Moving Averages, and market sentiment aggregation.",
      },
      {
        layer: "Trading Terminal UI",
        stack: "React 18 / TradingView-grade Charts",
        description: "Interactive multi-timeframe charts, custom watchlists, and portfolio profit-and-loss simulations.",
      },
    ],
    keyChallengesSolved: [
      "Streamlined high-frequency market data parsing for Nepal Stock Exchange instruments",
      "Engineered responsive multi-timeframe technical indicator calculations in client browser",
      "Delivered real-time portfolio performance tracking with interactive sector breakdown",
    ],
    metrics: [
      { label: "Live Domain", value: "nepse.online" },
      { label: "Data Latency", value: "<100ms Updates" },
      { label: "Supported Indicators", value: "20+ Technicals" },
      { label: "Stock Market", value: "NEPSE (Nepal)" },
    ],
    apiEndpoints: [
      "GET /api/stocks/live-summary",
      "GET /api/stocks/technicals/{symbol}",
      "GET /api/market/sentiment-score",
    ],
    liveUrl: "https://nepse.online",
    githubUrl: "https://github.com/getuser-shivam/NepseAI",
  },
  {
    id: "iconnect-vpn",
    title: "iConnect VPN & Cryptographic DNS",
    subtitle: "High-Performance WireGuard Tunneling Suite & Zero-Knowledge Resolver",
    category: "mobile",
    categoryLabel: "Security & Cloud Tunneling",
    description: "High-performance privacy network providing encrypted WireGuard tunneling, zero-knowledge cryptographic DNS resolving, and cross-platform clients (Web dashboard, Expo mobile, and native Android Kotlin app hosted on GCP).",
    image: "/blog-distributed-hangfire.svg",
    icon: ShieldCheck,
    technologies: ["TypeScript", "React", "Expo / React Native", "Kotlin (Android)", "WireGuard", "GCP"],
    architectureLayers: [
      {
        layer: "Client Applications",
        stack: "React Native Expo / Kotlin Android",
        description: "Cross-platform mobile and web control clients with biometric lock, kill-switch, and battery-optimized background state.",
      },
      {
        layer: "Tunnel Protocol & DNS",
        stack: "WireGuard Core / Cryptographic DNS",
        description: "Kernel-level WireGuard cryptographic tunneling with zero-knowledge encrypted DNS resolving against tracking.",
      },
      {
        layer: "Cloud Node Infrastructure",
        stack: "Google Cloud Platform (GCP) Compute",
        description: "Distributed high-throughput relay nodes provisioned on Google Cloud Platform with automated health failover.",
      },
    ],
    keyChallengesSolved: [
      "Engineered sub-250ms tunnel handshake and seamless Wi-Fi to mobile network failover",
      "Eliminated DNS leak vectors with zero-knowledge cryptographic resolving",
      "Deployed automated GCP compute cluster orchestration for multi-region relay bandwidth",
    ],
    metrics: [
      { label: "Live Domain", value: "iconnect.website" },
      { label: "Protocol", value: "WireGuard & DNS" },
      { label: "Cloud Backbone", value: "Google Cloud (GCP)" },
      { label: "Clients", value: "Web, Expo, Android" },
    ],
    apiEndpoints: [
      "GET /api/vpn/nodes/status",
      "POST /api/vpn/tunnel/handshake",
      "GET /api/dns/resolve-encrypted",
    ],
    liveUrl: "https://iconnect.website",
    githubUrl: "https://github.com/getuser-shivam/iConnect_Web",
  },
  {
    id: "nepfinity-enterprise-platform",
    title: "Nepfinity Technologies Platform",
    subtitle: "Enterprise Client Portal & Automated Multi-Service Web Hub",
    category: "web",
    categoryLabel: "Full-Stack Web",
    description: "Enterprise software services hub engineered with Next.js 14 App Router, TypeScript, and responsive Tailwind layouts, featuring real-time quote generation, interactive portfolio exhibits, and CRM lead capture.",
    image: "/blog-api-optimization.svg",
    icon: Globe,
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    architectureLayers: [
      {
        layer: "Client Application",
        stack: "Next.js 14 / React 18",
        description: "Server-side rendering (SSR) paired with optimized client components, Framer Motion transitions, and accessible UI controls.",
      },
      {
        layer: "API Services",
        stack: "Next.js Edge Handlers & Node.js",
        description: "RESTful route handlers with Zod schema validation, CORS controls, and rate-limited contact dispatches.",
      },
      {
        layer: "Persistence & CRM",
        stack: "PostgreSQL & Prisma / Drizzle",
        description: "Relational client inquiry management, lead tracking, and automated email confirmation notifications.",
      },
    ],
    keyChallengesSolved: [
      "Achieved sub-1s First Contentful Paint (FCP) and 98+ Lighthouse scores across mobile and desktop",
      "Built resilient dynamic lead capture pipelines with honeypot spam protection and webhook notifications",
      "Designed fully responsive design system adhering strictly to typography scales and contrast standards",
    ],
    metrics: [
      { label: "Lighthouse Performance", value: "98/100" },
      { label: "Core Web Vitals", value: "0.001 CLS / 0.8s LCP" },
      { label: "Technology Stack", value: "Next.js 14 + Tailwind" },
      { label: "Database", value: "Managed PostgreSQL" },
    ],
    apiEndpoints: [
      "POST /api/leads/submit",
      "GET /api/services/catalog",
      "POST /api/consultation/schedule",
    ],
    blogArticleUrl: "#blog-nepfinity-fullstack-enterprise-architecture",
    blogArticleTitle: "Read Architecture Deep Dive: Nepfinity Next.js 14 Platform",
    githubUrl: "https://github.com/getuser-shivam/nepfinity-enterprise",
  },
  {
    id: "ipo-migration-etl",
    title: "Enterprise IPO & Data Migration ETL",
    subtitle: "High-Throughput Shareholder Ledger Pipeline (Zero Loss)",
    category: "devops",
    categoryLabel: "DevOps & Data",
    description: "Automated ETL migration suite developed with Python and T-SQL to migrate legacy IPO share ledgers from DBF/FoxPro systems into normalized MS SQL Server enterprise schemas.",
    image: "/blog-api-optimization.svg",
    icon: Database,
    technologies: ["Python", "SQL Server", "T-SQL", "ETL", "Azure DevOps"],
    architectureLayers: [
      {
        layer: "Extraction Engine",
        stack: "Python 3.11 / dbfread & pandas",
        description: "High-speed streaming parser extracting raw shareholder registers, allotment tables, and transaction histories.",
      },
      {
        layer: "Transformation & Validation",
        stack: "Data Pipeline Rules",
        description: "Type coercion, BOID format validation, bank branch code standardization, and dividend check digit verification.",
      },
      {
        layer: "Target Database",
        stack: "MS SQL Server / Stored Procedures",
        description: "Bulk insert operations utilizing optimized T-SQL staging tables and transactional reconciliation.",
      },
    ],
    keyChallengesSolved: [
      "Migrated over 100,000 shareholder records with 100% data integrity and zero record loss",
      "Automated deduplication and reconciliation for disparate legacy data sources",
      "Provided an intuitive Python Tkinter desktop GUI for operations staff to inspect ETL anomalies",
    ],
    metrics: [
      { label: "Migrated Shareholder Rows", value: "100,000+ Records" },
      { label: "Data Integrity Rate", value: "100.00% Zero Loss" },
      { label: "Execution Speed", value: "4x Faster than Legacy" },
      { label: "Audited Standard", value: "Capital Market Compliance" },
    ],
    apiEndpoints: [
      "CLI: python etl_runner.py --source ipo_ledger.dbf --target mssql",
      "EXEC sp_ReconcileShareholderAllotment @BatchId = 2026",
    ],
    blogArticleUrl: "#blog-python-etl-shareholder-data-migration-sql-server",
    blogArticleTitle: "Read Architecture Deep Dive: High-Volume IPO Data Migration",
    githubUrl: "https://github.com/getuser-shivam/ipo-migration-etl",
  },
  {
    id: "hangfire-distributed-workers",
    title: "Distributed Task Orchestration Cluster",
    subtitle: "Resilient Background Job Engine (.NET 8 & Three-tier Architecture)",
    category: "dotnet",
    categoryLabel: ".NET Core",
    description: "High-reliability distributed background task execution pipeline handling daily financial reconciliation, automated email dispatch, and retry policies across multi-instance clusters.",
    image: "/blog-distributed-hangfire.svg",
    icon: Cpu,
    technologies: [".NET Core", "C#", "Hangfire", "Three-tier Architecture", "PostgreSQL", "Docker"],
    architectureLayers: [
      {
        layer: "Job Scheduling Layer",
        stack: "Hangfire.AspNetCore / CRON",
        description: "Declarative recurring jobs, delayed workflows, and fire-and-forget task queues.",
      },
      {
        layer: "Distributed Storage & Lock",
        stack: "Three-tier Architecture & PostgreSQL Storage",
        description: "Distributed locks guaranteeing that scheduled financial calculations run exactly once across container replicas.",
      },
      {
        layer: "Telemetry & Dashboard",
        stack: "Hangfire Dashboard + Serilog",
        description: "Real-time queue monitoring, latency metrics, and automated alert webhooks on failed retries.",
      },
    ],
    keyChallengesSolved: [
      "Eliminated race conditions during simultaneous nightly NAV recalculations using Three-tier Architecture distributed locks",
      "Configured exponential backoff retry policies for external payment verification polling",
      "Containerized worker agents with Docker for effortless multi-instance horizontal scaling",
    ],
    metrics: [
      { label: "Task Execution Reliability", value: "99.99% Uptime" },
      { label: "Concurrency Control", value: "Three-tier Architecture RedLock" },
      { label: "Recovery Mode", value: "Auto Self-Healing" },
      { label: "Engine Target", value: "ASP.NET Core 8" },
    ],
    apiEndpoints: [
      "POST /api/jobs/trigger/nightly-nav",
      "GET /hangfire (Secured Dashboard)",
      "GET /api/jobs/health/worker-status",
    ],
    blogArticleUrl: "#blog-distributed-hangfire-three-tier-task-orchestration-dotnet",
    blogArticleTitle: "Read Architecture Deep Dive: Distributed Task Orchestration",
    githubUrl: "https://github.com/getuser-shivam/hangfire-task-engine",
  },
  {
    id: "vpn-mobile-cloud",
    title: "VPN Mobile App & Cloud Rails",
    subtitle: "High-Security Android VPN with GCP Infrastructure",
    category: "mobile",
    categoryLabel: "Mobile & Security",
    description: "Android secure tunneling application built with native Kotlin, OpenVPN core protocols, and automated Google Cloud Platform infrastructure orchestration for high-bandwidth relay nodes.",
    image: "/blog-distributed-hangfire.svg",
    icon: Smartphone,
    technologies: ["Kotlin", "Android", "GCP", "OpenVPN", "Terraform", "Security"],
    architectureLayers: [
      {
        layer: "Client Application",
        stack: "Kotlin / Jetpack Architecture",
        description: "MVVM pattern, Coroutines for async networking, Android VpnService interface bridge.",
      },
      {
        layer: "Protocol Tunneling",
        stack: "OpenVPN Core Engine",
        description: "AES-256-GCM data encryption, dynamic certificate handling, automated tunnel reconnects on network transitions.",
      },
      {
        layer: "Cloud Node Cluster",
        stack: "Google Cloud Platform (GCP)",
        description: "Multi-region Compute Engine relay instances provisioned with automated Terraform configurations.",
      },
    ],
    keyChallengesSolved: [
      "Seamless reconnect state machine maintaining tunnel integrity across Wi-Fi and 4G/5G handoffs",
      "Lowest-latency routing engine dynamically evaluating ping and bandwidth across global GCP nodes",
      "Strict zero-logging architecture verified with local cryptographic credential isolation",
    ],
    metrics: [
      { label: "Encryption Grade", value: "AES-256-GCM" },
      { label: "Tunnel Reconnect", value: "<250ms Instant Sync" },
      { label: "Cloud Backbone", value: "Google Cloud (GCP)" },
      { label: "Language Target", value: "Native Kotlin 1.9" },
    ],
    apiEndpoints: [
      "GET /api/nodes/health",
      "POST /api/tunnel/handshake",
      "GET /api/nodes/latency-matrix",
    ],
    blogArticleUrl: "#blog-distributed-hangfire-three-tier-task-orchestration-dotnet",
    blogArticleTitle: "Read Architecture Deep Dive: Distributed Cloud Tasks",
    githubUrl: "https://github.com/getuser-shivam/vpn-mobile-android",
  },
  {
    id: "auto-prompt-gui",
    title: "Auto-Prompt Workflow GUI",
    subtitle: "Autonomous AI Coding & Prompt Chaining Orchestration Suite",
    category: "devops",
    categoryLabel: "DevOps & AI Automation",
    description: "Open-source Python desktop automation suite for prompt chaining across AI coding editors (Windsurf, Antigravity, VS Code, Cursor). Features non-blocking floating HUD (StepOverlay), Windows UI Automation (UIA), Playwright browser management, and automated Git repository/PR operations.",
    image: "/blog-frontend-performance.svg",
    icon: Bot,
    technologies: ["Python 3.8+", "Tkinter GUI", "Playwright", "Windows UIA", "PowerShell", "Prompt Chaining", "Git Automation", "Windsurf / Antigravity"],
    architectureLayers: [
      {
        layer: "Workflow Pipeline Engine",
        stack: "Python 3.8+ / workflow_engine.py",
        description: "Sequential prompt execution engine with step dependency graphs, variable interpolation, execution state persistence, and automatic failure retries.",
      },
      {
        layer: "Editor Bridge & UIA Automation",
        stack: "Windows UIA / PowerShell / editor_bridge.py",
        description: "Direct process and window handle interception for Windsurf, Antigravity, and Cursor via native UI automation and detect_prompt.ps1 scripts.",
      },
      {
        layer: "Draggable Floating HUD",
        stack: "Tkinter TopLevel / StepOverlay",
        description: "Always-on-top transparent status window displaying live step progress, visual status badges, and non-blocking cancel/stop callbacks.",
      },
      {
        layer: "Browser & GitHub Automation",
        stack: "Playwright / github_automation.py",
        description: "Automated headless/headed browser sessions, static code complexity scoring, automated test execution, and Git PR/issue management.",
      },
    ],
    keyChallengesSolved: [
      "Eliminated manual prompt copy-pasting into AI IDEs with zero-toil automated prompt chaining",
      "Engineered non-blocking background threading ensuring the Tkinter GUI and floating HUD stay 100% responsive",
      "Implemented resilient model fallback (GLM-4 / Simulation mode) preventing workflow crashes during API outages",
      "Created cross-editor support covering Windsurf, Antigravity, VS Code, and Cursor via Windows UIA",
    ],
    metrics: [
      { label: "Execution Style", value: "100% Hands-Free" },
      { label: "AI Editors Supported", value: "5+ Major IDEs" },
      { label: "HUD Latency", value: "<10ms Real-Time" },
      { label: "Repository Status", value: "Open Source on GitHub" },
    ],
    apiEndpoints: [
      "python auto_prompt_gui.py --workflow dev_pipeline.json",
      "python mycircle_automation.py --action all --model simulation",
      "python -m workflow_engine --step run_tests --bridge windsurf",
      "powershell -File detect_prompt.ps1 -Target 'Antigravity'",
    ],
    blogArticleUrl: "#blog-python-prompt-chaining-desktop-gui-automation",
    blogArticleTitle: "Read Architecture Deep Dive: Autonomous Prompt Chaining GUI",
    githubUrl: "https://github.com/getuser-shivam/auto_prompt_gui",
  },
  {
    id: "muffins-manager",
    title: "Muffins Manager",
    subtitle: "Enterprise DevOps & IIS Release Desktop Suite (Python & Tkinter)",
    category: "devops",
    categoryLabel: "DevOps & Infrastructure",
    description: "Internal desktop DevOps tool built for PCS Capital to eliminate deployment friction across OPENEND and MUFFINS CAPMAN financial systems. Provides automated MSBuild / Next.js pipelines, multi-environment config switching, one-click IIS virtual directory deployment, 25+ admin scripts, and point-in-time SQL rollback.",
    image: "/blog-api-optimization.svg",
    icon: Terminal,
    technologies: ["Python 3.6+", "Tkinter GUI", "IIS Administration", "ConfigParser", "Subprocess", "T-SQL", "Azure Pipelines", "Zero Deps"],
    architectureLayers: [
      {
        layer: "Config & Environment Manager",
        stack: "Python Standard Library / configparser",
        description: "Zero external dependencies. Hot-swaps connection strings, appsettings, and web.config templates between dev, staging, and production environments.",
      },
      {
        layer: "Build & Release Orchestrator",
        stack: "MSBuild / Next.js Build / subprocess",
        description: "Executes .NET clean builds, packages release artifacts, runs linter checks, and stages binaries into versioned deployment directories.",
      },
      {
        layer: "IIS & Server Administration",
        stack: "Windows PowerShell / appcmd / IIS APIs",
        description: "Automates IIS virtual directory switching, application pool recycling, permission ACL checks, and port binding verifications.",
      },
      {
        layer: "Automated Rollback & DB Engine",
        stack: "T-SQL / pyodbc / Snapshot Restore",
        description: "Creates pre-flight database snapshots and restores previous IIS virtual directory state within 30 seconds if health checks fail.",
      },
    ],
    keyChallengesSolved: [
      "Reduced manual deployment window from 45 minutes to a single-click 2-minute automated release",
      "Eliminated human configuration drift across staging and production IIS servers with automated template injection",
      "Guaranteed zero-downtime rollbacks restoring previous IIS virtual directories and database state on anomaly detection",
      "Enforced ISO 9001:2015 auditability with timestamped release logs, environment change records, and verification checklists",
    ],
    metrics: [
      { label: "Production Deployments", value: "100+ Enterprise Releases" },
      { label: "Deployment Time", value: "2 Mins (Down from 45m)" },
      { label: "Rollback Recovery", value: "<30s Automated" },
      { label: "Engineering Standard", value: "ISO 9001:2015 Compliant" },
    ],
    apiEndpoints: [
      "python muffins_manager.py --env prod --action deploy --target iis",
      "python muffins_manager.py --action test_health --endpoint /api/health",
      "python muffins_manager.py --action rollback --snapshot latest",
      "python muffins_manager.py --action db_sync --batch 2026",
    ],
    blogArticleUrl: "#blog-enterprise-iis-devops-python-desktop-automation",
    blogArticleTitle: "Read Architecture Deep Dive: Enterprise IIS Release Automation",
    githubUrl: "https://github.com/getuser-shivam",
  },
];

const FALLBACK_REPOS: GithubRepo[] = [
  {
    id: 101,
    name: "capital-market-system",
    description: "Mutual fund software with Unit Purchase, SIP & DRIP functionality in React and .NET.",
    html_url: "https://github.com/getuser-shivam/capital-market-system",
    stargazers_count: 14,
    forks_count: 3,
    language: "TypeScript",
    updated_at: new Date().toISOString(),
    default_branch: "main",
    topics: ["react", "dotnet", "mutual-fund", "finance"],
    fork: false,
  },
  {
    id: 102,
    name: "vpn-mobile-android",
    description: "Android VPN application built with Kotlin and OpenVPN integration, hosted on GCP.",
    html_url: "https://github.com/getuser-shivam/vpn-mobile-android",
    stargazers_count: 9,
    forks_count: 2,
    language: "Kotlin",
    updated_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    default_branch: "main",
    topics: ["kotlin", "android", "gcp", "openvpn"],
    fork: false,
  },
  {
    id: 103,
    name: "payment-integrations-nepal",
    description: "A comprehensive gateway library for Khalti, Esewa, and Connect IPS payment solutions.",
    html_url: "https://github.com/getuser-shivam/payment-integrations-nepal",
    stargazers_count: 18,
    forks_count: 5,
    language: "TypeScript",
    updated_at: new Date(Date.now() - 86400000 * 4).toISOString(),
    default_branch: "main",
    topics: ["payment", "khalti", "esewa", "nepal"],
    fork: false,
  },
  {
    id: 104,
    name: "developer-brand-portfolio",
    description: "Sleek, futuristic, full-stack personal developer portfolio with dynamic content customization.",
    html_url: "https://github.com/getuser-shivam/developer-brand-portfolio",
    stargazers_count: 7,
    forks_count: 1,
    language: "TypeScript",
    updated_at: new Date(Date.now() - 86400000 * 7).toISOString(),
    default_branch: "main",
    topics: ["react", "tailwindcss", "vite", "typeorm"],
    fork: false,
  },
  {
    id: 105,
    name: "gcp-infra-automation",
    description: "Terraform configurations and cloud functions for automated infrastructure orchestration on GCP.",
    html_url: "https://github.com/getuser-shivam/gcp-infra-automation",
    stargazers_count: 12,
    forks_count: 2,
    language: "HCL",
    updated_at: new Date(Date.now() - 86400000 * 10).toISOString(),
    default_branch: "main",
    topics: ["terraform", "gcp", "cloud-functions", "devops"],
    fork: false,
  },
  {
    id: 106,
    name: "auth-security-boilerplates",
    description: "Robust security modules and JWT/OAuth2 configurations for full-stack Node.js platforms.",
    html_url: "https://github.com/getuser-shivam/auth-security-boilerplates",
    stargazers_count: 11,
    forks_count: 4,
    language: "TypeScript",
    updated_at: new Date(Date.now() - 86400000 * 15).toISOString(),
    default_branch: "main",
    topics: ["security", "oauth2", "jwt", "nodejs"],
    fork: false,
  },
  {
    id: 107,
    name: "auto_prompt_gui",
    description: "Auto-Prompt Workflow GUI — Chains prompts sequentially and sends them to AI coding editors (Windsurf, Antigravity, Cursor) for hands-free automated development.",
    html_url: "https://github.com/getuser-shivam/auto_prompt_gui",
    stargazers_count: 15,
    forks_count: 4,
    language: "Python",
    updated_at: new Date().toISOString(),
    default_branch: "main",
    topics: ["python", "automation", "gui", "playwright", "prompt-engineering", "windsurf", "antigravity"],
    fork: false,
  },
  {
    id: 108,
    name: "muffins-manager",
    description: "Enterprise Python/Tkinter DevOps tool: multi-environment config switching, automated builds, IIS virtual directory deployments, and automated rollback.",
    html_url: "https://github.com/getuser-shivam",
    stargazers_count: 12,
    forks_count: 2,
    language: "Python",
    updated_at: new Date(Date.now() - 86400000).toISOString(),
    default_branch: "main",
    topics: ["python", "tkinter", "devops", "iis", "deployment-automation", "sql-server"],
    fork: false,
  }
];

export default function Projects() {
  const { toast } = useToast();
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [gitStats, setGitStats] = useState<GithubStats | null>(null);
  const [repoFilter, setRepoFilter] = useState<"all" | "personal" | "csharp" | "python" | "react">("all");
  const [visibleRepoLimit, setVisibleRepoLimit] = useState<number>(9);
  const [isLoadingRepos, setIsLoadingRepos] = useState(true);
  const [isRefreshingRepos, setIsRefreshingRepos] = useState(false);
  const [repoError, setRepoError] = useState<string | null>(null);
  const [projectCategory, setProjectCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProject, setSelectedProject] = useState<SpotlightProject | null>(null);
  const [selectedBlueprint, setSelectedBlueprint] = useState<number>(0);
  const [copiedCodeSnippet, setCopiedCodeSnippet] = useState(false);

  const fetchRepos = async (isManual = false) => {
    try {
      if (isManual) setIsRefreshingRepos(true);
      setRepoError(null);
      const endpoint = isManual ? "/api/github/sync" : "/api/github/repos";
      const method = isManual ? "POST" : "GET";
      const response = await fetch(endpoint, {
        method,
        headers: {
          Accept: "application/json",
        },
      });
      if (!response.ok) {
        throw new Error("Failed to load GitHub repositories from API.");
      }
      const data = await response.json();
      if (data.repos && Array.isArray(data.repos)) {
        const mapped: GithubRepo[] = data.repos.map((r: any) => ({
          id: r.id,
          name: r.name,
          fullName: r.fullName,
          owner: r.owner,
          description: r.description,
          html_url: r.htmlUrl,
          stargazers_count: r.stars,
          forks_count: r.forks,
          language: r.language,
          updated_at: r.pushedAt || r.createdAt,
          default_branch: r.defaultBranch,
          topics: r.language ? [r.language.toLowerCase()] : [],
          fork: false,
          isPrivate: r.isPrivate,
          isOrg: r.isOrg
        }));
        setRepos(mapped);
        if (data.stats) {
          setGitStats(data.stats);
        }
      }
      if (isManual) {
        toast({
          title: "GitHub Repositories Synchronized!",
          description: "Live repositories and statistics synchronized via Personal Access Token.",
        });
      }
    } catch (error) {
      console.warn("Unable to fetch fresh GitHub repositories, using fallback data:", error);
      setRepos(FALLBACK_REPOS);
      if (isManual) {
        toast({
          title: "Repositories Loaded (Cached)",
          description: "Displaying cached repository portfolio.",
        });
      }
    } finally {
      setIsLoadingRepos(false);
      setIsRefreshingRepos(false);
    }
  };

  useEffect(() => {
    fetchRepos();
  }, []);

  const filteredRepos = useMemo(() => {
    return repos.filter((r) => {
      if (repoFilter === "personal") return true; // Show all verified repos in 'Open Source' view now
      if (repoFilter === "csharp") {
        const l = (r.language || "").toLowerCase();
        return l.includes("c#") || l.includes("dotnet");
      }
      if (repoFilter === "python") {
        return (r.language || "").toLowerCase().includes("python");
      }
      if (repoFilter === "react") {
        const l = (r.language || "").toLowerCase();
        return l.includes("typescript") || l.includes("javascript");
      }
      return true;
    });
  }, [repos, repoFilter]);

  const filteredSpotlights = useMemo(() => {
    return spotlightProjects.filter((p) => {
      const matchesCategory = projectCategory === "all" || p.category === projectCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [projectCategory, searchQuery]);

  const handleAskAiAboutProject = (project: SpotlightProject) => {
    setSelectedProject(null);
    window.dispatchEvent(
      new CustomEvent("open-ai-chat", {
        detail: {
          prompt: `Can you explain the system architecture and key innovations of Shivam's "${project.title}" (${project.subtitle})?`
        }
      })
    );
  };

  const categories = [
    { id: "all", label: "All Systems", count: spotlightProjects.length },
    { id: "dotnet", label: ".NET & FinTech", count: spotlightProjects.filter(p => p.category === "dotnet").length },
    { id: "payment", label: "Payment Rails", count: spotlightProjects.filter(p => p.category === "payment").length },
    { id: "web", label: "Full-Stack Web", count: spotlightProjects.filter(p => p.category === "web").length },
    { id: "devops", label: "DevOps & Data", count: spotlightProjects.filter(p => p.category === "devops").length },
    { id: "mobile", label: "Mobile & Security", count: spotlightProjects.filter(p => p.category === "mobile").length },
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-10 sm:mb-14"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <div className="text-xs font-semibold tracking-wider text-cyan-400 uppercase mb-3 flex items-center justify-center gap-2">
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span>Architecture &amp; Open Source</span>
          </div>
          <motion.h2 className="text-4xl md:text-5xl font-outfit font-semibold tracking-tight mb-4 text-zinc-100" variants={fadeInUp}>
            Featured Projects & Systems
          </motion.h2>
          <motion.p className="text-base sm:text-lg text-zinc-400 max-w-3xl mx-auto leading-relaxed" variants={fadeInUp}>
            Production capital market engines, multi-rail financial integrations, and scalable cloud applications engineered with Clean Architecture. Click any project to inspect its architectural blueprint.
          </motion.p>
        </motion.div>

        {/* Live Search and Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          {/* Category Filter Tabs */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar w-full sm:w-auto pb-2 sm:pb-0 touch-pan-x" role="tablist" aria-label="Project categories">
            {categories.map((cat) => {
              const isActive = projectCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setProjectCategory(cat.id)}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all border shrink-0 flex items-center gap-1.5 touch-manipulation min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                    isActive
                      ? "bg-white text-zinc-950 border-white font-bold shadow-sm"
                      : "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                    isActive ? "bg-zinc-900/15 text-zinc-950 font-bold" : "bg-zinc-800 text-zinc-400"
                  }`}>
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72 shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tech, title, or stack..."
              aria-label="Search projects by technology, title, or stack"
              className="w-full pl-10 pr-8 py-2.5 bg-zinc-900/60 border border-zinc-800 rounded-xl text-xs text-zinc-200 placeholder-zinc-500 min-h-[44px] focus:outline-none focus:border-cyan-500/50 focus-visible:ring-2 focus-visible:ring-cyan-500 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                aria-label="Clear project search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 p-1 min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Search status if query active */}
        {searchQuery && (
          <div className="flex items-center justify-between text-xs text-zinc-400 mb-6 px-1">
            <span>Showing {filteredSpotlights.length} results for "{searchQuery}"</span>
            <button
              onClick={() => setSearchQuery("")}
              className="text-cyan-400 hover:underline"
            >
              Reset search
            </button>
          </div>
        )}

        {/* Spotlight Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {filteredSpotlights.map((project) => {
            const ProjectIcon = project.icon || Code2;
            return (
              <motion.div
                key={project.id}
                className="gradient-border rounded-3xl overflow-hidden group border border-zinc-800/60 bg-zinc-900/30 flex flex-col justify-between transition-all duration-300 hover:border-cyan-500/40 shadow-sm"
                variants={scaleIn}
                whileHover={{ y: -4 }}
              >
                <div>
                  <div className="h-52 w-full relative overflow-hidden bg-zinc-900">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-75"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent opacity-95"></div>
                    <div className="absolute top-4 right-4 z-10">
                      <Badge className="bg-zinc-950/80 border-zinc-800 text-cyan-400 font-mono text-[10px] uppercase">
                        {project.categoryLabel}
                      </Badge>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <ProjectIcon className="text-5xl text-zinc-300 drop-shadow-2xl opacity-75 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 relative z-10 -mt-10 bg-gradient-to-b from-transparent to-zinc-950">
                    <h3 className="text-xl font-bold tracking-tight mb-1 text-zinc-100 group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-zinc-400 mb-4 line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.technologies.slice(0, 4).map((techName) => {
                        const config = getTechBadgeConfig(techName);
                        const Icon = config.icon || Code2;
                        return (
                          <span
                            key={`${project.title}-${techName}`}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-medium border flex items-center gap-1 shadow-sm transition-all ${config.bgClass} ${config.borderClass} ${config.textClass}`}
                          >
                            <Icon size={12} className={`shrink-0 ${config.iconClass}`} />
                            {config.name}
                          </span>
                        );
                      })}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] bg-zinc-900 text-zinc-400 border border-zinc-800">
                          +{project.technologies.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Actions & Links */}
                <div className="px-6 pb-6 pt-2 border-t border-zinc-800/60 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <Button
                      size="sm"
                      onClick={() => setSelectedProject(project)}
                      className="bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold rounded-xl flex-1 flex items-center justify-center gap-1.5 h-9"
                    >
                      <Info size={14} />
                      <span>Inspect Architecture</span>
                    </Button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
                        title="View GitHub Repository"
                      >
                        <Github size={15} />
                      </a>
                    )}
                  </div>

                  {project.blogArticleUrl && (
                    <a
                      href={project.blogArticleUrl}
                      className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-cyan-300 transition-colors group/link"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span className="truncate">{project.blogArticleTitle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform shrink-0" />
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Project Architecture Inspection Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.2 }}
                className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl relative max-h-[90vh] overflow-y-auto no-scrollbar"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800/60 transition-colors"
                >
                  <X size={18} />
                </button>

                {/* Modal Title */}
                <div className="mb-6 pr-8">
                  <Badge className="bg-cyan-500/10 border-cyan-500/30 text-cyan-300 text-[10px] mb-2 font-mono uppercase">
                    {selectedProject.categoryLabel}
                  </Badge>
                  <h3 className="text-2xl font-bold font-outfit text-white mb-1">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-mono">
                    {selectedProject.subtitle}
                  </p>
                </div>

                {/* Production Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                  {selectedProject.metrics.map((m, idx) => (
                    <div key={idx} className="p-3 rounded-2xl bg-zinc-900/60 border border-zinc-800">
                      <span className="text-[10px] uppercase font-mono text-zinc-500 block mb-0.5">{m.label}</span>
                      <strong className="text-xs sm:text-sm text-cyan-300 font-semibold">{m.value}</strong>
                    </div>
                  ))}
                </div>

                {/* Architecture Layers Breakdown */}
                <div className="mb-6">
                  <h4 className="text-xs uppercase font-mono text-zinc-400 font-semibold mb-3 flex items-center gap-1.5">
                    <Layers size={14} className="text-cyan-400" />
                    Clean Architecture & Layer Breakdown:
                  </h4>
                  <div className="space-y-3">
                    {selectedProject.architectureLayers.map((layer, idx) => (
                      <div key={idx} className="p-3.5 rounded-2xl bg-zinc-900/40 border border-zinc-800/80">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-zinc-200">{layer.layer}</span>
                          <span className="text-[11px] font-mono text-cyan-400">{layer.stack}</span>
                        </div>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          {layer.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Engineering Challenges Solved */}
                <div className="mb-6">
                  <h4 className="text-xs uppercase font-mono text-zinc-400 font-semibold mb-3 flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-emerald-400" />
                    Key Engineering Challenges Solved:
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.keyChallengesSolved.map((chal, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-zinc-300 leading-relaxed">
                        <Check size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                        <span>{chal}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Sample API Endpoints */}
                <div className="mb-6 p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800">
                  <span className="text-[11px] font-mono text-zinc-400 block mb-2 font-semibold">
                    Core API Endpoints Exposed:
                  </span>
                  <div className="space-y-1 font-mono text-xs">
                    {selectedProject.apiEndpoints.map((ep, idx) => (
                      <div key={idx} className="text-cyan-400/90 bg-zinc-950/60 px-2.5 py-1 rounded-lg border border-zinc-800/60">
                        {ep}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Modal Footer Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-zinc-800/80">
                  <Button
                    onClick={() => handleAskAiAboutProject(selectedProject)}
                    className="bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs h-10 px-4 rounded-xl flex items-center justify-center gap-2 flex-1"
                  >
                    <Bot size={15} />
                    <span>Ask Shivam AI About This Architecture</span>
                  </Button>

                  {selectedProject.blogArticleUrl && (
                    <a
                      href={selectedProject.blogArticleUrl}
                      onClick={() => setSelectedProject(null)}
                      className="inline-flex items-center justify-center gap-1.5 text-xs text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-xl px-4 h-10 font-semibold transition-colors"
                    >
                      <BookOpen size={14} />
                      <span>Read Deep Dive</span>
                    </a>
                  )}

                  <Button
                    variant="outline"
                    onClick={() => setSelectedProject(null)}
                    className="border-zinc-800 text-zinc-400 hover:text-white rounded-xl text-xs h-10 px-4"
                  >
                    Close
                  </Button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* GitHub Live Portfolio Section with PAT Authentication */}
        <motion.div
          className="mt-20"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase text-emerald-400 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <Github size={14} className="text-zinc-300" />
                <span>Authenticated via GitHub Personal Access Token (PAT)</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-outfit font-semibold tracking-tight text-zinc-100 flex items-center gap-3 flex-wrap">
                <span>Synchronized Repositories & Case Studies</span>
                {gitStats && (
                  <Badge className="bg-cyan-500/10 border-cyan-500/30 text-cyan-300 font-mono text-xs">
                    {gitStats.totalRepos} Repositories Synced
                  </Badge>
                )}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mt-1 leading-relaxed">
                Live mirror of Shivam's production repositories across enterprise capital market backends (.NET 8), Python automation scrapers, React SPAs, and payment rails.
              </p>
            </div>

            {/* Operational Refresh & External Links */}
            <div className="flex items-center gap-2.5 shrink-0">
              <Button
                size="sm"
                onClick={() => fetchRepos(true)}
                disabled={isRefreshingRepos}
                className="bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white border border-zinc-800 rounded-xl text-xs h-9 px-4 flex items-center gap-2 shadow-sm"
              >
                <RefreshCw size={13} className={isRefreshingRepos ? "animate-spin text-cyan-400" : "text-zinc-400"} />
                <span>{isRefreshingRepos ? "Syncing Repos..." : "Force Sync PAT"}</span>
              </Button>

              <a
                href="https://github.com/getuser-shivam"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 bg-cyan-950/60 hover:bg-cyan-900/60 text-cyan-300 border border-cyan-500/40 rounded-xl text-xs h-9 px-4 font-semibold transition-all shadow-sm"
              >
                <Github size={14} />
                <span>GitHub Profile</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* Telemetry Summary Stats Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-6">
            <div className="p-3 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 text-center">
              <span className="text-[10px] uppercase font-semibold text-zinc-500 block">Total Repos</span>
              <span className="text-base font-bold text-white font-mono">{gitStats?.totalRepos ?? repos.length}</span>
            </div>
            <div className="p-3 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 text-center">
              <span className="text-[10px] uppercase font-semibold text-zinc-500 block">Verified Codebases</span>
              <span className="text-base font-bold text-cyan-300 font-mono">{repos.length}</span>
            </div>
            <div className="p-3 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 text-center">
              <span className="text-[10px] uppercase font-semibold text-zinc-500 block">Open Source</span>
              <span className="text-base font-bold text-emerald-400 font-mono">{gitStats?.personalRepos ?? repos.filter(r => !r.isOrg).length}</span>
            </div>
            <div className="p-3 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 text-center">
              <span className="text-[10px] uppercase font-semibold text-zinc-500 block">C# & .NET</span>
              <span className="text-base font-bold text-purple-300 font-mono">
                {repos.filter(r => (r.language || "").toLowerCase().includes("c#") || (r.language || "").toLowerCase().includes("dotnet")).length}
              </span>
            </div>
            <div className="p-3 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 text-center">
              <span className="text-[10px] uppercase font-semibold text-zinc-500 block">React & TS/JS</span>
              <span className="text-base font-bold text-sky-300 font-mono">
                {repos.filter(r => (r.language || "").toLowerCase().includes("react") || (r.language || "").toLowerCase().includes("typescript") || (r.language || "").toLowerCase().includes("javascript")).length}
              </span>
            </div>
            <div className="p-3 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 text-center">
              <span className="text-[10px] uppercase font-semibold text-zinc-500 block">Python Automation</span>
              <span className="text-base font-bold text-amber-300 font-mono">
                {repos.filter(r => (r.language || "").toLowerCase().includes("python")).length}
              </span>
            </div>
          </div>

          {/* Repo Filter Tabs Bar */}
          <div className="flex items-center gap-1.5 p-1 bg-zinc-900 border border-zinc-800 rounded-2xl mb-6 overflow-x-auto no-scrollbar">
            {[
              { id: "all", label: "All Repositories", count: repos.length },
              { id: "personal", label: "Open Source Projects", count: gitStats?.personalRepos ?? repos.filter(r => !r.isOrg).length },
              { id: "csharp", label: "C# .NET 8", count: repos.filter(r => (r.language || "").toLowerCase().includes("c#") || (r.language || "").toLowerCase().includes("dotnet")).length },
              { id: "python", label: "Python & Scrapers", count: repos.filter(r => (r.language || "").toLowerCase().includes("python")).length },
              { id: "react", label: "React & TypeScript", count: repos.filter(r => (r.language || "").toLowerCase().includes("react") || (r.language || "").toLowerCase().includes("typescript") || (r.language || "").toLowerCase().includes("javascript")).length },
            ].map((f) => {
              const isActive = repoFilter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => {
                    setRepoFilter(f.id as any);
                    setVisibleRepoLimit(9);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                    isActive
                      ? "bg-cyan-500 text-zinc-950 shadow-sm font-bold"
                      : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"
                  }`}
                >
                  <span>{f.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-md font-mono ${
                    isActive ? "bg-zinc-950/20 text-zinc-950 font-bold" : "bg-zinc-800 text-zinc-400"
                  }`}>
                    {f.count}
                  </span>
                </button>
              );
            })}
          </div>

          {repoError && (
            <div className="text-center text-red-400 mb-6 bg-red-500/10 border border-red-500/40 rounded-2xl p-4">
              {repoError}
            </div>
          )}

          {/* Repos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoadingRepos
              ? Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="glass-effect border border-zinc-800/50 rounded-2xl p-6 h-48 animate-pulse bg-zinc-900/50"
                  />
                ))
              : filteredRepos.slice(0, visibleRepoLimit).map((repo) => {
                  const isSajiloMatch =
                    (repo.language || "").match(/python|c#|typescript|javascript/i) ||
                    (repo.name || "").match(/prompt|kyc|capital|payment|cds|mf|hangfire/i);

                  return (
                    <motion.a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      variants={fadeInUp}
                      whileHover={{ translateY: -4 }}
                      className="glass-effect rounded-2xl p-6 flex flex-col gap-4 transition-all hover:bg-zinc-800/30 border border-zinc-800/60 hover:border-cyan-500/40 group relative overflow-hidden shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5 overflow-hidden">
                          <Github className="text-zinc-300 group-hover:text-cyan-400 transition-colors shrink-0" size={20} />
                          <div className="overflow-hidden">
                            <p className="text-zinc-100 font-semibold text-base tracking-tight group-hover:text-cyan-300 transition-colors truncate">
                              {repo.name}
                            </p>
                            <div className="flex items-center gap-1.5 text-[11px] text-zinc-500">
                              <span className="font-mono">{repo.owner || "getuser-shivam"}</span>
                            </div>
                          </div>
                        </div>

                        <ExternalLink className="text-zinc-600 group-hover:text-cyan-400 transition-colors shrink-0 mt-1" size={16} />
                      </div>

                      {/* Sajilo Life Match Badge */}
                      {isSajiloMatch && (
                        <div className="flex items-center gap-1.5">
                          <Badge className="bg-amber-500/15 border-amber-500/30 text-amber-300 text-[10px] px-2 py-0.5">
                            <Sparkles size={10} className="mr-1 inline" /> Sajilo Life Tech Stack
                          </Badge>
                        </div>
                      )}

                      <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed">
                        {repo.description || "Production system repository synchronized via GitHub PAT."}
                      </p>

                      <div className="flex flex-wrap gap-1.5 text-xs text-zinc-400 mt-auto pt-2">
                        {repo.language && (() => {
                          const config = getTechBadgeConfig(repo.language);
                          const Icon = config.icon || Code2;
                          return (
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border flex items-center gap-1 ${config.bgClass} ${config.borderClass} ${config.textClass}`}
                            >
                              <Icon size={11} className={`shrink-0 ${config.iconClass}`} />
                              {repo.language}
                            </span>
                          );
                        })()}

                        {repo.default_branch && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono">
                            {repo.default_branch}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-xs text-zinc-500 pt-3 border-t border-zinc-800/60 font-mono">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1 hover:text-zinc-300 transition-colors">
                            <Star size={13} /> {repo.stargazers_count || 0}
                          </span>
                          <span className="flex items-center gap-1 hover:text-zinc-300 transition-colors">
                            <GitFork size={13} /> {repo.forks_count || 0}
                          </span>
                        </div>
                        <span className="text-[11px] text-zinc-500">
                          {repo.updated_at ? new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(repo.updated_at)) : "Active"}
                        </span>
                      </div>
                    </motion.a>
                  );
                })}
          </div>

          {/* Pagination & Load More Controls */}
          {filteredRepos.length > 9 && (
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              {visibleRepoLimit < filteredRepos.length ? (
                <>
                  <Button
                    onClick={() => setVisibleRepoLimit((prev) => Math.min(prev + 9, filteredRepos.length))}
                    className="bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 text-xs px-5 py-2 rounded-xl"
                  >
                    <span>Load More Repositories ({visibleRepoLimit} of {filteredRepos.length})</span>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setVisibleRepoLimit(filteredRepos.length)}
                    className="border-zinc-800 hover:bg-zinc-800 text-zinc-400 text-xs px-5 py-2 rounded-xl"
                  >
                    <span>Show All ({filteredRepos.length}) Repos</span>
                  </Button>
                </>
              ) : (
                <Button
                  variant="outline"
                  onClick={() => setVisibleRepoLimit(9)}
                  className="border-zinc-800 hover:bg-zinc-800 text-zinc-400 text-xs px-5 py-2 rounded-xl"
                >
                  <span>Show Fewer (Collapse to 9)</span>
                </Button>
              )}
            </div>
          )}
        </motion.div>

        {/* Interactive Architecture & Blueprint Sandbox */}
        <motion.div
          className="mt-20 pt-16 border-t border-zinc-800/80"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
              <Workflow className="w-3.5 h-3.5" />
              <span>Interactive Architecture Blueprint Explorer</span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-outfit font-semibold tracking-tight text-white mb-3">
              Production Architecture & Systems Blueprints
            </h3>
            <p className="text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Explore concrete engineering blueprints designed by Shivam. Select an architectural archetype to inspect its sequence flow, concurrency safeguards, and production C#/.NET implementation.
            </p>
          </div>

          {/* Blueprint Selector Tabs */}
          <div className="flex items-center justify-center gap-2 mb-8 overflow-x-auto no-scrollbar pb-2">
            {[
              { id: 0, title: "Clean Architecture & CQRS", tag: ".NET 8 / MediatR" },
              { id: 1, title: "FinTech Multi-Rail Idempotency", tag: "Security & Zero Loss" },
              { id: 2, title: "Sub-50ms Ledger Queries", tag: "Dapper / SQL Server" },
              { id: 3, title: "Distributed Job Cluster", tag: "Hangfire / Three-tier Architecture" },
            ].map((bp) => {
              const isSelected = selectedBlueprint === bp.id;
              return (
                <button
                  key={bp.id}
                  onClick={() => setSelectedBlueprint(bp.id)}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-semibold transition-all border shrink-0 flex flex-col items-start gap-0.5 text-left ${
                    isSelected
                      ? "bg-cyan-500/15 border-cyan-500/50 text-cyan-200 shadow-md shadow-cyan-500/10"
                      : "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"
                  }`}
                >
                  <span className="font-medium">{bp.title}</span>
                  <span className={`text-[10px] font-mono ${isSelected ? "text-cyan-400" : "text-zinc-500"}`}>
                    {bp.tag}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Blueprint Display */}
          <div className="bg-zinc-950 border border-zinc-800/80 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            {selectedBlueprint === 0 && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80">
                  <div>
                    <Badge className="bg-cyan-500/10 border-cyan-500/30 text-cyan-300 font-mono text-[10px] uppercase mb-2">
                      Clean Architecture Pattern
                    </Badge>
                    <h4 className="text-xl sm:text-2xl font-bold font-outfit text-white">
                      MediatR CQRS Pipeline with Domain Isolation
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                      Strict domain isolation ensuring capital market business rules remain decoupled from frameworks, ORMs, and transport layers.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      onClick={() => {
                        const code = `public class AllocateUnitsCommandHandler : IRequestHandler<AllocateUnitsCommand, Result<UnitAllocationDto>>\n{\n    private readonly IInvestmentRepository _repository;\n    private readonly IUnitOfWork _unitOfWork;\n\n    public async Task<Result<UnitAllocationDto>> Handle(AllocateUnitsCommand request, CancellationToken ct)\n    {\n        var portfolio = await _repository.GetByIdAsync(request.PortfolioId, ct);\n        var allocationResult = portfolio.AllocateUnits(request.ApplicantBoid, request.Amount, request.NavRate);\n        if (allocationResult.IsFailure) return Result.Failure<UnitAllocationDto>(allocationResult.Error);\n\n        await _unitOfWork.SaveChangesAsync(ct);\n        return Result.Success(new UnitAllocationDto(allocationResult.Value));\n    }\n}`;
                        navigator.clipboard.writeText(code);
                        setCopiedCodeSnippet(true);
                        toast({ title: "Code Copied to Clipboard!", description: "MediatR CQRS command handler snippet copied." });
                        setTimeout(() => setCopiedCodeSnippet(false), 2000);
                      }}
                      className="bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-700/60 rounded-xl text-xs h-9 px-3.5 flex items-center gap-1.5"
                    >
                      {copiedCodeSnippet ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                      <span>{copiedCodeSnippet ? "Copied" : "Copy C# Snippet"}</span>
                    </Button>
                  </div>
                </div>

                {/* Pipeline Flow Steps */}
                <div>
                  <h5 className="text-xs uppercase font-mono text-zinc-400 font-semibold mb-3 flex items-center gap-1.5">
                    <Workflow size={14} className="text-cyan-400" />
                    Transaction Execution Sequence Flow:
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { step: "01", title: "API Gateway", desc: "JWT verification & rate limiting", stack: "ASP.NET Core Web API" },
                      { step: "02", title: "Validation Pipe", desc: "FluentValidation pre-execution checks", stack: "MediatR IPipelineBehavior" },
                      { step: "03", title: "Domain Model", desc: "Pure C# business logic invariants", stack: "DDD Aggregate Roots" },
                      { step: "04", title: "Persistence", desc: "ACID commit & event dispatch", stack: "EF Core + Dapper Hybrid" },
                    ].map((step, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 relative group hover:border-cyan-500/40 transition-colors">
                        <span className="text-[10px] font-mono text-cyan-400 font-bold block mb-1">STEP {step.step}</span>
                        <h6 className="text-sm font-semibold text-zinc-200 mb-1">{step.title}</h6>
                        <p className="text-xs text-zinc-400 mb-2 leading-relaxed">{step.desc}</p>
                        <span className="text-[10px] font-mono text-zinc-500 block">{step.stack}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Code Preview Box */}
                <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800 font-mono text-xs">
                  <div className="flex items-center justify-between text-[11px] text-zinc-500 mb-2 pb-2 border-b border-zinc-800">
                    <span>AllocateUnitsCommandHandler.cs (C# 12 / .NET 8)</span>
                    <span className="text-emerald-400">Strict ACID & ISO 9001:2015</span>
                  </div>
                  <pre className="text-zinc-300 overflow-x-auto leading-relaxed text-[11px] no-scrollbar">
{`public class AllocateUnitsCommandHandler : IRequestHandler<AllocateUnitsCommand, Result<UnitAllocationDto>>
{
    private readonly IInvestmentRepository _repository;
    private readonly IUnitOfWork _unitOfWork;

    public async Task<Result<UnitAllocationDto>> Handle(AllocateUnitsCommand request, CancellationToken ct)
    {
        var portfolio = await _repository.GetByIdAsync(request.PortfolioId, ct);
        var allocationResult = portfolio.AllocateUnits(request.ApplicantBoid, request.Amount, request.NavRate);
        if (allocationResult.IsFailure) return Result.Failure<UnitAllocationDto>(allocationResult.Error);

        await _unitOfWork.SaveChangesAsync(ct);
        return Result.Success(new UnitAllocationDto(allocationResult.Value));
    }
}`}
                  </pre>
                </div>
              </div>
            )}

            {selectedBlueprint === 1 && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80">
                  <div>
                    <Badge className="bg-emerald-500/10 border-emerald-500/30 text-emerald-300 font-mono text-[10px] uppercase mb-2">
                      Zero Double-Charge Guarantee
                    </Badge>
                    <h4 className="text-xl sm:text-2xl font-bold font-outfit text-white">
                      FinTech Multi-Rail Idempotency & Webhook Reconciliation
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                      Architected for ConnectIPS, Khalti, and eSewa with SHA-256 HMAC signature validation and distributed Three-tier Architecture RedLock constraints.
                    </p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => {
                      const code = `[HttpPost("webhooks/connectips")]\npublic async Task<IActionResult> HandleConnectIpsWebhook([FromBody] PaymentCallbackDto payload)\n{\n    if (!_securityService.VerifyHmacSha256(payload.Signature, payload.RawData))\n        return Unauthorized("Invalid webhook cryptographic signature");\n\n    var lockKey = $"lock:payment:{payload.TransactionId}";\n    await using (var redLock = await _lockProvider.AcquireLockAsync(lockKey, TimeSpan.FromSeconds(30)))\n    {\n        if (!redLock.IsAcquired) return Conflict("Concurrent transaction settlement in progress");\n        return Ok(await _paymentService.SettleTransactionAsync(payload.TransactionId));\n    }\n}`;
                      navigator.clipboard.writeText(code);
                      setCopiedCodeSnippet(true);
                      toast({ title: "Code Copied to Clipboard!", description: "Idempotency webhook handler copied." });
                      setTimeout(() => setCopiedCodeSnippet(false), 2000);
                    }}
                    className="bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-700/60 rounded-xl text-xs h-9 px-3.5 flex items-center gap-1.5"
                  >
                    {copiedCodeSnippet ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                    <span>{copiedCodeSnippet ? "Copied" : "Copy Webhook Snippet"}</span>
                  </Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
                    <span className="text-[10px] font-mono text-emerald-400 font-bold block mb-1">PROTECTION 01</span>
                    <h6 className="text-sm font-semibold text-zinc-200 mb-1">HMAC SHA-256 Digest</h6>
                    <p className="text-xs text-zinc-400 leading-relaxed">Hardware PFX certificates & asymmetric hashing ensure payload authenticity.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
                    <span className="text-[10px] font-mono text-emerald-400 font-bold block mb-1">PROTECTION 02</span>
                    <h6 className="text-sm font-semibold text-zinc-200 mb-1">Three-tier Architecture RedLock Mutex</h6>
                    <p className="text-xs text-zinc-400 leading-relaxed">Locks transaction ID for 30s across all API pods to prevent double-charging.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
                    <span className="text-[10px] font-mono text-emerald-400 font-bold block mb-1">PROTECTION 03</span>
                    <h6 className="text-sm font-semibold text-zinc-200 mb-1">Hangfire Reconciler</h6>
                    <p className="text-xs text-zinc-400 leading-relaxed">Background worker polls pending transactions every 15s to recover dropped drops.</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800 font-mono text-xs">
                  <div className="flex items-center justify-between text-[11px] text-zinc-500 mb-2 pb-2 border-b border-zinc-800">
                    <span>ConnectIpsWebhookHandler.cs (.NET Core 8)</span>
                    <span className="text-emerald-400">100% Zero Double-Charge Verified</span>
                  </div>
                  <pre className="text-zinc-300 overflow-x-auto leading-relaxed text-[11px] no-scrollbar">
{`[HttpPost("webhooks/connectips")]
public async Task<IActionResult> HandleConnectIpsWebhook([FromBody] PaymentCallbackDto payload)
{
    if (!_securityService.VerifyHmacSha256(payload.Signature, payload.RawData))
        return Unauthorized("Invalid webhook cryptographic signature");

    var lockKey = $"lock:payment:{payload.TransactionId}";
    await using (var redLock = await _lockProvider.AcquireLockAsync(lockKey, TimeSpan.FromSeconds(30)))
    {
        if (!redLock.IsAcquired) return Conflict("Concurrent transaction settlement in progress");
        return Ok(await _paymentService.SettleTransactionAsync(payload.TransactionId));
    }
}`}
                  </pre>
                </div>
              </div>
            )}

            {selectedBlueprint === 2 && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80">
                  <div>
                    <Badge className="bg-purple-500/10 border-purple-500/30 text-purple-300 font-mono text-[10px] uppercase mb-2">
                      Sub-50ms Dapper Execution
                    </Badge>
                    <h4 className="text-xl sm:text-2xl font-bold font-outfit text-white">
                      High-Throughput Ledger Queries (Dapper + SQL Server)
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                      Direct SQL micro-ORM queries bypassing ORM change-tracking overhead for 100K+ daily mutual fund ledger rows.
                    </p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => {
                      const code = `public async Task<IReadOnlyList<DailyNavRecord>> GetDailyNavLedgerAsync(int schemeId, DateTime tradeDate, CancellationToken ct)\n{\n    const string sql = @"\n        SELECT n.NavId, n.SchemeId, n.CalculatedNav, n.NetAssets, n.TradeDate,\n               p.PortfolioId, p.SchemeCode, p.SchemeName\n        FROM NavLedger n WITH (NOLOCK)\n        INNER JOIN Portfolios p ON n.SchemeId = p.SchemeId\n        WHERE n.SchemeId = @SchemeId AND n.TradeDate = @TradeDate;";\n\n    using var connection = _dbConnectionFactory.CreateReadOnlyConnection();\n    return (await connection.QueryAsync<DailyNavRecord, PortfolioSummary, DailyNavRecord>(\n        sql, (nav, portfolio) => { nav.Portfolio = portfolio; return nav; },\n        new { SchemeId = schemeId, TradeDate = tradeDate },\n        splitOn: "PortfolioId")).AsList();\n}`;
                      navigator.clipboard.writeText(code);
                      setCopiedCodeSnippet(true);
                      toast({ title: "Code Copied to Clipboard!", description: "Dapper high-speed query snippet copied." });
                      setTimeout(() => setCopiedCodeSnippet(false), 2000);
                    }}
                    className="bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-700/60 rounded-xl text-xs h-9 px-3.5 flex items-center gap-1.5"
                  >
                    {copiedCodeSnippet ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                    <span>{copiedCodeSnippet ? "Copied" : "Copy Dapper Snippet"}</span>
                  </Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
                    <span className="text-[10px] font-mono text-purple-400 font-bold block mb-1">BENCHMARK</span>
                    <h6 className="text-sm font-semibold text-zinc-200 mb-1">&lt; 45ms Latency</h6>
                    <p className="text-xs text-zinc-400 leading-relaxed">Direct SQL execution eliminating EF Core entity tracker and state allocation.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
                    <span className="text-[10px] font-mono text-purple-400 font-bold block mb-1">CONCURRENCY</span>
                    <h6 className="text-sm font-semibold text-zinc-200 mb-1">Read-Only Replica Pool</h6>
                    <p className="text-xs text-zinc-400 leading-relaxed">Separate read connection strings routing investor analytics away from master DB.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
                    <span className="text-[10px] font-mono text-purple-400 font-bold block mb-1">INDEXING</span>
                    <h6 className="text-sm font-semibold text-zinc-200 mb-1">Composite Clustered Index</h6>
                    <p className="text-xs text-zinc-400 leading-relaxed">Structured on (SchemeId, TradeDate DESC) for instant index-seek execution.</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800 font-mono text-xs">
                  <div className="flex items-center justify-between text-[11px] text-zinc-500 mb-2 pb-2 border-b border-zinc-800">
                    <span>NavLedgerQueryRepository.cs (Dapper + MS SQL)</span>
                    <span className="text-purple-400">Zero Allocation Read Pipeline</span>
                  </div>
                  <pre className="text-zinc-300 overflow-x-auto leading-relaxed text-[11px] no-scrollbar">
{`public async Task<IReadOnlyList<DailyNavRecord>> GetDailyNavLedgerAsync(int schemeId, DateTime tradeDate, CancellationToken ct)
{
    const string sql = @"
        SELECT n.NavId, n.SchemeId, n.CalculatedNav, n.NetAssets, n.TradeDate,
               p.PortfolioId, p.SchemeCode, p.SchemeName
        FROM NavLedger n WITH (NOLOCK)
        INNER JOIN Portfolios p ON n.SchemeId = p.SchemeId
        WHERE n.SchemeId = @SchemeId AND n.TradeDate = @TradeDate;";

    using var connection = _dbConnectionFactory.CreateReadOnlyConnection();
    return (await connection.QueryAsync<DailyNavRecord, PortfolioSummary, DailyNavRecord>(
        sql, (nav, portfolio) => { nav.Portfolio = portfolio; return nav; },
        new { SchemeId = schemeId, TradeDate = tradeDate },
        splitOn: "PortfolioId")).AsList();
}`}
                  </pre>
                </div>
              </div>
            )}

            {selectedBlueprint === 3 && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80">
                  <div>
                    <Badge className="bg-amber-500/10 border-amber-500/30 text-amber-300 font-mono text-[10px] uppercase mb-2">
                      Cluster Fault-Tolerance
                    </Badge>
                    <h4 className="text-xl sm:text-2xl font-bold font-outfit text-white">
                      Distributed Task Orchestration (Hangfire & Three-tier Architecture)
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                      Fault-tolerant background job clusters executing SIP mandates, dividend payouts, and automated market close NAV syncs.
                    </p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => {
                      const code = `[AutomaticRetry(Attempts = 5, OnAttemptsExceeded = AttemptsExceededAction.Fail)]\n[DisableConcurrentExecution(timeoutInSeconds: 3600)]\npublic async Task ExecuteNightlyNavRecalculationJob(PerformContext context)\n{\n    var jobId = context.BackgroundJob.Id;\n    _logger.LogInformation("Starting Nightly NAV calculation batch for JobId: {JobId}", jobId);\n    var activeSchemes = await _schemeRepository.GetActiveSchemesAsync();\n    foreach (var scheme in activeSchemes)\n    {\n        await _navCalculationService.RecalculateAndPublishAsync(scheme.Id, DateTime.UtcNow.Date);\n    }\n}`;
                      navigator.clipboard.writeText(code);
                      setCopiedCodeSnippet(true);
                      toast({ title: "Code Copied to Clipboard!", description: "Hangfire recurring job snippet copied." });
                      setTimeout(() => setCopiedCodeSnippet(false), 2000);
                    }}
                    className="bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-700/60 rounded-xl text-xs h-9 px-3.5 flex items-center gap-1.5"
                  >
                    {copiedCodeSnippet ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                    <span>{copiedCodeSnippet ? "Copied" : "Copy Job Snippet"}</span>
                  </Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
                    <span className="text-[10px] font-mono text-amber-400 font-bold block mb-1">RESILIENCE</span>
                    <h6 className="text-sm font-semibold text-zinc-200 mb-1">Exponential Backoff</h6>
                    <p className="text-xs text-zinc-400 leading-relaxed">5 retry attempts with progressive delay before triggering dead-letter alerts.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
                    <span className="text-[10px] font-mono text-amber-400 font-bold block mb-1">CONCURRENCY</span>
                    <h6 className="text-sm font-semibold text-zinc-200 mb-1">Cluster Single-Run Lock</h6>
                    <p className="text-xs text-zinc-400 leading-relaxed">Ensures only one worker node runs NAV recalculation across Docker replicas.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
                    <span className="text-[10px] font-mono text-amber-400 font-bold block mb-1">TELEMETRY</span>
                    <h6 className="text-sm font-semibold text-zinc-200 mb-1">Real-time Webhook Alerts</h6>
                    <p className="text-xs text-zinc-400 leading-relaxed">Sends failure diagnostics directly to monitoring channels with full stack traces.</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800 font-mono text-xs">
                  <div className="flex items-center justify-between text-[11px] text-zinc-500 mb-2 pb-2 border-b border-zinc-800">
                    <span>NightlyNavRecalculationJob.cs (Hangfire Core)</span>
                    <span className="text-amber-400">99.99% Execution Reliability</span>
                  </div>
                  <pre className="text-zinc-300 overflow-x-auto leading-relaxed text-[11px] no-scrollbar">
{`[AutomaticRetry(Attempts = 5, OnAttemptsExceeded = AttemptsExceededAction.Fail)]
[DisableConcurrentExecution(timeoutInSeconds: 3600)]
public async Task ExecuteNightlyNavRecalculationJob(PerformContext context)
{
    var jobId = context.BackgroundJob.Id;
    _logger.LogInformation("Starting Nightly NAV calculation batch for JobId: {JobId}", jobId);
    var activeSchemes = await _schemeRepository.GetActiveSchemesAsync();
    foreach (var scheme in activeSchemes)
    {
        await _navCalculationService.RecalculateAndPublishAsync(scheme.Id, DateTime.UtcNow.Date);
    }
}`}
                  </pre>
                </div>
              </div>
            )}

            {/* Bottom Action Footer for Blueprint */}
            <div className="mt-8 pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <ShieldCheck size={16} className="text-emerald-400 shrink-0" />
                <span>Need a customized implementation of this pattern for your engineering team?</span>
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <Button
                  size="sm"
                  onClick={() => {
                    const bpNames = [
                      "Clean Architecture & CQRS Pipeline",
                      "FinTech Multi-Rail Idempotency",
                      "Sub-50ms Ledger Queries",
                      "Distributed Job Orchestration"
                    ];
                    window.dispatchEvent(
                      new CustomEvent("open-ai-chat", {
                        detail: {
                          prompt: `How does Shivam implement ${bpNames[selectedBlueprint]} in production .NET Core applications? Can you break down the code architecture?`
                        }
                      })
                    );
                  }}
                  className="bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs h-9 px-4 flex items-center gap-1.5 flex-1 sm:flex-initial"
                >
                  <Bot size={14} />
                  <span>Discuss With Shivam AI</span>
                </Button>
                <a
                  href={`mailto:getuser.shivam@gmail.com?subject=${encodeURIComponent("Technical Inquiry: System Architecture Consultation")}&body=${encodeURIComponent("Hi Shivam,\n\nI reviewed your architecture blueprints on your portfolio and would like to discuss implementing a similar architecture for our systems.\n\nBest regards,")}`}
                  className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold rounded-xl text-xs h-9 px-4 flex items-center justify-center gap-1.5 flex-1 sm:flex-initial transition-colors"
                >
                  <span>Inquire Architecture</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export interface GithubRepo {
  id: number;
  name: string;
  fullName?: string;
  owner?: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  pushedAt?: string;
  default_branch: string;
  topics: string[];
  fork: boolean;
  isPrivate?: boolean;
  isOrg?: boolean;
}

export interface GithubStats {
  totalRepos: number;
  orgRepos: number;
  personalRepos: number;
  totalStars: number;
  totalForks: number;
  topLanguages: { language: string; count: number }[];
  lastSyncedAt: string;
}
