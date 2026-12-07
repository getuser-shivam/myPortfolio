/**
 * @file about.tsx
 * @description Candidate overview and architectural philosophy section.
 * Highlights Shivam Singh's 4 years of continuous tenure at PCS Capital (ISO 9001:2015),
 * core technical stacks (.NET 8, React, PostgreSQL), and career trajectory metrics.
 */

import { motion } from "framer-motion";
import { SiDotnet, SiPostgresql } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { Database, ShieldCheck, Zap, Server, Award, GitBranch, Cpu, ArrowUpRight } from "lucide-react";
import { fadeInUp, staggerContainer, slideInFromLeft, slideInFromRight } from "@/lib/animations";
import { useCandidateProfile } from "@/hooks";
import { CandidateAvatar } from "../common";

export default function About() {
  const { profile } = useCandidateProfile();

  return (
    <section id="about" className="py-20 relative bg-zinc-950/60 border-b border-zinc-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <div className="text-xs font-semibold tracking-wider text-cyan-400 uppercase mb-3 flex items-center justify-center gap-2">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>Engineering Profile &amp; Tenured Experience</span>
          </div>
          <motion.h2 className="text-4xl md:text-5xl font-outfit font-semibold tracking-tight mb-4 text-zinc-100" variants={fadeInUp}>
            Architectural Focus & Production Impact
          </motion.h2>
          <motion.p className="text-lg text-zinc-400 max-w-3xl mx-auto leading-relaxed" variants={fadeInUp}>
            Full-Stack &amp; FinTech .NET Software Engineer with 3 Years 10 Months of verified full-time engineering experience (~4 years total tenure including internship) engineering high-throughput capital market backends, automated payment rails, and responsive web platforms.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {/* Left Column: Dossier Card & Engineering Philosophy (7 cols) */}
          <motion.div className="lg:col-span-7 space-y-6" variants={slideInFromLeft}>
            {/* Candidate Header Card */}
            <div className="p-6 sm:p-7 rounded-3xl bg-zinc-900/60 border border-zinc-800/80 backdrop-blur-md relative overflow-hidden flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-2xl rounded-full pointer-events-none" />

              <div className="shrink-0">
                <CandidateAvatar
                  src={profile.photoUrl || "/shivam-photo.jpg"}
                  name={profile.name || "Shivam Singh"}
                  size="xl"
                />
              </div>

              <div className="text-center sm:text-left space-y-2 flex-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                  <h3 className="text-xl sm:text-2xl font-bold text-zinc-100 font-outfit">
                    {profile.name || "Shivam Singh"}
                  </h3>
                  <span className="text-emerald-400 font-medium text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                    3 Yrs 10 Mos Full-Time (~4 Yrs Total)
                  </span>
                </div>
                <p className="text-xs font-mono text-cyan-400 font-medium">
                  {profile.title || "Full-Stack & FinTech .NET Software Engineer"}
                </p>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Based in {profile.location || "Kathmandu, Nepal"} • Specializing in Clean Architecture, High-Throughput APIs, CQRS, and Automated Multi-Rail Financial Integrations.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span className="text-zinc-300 font-medium">Professional Computer System (PCS Capital)</span>
                  <span aria-hidden="true" className="text-zinc-600">·</span>
                  <span>ISO 9001:2015 Compliant</span>
                  <span aria-hidden="true" className="text-zinc-600">·</span>
                  <span>Kathmandu, Nepal</span>
                </div>
              </div>
            </div>

            {/* Architecture Card */}
            <div className="gradient-border p-8 rounded-3xl border border-zinc-800/80 bg-zinc-900/40">
              <h3 className="text-xl font-bold font-outfit text-zinc-100 mb-5 flex items-center gap-2">
                <Server className="w-5 h-5 text-cyan-400" />
                <span>Enterprise Architecture & Technical Principles</span>
              </h3>
              <div className="space-y-4 text-zinc-300 text-sm leading-relaxed">
                <div className="p-3.5 rounded-2xl bg-zinc-950/60 border border-zinc-800/80">
                  <p>
                    <strong className="text-zinc-100 font-semibold block mb-1">Clean Architecture & CQRS Separation:</strong>
                    Decoupled domain business rules from external infrastructure using ASP.NET Core 8, MediatR, and Onion Architecture patterns. Ensures testability, zero vendor lock-in, and independent subsystem evolution.
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-zinc-950/60 border border-zinc-800/80">
                  <p>
                    <strong className="text-zinc-100 font-semibold block mb-1">High-Throughput Hybrid Persistence:</strong>
                    Utilizes Entity Framework Core for rich domain aggregates alongside Dapper micro-ORM and optimized T-SQL stored procedures for sub-50ms financial reporting and high-concurrency ledger queries.
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-zinc-950/60 border border-zinc-800/80">
                  <p>
                    <strong className="text-zinc-100 font-semibold block mb-1">Asynchronous Reliability & Reconciliation:</strong>
                    Orchestrates Hangfire background clusters with Three-tier Architecture distributed caching for automated payment verification, idempotent webhook processing, and self-healing job execution.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Stack Badges & Proven Impact Metrics (5 cols) */}
          <motion.div className="lg:col-span-5 space-y-6" variants={slideInFromRight}>
            {/* Core Stack Bento */}
            <div className="gradient-border p-6 sm:p-7 rounded-3xl border border-zinc-800/80 bg-zinc-900/40">
              <h3 className="text-lg font-bold font-outfit text-zinc-100 mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Core Production Technologies</span>
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-zinc-950/60 border border-zinc-800/80 text-center hover:border-cyan-500/30 transition-all">
                  <SiDotnet className="text-2xl text-cyan-400 mb-2 mx-auto" />
                  <p className="font-semibold text-xs text-zinc-200">.NET 8 / ASP.NET</p>
                  <span className="text-[10px] text-zinc-500">C# • Clean Arch • CQRS</span>
                </div>
                <div className="p-4 rounded-2xl bg-zinc-950/60 border border-zinc-800/80 text-center hover:border-cyan-500/30 transition-all">
                  <Database className="text-2xl text-blue-400 mb-2 mx-auto" />
                  <p className="font-semibold text-xs text-zinc-200">MS SQL Server</p>
                  <span className="text-[10px] text-zinc-500">Dapper • Index Tuning</span>
                </div>
                <div className="p-4 rounded-2xl bg-zinc-950/60 border border-zinc-800/80 text-center hover:border-cyan-500/30 transition-all">
                  <FaReact className="text-2xl text-cyan-300 mb-2 mx-auto" />
                  <p className="font-semibold text-xs text-zinc-200">React 18 / Next.js</p>
                  <span className="text-[10px] text-zinc-500">TypeScript • Tailwind</span>
                </div>
                <div className="p-4 rounded-2xl bg-zinc-950/60 border border-zinc-800/80 text-center hover:border-cyan-500/30 transition-all">
                  <SiPostgresql className="text-2xl text-indigo-400 mb-2 mx-auto" />
                  <p className="font-semibold text-xs text-zinc-200">Cloud & Data Rails</p>
                  <span className="text-[10px] text-zinc-500">PostgreSQL • Hangfire</span>
                </div>
              </div>
            </div>

            {/* Quantified Career Metrics (Clean Editorial Layout) */}
            <div className="gradient-border p-6 sm:p-7 rounded-3xl border border-zinc-800/80 bg-zinc-900/40">
              <h3 className="text-lg font-bold font-outfit text-zinc-100 mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 text-cyan-400" />
                <span>Verified Track Record Highlights</span>
              </h3>
              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-zinc-950/60 border border-zinc-800/80">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <strong className="text-zinc-200 font-semibold">3 Years 10 Months Full-Time Verified Tenure</strong>
                    <span className="font-mono text-emerald-400 text-[11px] tabular-nums">2022 – July 2026</span>
                  </div>
                  <p className="text-zinc-400 leading-relaxed">At PCS Capital (~4 yrs total tenure with internship) with formal experience verification &amp; ISO 9001:2015 audit trail.</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-zinc-950/60 border border-zinc-800/80">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <strong className="text-zinc-200 font-semibold">Multi-Rail Payment Hub Engineering</strong>
                    <span className="font-mono text-cyan-400 text-[11px] tabular-nums">3 Gateways</span>
                  </div>
                  <p className="text-zinc-400 leading-relaxed">Secure digital signature API integration for ConnectIPS, Khalti, eSewa, and SajiloPay.</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-zinc-950/60 border border-zinc-800/80">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <strong className="text-zinc-200 font-semibold">100K+ Shareholder Data Migration</strong>
                    <span className="font-mono text-indigo-400 text-[11px] tabular-nums">Zero Loss</span>
                  </div>
                  <p className="text-zinc-400 leading-relaxed">Zero data loss ETL pipeline for legacy IPO ledgers using Python and T-SQL.</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-zinc-950/60 border border-zinc-800/80">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <strong className="text-zinc-200 font-semibold">9 Domain Modules in Production</strong>
                    <span className="font-mono text-amber-400 text-[11px] tabular-nums">9 Subsystems</span>
                  </div>
                  <p className="text-zinc-400 leading-relaxed">Unit purchase, SIP registration, DRIP recalculation, NAV engine, and investor portals.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

