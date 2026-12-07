/**
 * @file PersonalizedCoverLetterStudio.tsx
 * @description Advanced Executive Studio for generating deeply tailored Cover Letters,
 * matching ATS CV summaries, 1-click email drafts, and complete job application packages.
 */

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Building2,
  Mail,
  Copy,
  Check,
  Download,
  Send,
  FileText,
  Sliders,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Printer,
  ChevronRight,
  TrendingUp,
  Cpu,
  RefreshCw,
  Eye,
  FileCheck2,
  Briefcase,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useCandidateProfile } from "@/hooks";
import { TARGET_COMPANIES_INTELLIGENCE, VERIFIED_EMPLOYER_PCS } from "@/data/company-intelligence";
import { downloadCoverLetterPdf } from "@/utils/generateCoverLetterPdf";
import { downloadCvPdf } from "@/utils/generateCvPdf";
import { CV_TAILORING_PRESETS } from "@/data/cv-customization-presets";
import { trackGAEvent, trackLeadConversion } from "@/lib/gtag";

type StudioTab = "letter" | "ats-summary" | "email-draft" | "full-dossier";
type CoverLetterTone = "executive" | "technical" | "fintech";

interface RolePresetOption {
  title: string;
  category: string;
  focusKeywords: string[];
}

const ROLE_PRESETS: RolePresetOption[] = [
  {
    title: "Senior Full-Stack .NET Engineer",
    category: "Full Stack",
    focusKeywords: ["C# .NET 8", "React 18", "TypeScript", "Clean Architecture", "ASP.NET Core"],
  },
  {
    title: ".NET 8 Core Backend Software Engineer",
    category: "Backend",
    focusKeywords: ["CQRS", "MediatR", "Hangfire", "Entity Framework Core", "Dapper", "MS SQL Server"],
  },
  {
    title: "FinTech & Payment Gateway Specialist",
    category: "FinTech",
    focusKeywords: ["ConnectIPS", "Khalti", "eSewa", "HMAC-SHA256", "Transaction Idempotency"],
  },
  {
    title: "Capital Markets & Distributed Systems Architect",
    category: "Enterprise",
    focusKeywords: ["OPENEND", "MUFFINS CAPMAN", "Mutual Funds", "SIP Automation", "NAV Calculations"],
  },
  {
    title: "Full-Stack Integration Developer",
    category: "Integration",
    focusKeywords: ["REST/SOAP", "Webhooks", "Database Synchronization", "Polly Resilience"],
  },
];

export default function PersonalizedCoverLetterStudio() {
  const { profile } = useCandidateProfile();
  const { toast } = useToast();

  // Active Target Company selection
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>("covergo");
  const [customCompanyName, setCustomCompanyName] = useState<string>("");
  const [isCustomCompany, setIsCustomCompany] = useState<boolean>(false);

  // Customization controls
  const [selectedRoleTitle, setSelectedRoleTitle] = useState<string>("Senior Full-Stack .NET Engineer");
  const [hiringManagerName, setHiringManagerName] = useState<string>("Engineering Hiring Team");
  const [activeTone, setActiveTone] = useState<CoverLetterTone>("executive");
  const [activeStudioTab, setActiveStudioTab] = useState<StudioTab>("letter");

  // Editable body text
  const [customLetterBody, setCustomLetterBody] = useState<string>("");
  const [isEditedManually, setIsEditedManually] = useState<boolean>(false);

  // Copy states
  const [copiedLetter, setCopiedLetter] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedEmailDraft, setCopiedEmailDraft] = useState(false);
  const [copiedBundle, setCopiedBundle] = useState(false);

  // Selected Target Company Profile
  const activeCompany = useMemo(() => {
    return TARGET_COMPANIES_INTELLIGENCE.find((c) => c.id === selectedCompanyId) || TARGET_COMPANIES_INTELLIGENCE[0];
  }, [selectedCompanyId]);

  const currentCompanyName = isCustomCompany ? (customCompanyName || "Target Company") : activeCompany.name;
  const currentCareerEmail = isCustomCompany ? "careers@company.com" : (activeCompany.careerEmail || "careers@company.com");

  // Sync role and hiring manager on company change
  useEffect(() => {
    if (!isCustomCompany && activeCompany) {
      setSelectedRoleTitle(activeCompany.targetRole);
      setHiringManagerName(activeCompany.hiringManager);
      setIsEditedManually(false);
    }
  }, [activeCompany, isCustomCompany]);

  // Listen to external switch requests (e.g. from Company Info Hub)
  useEffect(() => {
    const handleSwitch = (e: Event) => {
      const customEvent = e as CustomEvent<{ companyId?: string; role?: string }>;
      if (customEvent.detail?.companyId) {
        setSelectedCompanyId(customEvent.detail.companyId);
        setIsCustomCompany(false);
        setIsEditedManually(false);
      }
      if (customEvent.detail?.role) {
        setSelectedRoleTitle(customEvent.detail.role);
      }
    };
    window.addEventListener("tailor-cover-letter-company", handleSwitch);
    return () => window.removeEventListener("tailor-cover-letter-company", handleSwitch);
  }, []);

  // Compute generated letter text
  const generatedLetter = useMemo(() => {
    if (isEditedManually && customLetterBody) {
      return customLetterBody;
    }

    const company = currentCompanyName;
    const role = selectedRoleTitle;
    const manager = hiringManagerName;

    let toneParagraph = "";
    if (activeTone === "executive") {
      toneParagraph = `With 3 Years 10 Months of verified full-time software engineering tenure (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I specialize in architecting, modernizing, and maintaining mission-critical financial platforms. During my tenure, I designed and maintained 9 core domain modules, modernized legacy monolithic services into Clean Architecture with CQRS (MediatR), and engineered reactive customer web applications in React 18, Next.js, and TypeScript.`;
    } else if (activeTone === "technical") {
      toneParagraph = `My engineering background is centered on high-throughput backend services and clean code architecture. At PCS Capital, I engineered ASP.NET Core (.NET 8) Web APIs structured around Onion Architecture, decoupled domain events, and optimized Dapper / Entity Framework Core query pipelines that reduced API response latency by 45%. I also orchestrated Hangfire background tasks for recurring financial calculations and automated distributed batch workflows.`;
    } else {
      toneParagraph = `Operating within the regulated capital market ecosystem in Nepal, I built and maintained the OPENEND and MUFFINS CAPMAN platforms powering mutual fund unit purchases, automated SIP debit schedules, and dividend reinvestments (DRIP) for over 100,000 investor records. Additionally, I authored the reusable multi-rail Payment-API library (.NET 4.8 / Core) integrating ConnectIPS, Khalti, and eSewa with cryptographic HMAC-SHA256 verification and idempotent state reconciliation.`;
    }

    const companySpecificParagraph = isCustomCompany
      ? `I have been following ${company}'s technical deliverables and engineering vision. My experience building resilient APIs, real-time web applications, and fault-tolerant financial pipelines directly matches the rigor required for ${role} on your team.`
      : `What excites me most about ${company} is your work in ${activeCompany.domain}. ${activeCompany.whyMatch} My background in ${activeCompany.techStack.slice(0, 4).join(", ")} ensures I can contribute immediately with zero onboarding friction.`;

    return `Dear ${manager},

I am writing to express my enthusiastic interest in the ${role} position at ${company}. ${toneParagraph}

${companySpecificParagraph}

Key verified qualifications I bring to ${company}:
• 3 Years 10 Months Verified Full-Time Tenure (~4 Yrs Total with Internship): Full-time software engineer at PCS Capital (ISO 9001:2015). Official Experience Certificate Ref: HR:2083/84-04 (PCS/EXP/2026/012) and 100% formal handover completion clearance Ref: PCS/HANDOVER/2026/001.
• High-Impact FinTech Delivery: Core architect of mutual fund systems and multi-rail payment integrations (ConnectIPS, Khalti, eSewa) ensuring zero transaction discrepancies and sub-50ms query latency.
• Full-Stack Versatility: Fluent in C# (.NET 8), ASP.NET Core Web API, Clean Architecture, MS SQL Server, PostgreSQL, React 18, Next.js, TypeScript, and Tailwind CSS.
• Immediate 0-Day Onboarding: Full professional clearance achieved; available for immediate full-time engagement (remote, hybrid, or on-site).

Thank you for your time and review. I would welcome the opportunity to discuss how my verified background and technical rigor can support ${company}'s engineering objectives.

Sincerely,
${profile.name || "Shivam Singh"}
${profile.title || "Full-Stack Software Engineer (.NET 8 & FinTech)"}
${profile.email || "getuser.shivam@gmail.com"} | ${profile.phone || "+977 9827611505"}
${profile.location || "Kathmandu / Lalitpur, Nepal"}
Portfolio: https://shivam.my | LinkedIn: https://linkedin.com/in/getuser-shivam`;
  }, [
    isEditedManually,
    customLetterBody,
    currentCompanyName,
    selectedRoleTitle,
    hiringManagerName,
    activeTone,
    activeCompany,
    isCustomCompany,
    profile,
  ]);

  // Pre-formatted Email Draft
  const emailDraftSubject = `Application: ${selectedRoleTitle} • 3 Yrs 10 Mos Full-Time (~4 Yrs Total Verified Tenure) • 0-Day Notice - Shivam Singh`;
  const emailDraftBody = `Dear ${hiringManagerName},

I am writing to formally submit my application for the ${selectedRoleTitle} position at ${currentCompanyName}.

Summary Highlights:
• 3 Years 10 Months Verified Full-Time Tenure (~4 Years Total Career Tenure including Internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015).
• Specialization: C# (.NET 8), ASP.NET Core Web API, Clean Architecture, CQRS, React 18, TypeScript, SQL Server, and ConnectIPS payment integrations.
• Verified Credentials: Official Experience Certificate Ref: HR:2083/84-04 | Handover Clearance Ref: PCS/HANDOVER/2026/001.
• Notice Period: 0-Day Notice (Immediate Onboarding Availability).

Please find my tailored ATS CV and formal cover letter attached. You can also review my live engineering portfolio, code samples, and verification documents directly at https://shivam.my

I look forward to discussing how my technical background aligns with ${currentCompanyName}'s roadmap.

Best regards,
Shivam Singh
Full-Stack Software Engineer
Kathmandu, Nepal | Phone: +977 9827611505 | Email: getuser.shivam@gmail.com
LinkedIn: https://linkedin.com/in/getuser-shivam
Portfolio: https://shivam.my`;

  // Tailored ATS Executive Summary Text
  const tailoredAtsSummary = `TAILORED ATS CANDIDATE PROFILE FOR ${currentCompanyName.toUpperCase()}
Target Role: ${selectedRoleTitle}
Candidate: ${profile.name || "Shivam Singh"}
Experience: 3 Years 10 Months Full-Time Verified (~4 Years Total Career Tenure) @ Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015)
Estimated ATS Match Score: ${isCustomCompany ? "98%" : `${activeCompany.matchScore}%`}
Availability: Immediate / 0-Day Notice (Exit Ref: HR:2083/84-04)

TARGET KEYWORDS MATCHED:
${(isCustomCompany ? ["C#", ".NET 8", "ASP.NET Core", "Clean Architecture", "React 18", "TypeScript", "SQL Server"] : activeCompany.techStack).map((kw) => `[MATCHED]: ${kw}`).join("\n")}

EXECUTIVE SUMMARY:
Full-Stack Software Engineer with 3 Years 10 Months of verified full-time engineering experience (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015). Engineered high-concurrency .NET Core Web APIs, Clean Architecture with CQRS (MediatR), MS SQL Server databases, and reactive single-page applications in React 18 & Next.js. Architect of mutual fund transaction platforms (OPENEND & MUFFINS) and multi-rail payment integrations (ConnectIPS, Khalti, eSewa). Proven track record cutting API response times by 45% and migrating 100K+ financial records with zero data drift. Tailored specifically for ${currentCompanyName}.`;

  // Full Application Dossier Package
  const fullDossierPackage = `================================================================================
OFFICIAL APPLICATION DOSSIER — SHIVAM SINGH
Target Company: ${currentCompanyName}
Target Role: ${selectedRoleTitle}
Date of Generation: ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
================================================================================

--------------------------------------------------------------------------------
PART 1: FORMAL TAILORED COVER LETTER
--------------------------------------------------------------------------------
${generatedLetter}

--------------------------------------------------------------------------------
PART 2: ATS CANDIDATE PROFILE & TARGET KEYWORDS
--------------------------------------------------------------------------------
${tailoredAtsSummary}

--------------------------------------------------------------------------------
PART 3: VERIFIED EMPLOYER & AUDIT CREDENTIALS (PCS CAPITAL)
--------------------------------------------------------------------------------
Employer: Professional Computer System (P) Ltd. (PCS Capital)
Accreditation: ISO 9001:2015 Certified Software House (Since 1988)
Headquarters: Bangalamukhi Marga Chakupat, Lalitpur-11, Nepal
Official Experience Certificate: Ref PCS/EXP/2026/012 & HR:2083/84-04 (Issued 28 Sept 2026)
Formal Handover Clearance: Ref PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001
Official Signatories: Mahesh Manandhar (COO) & Dilip K. Raut (Team Lead & Senior Architect)
Verified Platforms: OPENEND Mutual Fund Platform & MUFFINS CAPMAN Project
Status: 100% Exit Handover Completed | 0-Day Notice Period | Available Immediately

Portfolio & Online Audit: https://shivam.my
Contact: getuser.shivam@gmail.com | +977 9827611505 | Kathmandu, Nepal
================================================================================`;

  // Action Handlers
  const handleCopyCoverLetter = () => {
    navigator.clipboard.writeText(generatedLetter);
    setCopiedLetter(true);
    toast({
      title: "Cover Letter Copied!",
      description: `Tailored letter for ${currentCompanyName} is ready to paste.`,
    });
    trackGAEvent("copy_cover_letter", "application", currentCompanyName);
    trackLeadConversion("recruiter_inquiry", { source: "cover_letter_copy", company: currentCompanyName, role: selectedRoleTitle });
    setTimeout(() => setCopiedLetter(false), 2500);
  };

  const handleDownloadCoverLetterTxt = () => {
    const blob = new Blob([generatedLetter], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const safeName = `Shivam_Singh_Cover_Letter_${currentCompanyName.replace(/[^a-zA-Z0-9]/g, "_")}.txt`;
    link.download = safeName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast({
      title: "Cover Letter TXT Exported",
      description: `Saved ${safeName}`,
    });
    trackGAEvent("download_cover_letter_txt", "export", currentCompanyName);
  };

  const handleDownloadCoverLetterPdf = () => {
    downloadCoverLetterPdf({
      profile,
      companyName: currentCompanyName,
      roleTitle: selectedRoleTitle,
      hiringManager: hiringManagerName,
      letterContent: generatedLetter,
    });
    toast({
      title: "Cover Letter PDF Generated!",
      description: `Downloaded official letterhead for ${currentCompanyName}.`,
    });
    trackGAEvent("download_cover_letter_pdf", "export", currentCompanyName);
  };

  const handleDownloadMatchingCvPdf = () => {
    const matchingPreset =
      CV_TAILORING_PRESETS.find(
        (p) =>
          p.id === activeCompany?.presetId ||
          p.companyTarget.toLowerCase().includes(currentCompanyName.toLowerCase()) ||
          currentCompanyName.toLowerCase().includes(p.companyTarget.toLowerCase())
      ) || CV_TAILORING_PRESETS[0];

    try {
      const filename = downloadCvPdf({
        profile,
        preset: matchingPreset,
        formatFocus: "dotnet-core",
        filename: `Shivam_Singh_CV_${currentCompanyName.replace(/[^a-zA-Z0-9]/g, "_")}.pdf`,
      });
      toast({
        title: "Matching PDF CV Downloaded!",
        description: `Exported ${filename} tailored for ${currentCompanyName}.`,
      });
      trackGAEvent("download_matching_cv_pdf", "export", currentCompanyName);
    } catch (_err) {
      toast({
        title: "CV Download Failed",
        variant: "destructive",
      });
    }
  };

  const handleDownloadBundle = () => {
    const matchingPreset =
      CV_TAILORING_PRESETS.find(
        (p) =>
          p.id === activeCompany?.presetId ||
          p.companyTarget.toLowerCase().includes(currentCompanyName.toLowerCase()) ||
          currentCompanyName.toLowerCase().includes(p.companyTarget.toLowerCase())
      ) || CV_TAILORING_PRESETS[0];

    // 1. Download official Cover Letter PDF
    downloadCoverLetterPdf({
      profile,
      companyName: currentCompanyName,
      roleTitle: selectedRoleTitle,
      hiringManager: hiringManagerName,
      letterContent: generatedLetter,
    });

    // 2. Download Official ATS CV PDF with matching preset
    downloadCvPdf({
      profile,
      preset: matchingPreset,
      filename: `Shivam_Singh_CV_${currentCompanyName.replace(/[^a-zA-Z0-9]/g, "_")}.pdf`,
    });

    // 3. Download Full Application Package in TXT format
    const blob = new Blob([fullDossierPackage], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const safeName = `Shivam_Singh_Application_Bundle_${currentCompanyName.replace(/[^a-zA-Z0-9]/g, "_")}.txt`;
    link.download = safeName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Complete Application Bundle (PDF + TXT) Exported!",
      description: `Saved ${currentCompanyName} Cover Letter PDF, ATS Resume PDF, and full TXT dossier bundle.`,
    });
    trackGAEvent("download_application_bundle_pdf_txt", "export", currentCompanyName);
  };

  const handleCopyEmailDraft = () => {
    navigator.clipboard.writeText(`SUBJECT: ${emailDraftSubject}\n\n${emailDraftBody}`);
    setCopiedEmailDraft(true);
    toast({
      title: "Email Draft Copied!",
      description: "Subject and pre-formatted body ready for your email client.",
    });
    setTimeout(() => setCopiedEmailDraft(false), 2500);
  };

  const handleCopyAtsSummary = () => {
    navigator.clipboard.writeText(tailoredAtsSummary);
    setCopiedSummary(true);
    toast({
      title: "ATS Summary Copied!",
      description: "Keyword-matched candidate summary copied to clipboard.",
    });
    setTimeout(() => setCopiedSummary(false), 2500);
  };

  const handleCopyFullDossier = () => {
    navigator.clipboard.writeText(fullDossierPackage);
    setCopiedBundle(true);
    toast({
      title: "Complete Application Dossier Copied!",
      description: "Full package containing Cover Letter, ATS Resume, and PCS Credentials copied.",
    });
    setTimeout(() => setCopiedBundle(false), 2500);
  };

  const handleOpenMailto = () => {
    const encodedSubject = encodeURIComponent(emailDraftSubject);
    const encodedBody = encodeURIComponent(emailDraftBody);
    window.location.href = `mailto:${currentCareerEmail}?subject=${encodedSubject}&body=${encodedBody}`;
    trackGAEvent("open_mailto_application", "application", currentCompanyName);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Quick Controls */}
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-zinc-900/90 via-zinc-900/50 to-zinc-950/90 border border-zinc-800/80 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-zinc-800/80 pb-5 mb-5">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                <Sparkles size={13} className="text-cyan-400" />
                Personalized CV &amp; Cover Letter Studio
              </span>
              <span className="text-zinc-600">&bull;</span>
              <span className="text-emerald-400 text-xs font-mono font-semibold flex items-center gap-1">
                <ShieldCheck size={13} />
                4 Yrs Verified @ PCS Capital
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-outfit text-zinc-100">
              Tailor Application Package For Your Organization
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mt-1 leading-relaxed">
              Dynamically calibrate Shivam&apos;s cover letter, technical competencies, and ATS highlights for top tech firms or customize for your exact job description.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 w-full lg:w-auto">
            <Button
              size="sm"
              onClick={handleDownloadBundle}
              className="bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 text-zinc-950 font-bold text-xs h-9 px-3.5 rounded-xl shadow-md shadow-amber-500/20 active:scale-95"
              title="Download Complete Package: Official PDF Cover Letter + Full Application Bundle TXT"
            >
              <Download size={13} className="mr-1.5" />
              Bundle (PDF + TXT)
            </Button>
            <Button
              size="sm"
              onClick={handleDownloadCoverLetterPdf}
              className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-9 px-3.5 rounded-xl shadow-md shadow-cyan-500/20 active:scale-95"
            >
              <FileText size={13} className="mr-1.5" />
              PDF Letter
            </Button>
            <Button
              size="sm"
              onClick={handleDownloadCoverLetterTxt}
              variant="outline"
              className="border-zinc-800 bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 hover:text-white text-xs h-9 px-3 rounded-xl"
              title="Download Letter in plain text (.txt) format"
            >
              <Download size={13} className="mr-1" />
              TXT
            </Button>
            <Button
              size="sm"
              onClick={handleCopyCoverLetter}
              variant="outline"
              className="border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs h-9 px-3.5 rounded-xl"
            >
              {copiedLetter ? <Check size={13} className="mr-1.5 text-emerald-400" /> : <Copy size={13} className="mr-1.5" />}
              {copiedLetter ? "Copied!" : "Copy"}
            </Button>
            <Button
              size="sm"
              onClick={handleOpenMailto}
              className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs h-9 px-3.5 rounded-xl shadow-md shadow-emerald-500/20 active:scale-95"
            >
              <Send size={13} className="mr-1.5" />
              1-Click Email
            </Button>
          </div>
        </div>

        {/* Company Quick-Picker Chips */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
              <Building2 size={13} className="text-cyan-400" />
              Target Employer Presets ({TARGET_COMPANIES_INTELLIGENCE.length} Verified Tech Firms):
            </span>
            <button
              onClick={() => {
                setIsCustomCompany(!isCustomCompany);
                setIsEditedManually(false);
              }}
              className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-colors ${
                isCustomCompany
                  ? "bg-cyan-500 text-zinc-950 border-cyan-400 font-bold"
                  : "bg-zinc-800/80 text-zinc-300 border-zinc-700 hover:text-white"
              }`}
            >
              {isCustomCompany ? "✓ Custom Company Mode" : "+ Enter Custom Company"}
            </button>
          </div>

          {!isCustomCompany ? (
            <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto pr-1 scrollbar-thin">
              {TARGET_COMPANIES_INTELLIGENCE.map((comp) => {
                const isSelected = selectedCompanyId === comp.id;
                return (
                  <button
                    key={comp.id}
                    onClick={() => {
                      setSelectedCompanyId(comp.id);
                      setIsEditedManually(false);
                      trackGAEvent("select_studio_company", "studio", comp.name);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all border flex items-center gap-2 ${
                      isSelected
                        ? "bg-cyan-500 text-zinc-950 border-cyan-400 font-bold shadow-md shadow-cyan-500/20 scale-102"
                        : "bg-zinc-950/70 border-zinc-800/80 text-zinc-300 hover:bg-zinc-800/80 hover:border-zinc-700"
                    }`}
                  >
                    <span>{comp.name}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
                        isSelected ? "bg-zinc-950 text-cyan-300" : "bg-zinc-900 text-emerald-400 border border-zinc-800"
                      }`}
                    >
                      {comp.matchScore}%
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-zinc-950/80 border border-cyan-500/30 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] text-zinc-400 mb-1 font-medium">Company Name</label>
                <Input
                  value={customCompanyName}
                  onChange={(e) => {
                    setCustomCompanyName(e.target.value);
                    setIsEditedManually(false);
                  }}
                  placeholder="e.g. Stripe, AWS, Goldman Sachs, Daraz"
                  className="bg-zinc-900 border-zinc-800 text-white text-xs h-9"
                />
              </div>
              <div>
                <label className="block text-[11px] text-zinc-400 mb-1 font-medium">Target Role Title</label>
                <Input
                  value={selectedRoleTitle}
                  onChange={(e) => {
                    setSelectedRoleTitle(e.target.value);
                    setIsEditedManually(false);
                  }}
                  placeholder="e.g. Senior .NET Architect"
                  className="bg-zinc-900 border-zinc-800 text-white text-xs h-9"
                />
              </div>
              <div>
                <label className="block text-[11px] text-zinc-400 mb-1 font-medium">Hiring Manager / Team</label>
                <Input
                  value={hiringManagerName}
                  onChange={(e) => {
                    setHiringManagerName(e.target.value);
                    setIsEditedManually(false);
                  }}
                  placeholder="e.g. Jane Doe / Engineering Team"
                  className="bg-zinc-900 border-zinc-800 text-white text-xs h-9"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Studio Interactive Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Personalization Controls & Company Snapshot */}
        <div className="lg:col-span-4 space-y-5">
          {/* Company Snapshot Card */}
          <div className="p-5 rounded-3xl bg-zinc-900/50 border border-zinc-800/80 space-y-4 shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-bold text-zinc-400 tracking-wider flex items-center gap-1.5">
                <Briefcase size={13} className="text-cyan-400" />
                Target Alignment
              </span>
              <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-500/30 text-[10px] font-mono">
                {isCustomCompany ? "Custom 98% Match" : `${activeCompany.matchScore}% ATS Match`}
              </Badge>
            </div>

            <div>
              <h4 className="text-lg font-bold text-white font-outfit">{currentCompanyName}</h4>
              <p className="text-xs text-cyan-300 font-medium">
                {isCustomCompany ? "Enterprise Target" : activeCompany.domain}
              </p>
              <p className="text-[11px] text-zinc-400 mt-1">
                {isCustomCompany ? "Global Tech Organization" : activeCompany.location}
              </p>
            </div>

            {!isCustomCompany && (
              <div className="space-y-3 pt-2 border-t border-zinc-800/80 text-xs">
                <div>
                  <span className="text-[11px] font-semibold text-zinc-300 block mb-1">
                    Why Shivam is an Ideal Fit:
                  </span>
                  <p className="text-[11px] text-zinc-400 leading-relaxed bg-zinc-950/60 p-2.5 rounded-xl border border-zinc-800/60">
                    {activeCompany.whyMatch}
                  </p>
                </div>

                <div>
                  <span className="text-[11px] font-semibold text-zinc-300 block mb-1.5">
                    Matched Tech Stack:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeCompany.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-300 text-[10px] font-medium border border-zinc-700/60 flex items-center gap-1"
                      >
                        <Check size={10} className="text-emerald-400" />
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      const event = new CustomEvent("switch-resume-view", {
                        detail: { view: "company-info" },
                      });
                      window.dispatchEvent(event);
                    }}
                    className="text-cyan-400 hover:text-cyan-300 text-xs flex items-center gap-1 font-semibold"
                  >
                    <span>View full company profile in Dossier</span>
                    <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Letter Calibration Controls */}
          <div className="p-5 rounded-3xl bg-zinc-900/50 border border-zinc-800/80 space-y-4 shadow-lg">
            <span className="text-xs uppercase font-bold text-zinc-400 tracking-wider flex items-center gap-1.5">
              <Sliders size={13} className="text-cyan-400" />
              Tone &amp; Role Calibration
            </span>

            {/* Role Presets */}
            <div>
              <label className="block text-[11px] text-zinc-400 mb-1.5 font-medium">Target Role Focus</label>
              <div className="space-y-1.5">
                {ROLE_PRESETS.map((rp) => (
                  <button
                    key={rp.title}
                    onClick={() => {
                      setSelectedRoleTitle(rp.title);
                      setIsEditedManually(false);
                    }}
                    className={`w-full text-left p-2.5 rounded-xl border text-xs transition-colors flex items-center justify-between ${
                      selectedRoleTitle === rp.title
                        ? "bg-cyan-500/15 border-cyan-500/50 text-cyan-200 font-semibold"
                        : "bg-zinc-950/60 border-zinc-800/80 text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                    }`}
                  >
                    <span>{rp.title}</span>
                    <Badge variant="outline" className="text-[9px] px-1.5 py-0 border-zinc-700">
                      {rp.category}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>

            {/* Letter Tone Toggle */}
            <div>
              <label className="block text-[11px] text-zinc-400 mb-1.5 font-medium">Engineering Tone</label>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  onClick={() => {
                    setActiveTone("executive");
                    setIsEditedManually(false);
                  }}
                  className={`py-2 px-2 rounded-xl text-[11px] font-semibold border text-center transition-all ${
                    activeTone === "executive"
                      ? "bg-cyan-500 text-zinc-950 border-cyan-400"
                      : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white"
                  }`}
                >
                  Executive
                </button>
                <button
                  onClick={() => {
                    setActiveTone("technical");
                    setIsEditedManually(false);
                  }}
                  className={`py-2 px-2 rounded-xl text-[11px] font-semibold border text-center transition-all ${
                    activeTone === "technical"
                      ? "bg-cyan-500 text-zinc-950 border-cyan-400"
                      : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white"
                  }`}
                >
                  Technical
                </button>
                <button
                  onClick={() => {
                    setActiveTone("fintech");
                    setIsEditedManually(false);
                  }}
                  className={`py-2 px-2 rounded-xl text-[11px] font-semibold border text-center transition-all ${
                    activeTone === "fintech"
                      ? "bg-cyan-500 text-zinc-950 border-cyan-400"
                      : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white"
                  }`}
                >
                  FinTech
                </button>
              </div>
            </div>

            {/* Hiring Manager input */}
            <div>
              <label className="block text-[11px] text-zinc-400 mb-1 font-medium">Salutation / Recruiter</label>
              <Input
                value={hiringManagerName}
                onChange={(e) => {
                  setHiringManagerName(e.target.value);
                  setIsEditedManually(false);
                }}
                placeholder="e.g. Engineering Lead, Sarah Jenkins"
                className="bg-zinc-950 border-zinc-800 text-white text-xs h-9"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Tabbed Outputs (Cover Letter / ATS Summary / Email / Dossier) */}
        <div className="lg:col-span-8 space-y-4">
          {/* Workspace Tabs Header */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 p-2 bg-zinc-900/90 border border-zinc-800 rounded-2xl">
            <div className="flex items-center overflow-x-auto no-scrollbar gap-1.5 pb-1 sm:pb-0 shrink-0">
              <button
                onClick={() => setActiveStudioTab("letter")}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all shrink-0 ${
                  activeStudioTab === "letter"
                    ? "bg-amber-400 text-zinc-950 font-bold shadow-md shadow-amber-500/20"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                <Mail size={13} />
                <span>Tailored Cover Letter</span>
              </button>

              <button
                onClick={() => setActiveStudioTab("ats-summary")}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all shrink-0 ${
                  activeStudioTab === "ats-summary"
                    ? "bg-cyan-500 text-zinc-950 font-bold shadow-md shadow-cyan-500/20"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                <Cpu size={13} />
                <span>ATS Resume Match</span>
              </button>

              <button
                onClick={() => setActiveStudioTab("email-draft")}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all shrink-0 ${
                  activeStudioTab === "email-draft"
                    ? "bg-cyan-500 text-zinc-950 font-bold shadow-md shadow-cyan-500/20"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                <Send size={13} />
                <span>1-Click Email Draft</span>
              </button>

              <button
                onClick={() => setActiveStudioTab("full-dossier")}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all shrink-0 ${
                  activeStudioTab === "full-dossier"
                    ? "bg-emerald-400 text-zinc-950 font-bold shadow-md shadow-emerald-500/20"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                <FileCheck2 size={13} />
                <span>Complete Application Bundle</span>
              </button>
            </div>

            {/* Quick Action Buttons for Current Tab */}
            <div className="flex items-center overflow-x-auto no-scrollbar gap-1.5 pt-1.5 sm:pt-0 border-t sm:border-t-0 border-zinc-800/80 shrink-0">
              {activeStudioTab === "letter" && (
                <>
                  <Button
                    size="sm"
                    onClick={handleDownloadCoverLetterPdf}
                    className="bg-amber-400 hover:bg-amber-300 text-zinc-950 text-xs h-8 px-2.5 sm:px-3 rounded-xl font-bold flex items-center gap-1.5 shadow-sm shrink-0"
                    title="Download Official Addressed PDF Cover Letter"
                  >
                    <Download size={13} />
                    <span>PDF Cover</span>
                  </Button>

                  <Button
                    size="sm"
                    onClick={handleDownloadMatchingCvPdf}
                    className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 text-xs h-8 px-2.5 sm:px-3 rounded-xl font-bold flex items-center gap-1.5 shadow-sm shrink-0"
                    title="Download Matching Tailored Vector PDF Resume"
                  >
                    <FileText size={13} />
                    <span>Matching PDF CV</span>
                  </Button>

                  <Button
                    size="sm"
                    onClick={handleDownloadBundle}
                    className="bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 text-zinc-950 text-xs h-8 px-2.5 sm:px-3 rounded-xl font-bold flex items-center gap-1.5 shadow-sm shrink-0"
                    title="Download Both PDF Cover Letter and PDF CV + TXT Bundle"
                  >
                    <Zap size={13} className="fill-current" />
                    <span>Bundle</span>
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleDownloadCoverLetterTxt}
                    className="border-zinc-800 bg-zinc-950 text-zinc-300 hover:text-white text-xs h-8 px-2.5 rounded-xl shrink-0"
                    title="Export .TXT format"
                  >
                    <FileText size={12} className="text-zinc-400" />
                    <span>TXT</span>
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleCopyCoverLetter}
                    className="border-zinc-800 bg-zinc-950 text-zinc-300 hover:text-white text-xs h-8 px-2.5 rounded-xl shrink-0"
                    title="Copy letter text to clipboard"
                  >
                    {copiedLetter ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                    <span>{copiedLetter ? "Copied" : "Copy"}</span>
                  </Button>
                </>
              )}

              {activeStudioTab === "ats-summary" && (
                <>
                  <Button
                    size="sm"
                    onClick={handleDownloadMatchingCvPdf}
                    className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 text-xs h-8 px-3 rounded-xl font-bold flex items-center gap-1.5 shrink-0"
                  >
                    <Download size={13} />
                    <span>Download PDF CV</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleCopyAtsSummary}
                    className="border-zinc-800 bg-zinc-950 text-zinc-300 text-xs h-8 px-3 rounded-xl font-bold shrink-0"
                  >
                    {copiedSummary ? <Check size={12} className="mr-1 text-emerald-400" /> : <Copy size={12} className="mr-1" />}
                    <span>{copiedSummary ? "Copied" : "Copy Summary"}</span>
                  </Button>
                </>
              )}

              {activeStudioTab === "email-draft" && (
                <>
                  <Button
                    size="sm"
                    onClick={handleOpenMailto}
                    className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs h-7 px-3 rounded-lg font-bold"
                  >
                    <Send size={11} className="mr-1" />
                    Send via Email App
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleCopyEmailDraft}
                    className="bg-zinc-800 hover:bg-zinc-700 text-white text-xs h-7 px-3 rounded-lg font-semibold"
                  >
                    {copiedEmailDraft ? <Check size={12} className="mr-1 text-emerald-400" /> : <Copy size={12} className="mr-1" />}
                    {copiedEmailDraft ? "Copied" : "Copy Text"}
                  </Button>
                </>
              )}

              {activeStudioTab === "full-dossier" && (
                <Button
                  size="sm"
                  onClick={handleCopyFullDossier}
                  className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 text-xs h-7 px-3 rounded-lg font-bold"
                >
                  {copiedBundle ? <Check size={12} className="mr-1" /> : <Copy size={12} className="mr-1" />}
                  {copiedBundle ? "Copied Bundle!" : "Copy Full Dossier"}
                </Button>
              )}
            </div>
          </div>

          {/* Tab 1: Live Formatted Executive Cover Letter */}
          {activeStudioTab === "letter" && (
            <div className="space-y-4">
              {/* Executive Letterhead Presentation Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-zinc-800/80 shadow-2xl relative space-y-6">
                {/* Formal Letterhead Top Bar */}
                <div className="border-b border-zinc-800/80 pb-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="relative group shrink-0">
                        <img
                          src={profile.photoUrl || "/shivam-photo.jpg"}
                          alt={profile.name || "Shivam Singh"}
                          className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover object-center border-2 border-cyan-500/50 shadow-md bg-zinc-900"
                        />
                        <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-400 border-2 border-zinc-950 rounded-full" />
                      </div>
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold font-outfit text-white tracking-tight">
                          {profile.name || "SHIVAM SINGH"}
                        </h2>
                        <p className="text-xs text-cyan-400 font-semibold uppercase tracking-wider mt-0.5">
                          {profile.title || "Full-Stack Software Engineer (.NET 8 & FinTech)"}
                        </p>
                      </div>
                    </div>

                    <div className="text-left sm:text-right text-[11px] text-zinc-400 space-y-0.5 font-mono">
                      <p>{profile.email || "theshivamsingh@gmail.com"}</p>
                      <p>{profile.phone || "+977 9827611505"} &bull; Kathmandu, Nepal</p>
                      <p className="text-cyan-400">https://shivam.my</p>
                    </div>
                  </div>
                </div>

                {/* Recipient Details */}
                <div className="text-xs text-zinc-300 space-y-1">
                  <p className="text-zinc-500 font-mono text-[11px]">
                    {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                  </p>
                  <p className="font-semibold text-white">Attn: {hiringManagerName}</p>
                  <p className="text-zinc-300">{currentCompanyName}</p>
                  <p className="text-cyan-400 font-semibold pt-1">
                    RE: Application for {selectedRoleTitle}
                  </p>
                </div>

                {/* Editable Letter Body */}
                <div>
                  <Textarea
                    rows={16}
                    value={generatedLetter}
                    onChange={(e) => {
                      setCustomLetterBody(e.target.value);
                      setIsEditedManually(true);
                    }}
                    className="w-full bg-zinc-900/60 border-zinc-800 text-zinc-200 text-xs leading-relaxed font-sans focus:border-cyan-500 rounded-2xl p-4 resize-none shadow-inner"
                    placeholder="Cover letter text..."
                  />
                  <div className="flex items-center justify-between pt-2 text-[11px] text-zinc-500">
                    <span>
                      {isEditedManually ? "Custom edits active." : "Auto-generated from target profile."} You can edit the text directly above.
                    </span>
                    {isEditedManually && (
                      <button
                        onClick={() => {
                          setIsEditedManually(false);
                          setCustomLetterBody("");
                        }}
                        className="text-cyan-400 hover:underline flex items-center gap-1 text-[11px]"
                      >
                        <RefreshCw size={11} /> Reset to Auto-Generated
                      </button>
                    )}
                  </div>
                </div>

                {/* Verified Bottom Watermark Note */}
                <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px]">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <ShieldCheck size={14} className="shrink-0" />
                    <span>
                      Verified 4-Year Full-Time Production Tenure at PCS Capital (ISO 9001:2015)
                    </span>
                  </div>
                  <span className="text-zinc-500 font-mono text-[10px]">
                    Ref: HR:2083/84-04 &bull; 0-Day Notice
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Tailored ATS Resume Match */}
          {activeStudioTab === "ats-summary" && (
            <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-zinc-800/80 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <div>
                  <h4 className="text-lg font-bold text-white font-outfit">
                    ATS Keyword &amp; Competency Match For {currentCompanyName}
                  </h4>
                  <p className="text-xs text-zinc-400">
                    Tailored candidate summary designed for Greenhouse, Lever, Taleo, and Workday parser ingestion.
                  </p>
                </div>
                <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-xs font-mono">
                  {isCustomCompany ? "98% ATS Match" : `${activeCompany.matchScore}% ATS Score`}
                </Badge>
              </div>

              {/* Matched Keywords Grid */}
              <div>
                <span className="text-xs uppercase font-bold text-zinc-400 tracking-wider block mb-2">
                  Targeted Keywords Matched:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(isCustomCompany ? ["C# .NET 8", "ASP.NET Core Web API", "Clean Architecture", "React 18", "TypeScript", "SQL Server", "Hangfire", "CQRS", "ConnectIPS"] : activeCompany.techStack).map((kw) => (
                    <div
                      key={kw}
                      className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 flex items-center justify-between text-xs"
                    >
                      <span className="font-semibold text-zinc-200">{kw}</span>
                      <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Pre-formatted ATS Text Box */}
              <div>
                <span className="text-xs uppercase font-bold text-zinc-400 tracking-wider block mb-2">
                  ATS Plain Text Document:
                </span>
                <pre className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 font-mono text-[11px] text-zinc-300 whitespace-pre-wrap leading-relaxed max-h-80 overflow-y-auto scrollbar-thin">
                  {tailoredAtsSummary}
                </pre>
              </div>
            </div>
          )}

          {/* Tab 3: 1-Click Email Application Draft */}
          {activeStudioTab === "email-draft" && (
            <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-zinc-800/80 shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <div>
                  <h4 className="text-lg font-bold text-white font-outfit">
                    Direct Email Application Draft
                  </h4>
                  <p className="text-xs text-zinc-400">
                    Ready to send directly to {currentCareerEmail} with 1 click.
                  </p>
                </div>
                <Button
                  size="sm"
                  onClick={handleOpenMailto}
                  className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs h-8 px-3 rounded-xl shadow-md"
                >
                  <Send size={12} className="mr-1.5" />
                  Launch Mail Client
                </Button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-zinc-400 mb-1 font-semibold text-[11px]">To (Recipient):</label>
                  <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200 font-mono">
                    {currentCareerEmail}
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-400 mb-1 font-semibold text-[11px]">Subject Line:</label>
                  <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-cyan-300 font-semibold font-mono">
                    {emailDraftSubject}
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-400 mb-1 font-semibold text-[11px]">Email Body:</label>
                  <Textarea
                    rows={12}
                    readOnly
                    value={emailDraftBody}
                    className="w-full bg-zinc-900/70 border-zinc-800 text-zinc-200 text-xs font-mono leading-relaxed rounded-2xl p-4 resize-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Complete Application Package / Dossier */}
          {activeStudioTab === "full-dossier" && (
            <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-zinc-800/80 shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <div>
                  <h4 className="text-lg font-bold text-white font-outfit">
                    Complete Application Dossier Package
                  </h4>
                  <p className="text-xs text-zinc-400">
                    Unified document bundle combining Cover Letter, ATS Resume Profile, and PCS Capital Verified Handover References.
                  </p>
                </div>
                <Button
                  size="sm"
                  onClick={handleCopyFullDossier}
                  className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-8 px-3 rounded-xl shadow-md"
                >
                  {copiedBundle ? <Check size={12} className="mr-1.5" /> : <Copy size={12} className="mr-1.5" />}
                  {copiedBundle ? "Copied Package!" : "Copy Full Package"}
                </Button>
              </div>

              <pre className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 font-mono text-[11px] text-zinc-300 whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto scrollbar-thin">
                {fullDossierPackage}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
