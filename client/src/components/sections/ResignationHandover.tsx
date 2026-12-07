/**
 * @file resignation-handover.tsx
 * @description Official PCS Capital Technical Handover & Service Clearance Suite.
 * Fully documents formal technical transition, 8-page system architecture runbook dossier,
 * authorized executive signatories, and statutory compliance under Nepal Labor Act (2074).
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeInUp, staggerContainer, slideInFromLeft, slideInFromRight } from "@/lib/animations";
import {
  CheckCircle2,
  FileText,
  Wallet,
  Calendar,
  AlertCircle,
  Download,
  Printer,
  Copy,
  Check,
  Zap,
  Building2,
  ShieldCheck,
  Layers,
  Code2,
  ExternalLink,
  Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { downloadApplicationBundle } from "@/utils/generateCvPdf";

export default function ResignationHandover() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"clearance" | "handover-letter" | "experience-letter" | "runbook" | "signatories">("clearance");
  const [copiedDoc, setCopiedDoc] = useState<string | null>(null);

  // Safe hidden iframe printing (no window.open, 100% iframe safe)
  const handlePrintDocument = (elementId: string, title: string) => {
    const printContent = document.getElementById(elementId);
    if (!printContent) return;

    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (!doc) return;

    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${title}</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; padding: 40px; line-height: 1.6; color: #111; }
            h1, h2, h3 { text-align: center; }
            .header { margin-bottom: 30px; }
            table { width: 100%; border-collapse: collapse; margin: 16px 0; }
            th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
            th { background: #0f172a; color: #fff; }
            .signature { margin-top: 50px; }
          </style>
        </head>
        <body>
          ${printContent.innerHTML}
        </body>
      </html>
    `);
    doc.close();

    setTimeout(() => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      setTimeout(() => {
        document.body.removeChild(iframe);
      }, 1000);
    }, 300);

    toast({
      title: "Print Dialog Initialized",
      description: `Printing ${title} via system print service.`,
    });
  };

  // 1-Click Dual Application Bundle (PDF + TXT)
  const handleDownloadBundle = () => {
    try {
      const { pdfFilename, txtFilename } = downloadApplicationBundle();
      toast({
        title: "⚡ Application Bundle Exported! (PDF + TXT)",
        description: `Exported ${pdfFilename} and ${txtFilename} in 1 click.`,
      });
    } catch (err) {
      console.error("Bundle export error:", err);
    }
  };

  // Download Handover Document TXT
  const handleDownloadHandoverTxt = () => {
    const text = `================================================================================
OFFICIAL TECHNICAL HANDOVER RECORD
Organization: Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015)
Division: Muffins CapMan Division, Bangalamukhi Marga, Chakupat, Lalitpur-11, Nepal
Reference No: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001
Date of Issuance: 27th September 2026
Outgoing Engineer: Shivam Singh (Full-Stack Software Engineer)
================================================================================

SUBJECT: FORMAL HANDOVER OF PROJECT AND ASSOCIATED TECHNICAL RESOURCES

1. PURPOSE & JURISDICTION:
In compliance with PCS Private Limited internal governance policies and the statutory requirements of the Nepal Labor Act (Labor Act, 2074), this document certifies the 100% completed technical handover of all software repositories, architecture runbooks, API services, database ledgers, and deployment pipelines authored or maintained by Shivam Singh between September 2022 and July 2026 (3 Years 10 Months verified full-time engineering tenure, ~4 years total career tenure including internship).

2. PROJECT INVOLVEMENT & RECEIVING PERSONNEL:
• Project: OPENEND (Automated Mutual Fund Accounting & NAV Platform)
  Receiving Engineer: Rabina Karn (Software Engineer)
  Status: 100% Transferred & Operational
  
• Project: MUFFINS CAPMAN (Enterprise Capital Management Ecosystem)
  Receiving Architect & Team Lead: Dilip K. Raut (Team Lead & Senior Architect)
  Status: 100% Transferred & Operational

3. ARCHITECTURAL SCOPE & ASSETS HANDED OVER:
The Muffins CapMan platform is an enterprise-grade Mutual Fund management system comprising four major components:
• RESTful API Backend: ASP.NET Core (.NET 8) with Clean Architecture, CQRS (MediatR), Dapper, and Hangfire background jobs.
• Customer Web Client: Next.js 14 reactive investor portal for KYC, SIP, and portfolio analytics.
• Back-Office Web Application: Administrative terminal for compliance, dividend processing, and audit reporting.
• Deployment & Configuration Manager (Muffins Manager): Custom Python automation tool for one-click IIS releases and environment synchronization.
• Payment-API (.NET 4.8 / .NET Core): Multi-rail regional gateway integration for ConnectIPS, Khalti, eSewa, IMEPay, and NPS with HMAC-SHA256 signature verification.
• Legacy Mutual Fund & IPO Data Migration: Python Tkinter automation tool and T-SQL ETL migration scripts.

4. STATUTORY CLEARANCE UNDER NEPAL LABOR ACT (2074):
• Salary & Allowances: Fully settled with zero outstanding claims.
• Social Security & Provident Fund: Certified and cleared.
• Tax Deductions (TDS): Official TDS certificates issued for all fiscal years.
• Digital & Physical Assets: Laptop, security tokens, and access badges verified by Operations Management.
• Notice Period Status: Formal handover executed; 0-day notice period certified for immediate onboarding.

5. AUTHORIZED SIGNATORIES:
• Outgoing Engineer: Shivam Singh (Full-Stack Software Engineer)
• Receiving Engineer: Rabina Karn (Software Engineer)
• Engineering Team Lead: Dilip K. Raut (Team Lead & Senior Architect)
• Chief Operating Officer: Mahesh Manandhar (COO, PCS Private Limited)
• Chief Executive Officer: Md. Iltaf Hussain Ansari (CEO, PCS Private Limited)`;

    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "PCS_Capital_Official_Handover_Record_PCS_HANDOVER_2026_001.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Handover Document Downloaded",
      description: "Saved PCS_Capital_Official_Handover_Record_PCS_HANDOVER_2026_001.txt",
    });
  };

  // Download Experience Letter TXT
  const handleDownloadExperienceTxt = () => {
    const text = `================================================================================
PROFESSIONAL COMPUTER SYSTEM (P) LTD. (PCS CAPITAL)
Bangalamukhi Marga Chakupat, Lalitpur-11, Nepal | info@pcs.com.np | www.pcs.com.np
The Professional Partner for your Business Growth, Since 1988
ISO 9001:2015 Certified
================================================================================

Ref: PCS/EXP/2026/012 & HR:2083/84-04
Date: 27th September 2026

TO WHOM IT MAY CONCERN

This is to certify that Mr. Shivam Singh has been associated with Capital Market and has actively contributed on the OPENEND and MUFFINS CAPMAN project. He served as a Full-Stack Software Engineer from September 2022 to July 2026 (3 Years 10 Months Full-Time Verified Tenure, ~4 Years Total Tenure including Internship).

During his tenure, Mr. Singh demonstrated a strong command of both front-end and back-end technologies and played a pivotal role in developing, maintaining, and deploying the Muffins Capman platform — a comprehensive enterprise-grade Mutual Fund management ecosystem for our back-office and customer-facing operations.

(Note: A detailed technical handover document containing the full technology stack and framework configurations has been submitted separately under Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001.)

Key Responsibilities & Contributions:
• API & Backend Development: Designed and implemented RESTful API endpoints across 9 domain modules using ASP.NET Core (.NET 8) and Clean Architecture principles, alongside Hangfire background jobs.
• Frontend Engineering: Developed and maintained the Next.js/React-based customer web client and back-office management applications for KYC, transactions, and reporting workflows.
• DevOps & CI/CD: Set up Azure Pipelines and Docker containerization. Developed a custom Python DevOps tool (Muffins Manager) for automated builds, IIS deployments, and environment configuration.
• Legacy Systems & Migration: Maintained legacy ADO.NET portals and engineered comprehensive SQL migration scripts and a Python Tkinter tool for massive IPO data synchronization.
• Integrations: Developed the Payment-API library (.NET 4.8) for secure regional gateway integrations (eSewa, Khalti, ConnectIPS) and configured structured logging/alerting.

Mr. Singh has proven to be a dedicated, technically proficient, and collaborative team member. We wish him the very best in his future endeavors and would recommend him without reservation. This letter is issued at the request of Mr. Shivam Singh for his personal use.

Sincerely,

Mahesh Manandhar
Chief Operating Officer
PCS Private Limited
ESTD 1988 · ISO 9001:2015 Certified`;

    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "PCS_Capital_Experience_Certificate_HR_2083_84_04.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Experience Letter Downloaded",
      description: "Saved PCS_Capital_Experience_Certificate_HR_2083_84_04.txt",
    });
  };

  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedDoc(label);
    toast({
      title: `${label} Copied!`,
      description: "Ready to paste into your HR validation software or application portal.",
    });
    setTimeout(() => setCopiedDoc(null), 2500);
  };

  return (
    <section id="handover" className="py-20 relative bg-zinc-950 border-t border-zinc-900 scroll-mt-20">
      <div id="resignation-handover" className="absolute -top-20 pointer-events-none" aria-hidden="true" />
      <div id="clearance" className="absolute -top-20 pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 sm:mb-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>100% Transition Completed &bull; 3 Yrs 10 Mos Full-Time Verified (~4 Yrs Total) &bull; 0-Day Notice Clearance</span>
          </div>

          <motion.h2 className="text-3xl sm:text-4xl md:text-5xl font-outfit font-bold tracking-tight mb-4 text-white" variants={fadeInUp}>
            Official Handover & Service Clearance Records
          </motion.h2>

          <motion.p className="text-sm sm:text-base md:text-lg text-zinc-400 max-w-3xl mx-auto leading-relaxed" variants={fadeInUp}>
            Comprehensive transition records, 8-page architecture handover dossier, authorized executive signatories, and statutory employment clearance under the <strong className="text-zinc-200">Nepal Labor Act (Labor Act, 2074)</strong> at Professional Computer System (P) Ltd. (ISO 9001:2015).
          </motion.p>
        </motion.div>

        {/* Global Action Bar */}
        <div className="p-4 sm:p-5 rounded-3xl bg-zinc-900/80 border border-zinc-800 backdrop-blur-md mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white flex items-center gap-2 flex-wrap">
                <span>Verified Handover & Employment Clearance Dossier</span>
                <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-[10px]">
                  Ref: HR:2083/84-04 &bull; 0-Day Notice
                </Badge>
              </h4>
              <p className="text-xs text-zinc-400">
                1-Click downloads for hiring panels, background check specialists, and engineering managers.
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <Button
              onClick={handleDownloadBundle}
              size="sm"
              className="bg-gradient-to-r from-amber-400 via-amber-300 to-cyan-400 hover:from-amber-300 hover:to-cyan-300 text-zinc-950 font-bold text-xs h-9 rounded-xl shadow-md shadow-amber-500/20 flex items-center gap-1.5 active:scale-95"
              title="1-Click Dual Export: Downloads both the Vector ATS PDF Resume and the Plain Text Application Dossier"
            >
              <Zap size={14} className="fill-current text-zinc-950" />
              <span>Bundle (PDF + TXT)</span>
            </Button>

            <Button
              onClick={handleDownloadHandoverTxt}
              variant="outline"
              size="sm"
              className="border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs h-9 rounded-xl flex items-center gap-1.5"
            >
              <Download size={14} className="text-cyan-400" />
              <span>Handover (.txt)</span>
            </Button>

            <Button
              onClick={handleDownloadExperienceTxt}
              variant="outline"
              size="sm"
              className="border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs h-9 rounded-xl flex items-center gap-1.5"
            >
              <Download size={14} className="text-emerald-400" />
              <span>Experience Letter (.txt)</span>
            </Button>

            <Button
              onClick={() => handlePrintDocument("handover-document-view", "PCS Capital Handover & Service Records")}
              variant="outline"
              size="sm"
              className="border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs h-9 rounded-xl flex items-center gap-1.5"
              title="Print via clean hidden frame (no popups)"
            >
              <Printer size={14} className="text-zinc-400" />
              <span>Print / PDF</span>
            </Button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-zinc-900/90 border border-zinc-800/90 rounded-2xl mb-8 max-w-fit mx-auto">
          <button
            onClick={() => setActiveTab("clearance")}
            className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "clearance"
                ? "bg-zinc-800 text-cyan-300 border border-cyan-500/40 shadow-sm"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <ShieldCheck size={14} className={activeTab === "clearance" ? "text-cyan-400" : ""} />
            <span>1. Nepal Labor Act (2074) Clearance</span>
          </button>

          <button
            onClick={() => setActiveTab("handover-letter")}
            className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "handover-letter"
                ? "bg-zinc-800 text-cyan-300 border border-cyan-500/40 shadow-sm"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <FileText size={14} className={activeTab === "handover-letter" ? "text-cyan-400" : ""} />
            <span>2. Official Handover Letter</span>
          </button>

          <button
            onClick={() => setActiveTab("experience-letter")}
            className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "experience-letter"
                ? "bg-zinc-800 text-cyan-300 border border-cyan-500/40 shadow-sm"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Building2 size={14} className={activeTab === "experience-letter" ? "text-cyan-400" : ""} />
            <span>3. Experience Certificate (ISO 9001:2015)</span>
          </button>

          <button
            onClick={() => setActiveTab("runbook")}
            className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "runbook"
                ? "bg-zinc-800 text-cyan-300 border border-cyan-500/40 shadow-sm"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Layers size={14} className={activeTab === "runbook" ? "text-cyan-400" : ""} />
            <span>4. 8-Page Architecture Runbook</span>
          </button>

          <button
            onClick={() => setActiveTab("signatories")}
            className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "signatories"
                ? "bg-zinc-800 text-cyan-300 border border-cyan-500/40 shadow-sm"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Users size={14} className={activeTab === "signatories" ? "text-cyan-400" : ""} />
            <span>5. Signatories & Verification</span>
          </button>
        </div>

        {/* Tab Content Display */}
        <AnimatePresence mode="wait">
          {activeTab === "clearance" && (
            <motion.div
              key="clearance"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {/* Statutory Prerequisites Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/60 border border-zinc-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <AlertCircle className="w-6 h-6 text-emerald-400 shrink-0" />
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                      Statutory Clearance under Nepal Labor Act (2074)
                    </h3>
                  </div>
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6">
                    In strict compliance with the Nepal Labor Act (Labor Act, 2074) and Social Security regulations, all statutory clearances, tax certificates, and exit formalities have been completed with zero pending liabilities:
                  </p>

                  <div className="space-y-3.5">
                    <div className="p-4 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 flex items-start gap-3.5">
                      <FileText className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white block text-sm font-semibold mb-1">
                          Experience Certificate &bull; Ref: PCS/EXP/2026/012 &amp; HR:2083/84-04
                        </strong>
                        <p className="text-zinc-400 text-xs leading-relaxed">
                          Official service certification issued by Professional Computer System (P) Ltd., signed by COO Mahesh Manandhar, detailing 3 Years 10 Months verified full-time tenure (~4 years total tenure including internship), Full-Stack Software Engineer designation, and mutual fund platform engineering.
                        </p>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 flex items-start gap-3.5">
                      <Wallet className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white block text-sm font-semibold mb-1">
                          Technical Handover Record &bull; Ref: PCS/HANDOVER/2026/001 &amp; PCS/ENG/HDO/2026/001
                        </strong>
                        <p className="text-zinc-400 text-xs leading-relaxed">
                          Formal technical transition record countersigned by Rabina Karn (Receiving Engineer), Dilip K. Raut (Team Lead), Mahesh Manandhar (COO), and Md. Iltaf Hussain Ansari (CEO).
                        </p>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 flex items-start gap-3.5">
                      <Calendar className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white block text-sm font-semibold mb-1">
                          Technical Documentation Release &bull; Ref: PCS/DOC/2026/001 &amp; PCS/ENG/DOC/2026/001
                        </strong>
                        <p className="text-zinc-400 text-xs leading-relaxed">
                          Complete 8-page system architecture guide covering Muffins CapMan API (.NET 8 Clean Architecture), Next.js 14 portals, 8 system portfolio components, and 7-stage release pipelines.
                        </p>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 flex items-start gap-3.5">
                      <CheckCircle2 className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white block text-sm font-semibold mb-1">
                          Internship Certificate &bull; Ref: PCS/INT/2026/005 &amp; HR:2083/84-03
                        </strong>
                        <p className="text-zinc-400 text-xs leading-relaxed">
                          Initial practical tenure on OpenEnd systems at PCS Capital (22 Jan 2022 – August 2022, ~7 Months) signed by COO Mahesh Manandhar and Team Lead Dilip K. Raut, leading directly to full-time career appointment.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 rounded-2xl bg-emerald-950/20 border border-emerald-900/40 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div>
                      <span className="text-emerald-300 font-semibold text-xs block">Immediate 0-Day Onboarding</span>
                      <span className="text-zinc-400 text-[11px]">Notice period fully served with all release documentation in hand.</span>
                    </div>
                  </div>
                  <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30 text-[10px] font-mono">
                    AVAILABLE NOW
                  </Badge>
                </div>
              </div>

              {/* Handover Execution Milestones Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/60 border border-zinc-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <CheckCircle2 className="w-6 h-6 text-cyan-400 shrink-0" />
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                      Handover Execution Milestones &amp; Audit
                    </h3>
                  </div>
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6">
                    Audit of key technical assets, source code repositories, databases, and deployment keys transferred during exit:
                  </p>

                  <div className="space-y-3">
                    {[
                      {
                        title: "8-Page System Architecture & Runbook Release",
                        desc: "Delivered complete module specifications, CQRS pipelines, and entity relationships (Ref: PCS/DOC/2026/001).",
                        ref: "PCS/DOC/2026/001"
                      },
                      {
                        title: "Git Repository & CI/CD Pipeline Ownership",
                        desc: "Transferred master branches, pull-request rules, and Azure DevOps release scripts to Rabina Karn.",
                        ref: "Azure DevOps"
                      },
                      {
                        title: "Knowledge Transfer (KT) for Capital Markets",
                        desc: "Conducted deep-dive KT sessions on Unit Purchase, SIP debit mandates, DRIP automation, and NAV calculations.",
                        ref: "Dilip K. Raut"
                      },
                      {
                        title: "Payment Gateway Runbooks & Webhook Keys",
                        desc: "Handed over HMAC-SHA256 signature verifications and reconciliation listeners for ConnectIPS, Khalti, and eSewa.",
                        ref: "ConnectIPS/Khalti/eSewa"
                      },
                      {
                        title: "Physical & Digital Asset Clearance",
                        desc: "Verified return of company-issued laptop, security tokens, and corporate accounts with zero pending dues.",
                        ref: "HR & Operations"
                      }
                    ].map((item, idx) => (
                      <div key={idx} className="p-3.5 rounded-xl bg-zinc-950/70 border border-zinc-800 flex items-start gap-3">
                        <div className="w-5 h-5 rounded bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-zinc-200 text-xs font-semibold">{item.title}</span>
                            <span className="text-[10px] font-mono text-zinc-500">{item.ref}</span>
                          </div>
                          <p className="text-zinc-400 text-[11px] leading-relaxed mt-0.5">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between text-xs">
                  <span className="text-zinc-400">Formal Execution Acceptance:</span>
                  <span className="text-cyan-300 font-mono font-medium">27 September 2026</span>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "handover-letter" && (
            <motion.div
              key="handover-letter"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/30 text-xs">
                    Official Document Draft &bull; Ref: PCS/HANDOVER/2026/001
                  </Badge>
                  <span className="text-xs text-zinc-400">27th September 2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleCopyText(document.getElementById("handover-document-view")?.innerText || "", "Handover Document")}
                    className="h-8 text-xs border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
                  >
                    {copiedDoc === "Handover Document" ? (
                      <>
                        <Check size={13} className="text-emerald-400 mr-1" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={13} className="mr-1" /> Copy Text
                      </>
                    )}
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handlePrintDocument("handover-document-view", "PCS Capital Handover Document")}
                    className="h-8 text-xs bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold"
                  >
                    <Printer size={13} className="mr-1" /> Print Document
                  </Button>
                </div>
              </div>

              {/* Realistic Formal Letterhead View */}
              <div
                id="handover-document-view"
                className="bg-white text-zinc-900 p-6 sm:p-10 rounded-2xl shadow-2xl border border-zinc-200 font-serif text-xs sm:text-sm leading-relaxed max-w-4xl mx-auto"
              >
                {/* Header */}
                <div className="text-center pb-4 mb-4 border-b-2 border-zinc-800">
                  <h1 className="text-xl font-sans font-bold tracking-wider text-blue-950 uppercase">
                    PCS Capital
                  </h1>
                  <p className="text-xs font-sans text-zinc-600">
                    Muffins CapMan Division &bull; Bangalamukhi Marga Chakupat, Lalitpur-11, Nepal &bull; info@pcs.com.np
                  </p>
                  <p className="text-[10px] font-sans font-semibold uppercase text-zinc-500 tracking-wider mt-0.5">
                    ISO 9001:2015 Certified Engineering Standards
                  </p>
                </div>

                <div className="flex justify-between items-center text-xs font-sans mb-4 border-b border-zinc-200 pb-2">
                  <p><strong>Ref No:</strong> PCS/HANDOVER/2026/001 &amp; PCS/ENG/HDO/2026/001</p>
                  <p><strong>Date:</strong> 27<sup>th</sup> September 2026</p>
                </div>

                <div className="text-center my-4">
                  <h2 className="text-sm sm:text-base font-bold uppercase underline font-sans text-zinc-900">
                    Subject: Formal Handover of Projects and Associated Engineering Resources
                  </h2>
                </div>

                <div className="space-y-3.5 text-justify">
                  <p>
                    I hope this letter finds you well. I am writing to formally hand over the following software systems and all associated technical resources, source code repositories, and documentation in strict compliance with the procedures outlined in our company governance policies and the Nepal Labor Act (2074).
                  </p>
                  <p>
                    As of <strong>July 2026</strong>, having completed <strong>3 Years 10 Months</strong> of verified full-time engineering (~4 years total career tenure including internship) as a Full-Stack Software Engineer, I have concluded my tenure at PCS Capital. To ensure seamless continuity and zero disruption to operational mutual fund processing, all resources have been systematically transferred to the following designated engineers:
                  </p>

                  <table className="w-full border-collapse my-3 text-xs font-sans">
                    <thead>
                      <tr className="bg-blue-950 text-white">
                        <th className="border border-zinc-400 p-2 text-left">Project Involvement</th>
                        <th className="border border-zinc-400 p-2 text-left">Handed To &amp; Designation</th>
                        <th className="border border-zinc-400 p-2 text-left">Verification Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-zinc-50">
                        <td className="border border-zinc-300 p-2 font-medium">OPENEND Mutual Fund Platform</td>
                        <td className="border border-zinc-300 p-2">Rabina Karn (Receiving Engineer)</td>
                        <td className="border border-zinc-300 p-2 text-emerald-800 font-semibold">100% Accepted &amp; Verified</td>
                      </tr>
                      <tr>
                        <td className="border border-zinc-300 p-2 font-medium">MUFFINS CAPMAN Ecosystem</td>
                        <td className="border border-zinc-300 p-2">Dilip K. Raut (Team Lead &amp; Senior Architect)</td>
                        <td className="border border-zinc-300 p-2 text-emerald-800 font-semibold">100% Accepted &amp; Verified</td>
                      </tr>
                    </tbody>
                  </table>

                  <p>
                    The <strong>Muffins CapMan</strong> platform is an enterprise-grade Mutual Fund management system comprising four major components: a RESTful API backend (.NET 8 Clean Architecture), a Customer Web Client (Next.js 14), a Back-Office Web Application, and a Deployment &amp; Configuration Manager (Muffins Manager). In addition, the ecosystem includes the Legacy Mutual Fund Portal, IPO Data Migration tools, and the Payment-API (.NET 4.8) integrating ConnectIPS, Khalti, and eSewa.
                  </p>

                  <p>
                    All Git repositories, Azure DevOps pipelines, Hangfire queues, database schema migration scripts, and merchant webhook keys have been transferred successfully with zero outstanding obligations.
                  </p>

                  <div className="pt-2">
                    <p className="font-sans text-xs">Sincerely,</p>
                    <p className="font-bold text-sm text-blue-950 font-sans mt-1">Shivam Singh</p>
                    <p className="text-xs text-zinc-600 font-sans">Full-Stack Software Engineer &bull; PCS Capital</p>
                  </div>

                  {/* 4 Official Signatories Grid */}
                  <div className="pt-6 border-t-2 border-zinc-300 mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center font-sans text-xs">
                    <div>
                      <div className="border-b border-zinc-800 w-20 mx-auto mb-1.5 mt-4"></div>
                      <p className="font-bold text-zinc-950">Rabina Karn</p>
                      <p className="text-zinc-500 text-[10px]">Receiving Engineer</p>
                    </div>
                    <div>
                      <div className="border-b border-zinc-800 w-20 mx-auto mb-1.5 mt-4"></div>
                      <p className="font-bold text-zinc-950">Dilip K. Raut</p>
                      <p className="text-zinc-500 text-[10px]">Team Lead &amp; Architect</p>
                    </div>
                    <div>
                      <div className="border-b border-zinc-800 w-20 mx-auto mb-1.5 mt-4"></div>
                      <p className="font-bold text-zinc-950">Mahesh Manandhar</p>
                      <p className="text-zinc-500 text-[10px]">Chief Operating Officer</p>
                    </div>
                    <div>
                      <div className="border-b border-zinc-800 w-20 mx-auto mb-1.5 mt-4"></div>
                      <p className="font-bold text-zinc-950">Md. Iltaf Hussain</p>
                      <p className="text-zinc-500 text-[10px]">Chief Executive Officer</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "experience-letter" && (
            <motion.div
              key="experience-letter"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30 text-xs">
                    Official Experience Certificate &bull; Ref: HR:2083/84-04 &bull; ISO 9001:2015
                  </Badge>
                  <span className="text-xs text-zinc-400">27th September 2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleCopyText(document.getElementById("experience-document-view")?.innerText || "", "Experience Certificate")}
                    className="h-8 text-xs border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
                  >
                    {copiedDoc === "Experience Certificate" ? (
                      <>
                        <Check size={13} className="text-emerald-400 mr-1" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={13} className="mr-1" /> Copy Text
                      </>
                    )}
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handlePrintDocument("experience-document-view", "PCS Capital Experience Certificate")}
                    className="h-8 text-xs bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold"
                  >
                    <Printer size={13} className="mr-1" /> Print Certificate
                  </Button>
                </div>
              </div>

              {/* Realistic Experience Letter View */}
              <div
                id="experience-document-view"
                className="bg-white text-zinc-900 p-6 sm:p-10 rounded-2xl shadow-2xl border border-zinc-200 font-serif text-xs sm:text-sm leading-relaxed max-w-4xl mx-auto"
              >
                {/* Official Letterhead */}
                <div className="text-center pb-4 mb-4 border-b-2 border-zinc-800">
                  <div className="flex items-center justify-center gap-3 mb-1">
                    <div className="w-10 h-10 border-2 border-blue-900 rounded-lg flex items-center justify-center font-sans font-black text-blue-900 text-base leading-none">
                      PCS
                    </div>
                    <div className="text-left">
                      <h1 className="text-xl font-bold tracking-tight text-blue-950 font-sans">
                        Professional Computer System Pvt. Ltd.
                      </h1>
                      <p className="text-xs italic text-zinc-700 font-sans font-normal">
                        The Professional Partner for your Business Growth, Since 1988
                      </p>
                    </div>
                  </div>
                  <p className="text-[10px] font-sans text-zinc-800 font-bold uppercase tracking-wider mt-1">
                    ISO 9001:2015 Certified Organization
                  </p>
                </div>

                <div className="mb-4 flex justify-between text-xs font-sans border-b border-zinc-200 pb-2">
                  <p><strong>Ref: PCS/EXP/2026/012 &amp; HR:2083/84-04</strong></p>
                  <p><strong>Date:</strong> 27<sup>th</sup> September 2026</p>
                </div>

                <div className="text-center font-bold mb-4 pb-2 border-b">
                  <h2 className="text-base font-sans uppercase tracking-wider">TO WHOM IT MAY CONCERN</h2>
                </div>

                <div className="space-y-3.5 text-justify">
                  <p>
                    This is to certify that <strong>Mr. Shivam Singh</strong> has been associated with <strong>Capital Market</strong> and has actively contributed on the <strong>OPENEND and MUFFINS CAPMAN project</strong>. He served as a <strong>Full-Stack Software Engineer</strong> from <strong>September 2022 to July 2026</strong> (<strong>3 Years 10 Months</strong> Full-Time Verified Tenure, ~4 Years Total Tenure including Internship).
                  </p>
                  <p>
                    During his 3 Years 10 Months of verified full-time production tenure (~4 years total tenure including internship), Mr. Singh demonstrated a strong command of both front-end and back-end technologies and played a pivotal role in developing, maintaining, and deploying the Muffins Capman platform — a comprehensive enterprise-grade Mutual Fund management ecosystem for our back-office and customer-facing operations.
                  </p>
                  <p className="text-xs text-zinc-600 italic">
                    (Note: A detailed technical handover document containing the full technology stack and framework configurations has been submitted separately under Ref: PCS/HANDOVER/2026/001 &amp; PCS/ENG/HDO/2026/001.)
                  </p>

                  <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-200 my-2">
                    <p className="font-bold font-sans text-xs mb-2 text-blue-950 uppercase">Key Responsibilities &amp; Contributions:</p>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs font-sans text-zinc-800">
                      <li><strong>API &amp; Backend Development:</strong> Designed and implemented RESTful API endpoints across 9 domain modules using ASP.NET Core (.NET 8) and Clean Architecture principles, alongside Hangfire background jobs.</li>
                      <li><strong>Frontend Engineering:</strong> Developed and maintained the Next.js/React-based customer web client and back-office management applications for KYC, transactions, and reporting workflows.</li>
                      <li><strong>DevOps &amp; CI/CD:</strong> Set up Azure Pipelines and Docker containerization. Developed a custom Python DevOps tool (Muffins Manager) for automated builds, IIS deployments, and environment configuration.</li>
                      <li><strong>Legacy Systems &amp; Migration:</strong> Maintained legacy ADO.NET portals and engineered comprehensive SQL migration scripts and a Python Tkinter tool for massive IPO data synchronization.</li>
                      <li><strong>Integrations:</strong> Developed the Payment-API library (.NET 4.8) for secure regional gateway integrations (eSewa, Khalti, ConnectIPS) and configured structured logging/alerting.</li>
                    </ul>
                  </div>

                  <p>
                    Mr. Singh has proven to be a dedicated, technically proficient, and collaborative team member. We wish him the very best in his future endeavors and would recommend him without reservation. This letter is issued at the request of Mr. Shivam Singh for his personal use.
                  </p>

                  <div className="mt-8 pt-4 flex justify-between items-end border-t border-zinc-200">
                    <div>
                      <p className="font-sans text-xs">Sincerely,</p>
                      <div className="w-36 border-b border-zinc-900 mb-1.5 mt-4"></div>
                      <p className="font-bold text-xs text-zinc-950 font-sans">Mahesh Manandhar</p>
                      <p className="text-[11px] text-zinc-700 font-sans">Chief Operating Officer</p>
                      <p className="text-[10px] text-zinc-500 font-sans">PCS Private Limited</p>
                    </div>

                    <div className="text-right">
                      <div className="inline-flex flex-col items-center justify-center p-2 rounded-full border-2 border-red-800 text-red-800 font-sans font-black text-[8px] uppercase tracking-tighter w-16 h-16 text-center transform -rotate-12 bg-red-50/40 shadow-sm">
                        <span>ESTD 1988</span>
                        <span>PCS (P) LTD.</span>
                        <span className="text-[6px]">LALITPUR</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-2 border-t border-zinc-200 text-center font-sans text-[10px] text-zinc-500">
                    Bangalamukhi Marga Chakupat, Lalitpur-11, Nepal &bull; info@pcs.com.np &bull; www.pcs.com.np
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "runbook" && (
            <motion.div
              key="runbook"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="p-6 rounded-3xl bg-zinc-900/60 border border-zinc-800">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-zinc-800">
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Code2 className="w-5 h-5 text-cyan-400" />
                      8-Page System Architecture &amp; Module Runbook Dossier
                    </h3>
                    <p className="text-xs text-zinc-400">
                      Technical documentation authored by Shivam Singh and formally released under Ref: PCS/DOC/2026/001.
                    </p>
                  </div>
                  <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 text-xs font-mono">
                    PCS/DOC/2026/001
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      num: "01",
                      title: "Muffins CapMan Core API (.NET 8 Clean Architecture)",
                      tech: ["ASP.NET Core", ".NET 8", "CQRS", "MediatR", "Dapper"],
                      points: [
                        "Domain-driven onion architecture separating Core, Application, Infrastructure, and API layers.",
                        "Sub-50ms query execution via Dapper micro-ORM and optimized index hints.",
                        "Global exception filters and RFC 7807 ProblemDetails middleware."
                      ]
                    },
                    {
                      num: "02",
                      title: "Customer Web Client (Next.js 14 & React 18)",
                      tech: ["Next.js 14", "React 18", "TypeScript", "Tailwind CSS"],
                      points: [
                        "Server-side rendering (SSR) and client-side caching via TanStack Query.",
                        "Responsive investor dashboard for Unit Purchase, SIP initiation, and KYC submission.",
                        "WebSocket state management for live NAV updates and statement generation."
                      ]
                    },
                    {
                      num: "03",
                      title: "OPENEND Mutual Fund Automated Calculation Engine",
                      tech: ["T-SQL", "Stored Procedures", "ACID", "NAV Automation"],
                      points: [
                        "Automated daily NAV recalculation across equity, fixed-income, and cash assets.",
                        "Automated Unit Purchase, Systematic Investment Plan (SIP), and DRIP dividend allocations.",
                        "Audit ledger trails compliant with SEBON mutual fund regulations."
                      ]
                    },
                    {
                      num: "04",
                      title: "Payment-API Client (.NET 4.8 / .NET Core)",
                      tech: ["ConnectIPS", "Khalti", "eSewa", "HMAC-SHA256"],
                      points: [
                        "Unified payment switch integrating ConnectIPS, eSewa, Khalti, and IMEPay.",
                        "Cryptographic HMAC-SHA256 signature verification and double-spend protection.",
                        "Automated settlement reconciliation and dispute resolution runbooks."
                      ]
                    },
                    {
                      num: "05",
                      title: "DevOps, Azure Pipelines & Docker Containerization",
                      tech: ["Azure DevOps", "Docker", "Python", "IIS Automation"],
                      points: [
                        "Multi-stage automated build & release pipelines with rollback guarantees.",
                        "Muffins Manager custom Python tool for one-click IIS application pool recycling and deployments.",
                        "Isolated staging environments mirroring production configurations."
                      ]
                    },
                    {
                      num: "06",
                      title: "MS SQL Server Schema Design & Index Tuning",
                      tech: ["SQL Server", "Index Optimization", "ETL", "Execution Plans"],
                      points: [
                        "45% latency reduction achieved by restructuring composite clustered indexes.",
                        "Normalized relational schemas handling 100K+ mutual fund investor records.",
                        "Automated DBF/FoxPro to SQL Server migration scripts for legacy IPO share ledgers."
                      ]
                    },
                    {
                      num: "07",
                      title: "Hangfire Background Task Orchestration",
                      tech: ["Hangfire", "Recurring Jobs", "Cron", "Redis/SQL State"],
                      points: [
                        "Scheduled recurring background jobs for morning NAV distribution and midnight audit closures.",
                        "Asynchronous payment verification retry queues with exponential backoff.",
                        "Dead-letter monitoring and operational alerts via Slack/Email."
                      ]
                    },
                    {
                      num: "08",
                      title: "Security, Cryptography & Credentials Vault",
                      tech: ["JWT", "HMAC", "Role-Based Access (RBAC)", "Audit Logging"],
                      points: [
                        "Role-based authorization covering branch managers, accountants, and system admins.",
                        "Encrypted configuration secrets and merchant credential rotation procedures.",
                        "Zero open vulnerabilities or data leaks during 3 Years 10 Months of audited production."
                      ]
                    }
                  ].map((m) => (
                    <div key={m.num} className="p-4 rounded-2xl bg-zinc-950/80 border border-zinc-800 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-cyan-400 font-bold text-xs bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30">
                            PART {m.num}
                          </span>
                          <h4 className="text-sm font-semibold text-zinc-100">{m.title}</h4>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {m.tech.map((t) => (
                          <span key={t} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                            {t}
                          </span>
                        ))}
                      </div>

                      <ul className="space-y-1 text-xs text-zinc-400 pl-4 list-disc">
                        {m.points.map((p, i) => (
                          <li key={i}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "signatories" && (
            <motion.div
              key="signatories"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/60 border border-zinc-800 space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    Authorized Signatories &amp; Verification Matrix
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400">
                    The following authorized executives and senior architects verified and countersigned Shivam Singh&apos;s handover and service records at PCS Capital:
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      name: "Rabina Karn",
                      role: "Receiving Engineer",
                      dept: "OPENEND Platform",
                      action: "Repository & KT Acceptance",
                      badge: "Engineer Sign-Off",
                      desc: "Formally validated and took ownership of OPENEND mutual fund source repositories, database scripts, and daily NAV runbooks."
                    },
                    {
                      name: "Dilip K. Raut",
                      role: "Team Lead & Senior Architect",
                      dept: "Muffins CapMan Division",
                      action: "Architecture & Code Review",
                      badge: "Technical Sign-Off",
                      desc: "Verified 8-page architecture runbook (PCS/DOC/2026/001), CQRS pipelines, and Payment-API library integrations."
                    },
                    {
                      name: "Mahesh Manandhar",
                      role: "Chief Operating Officer (COO)",
                      dept: "PCS Private Limited",
                      action: "Executive Service Certification",
                      badge: "Executive Sign-Off",
                      desc: "Issued formal Experience Certificate (Ref: HR:2083/84-04) certifying 3 Years 10 Months verified full-time software engineering tenure (~4 years total tenure with internship)."
                    },
                    {
                      name: "Md. Iltaf Hussain Ansari",
                      role: "Chief Executive Officer (CEO)",
                      dept: "PCS Private Limited",
                      action: "Statutory Clearance Sign-Off",
                      badge: "Company Seal",
                      desc: "Approved final employment transition clearance and release under Nepal Labor Act (Labor Act, 2074) statutory provisions."
                    }
                  ].map((s, idx) => (
                    <div key={idx} className="p-5 rounded-2xl bg-zinc-950/80 border border-zinc-800 space-y-3 flex flex-col justify-between">
                      <div>
                        <Badge className="bg-cyan-500/15 text-cyan-300 border-cyan-500/30 text-[10px] mb-2 font-mono">
                          {s.badge}
                        </Badge>
                        <h4 className="text-base font-bold text-white">{s.name}</h4>
                        <p className="text-xs text-cyan-400 font-medium">{s.role}</p>
                        <p className="text-[11px] text-zinc-500">{s.dept}</p>

                        <p className="text-xs text-zinc-400 leading-relaxed mt-3 pt-3 border-t border-zinc-850">
                          {s.desc}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-zinc-800 text-[10px] font-mono text-emerald-400 flex items-center gap-1.5">
                        <CheckCircle2 size={12} />
                        <span>{s.action} &bull; Verified</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-zinc-300">
                    <Building2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>Company Contact for Direct HR Verification: <strong>info@pcs.com.np</strong> | Phone: <strong>+977-1-5524314</strong></span>
                  </div>
                  <Badge className="bg-zinc-800 text-zinc-300 border-zinc-700 text-[10px] font-mono">
                    ESTD 1988 &bull; ISO 9001:2015
                  </Badge>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
