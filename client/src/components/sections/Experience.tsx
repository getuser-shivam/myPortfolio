/**
 * @file experience.tsx
 * @description Enterprise Experience section detailing Shivam Singh's 3 Years 10 Months verified
 * full-time software engineering career (~4 years total career tenure including internship)
 * at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015).
 * Features reference letter verification modal, official certificate copy action,
 * and high-throughput FinTech engineering milestones.
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  ArrowRight,
  ShieldCheck,
  FileCheck,
  Layers,
  Landmark,
  Copy,
  Check,
  ExternalLink,
  Award,
  CheckCircle2,
  X,
  FileText,
  Calendar,
  Building,
  UserCheck,
  Bot
} from "lucide-react";
import { fadeInUp, staggerContainer, slideInFromLeft, slideInFromRight } from "@/lib/animations";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { trackGAEvent } from "@/lib/gtag";

const currentJob = {
  title: "Full-Stack Software Engineer",
  company: "Professional Computer System (P) Ltd.",
  companyTagline: "The Professional Partner for your Business Growth, Since 1988 • ISO 9001:2015 Certified",
  period: "September 2022 – July 2026",
  tenure: "3 Years 10 Months Full-Time Verified (~4 Yrs Total Tenure)",
  location: "Bangalamukhi Marga Chakupat, Lalitpur-11, Nepal",
  certificateRef: "PCS/EXP/2026/012 & HR:2083/84-04",
  issueDate: "28th September 2026",
  signatory: "Mahesh Manandhar (Chief Operating Officer)",
  teamLead: "Dilip K. Raut (Team Lead & Senior Architect)",
  handoverRef: "PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001",
  platforms: "OPENEND & MUFFINS CAPMAN Projects",
  responsibilities: [
    "API & Backend Development: Designed and implemented RESTful API endpoints across 9 domain modules using ASP.NET Core (.NET 8), Three-tier Architecture, and Clean Architecture principles, alongside Hangfire background jobs.",
    "Frontend Engineering: Developed and maintained customer web clients and back-office management applications using Next.js/React, Bootstrap, and Knockout.js for KYC, transactions, and reporting workflows.",
    "DevOps & Automation: Set up Azure Pipelines and Docker containerization. Engineered custom Python automation tools including 'Muffins Manager' (one-click IIS deployments & rollback) and open-source 'Auto-Prompt GUI' (AI prompt chaining orchestrator).",
    "Legacy Systems & Migration: Maintained legacy ADO.NET portals and engineered comprehensive SQL migration scripts and a Python Tkinter tool for massive IPO data synchronization.",
    "Integrations: Developed the Payment-API library (.NET 4.8) for secure regional gateway integrations (eSewa, Khalti, ConnectIPS) and configured structured logging/alerting."
  ],
};

const internships = [
  {
    company: "Professional Computer System (P) Ltd. (PCS Capital)",
    role: "Software Engineering Intern",
    duration: "22 Jan 2022 – August 2022 (~7 Months)",
    location: "Bangalamukhi Marga Chakupat, Lalitpur-11, Nepal",
    ref: "PCS/INT/2026/005 (HR:2083/84-03)",
    issueDate: "28th September 2026",
    signatory: "Mahesh Manandhar (COO) & Dilip K. Raut (Team Lead)",
    description: "Hands-on training and active assistance on the OpenEnd capital market platform, building foundational modules, writing API endpoints, and mastering enterprise Clean Architecture.",
  },
  {
    company: "Frantic InfoTech",
    role: "Software Development Intern",
    duration: "3 Months",
    location: "India",
    ref: "FIT/INT/2021",
    description: "Gained practical experience in full-stack web software practices, frontend layout architectures, and backend database integrations.",
  },
  {
    company: "Codules Technologies",
    role: "Full-Stack Intern",
    duration: "3 Months",
    location: "India",
    ref: "CT/DEV/2021",
    description: "Worked on diverse client web applications, mastering responsive UI development, component state management, and API consumption.",
  },
];

export default function Experience() {
  const { toast } = useToast();
  const [isDossierOpen, setIsDossierOpen] = useState(false);
  const [filterView, setFilterView] = useState<"all" | "fulltime" | "internships">("all");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (text: string, label: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    toast({
      title: `${label} Copied`,
      description: `${text} is now on your clipboard.`,
    });
    trackGAEvent("copy_experience_ref", "engagement", label);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  return (
    <section id="experience" className="py-20 relative bg-zinc-950/60 border-b border-zinc-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <div className="text-xs font-semibold tracking-wider text-emerald-400 uppercase mb-3 flex items-center justify-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Verified Official Employment Records</span>
          </div>
          <motion.h2 className="text-4xl md:text-5xl font-outfit font-semibold tracking-tight mb-4 text-zinc-100" variants={fadeInUp}>
            Software Engineering Experience
          </motion.h2>
          <motion.p className="text-lg text-zinc-400 max-w-3xl mx-auto leading-relaxed" variants={fadeInUp}>
            3 Years 10 Months verified full-time engineering career at PCS Capital (~4 years total tenure including internship), delivering capital market mutual fund software, enterprise .NET Clean Architecture APIs, and reactive web applications.
          </motion.p>

          {/* Interactive Filter Control */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-8" role="tablist" aria-label="Experience tenures">
            <button
              role="tab"
              aria-selected={filterView === "all"}
              onClick={() => setFilterView("all")}
              className={`px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold transition-all touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 ${
                filterView === "all"
                  ? "bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/20 font-bold"
                  : "bg-zinc-900/80 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700"
              }`}
            >
              All Tenures (4 Roles)
            </button>
            <button
              role="tab"
              aria-selected={filterView === "fulltime"}
              onClick={() => setFilterView("fulltime")}
              className={`px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold transition-all touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 ${
                filterView === "fulltime"
                  ? "bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/20 font-bold"
                  : "bg-zinc-900/80 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700"
              }`}
            >
              Full-Time Production (PCS Capital)
            </button>
            <button
              role="tab"
              aria-selected={filterView === "internships"}
              onClick={() => setFilterView("internships")}
              className={`px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold transition-all touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 ${
                filterView === "internships"
                  ? "bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/20 font-bold"
                  : "bg-zinc-900/80 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700"
              }`}
            >
              Internships &amp; Practical Foundations (3)
            </button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsDossierOpen(true)}
              className="border-emerald-500/50 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 hover:text-emerald-200 text-xs rounded-xl min-h-[44px] px-4 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 touch-manipulation"
            >
              <FileCheck className="w-4 h-4 mr-1.5 text-emerald-400 shrink-0" />
              <span>Verify Official Audit Dossier</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const el = document.getElementById("company-info");
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                }
                window.dispatchEvent(
                  new CustomEvent("switch-resume-view", {
                    detail: { view: "company-info" }
                  })
                );
              }}
              className="border-cyan-500/50 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 hover:text-cyan-200 text-xs rounded-xl min-h-[44px] px-4 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 touch-manipulation"
            >
              <Landmark className="w-4 h-4 mr-1.5 text-cyan-400 shrink-0" />
              <span>PCS Company Info &amp; Target Dossier</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent("open-ai-chat", {
                    detail: {
                      prompt: "Can you provide a detailed overview of Shivam Singh's 3 Years 10 Months verified full-time engineering tenure (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital)?"
                    }
                  })
                );
              }}
              className="border-purple-500/50 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 hover:text-purple-200 text-xs rounded-xl min-h-[44px] px-4 font-semibold flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 touch-manipulation"
            >
              <Bot size={14} className="text-purple-400 shrink-0" />
              <span>Ask AI About Experience</span>
            </Button>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-[1px] bg-zinc-800/50 h-full hidden lg:block"></div>

          {/* Current / Verified Job */}
          {(filterView === "all" || filterView === "fulltime") && (
            <motion.div
              className="relative mb-16"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <div className="hidden lg:flex items-center justify-center mb-8">
                <motion.div
                  className="w-4 h-4 bg-emerald-400 rounded-full shadow-[0_0_15px_rgba(52,211,153,0.5)] z-10 border-2 border-zinc-950"
                  animate={{
                    scale: [1, 1.25, 1],
                    opacity: [1, 0.8, 1],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left / Main Details */}
                <motion.div className="lg:col-span-8" variants={slideInFromLeft}>
                  <div className="gradient-border p-6 sm:p-10 rounded-3xl border border-zinc-800/60 bg-zinc-900/30 backdrop-blur-md relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none"></div>

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <h3 className="text-2xl font-outfit font-semibold tracking-tight text-zinc-100">
                        {currentJob.title}
                      </h3>
                      <span className="font-mono text-emerald-400 text-xs font-semibold tracking-wide">
                        {currentJob.tenure}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-zinc-300 text-sm mb-4">
                      <span className="font-medium text-emerald-400 flex items-center gap-1.5">
                        <Landmark className="w-4 h-4" />
                        {currentJob.company}
                      </span>
                      <span className="text-zinc-600">&bull;</span>
                      <span className="text-zinc-400">{currentJob.location}</span>
                    </div>

                    {/* Metadata Chips with Interactive Copy Handlers */}
                    <div className="flex flex-wrap gap-2 mb-6 text-xs">
                      <span className="px-2.5 py-1 rounded-md bg-zinc-800/80 border border-zinc-700 text-zinc-300 flex items-center gap-1.5">
                        <Calendar className="w-3 h-3 text-zinc-400" />
                        {currentJob.period}
                      </span>
                      <button
                        onClick={() => handleCopy(currentJob.certificateRef, "Certificate Reference", "cert")}
                        className="px-2.5 py-1 rounded-md bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 flex items-center gap-1.5 transition-all"
                        title="Click to copy official certificate reference"
                      >
                        {copiedKey === "cert" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-zinc-400" />}
                        <span>Cert Ref: {currentJob.certificateRef}</span>
                      </button>
                      <button
                        onClick={() => handleCopy(currentJob.handoverRef, "Handover Reference", "handover")}
                        className="px-2.5 py-1 rounded-md bg-indigo-950/40 hover:bg-indigo-950/70 border border-indigo-800/40 text-indigo-300 flex items-center gap-1.5 transition-all"
                        title="Click to copy transition handover reference"
                      >
                        {copiedKey === "handover" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-indigo-400" />}
                        <span>Handover: {currentJob.handoverRef}</span>
                      </button>
                    </div>

                    <div className="space-y-3 pt-2 border-t border-zinc-800/80">
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                        Key Deliverables & Responsibilities
                      </p>
                      <ul className="space-y-3 text-zinc-300 text-sm leading-relaxed">
                        {currentJob.responsibilities.map((responsibility, index) => (
                          <li key={index} className="flex items-start">
                            <ArrowRight className="text-emerald-400 mr-3 mt-1 flex-shrink-0" size={15} />
                            <span>{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>

                {/* Right / Highlights Card */}
                <motion.div className="lg:col-span-4 flex flex-col gap-4" variants={slideInFromRight}>
                  <div className="glass-effect p-6 rounded-3xl border border-zinc-800/50 bg-zinc-900/40 relative overflow-hidden">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <FileCheck className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-zinc-100">Official Verification</p>
                          <p className="text-xs text-zinc-500">Issued by PCS Management</p>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setIsDossierOpen(true)}
                        className="text-xs text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10 h-7 px-2"
                      >
                        Details →
                      </Button>
                    </div>
                    <div className="space-y-2.5 text-xs text-zinc-400">
                      <div className="p-2.5 rounded-xl bg-zinc-950/50 border border-zinc-800/80">
                        <span className="text-zinc-500 block text-[10px] uppercase">Core Systems</span>
                        <strong className="text-zinc-200">{currentJob.platforms}</strong>
                      </div>
                      <div className="p-2.5 rounded-xl bg-zinc-950/50 border border-zinc-800/80">
                        <span className="text-zinc-500 block text-[10px] uppercase">Tech Architecture</span>
                        <strong className="text-zinc-200">.NET 8 Three-tier & Clean Architecture</strong>
                      </div>
                      <div className="p-2.5 rounded-xl bg-zinc-950/50 border border-zinc-800/80">
                        <span className="text-zinc-500 block text-[10px] uppercase">Payment Integrations</span>
                        <strong className="text-zinc-200">eSewa, Khalti, ConnectIPS, IMEPay, NPS</strong>
                      </div>
                    </div>
                  </div>

                  <div className="glass-effect p-6 rounded-3xl border border-zinc-800/50 bg-zinc-900/40 text-center">
                    <Briefcase className="w-8 h-8 text-zinc-300 mx-auto mb-3 opacity-90" />
                    <p className="text-base font-medium text-zinc-100">4 Years Engineering Lead</p>
                    <p className="text-xs text-zinc-400 mt-1">
                      Transitioned with complete 8-page architecture and technical transition record.
                    </p>
                    <Button
                      onClick={() => setIsDossierOpen(true)}
                      className="mt-4 w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs py-2 rounded-xl"
                    >
                      View ISO 9001:2015 Audit Dossier
                    </Button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* Internships Section */}
          {(filterView === "all" || filterView === "internships") && (
            <motion.div
              className="relative mb-12"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <div className="hidden lg:flex items-center justify-center mb-10">
                <div className="w-3.5 h-3.5 bg-zinc-600 rounded-full z-10 border-2 border-zinc-950"></div>
              </div>
              <motion.div className="text-center mb-8" variants={fadeInUp}>
                <h3 className="text-2xl sm:text-3xl font-outfit font-semibold tracking-tight text-zinc-100">
                  Internships & Practical Foundations
                </h3>
                <p className="text-sm text-zinc-400 mt-2">
                  Hands-on practical tenures leading up to full-time engineering appointment.
                </p>
              </motion.div>

              <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6" variants={staggerContainer}>
                {internships.map((internship) => (
                  <motion.div
                    key={internship.company + internship.duration}
                    className="glass-effect p-6 rounded-3xl border border-zinc-800/50 hover:bg-zinc-800/30 transition-colors group flex flex-col justify-between"
                    variants={fadeInUp}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-lg font-medium text-zinc-100 tracking-tight">{internship.company}</h4>
                        <span className="text-[11px] font-mono text-zinc-400">
                          {internship.ref}
                        </span>
                      </div>
                      <p className="text-xs text-emerald-400 font-medium mb-1">{internship.role}</p>
                      <p className="text-[11px] text-zinc-500 mb-3 uppercase tracking-wider">
                        {internship.duration} &bull; {internship.location}
                      </p>
                      <p className="text-xs text-zinc-400 leading-relaxed mb-4">{internship.description}</p>
                    </div>

                    <button
                      onClick={() => handleCopy(internship.ref, "Internship Reference", internship.ref)}
                      className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500 hover:text-cyan-400 transition-colors self-start"
                      title="Copy reference code"
                    >
                      {copiedKey === internship.ref ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>Copy Ref: {internship.ref}</span>
                    </button>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Official Audit & Verification Dossier Modal */}
      <Dialog open={isDossierOpen} onOpenChange={setIsDossierOpen}>
        <DialogContent className="max-w-2xl bg-zinc-950 border border-zinc-800 text-zinc-100 p-6 sm:p-8 rounded-3xl shadow-2xl">
          <DialogHeader className="space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Official Verification &amp; Transition Dossier</span>
            </div>
            <DialogTitle className="text-2xl font-bold font-outfit text-white">
              Professional Computer System (P) Ltd. (PCS Capital)
            </DialogTitle>
            <DialogDescription className="text-xs text-zinc-400">
              Corporate Registration • ISO 9001:2015 Certified Software Quality Framework
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 my-4 text-xs">
            <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <span className="text-zinc-400">Candidate</span>
                <strong className="text-zinc-100 font-semibold text-sm">Shivam Singh</strong>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <span className="text-zinc-400">Verified Role</span>
                <span className="text-emerald-400 font-mono font-medium">Full-Stack Software Engineer</span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <span className="text-zinc-400">Tenure Duration</span>
                <span className="text-zinc-200">September 2022 – July 2026 (3 Years 10 Months Full-Time · ~4 Yrs Total)</span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <span className="text-zinc-400">Official Certificate Ref</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-zinc-300 font-medium">PCS/EXP/2026/012 & HR:2083/84-04</span>
                  <button
                    onClick={() => handleCopy(currentJob.certificateRef, "Certificate Ref", "modal-cert")}
                    className="p-1 rounded hover:bg-zinc-800 text-zinc-400 hover:text-white"
                  >
                    {copiedKey === "modal-cert" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <span className="text-zinc-400">Transition Handover Doc</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-indigo-300 font-medium">PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001</span>
                  <button
                    onClick={() => handleCopy(currentJob.handoverRef, "Handover Ref", "modal-handover")}
                    className="p-1 rounded hover:bg-zinc-800 text-zinc-400 hover:text-white"
                  >
                    {copiedKey === "modal-handover" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Authorized Signatory</span>
                <span className="text-zinc-200">Mahesh Manandhar (Chief Operating Officer)</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-cyan-950/20 border border-cyan-900/30 text-zinc-300 leading-relaxed space-y-2">
              <p className="font-semibold text-zinc-200 flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-zinc-400" />
                Handover & Production Verification Summary
              </p>
              <p className="text-[11px] text-zinc-400">
                Shivam Singh successfully completed a verified 3 Years 10 Months full-time engineering tenure (~4 years total tenure including internship), overseeing the OPENEND and MUFFINS CAPMAN financial architectures. All technical artifacts, database migration scripts, payment gateways (ConnectIPS, Khalti, eSewa), and Azure deployment workflows were verified and formally handed over per ISO 9001:2015 protocol.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-3 border-t border-zinc-800">
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setIsDossierOpen(false);
                window.dispatchEvent(
                  new CustomEvent("open-ai-chat", {
                    detail: {
                      prompt: "Can you detail Shivam Singh's key contributions, architecture design, and ISO 9001:2015 engineering handover at PCS Capital?"
                    }
                  })
                );
              }}
              className="border-purple-500/40 text-purple-300 hover:bg-purple-500/10 rounded-xl text-xs flex items-center gap-1.5"
            >
              <Bot size={13} className="text-purple-400" />
              <span>Ask AI About PCS Work</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsDossierOpen(false)}
              className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 rounded-xl text-xs"
            >
              Close Dossier
            </Button>
            <Button
              size="sm"
              onClick={() => {
                handleCopy(
                  `Candidate: Shivam Singh\nRole: Full-Stack Software Engineer\nTenure: September 2022 – July 2026 (3 Years 10 Months Full-Time · ~4 Yrs Total)\nOrganization: Professional Computer System (P) Ltd. (PCS Capital)\nCertificate Ref: PCS/EXP/2026/012 & HR:2083/84-04\nHandover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001\nSignatory: Mahesh Manandhar (COO)`,
                  "Complete Verification Summary",
                  "modal-all"
                );
              }}
              className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold rounded-xl text-xs flex items-center gap-1.5"
            >
              {copiedKey === "modal-all" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>Copy Full Verification Summary</span>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}

