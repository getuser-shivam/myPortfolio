/**
 * @file resume-section.tsx
 * @description ATS CV Customization Studio & Live Document Viewer.
 * Generates tailored CV presets for target companies, multi-page vector PDF previews,
 * and highlights verified FinTech achievements at PCS Capital.
 */

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { JobApplicationModal } from "../modals";
import {
  FileText,
  Download,
  Printer,
  Eye,
  X,
  Check,
  Copy,
  ExternalLink,
  ShieldCheck,
  Briefcase,
  GraduationCap,
  Sparkles,
  MapPin,
  Mail,
  Phone,
  Landmark,
  Search,
  CheckCircle2,
  Sliders,
  Cpu,
  Layers,
  Database,
  Code2,
  ArrowRight,
  Terminal,
  Zap,
  MessageSquare
} from "lucide-react";
import { fadeInUp } from "@/lib/animations";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useCandidateProfile, DEFAULT_CANDIDATE_PROFILE } from "@/hooks";
import CompanyScreeningSection from "./CompanyScreeningSection";
import AutoJobSubmissionHub from "./AutoJobSubmissionHub";
import { CV_TAILORING_PRESETS, CvCustomizationProfile } from "@/data/cv-customization-presets";
import { downloadCvPdf, downloadAtsTxtResume, downloadApplicationBundle } from "@/utils/generateCvPdf";
import PersonalizedCoverLetterStudio from "./PersonalizedCoverLetterStudio";
import CompanyInformationHub from "./CompanyInformationHub";
import ResignationHandover from "./ResignationHandover";

type AtsFormatType = "chronological" | "dotnet-core" | "fintech-capital";

interface SampleJd {
  title: string;
  company: string;
  text: string;
}

const SAMPLE_JDS: SampleJd[] = [
  {
    title: "Senior .NET 8 Backend Engineer",
    company: "Global FinTech Solutions",
    text: `Looking for a Senior .NET Backend Software Engineer with 3+ years experience in C#, ASP.NET Core (.NET 8), Clean Architecture, CQRS, MediatR, Entity Framework Core, Dapper, SQL Server, and Three-tier Architecture. Experience with background job scheduling (Hangfire), high-throughput REST APIs, microservices, and Docker CI/CD pipelines is highly valued.`
  },
  {
    title: "Full-Stack Engineer (.NET + React)",
    company: "Modern Cloud Platform",
    text: `We are hiring a Full-Stack Software Engineer proficient in C# .NET Core, ASP.NET Web API, React 18, Next.js, TypeScript, Tailwind CSS, PostgreSQL, and Azure DevOps. You will build customer-facing web portals and high-performance backend services.`
  },
  {
    title: "Capital Markets & Payment Systems Engineer",
    company: "Investment Banking Tech",
    text: `Seeking a FinTech Software Engineer with strong experience in financial transactions, mutual fund platforms (SIP, Unit Purchase, NAV), payment gateway integrations (ConnectIPS, Khalti, eSewa), data migration ETL, transaction reconciliation, and ISO-compliant ledgers.`
  }
];

const ATS_KEYWORDS = [
  "C#", ".NET 8", "ASP.NET Core", "Clean Architecture", "CQRS", "MediatR",
  "Entity Framework Core", "Dapper", "MS SQL Server", "PostgreSQL", "Hangfire",
  "Three-tier Architecture", "React 18", "Next.js", "TypeScript", "Tailwind CSS", "ConnectIPS",
  "Khalti", "eSewa", "Payment APIs", "Mutual Funds", "SIP", "DRIP", "NAV Calculations",
  "Docker", "Azure DevOps", "RESTful APIs", "gRPC", "Python Automation", "ISO 9001:2015"
];

export default function ResumeSection() {
  const { profile } = useCandidateProfile();
  const { toast } = useToast();

  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [activeFormat, setActiveFormat] = useState<AtsFormatType>("chronological");
  const [copiedText, setCopiedText] = useState(false);
  const [copiedMarkdown, setCopiedMarkdown] = useState(false);

  // Active Tailored Preset state: "default" or one of CV_TAILORING_PRESETS ids
  const [selectedPresetId, setSelectedPresetId] = useState<string>("default");

  const activePreset = useMemo<CvCustomizationProfile | null>(() => {
    if (selectedPresetId === "default") return null;
    return CV_TAILORING_PRESETS.find((p) => p.id === selectedPresetId) || null;
  }, [selectedPresetId]);

  // Section view: "auto-submit", "summary", "resume", "cover-letter", "screening", "company-info", or "handover"
  const [sectionView, setSectionView] = useState<"auto-submit" | "summary" | "resume" | "cover-letter" | "screening" | "company-info" | "handover">("auto-submit");
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);
  const [applicationModalTab, setApplicationModalTab] = useState<"suites" | "educonnect" | "jobssniper" | "tudoholic" | "sajilo-life" | "photo" | "cv" | "cover-letter" | "package" | "screening">("cover-letter");
  const [clCompany, setClCompany] = useState(profile.coverLetter?.targetCompany || "Target Company");
  const [clRole, setClRole] = useState(profile.coverLetter?.targetRole || "Full-Stack .NET Software Engineer");
  const [clManager, setClManager] = useState(profile.coverLetter?.hiringManager || "Hiring Team");
  const [clContent, setClContent] = useState(profile.coverLetter?.content || "");
  const [copiedCoverLetter, setCopiedCoverLetter] = useState(false);
  const [copiedBundle, setCopiedBundle] = useState(false);
  const [copiedSummaryText, setCopiedSummaryText] = useState(false);

  useEffect(() => {
    const handleSwitch = (e: any) => {
      if (e.detail?.view === "auto-submit" || e.detail?.view === "auto-prepare" || e.detail?.view === "linkedin") {
        setSectionView("auto-submit");
      } else if (e.detail?.view === "summary" || e.detail?.view === "cv-summary" || e.detail?.view === "executive-summary") {
        setSectionView("summary");
      } else if (e.detail?.view === "cover-letter" || e.detail?.view === "tailored-cover-letter") {
        setSectionView("cover-letter");
      } else if (e.detail?.view === "screening" || e.detail?.view === "company-answers" || e.detail?.view === "cloudfactory") {
        setSectionView("screening");
      } else if (e.detail?.view === "company-info" || e.detail?.view === "company" || e.detail?.view === "pcs" || e.detail?.view === "pcs-capital") {
        setSectionView("company-info");
      } else if (e.detail?.view === "handover" || e.detail?.view === "clearance" || e.detail?.view === "resignation-handover") {
        setSectionView("handover");
      } else if (e.detail?.view === "resume" || e.detail?.view === "ats-resume") {
        setSectionView("resume");
      }
      if (e.detail?.presetId) {
        setSelectedPresetId(e.detail.presetId);
      }
      if (e.detail?.openModal) {
        setApplicationModalTab(e.detail.tab || "cover-letter");
        setIsApplicationModalOpen(true);
      }
    };

    const handleOpenAppModal = (e: any) => {
      setApplicationModalTab(e.detail?.tab || "cover-letter");
      setIsApplicationModalOpen(true);
    };

    window.addEventListener("switch-resume-view", handleSwitch);
    window.addEventListener("open-application-modal", handleOpenAppModal);

    if (window.location.hash === "#auto-submit" || window.location.hash === "#submit-hub" || window.location.hash === "#linkedin-jobs") {
      setSectionView("auto-submit");
    } else if (window.location.hash === "#summary" || window.location.hash === "#cv-summary") {
      setSectionView("summary");
    } else if (window.location.hash === "#resume" || window.location.hash === "#ats-resume") {
      setSectionView("resume");
    } else if (window.location.hash === "#cover-letter") {
      setSectionView("cover-letter");
    } else if (window.location.hash === "#screening" || window.location.hash === "#questions" || window.location.hash === "#cloudfactory") {
      setSectionView("screening");
    } else if (window.location.hash === "#company-info" || window.location.hash === "#company" || window.location.hash === "#pcs-capital") {
      setSectionView("company-info");
    } else if (window.location.hash === "#handover" || window.location.hash === "#resignation-handover" || window.location.hash === "#clearance") {
      setSectionView("handover");
    }

    return () => {
      window.removeEventListener("switch-resume-view", handleSwitch);
      window.removeEventListener("open-application-modal", handleOpenAppModal);
    };
  }, []);

  useEffect(() => {
    if (profile.coverLetter?.content && !clContent) {
      setClContent(profile.coverLetter.content);
    }
    if (profile.coverLetter?.targetCompany && clCompany === "Target Company") {
      setClCompany(profile.coverLetter.targetCompany);
    }
  }, [profile.coverLetter]);

  const handleGenerateTailoredCoverLetter = () => {
    const company = clCompany.trim() || "Target Company";
    const role = clRole.trim() || "Full-Stack .NET Software Engineer";
    const manager = clManager.trim() || "Hiring Team";

    const tailored = `Dear ${manager},

I am writing to express my strong interest in the ${role} position at ${company}. With 3 Years 10 Months of verified full-time production engineering experience (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I specialize in architecting and maintaining mission-critical financial software platforms using C#, .NET 8, ASP.NET Core Web APIs, React 18, and high-performance SQL databases.

During my tenure at PCS Capital, I have engineered enterprise FinTech modules directly applicable to ${company}:
• Capital Market Systems: Architected automated Unit Purchase, Systematic Investment Plans (SIP), Dividend Reinvestment Plans (DRIP), and real-time Portfolio Management engines handling multi-million rupee daily throughput with strict transaction atomicity.
• High-Availability Payment Gateways: Implemented multi-rail payment integrations (ConnectIPS, Khalti, eSewa) with HMAC-SHA256 signature verification, idempotency token validation, and automated double-spend dispute resolution.
• Architectural Modernization: Refactored legacy monolithic services into Clean Architecture with CQRS (MediatR), decoupled domain events, and EF Core / Dapper optimized query paths yielding a 45% reduction in API latency.
• Full-Stack Delivery: Developed modern, high-speed single-page applications in React 18 and Next.js, integrating TypeScript, Tailwind CSS, TanStack Query, and real-time WebSocket state management for financial traders and back-office operators.

I bring deep familiarity with regulatory compliance, financial accounting standards, KYC/AML workflows, and multi-tenant security hardening. I am excited to bring my technical rigor, domain expertise in capital markets, and proactive engineering leadership to ${company}.

Thank you for your time and consideration. I welcome the opportunity to discuss how my background aligns with your engineering objectives.

Sincerely,
${profile.name}
${profile.title}
${profile.email} | ${profile.phone}
${profile.location}`;

    setClContent(tailored);
    toast({
      title: "Cover Letter Tailored!",
      description: `Generated custom cover letter for ${company}.`,
    });
  };

  const handleCopyCoverLetter = () => {
    const content = clContent || profile.coverLetter?.content || "";
    navigator.clipboard.writeText(content);
    setCopiedCoverLetter(true);
    toast({
      title: "Cover Letter Copied!",
      description: "Ready to paste directly into your job application portal or email.",
    });
    setTimeout(() => setCopiedCoverLetter(false), 2500);
  };

  const handleDownloadCoverLetter = () => {
    const content = clContent || profile.coverLetter?.content || "";
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Cover_Letter_${profile.name.replace(/\s+/g, "_")}_${clCompany.replace(/\s+/g, "_")}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast({
      title: "Cover Letter Downloaded",
      description: "Saved tailored cover letter text file.",
    });
  };

  const getFullApplicationPackageText = () => {
    const roleTitle = activePreset ? activePreset.roleTitle : profile.title;
    const targetComp = activePreset ? activePreset.companyTarget : clCompany;
    const targetKeywordsStr = activePreset ? activePreset.targetKeywords.join(" • ") : ATS_KEYWORDS.slice(0, 16).join(" • ");

    return `================================================================================
CANDIDATE DOSSIER: EXECUTIVE SUMMARY & JOB APPLICATION PACKAGE
Candidate: ${profile.name.toUpperCase()}
Target Position: ${roleTitle}${activePreset ? ` [Tailored for ${activePreset.companyTarget}]` : ""}
================================================================================

1. EXECUTIVE CANDIDATE SUMMARY
--------------------------------------------------------------------------------
• Full Name: ${profile.name}
• Current Location: ${profile.location}
• Contact Email: ${profile.email}
• Contact Phone: ${profile.phone}
• Verified Production Experience: 3 Years 10 Months Full-Time Verified Tenure (~4 Years Total Career Tenure Including Internship) (PCS Capital)
• Employer: Professional Computer System (P) Ltd. (ISO 9001:2015 Accredited)
• Experience Certificate Ref: PCS/EXP/2026/012 & HR:2083/84-04 | Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001
• Notice Period: ${profile.noticePeriod || "Immediate / 0 Days"}
• Target Compensation: ${profile.expectedSalary || "Competitive / Market Standard"}
• Work Authorization: Nepal Citizen • Open to Remote & Global Work Authorization
• LinkedIn: ${profile.linkedin}
• GitHub: ${profile.github}
• Portfolio: ${profile.portfolioUrl || "https://shivam.my"}

TAILORED PROFESSIONAL VALUE PROPOSITION:
${activePreset ? activePreset.summary : (profile.subtitle || "Full-Stack Software Engineer with 3 Years 10 Months of verified full-time engineering experience (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015).")}

MATCHED KEYWORDS & COMPETENCIES:
${targetKeywordsStr}

================================================================================
2. OFFICIAL TAILORED COVER LETTER
Target Company: ${targetComp}
Target Role: ${roleTitle}
Addressed To: ${clManager}
--------------------------------------------------------------------------------
${clContent || profile.coverLetter?.content}

================================================================================
3. OFFICIAL ATS RESUME DETAILS
--------------------------------------------------------------------------------
${getAtsPlainText()}
================================================================================`;
  };

  const handleCopyApplicationBundle = () => {
    const bundle = getFullApplicationPackageText();
    navigator.clipboard.writeText(bundle);
    setCopiedBundle(true);
    toast({
      title: "Complete Application Dossier Copied!",
      description: "Summary + Cover Letter + ATS Resume copied to clipboard. Ready for HR submission.",
    });
    setTimeout(() => setCopiedBundle(false), 2500);
  };

  const handleDownloadCompleteDossier = () => {
    const bundle = getFullApplicationPackageText();
    const blob = new Blob([bundle], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Application_Package_${profile.name.replace(/\s+/g, "_")}_${clCompany.replace(/\s+/g, "_")}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast({
      title: "Application Dossier Downloaded",
      description: "Saved complete Executive Summary, Cover Letter & CV package.",
    });
  };

  // ATS Scanner state
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [jobDescriptionInput, setJobDescriptionInput] = useState(SAMPLE_JDS[0].text);
  const [activeJdTitle, setActiveJdTitle] = useState(SAMPLE_JDS[0].title);

  // Calculate ATS match score and matched keywords based on job description
  const atsScanResults = useMemo(() => {
    if (!jobDescriptionInput.trim()) {
      return { score: 98, matched: ATS_KEYWORDS.slice(0, 12), missing: [], matchRatio: "12/12" };
    }

    const jdLower = jobDescriptionInput.toLowerCase();
    const matched: string[] = [];
    const missing: string[] = [];

    ATS_KEYWORDS.forEach((kw) => {
      const kwLower = kw.toLowerCase();
      if (jdLower.includes(kwLower)) {
        matched.push(kw);
      } else {
        missing.push(kw);
      }
    });

    // Score calculation
    let calculatedScore = 75;
    if (matched.length > 0) {
      calculatedScore = Math.min(100, Math.round(75 + (matched.length / Math.max(matched.length + 3, 8)) * 25));
    }
    if (matched.length >= 6) calculatedScore = Math.max(calculatedScore, 95);
    if (matched.length >= 10) calculatedScore = 100;

    return {
      score: calculatedScore,
      matched,
      missing: missing.slice(0, 5),
      matchRatio: `${matched.length} matched`
    };
  }, [jobDescriptionInput]);

  const handleDownloadUploadedCv = () => {
    try {
      const filename = downloadCvPdf({
        profile,
        preset: activePreset,
        formatFocus: activeFormat,
      });
      toast({
        title: "PDF Download Started",
        description: `Exported ${filename} using jsPDF vector engine.`,
      });
    } catch (err) {
      console.error("PDF generation failed, falling back to text export:", err);
      handleDownloadTxtFile();
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const getAtsPlainText = () => {
    if (activePreset) {
      const skillsFormatted = activePreset.skillCategories
        .map((cat) => `- ${cat.category}: ${cat.skills.join(", ")}`)
        .join("\n");

      const expFormatted = activePreset.experience
        .map((exp) => {
          const bullets = exp.bullets.map((b) => `• ${b.text}`).join("\n");
          return `${exp.role}\n${exp.company} — ISO 9001:2015 Certified\n${exp.period} | ${exp.location}${exp.refCode ? `\nRef: ${exp.refCode}` : ""}\n\nKey Achievements:\n${bullets}`;
        })
        .join("\n\n");

      return `SHIVAM SINGH
${activePreset.roleTitle.toUpperCase()} [Tailored for ${activePreset.companyTarget}]
Email: ${profile.email || "getuser.shivam@gmail.com"} | Phone: ${profile.phone || "+977 9827611505"} | Location: ${profile.location || "Lalitpur / Kathmandu, Nepal"}
LinkedIn: ${profile.linkedin || "https://linkedin.com/in/getuser-shivam"} | GitHub: ${profile.github || "https://github.com/getuser-shivam"} | Portfolio: https://shivam.my

================================================================================
EXECUTIVE SUMMARY (${activePreset.companyTarget.toUpperCase()} TAILORED)
================================================================================
${activePreset.summary}

================================================================================
CORE TECHNICAL SKILLS & ATS KEYWORDS
================================================================================
${skillsFormatted}

================================================================================
ATS KEYWORD ALIGNMENT:
================================================================================
${activePreset.targetKeywords.join(" • ")}

================================================================================
VERIFIED WORK EXPERIENCE (4 YEARS FULL-TIME TENURE)
================================================================================
${expFormatted}

================================================================================
EDUCATION & ACADEMIC DISTINCTION
================================================================================
${activePreset.education.degree}
${activePreset.education.institution}
Coursework: ${activePreset.education.coursework.join(", ")}

================================================================================
VERIFIED CREDENTIALS & AUDIT REFERENCES
================================================================================
${activePreset.credentials.map((c) => `- ${c}`).join("\n")}`;
    }

    return `SHIVAM SINGH
Full-Stack & FinTech .NET Software Engineer
Email: ${profile.email || "getuser.shivam@gmail.com"} | Phone: ${profile.phone || "+977 9827611505"} | Location: ${profile.location || "Lalitpur / Kathmandu, Nepal"}
LinkedIn: ${profile.linkedin || "https://linkedin.com/in/getuser-shivam"} | GitHub: ${profile.github || "https://github.com/getuser-shivam"} | Portfolio: https://shivam.my

================================================================================
EXECUTIVE SUMMARY
================================================================================
Full-Stack & FinTech Software Engineer with 3 Years 10 Months of verified full-time engineering experience (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015). Specialized in enterprise .NET Core (C#), ASP.NET Core 8 Web API, Clean Architecture (Onion Pattern), CQRS (MediatR), MS SQL Server (T-SQL, Index Optimization), PostgreSQL, Hangfire background task orchestration, and reactive frontends in React 18 & Next.js. Architected high-throughput mutual fund platforms (OPENEND, MUFFINS CAPMAN) handling Unit Purchase, SIP, DRIP, and multi-rail payment integrations (ConnectIPS, Khalti, eSewa).

================================================================================
CORE TECHNICAL SKILLS & ATS KEYWORDS
================================================================================
- Backend & Frameworks: C# (.NET 8/7/6), ASP.NET Core Web API, Clean Architecture, CQRS, MediatR, Entity Framework Core, Dapper, Hangfire, RESTful APIs, gRPC, Dependency Injection.
- Database & Caching: MS SQL Server (T-SQL, Stored Procedures, Index Tuning, Query Execution Plans), PostgreSQL, Three-tier Architecture Caching, MySQL, High-Volume Data ETL Migration.
- Frontend Engineering: React 18, Next.js, TypeScript, Tailwind CSS, Redux Toolkit, Zustand, Blazor WebAssembly, HTML5/CSS3.
- FinTech & Payments: Mutual Fund Systems (Unit Purchase, SIP, DRIP, NAV Calculations), Regional Payment Integrations (ConnectIPS, Khalti, eSewa), ISO 9001:2015 compliance, Transaction Idempotency, HMAC-SHA256 verification.
- DevOps, Cloud & Tooling: Azure DevOps (CI/CD Pipelines), Docker, IIS Deployment, Python Automation Scripts, Structured Logging (Serilog), Git, GCP.

================================================================================
VERIFIED WORK EXPERIENCE
================================================================================
Full-Stack Software Engineer
Professional Computer System (P) Ltd. (PCS Capital) — ISO 9001:2015 Certified
September 2022 – July 2026 (3 Years 10 Months Full-Time Verified Tenure · ~4 Yrs Total Career Background) | Lalitpur, Nepal
Certificate Ref: PCS/EXP/2026/012 & HR:2083/84-04 | Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001 | Signatory: Mahesh Manandhar (Chief Operating Officer)

Key Engineering Achievements:
• Designed and maintained RESTful API endpoints across 9 core domain modules using ASP.NET Core (.NET 8), CQRS (MediatR), Dapper, and Clean Architecture.
• Architected and maintained OPENEND & MUFFINS CAPMAN mutual fund platforms processing unit purchase, SIP automation, DRIP dividend payouts, and daily NAV calculations for 100K+ investor records with sub-50ms query response.
• Engineered the reusable Payment-API client library (.NET 4.8 / Core) integrating ConnectIPS, Khalti, and eSewa with HMAC-SHA256 signature verification and automated transaction reconciliation.
• Developed reactive customer-facing investment portals and back-office administrative portals in Next.js, React 18, TypeScript, and Tailwind CSS.
• Orchestrated Hangfire background task processing for automated recurring SIP execution, payment webhook verification, and batch statement generation.
• Automated Azure CI/CD pipelines and Docker containerization; engineered Python automation tools including "Muffins Manager" (one-click IIS releases & automated rollback) and open-source "Auto-Prompt GUI" (AI prompt chaining & Playwright automation).

Software Engineering Intern
Professional Computer System (P) Ltd. (PCS Capital)
22 January 2022 – August 2022 (~7 Months Internship · Ref: PCS/INT/2026/005 & HR:2083/84-03) | Lalitpur, Nepal
• Assisted senior software architects on foundational capital market modules, database query optimization, and RESTful endpoint implementation.

================================================================================
EDUCATION & ACADEMIC QUALIFICATIONS
================================================================================
Bachelor of Technology (B.Tech) in Computer Science & Engineering
Sharda University, Greater Noida, India | 2016 – 2020 | Graduated (2020)
• National InfoTech, Birgunj: +2 Science (Maths with Bio)
• Delhi Public School (DPS), Birgunj: CBSE 10th (8.6 CGPA)
Core Coursework: Distributed Systems, Database Management Systems, Data Structures & Algorithms, Software Architecture.

================================================================================
VERIFIED CREDENTIALS & AUDIT REFERENCES
================================================================================
- ISO 9001:2015 Certified Engineering Standards Compliance
- Official Experience Certificate (Ref: PCS/EXP/2026/012 & HR:2083/84-04)
- Formal Engineering Handover Documentation (Ref: PCS/HANDOVER/2026/001)
- Technical Documentation (Ref: PCS/DOC/2026/001)
- Internship Completion Certificate (Ref: PCS/INT/2026/005 & HR:2083/84-03)
- Verified Work Authorization: Nepal Citizen • Open to Remote & International Work Authorization`;
  };

  const handleCopyPlainText = () => {
    navigator.clipboard.writeText(getAtsPlainText());
    setCopiedText(true);
    toast({
      title: "ATS Plain Text Copied!",
      description: "Clean ASCII text ready for Greenhouse, Workday, Lever, and Taleo parsers.",
    });
    setTimeout(() => setCopiedText(false), 2500);
  };

  const handleCopySummary = () => {
    const summaryText = activePreset
      ? `EXECUTIVE CV SUMMARY — SHIVAM SINGH\nRole: ${activePreset.roleTitle} (Tailored for ${activePreset.companyTarget})\nTenure: 3 Years 10 Months Full-Time Verified Tenure (~4 Years Total Career Tenure Including Internship) @ Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015)\nAvailability: Immediate / 0-Day Notice (Official Handover Complete)\nContact: ${profile.email || "getuser.shivam@gmail.com"} | ${profile.phone || "+977 9827611505"} | ${profile.location || "Kathmandu / Lalitpur, Nepal"}\nLinkedIn: https://linkedin.com/in/getuser-shivam | Portfolio: https://shivam.my\n\nEXECUTIVE STATEMENT:\n${activePreset.summary}\n\nCORE TECHNICAL PROFICIENCIES:\n${activePreset.skillCategories.map((c) => `• ${c.category}: ${c.skills.join(", ")}`).join("\n")}\n\nVERIFIED TENURE & AUDIT REFERENCES:\n• Official Experience Certificate: Ref PCS/EXP/2026/012 & HR:2083/84-04\n• Engineering Handover Clearance: Ref PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001\n• Signatory: Mahesh Manandhar (Chief Operating Officer, PCS Capital)`
      : `EXECUTIVE CV SUMMARY — SHIVAM SINGH\nRole: Full-Stack & FinTech .NET Software Engineer\nTenure: 3 Years 10 Months Full-Time Verified Tenure (~4 Years Total Career Tenure Including Internship) @ Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015)\nAvailability: Immediate / 0-Day Notice (Official Handover Complete)\nContact: ${profile.email || "getuser.shivam@gmail.com"} | ${profile.phone || "+977 9827611505"} | ${profile.location || "Kathmandu / Lalitpur, Nepal"}\nLinkedIn: https://linkedin.com/in/getuser-shivam | GitHub: https://github.com/getuser-shivam | Portfolio: https://shivam.my\n\nEXECUTIVE STATEMENT:\nFull-Stack Software Engineer with 3 Years 10 Months of verified full-time engineering experience (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015). Specialized in enterprise .NET Core (C#), Clean Architecture (Onion Pattern), CQRS (MediatR), MS SQL Server (T-SQL, Index Optimization), PostgreSQL, Hangfire background task orchestration, and reactive frontends in React 18 & Next.js. Architected high-throughput mutual fund platforms (OPENEND, MUFFINS CAPMAN) handling Unit Purchase, SIP, DRIP, and multi-rail payment integrations (ConnectIPS, Khalti, eSewa) with sub-50ms query response.\n\nCORE TECHNICAL COMPETENCIES:\n• Backend & Frameworks: C# (.NET 8/7/6), ASP.NET Core Web API, Clean Architecture, CQRS, MediatR, Entity Framework Core, Dapper, Hangfire, RESTful APIs, gRPC\n• Database & Architecture: MS SQL Server (T-SQL, Stored Procedures, Index Tuning, Query Execution Plans), PostgreSQL, Three-tier Architecture, MySQL\n• Frontend: React 18, Next.js, TypeScript, Tailwind CSS, Redux Toolkit, Zustand, Blazor WebAssembly\n• FinTech & Payment Rails: Mutual Fund Systems (Unit Purchase, SIP, DRIP, NAV Calculations), Regional Payment Integrations (ConnectIPS, Khalti, eSewa), ISO 9001:2015 compliance, Transaction Idempotency, HMAC-SHA256 verification\n• DevOps & Tooling: Azure DevOps (CI/CD Pipelines), Docker, IIS Deployment, Python Automation Scripts, Structured Logging (Serilog), Git\n\nVERIFIED TENURE & AUDIT REFERENCES:\n• Official Experience Certificate: Ref PCS/EXP/2026/012 & HR:2083/84-04\n• Engineering Handover Clearance: Ref PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001\n• Signatory: Mahesh Manandhar (Chief Operating Officer, PCS Capital)`;

    navigator.clipboard.writeText(summaryText);
    setCopiedSummaryText(true);
    toast({
      title: "Executive CV Summary Copied!",
      description: "Clean formatted executive summary copied to clipboard for recruiter screening.",
    });
    setTimeout(() => setCopiedSummaryText(false), 2500);
  };

  const handleDownloadTxtFile = () => {
    try {
      const filename = downloadAtsTxtResume({
        profile,
        preset: activePreset,
        formatFocus: activeFormat,
      });
      toast({
        title: "ATS Resume TXT Exported",
        description: `Saved ${filename} for ATS parsers (Workday, Taleo, Greenhouse).`,
      });
    } catch (err) {
      console.error("Failed to export TXT resume:", err);
    }
  };

  const handleDownloadBundleDual = () => {
    try {
      // 1. Download Vector ATS PDF
      const pdfFilename = downloadCvPdf({
        profile,
        preset: activePreset,
        formatFocus: activeFormat,
      });

      // 2. Download ATS Plain Text Resume
      handleDownloadTxtFile();

      // 3. Download Full Application Package Dossier TXT
      handleDownloadCompleteDossier();

      toast({
        title: "⚡ Complete Application Bundle Exported! (PDF + TXT)",
        description: `Exported ${pdfFilename} and full ATS plain text application dossier in 1 click.`,
      });
    } catch (err) {
      console.error("Bundle dual export failed:", err);
      handleDownloadTxtFile();
    }
  };

  return (
    <section
      id="resume"
      className="py-20 border-y border-zinc-800/60 bg-zinc-900/20 relative"
    >
      <div id="cover-letter" className="absolute -top-20 pointer-events-none" aria-hidden="true" />
      <div id="company-info" className="absolute -top-20 pointer-events-none" aria-hidden="true" />
      <div id="company" className="absolute -top-20 pointer-events-none" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-5xl mx-auto bg-zinc-950/80 border border-zinc-800/80 p-6 sm:p-10 md:p-12 rounded-3xl backdrop-blur-md relative overflow-hidden shadow-2xl space-y-8"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

          {/* Top Header Card */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10 border-b border-zinc-800/80 pb-8">
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center shrink-0 text-cyan-400 shadow-inner">
                <FileText size={30} strokeWidth={1.75} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-outfit font-bold tracking-tight text-zinc-100">
                    Official Resume &amp; Technical CV
                  </h3>
                  <Badge variant="outline" className="border-emerald-500/40 text-emerald-300 bg-emerald-500/10 text-[10px] font-mono">
                    <CheckCircle2 size={11} className="mr-1 inline" /> Standard ATS Format
                  </Badge>
                </div>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed max-w-xl">
                  Engineered with strict parseability standards for Taleo, Workday, Greenhouse, and Lever. Verified 4 Years full-time software engineering tenure (~4 years total career background) at PCS Capital.
                </p>
              </div>
            </div>

            {/* Top Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 w-full md:w-auto shrink-0">
              <button
                onClick={handleDownloadBundleDual}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-cyan-400 text-zinc-950 text-xs font-bold transition-all active:scale-95 shadow-md shadow-amber-500/20"
                title="1-Click Dual Export: Download Vector ATS PDF + Full Plain Text Dossier Package simultaneously"
              >
                <Zap size={14} className="fill-current text-zinc-950" />
                <span>Bundle (PDF + TXT)</span>
                <span className="bg-zinc-950 text-amber-300 text-[10px] px-1.5 py-0.2 rounded font-mono font-bold">1-Click Dual</span>
              </button>

              <button
                onClick={handleDownloadUploadedCv}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-zinc-950 text-xs font-bold transition-all active:scale-95 shadow-md shadow-cyan-500/20"
                title={`Download ${activePreset ? `${activePreset.companyTarget} Tailored PDF` : "Official PDF CV"} via jsPDF`}
              >
                <Download size={14} />
                <span className="truncate max-w-[140px]">
                  {activePreset ? `${activePreset.companyTarget} PDF` : "Download PDF CV"}
                </span>
              </button>

              <button
                onClick={handleDownloadTxtFile}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 text-xs font-semibold transition-all active:scale-95 shadow-sm"
                title="Download ATS Plain Text format (.txt) for Workday, Taleo, and Greenhouse"
              >
                <FileText size={14} className="text-zinc-400" />
                <span>Download TXT</span>
              </button>

              <button
                onClick={() => {
                  window.dispatchEvent(
                    new CustomEvent("open-cv-pdf-preview", {
                      detail: { presetId: selectedPresetId },
                    })
                  );
                }}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-full bg-cyan-950/60 hover:bg-cyan-900/60 text-cyan-300 border border-cyan-500/40 text-xs font-semibold transition-all active:scale-95 shadow-sm"
                title="Open View-Only PDF Preview Modal"
              >
                <Eye size={14} className="text-cyan-400" />
                <span>PDF Preview</span>
              </button>

              <button
                onClick={() => setIsPreviewOpen(true)}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 hover:border-cyan-500/40 text-xs font-semibold transition-all active:scale-95 shadow-sm"
                title="View ATS Dossier & Print Options"
              >
                <FileText size={14} className="text-zinc-400" />
                <span>ATS Dossier</span>
              </button>

              <button
                onClick={handleCopyPlainText}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 text-xs font-medium transition-all active:scale-95"
              >
                {copiedText ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                <span>{copiedText ? "Copied!" : "Copy Plain Text"}</span>
              </button>
            </div>
          </div>

          {/* Recruiter Export Suite & Application Bundle Hub */}
          <div className="p-4 sm:p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 relative z-10 shadow-lg">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded-md border border-cyan-500/30 font-mono">
                    Recruiter Formats
                  </span>
                  <h4 className="text-sm font-bold text-white font-outfit">
                    Application Formats: PDF, TXT &amp; 1-Click Dual Bundle
                  </h4>
                </div>
                <p className="text-xs text-zinc-400 max-w-2xl leading-relaxed">
                  Export verified materials in your preferred format. All documents reflect 3 Years 10 Months of verified full-time engineering tenure (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015, Ref: HR:2083/84-04).
                </p>
              </div>

              {/* Format Actions Grid */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  onClick={handleDownloadUploadedCv}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 text-xs font-bold transition-all shadow-md active:scale-95"
                  title="Download Vector ATS PDF format"
                >
                  <Download size={13} />
                  <span>1. PDF Format</span>
                </button>

                <button
                  onClick={handleDownloadTxtFile}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 text-xs font-medium transition-all active:scale-95"
                  title="Download clean UTF-8 plain text for Workday, Taleo, Lever"
                >
                  <FileText size={13} className="text-zinc-400" />
                  <span>2. TXT Format</span>
                </button>

                <button
                  onClick={handleDownloadBundleDual}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-cyan-400 hover:from-amber-300 hover:to-cyan-300 text-zinc-950 text-xs font-bold transition-all shadow-md shadow-amber-500/20 active:scale-95"
                  title="1-Click Dual Download: Exports BOTH Vector PDF and ATS Plain Text Dossier"
                >
                  <Zap size={13} className="fill-current text-zinc-950" />
                  <span>3. Bundle (PDF + TXT)</span>
                  <span className="bg-zinc-950 text-amber-300 text-[9px] px-1.5 py-0.5 rounded font-mono font-bold">1-Click Dual</span>
                </button>
              </div>
            </div>

            {/* Quick format details breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4 pt-3.5 border-t border-zinc-800/80 text-[11px]">
              <div className="flex items-start gap-2 text-zinc-400">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                <div>
                  <strong className="text-zinc-200 block">Vector PDF (.pdf):</strong>
                  <span>2-page ATS vector typography, clickable hyperlinks, print-ready layout, ISO 9001:2015 verification ref.</span>
                </div>
              </div>
              <div className="flex items-start gap-2 text-zinc-400">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                <div>
                  <strong className="text-zinc-200 block">ATS Plain Text (.txt):</strong>
                  <span>Pure UTF-8 plain text for zero-corruption copy-pasting into Workday, Taleo, Greenhouse, and Lever portals.</span>
                </div>
              </div>
              <div className="flex items-start gap-2 text-zinc-400">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                <div>
                  <strong className="text-zinc-200 block">Application Bundle (PDF + TXT):</strong>
                  <span>1-Click dual export downloading both files simultaneously for recruitment teams and hiring panels.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Persistent Tailored Profile CV Notification Banner */}
          {profile.cvFile?.uploadDate?.includes("Tailored") && (
            <div className="p-3.5 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5 text-cyan-200">
                <Sparkles size={16} className="text-cyan-400 shrink-0" />
                <div>
                  <span className="font-semibold text-white">Active Tailored CV in Candidate Profile: </span>
                  <span className="text-cyan-300 font-mono text-[11px]">{profile.cvFile.uploadDate}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 self-end sm:self-center">
                <button
                  onClick={handleDownloadUploadedCv}
                  className="px-2.5 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-[11px] font-medium"
                >
                  Download Active
                </button>
                <button
                  onClick={() => {
                    const devEvent = new CustomEvent("switch-dev-tab", {
                      detail: { tab: "cv-customizer" }
                    });
                    window.dispatchEvent(devEvent);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-700 text-[11px] font-medium"
                >
                  Open Studio
                </button>
              </div>
            </div>
          )}

          {/* Section View Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10 border-b border-zinc-800/80 pb-4">
            <div className="flex items-center gap-2 p-1 bg-zinc-900/80 border border-zinc-800 rounded-2xl overflow-x-auto no-scrollbar max-w-full">
              <button
                onClick={() => setSectionView("auto-submit")}
                className={`shrink-0 whitespace-nowrap flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  sectionView === "auto-submit"
                    ? "bg-gradient-to-r from-amber-400 to-amber-300 text-zinc-950 font-bold shadow-md shadow-amber-500/20"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                <Zap size={14} className={sectionView === "auto-submit" ? "fill-current text-zinc-950" : "text-amber-400"} />
                <span className="hidden sm:inline">1-Click Auto-Submit Hub</span>
                <span className="sm:hidden">Auto-Submit</span>
                <Badge
                  className={`text-[10px] ml-1 px-1.5 py-0 font-mono ${
                    sectionView === "auto-submit"
                      ? "bg-zinc-950 text-amber-300 border-zinc-950 font-bold"
                      : "bg-amber-400/20 text-amber-300 border-amber-500/40"
                  }`}
                >
                  5 LinkedIn Ready
                </Badge>
              </button>

              <button
                onClick={() => setSectionView("summary")}
                className={`shrink-0 whitespace-nowrap flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  sectionView === "summary"
                    ? "bg-zinc-800 text-white shadow-sm border border-zinc-700/80"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <Sparkles size={14} className={sectionView === "summary" ? "text-cyan-400" : "text-zinc-400"} />
                <span className="hidden sm:inline">Executive CV Summary</span>
                <span className="sm:hidden">CV Summary</span>
                <Badge className="bg-cyan-500/20 text-cyan-300 text-[10px] ml-1 px-1.5 py-0 border-cyan-500/30 hidden sm:inline-flex">
                  Brief
                </Badge>
              </button>

              <button
                onClick={() => setSectionView("resume")}
                className={`shrink-0 whitespace-nowrap flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  sectionView === "resume"
                    ? "bg-zinc-800 text-white shadow-sm border border-zinc-700/80"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <FileText size={14} />
                <span className="hidden sm:inline">ATS Technical Resume</span>
                <span className="sm:hidden">ATS Resume</span>
              </button>

              <button
                onClick={() => setSectionView("cover-letter")}
                className={`shrink-0 whitespace-nowrap flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  sectionView === "cover-letter"
                    ? "bg-zinc-800 text-white shadow-sm border border-zinc-700/80"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <Mail size={14} />
                <span className="hidden sm:inline">Tailored Cover Letter</span>
                <span className="sm:hidden">Cover Letter</span>
                <Badge className="bg-emerald-500/20 text-emerald-300 text-[10px] ml-1 px-1.5 py-0 border-emerald-500/30 hidden sm:inline-flex">
                  Generator
                </Badge>
              </button>

              <button
                onClick={() => setSectionView("screening")}
                className={`shrink-0 whitespace-nowrap flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  sectionView === "screening"
                    ? "bg-zinc-800 text-white shadow-sm border border-zinc-700/80"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <MessageSquare size={14} />
                <span className="hidden sm:inline">Company Screening Q&A</span>
                <span className="sm:hidden">Screening Q&A</span>
                <Badge
                  className={`text-[10px] ml-1 px-1.5 py-0 hidden sm:inline-flex ${
                    sectionView === "screening"
                      ? "bg-emerald-500/30 text-emerald-200 border-emerald-500/40 font-semibold"
                      : "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                  }`}
                >
                  13 Firms
                </Badge>
              </button>

              <button
                onClick={() => setSectionView("company-info")}
                className={`shrink-0 whitespace-nowrap flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  sectionView === "company-info"
                    ? "bg-zinc-800 text-white shadow-sm border border-zinc-700/80"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <Landmark size={14} className={sectionView === "company-info" ? "text-emerald-400" : ""} />
                <span className="hidden sm:inline">Company Info &amp; PCS Dossier</span>
                <span className="sm:hidden">Company Info</span>
                <Badge
                  className={`text-[10px] ml-1 px-1.5 py-0 hidden sm:inline-flex ${
                    sectionView === "company-info"
                      ? "bg-emerald-500/30 text-emerald-200 border-emerald-500/40 font-semibold"
                      : "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                  }`}
                >
                  Verified
                </Badge>
              </button>

              <button
                onClick={() => setSectionView("handover")}
                className={`shrink-0 whitespace-nowrap flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  sectionView === "handover"
                    ? "bg-zinc-800 text-white shadow-sm border border-zinc-700/80"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <ShieldCheck size={14} className={sectionView === "handover" ? "text-cyan-400" : ""} />
                <span className="hidden sm:inline">Handover &amp; Clearance</span>
                <span className="sm:hidden">Handover</span>
                <Badge
                  className={`text-[10px] ml-1 px-1.5 py-0 hidden sm:inline-flex ${
                    sectionView === "handover"
                      ? "bg-cyan-500/30 text-cyan-200 border-cyan-500/40 font-semibold"
                      : "bg-cyan-500/20 text-cyan-300 border-cyan-500/30"
                  }`}
                >
                  0-Day Notice
                </Badge>
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs">
              {sectionView === "screening" ? (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setApplicationModalTab("screening");
                    setIsApplicationModalOpen(true);
                  }}
                  className="border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 text-xs h-8 rounded-xl"
                >
                  <Sliders size={12} className="mr-1.5 text-cyan-400" />
                  Full Application Hub
                </Button>
              ) : sectionView === "cover-letter" ? (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setApplicationModalTab("package");
                    setIsApplicationModalOpen(true);
                  }}
                  className="border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 text-xs h-8 rounded-xl"
                >
                  <Sliders size={12} className="mr-1.5 text-cyan-400" />
                  Candidate Application Hub
                </Button>
              ) : (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setIsScannerOpen(!isScannerOpen)}
                  className="border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 text-xs h-8 rounded-xl"
                >
                  <Search size={12} className="mr-1.5 text-cyan-400" />
                  {isScannerOpen ? "Hide ATS Matcher" : "Analyze Job Match"}
                </Button>
              )}
            </div>
          </div>

          {sectionView === "auto-submit" ? (
            /* AUTONOMOUS 1-CLICK JOB SUBMISSION HUB */
            <AutoJobSubmissionHub
              onOpenSuiteModal={(suiteId) => {
                setApplicationModalTab(suiteId as any);
                setIsApplicationModalOpen(true);
              }}
            />
          ) : sectionView === "summary" ? (
            /* EXECUTIVE CV SUMMARY & CANDIDATE DOSSIER BRIEF */
            <div className="space-y-6 relative z-10">
              {/* Executive Summary Main Dossier Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/60 border border-zinc-800/80 space-y-6 shadow-xl backdrop-blur-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-zinc-800/80 pb-6">
                  <div className="flex items-start sm:items-center gap-4">
                    <img
                      src={profile.photoUrl}
                      alt={profile.name}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-cyan-500/50 shadow-lg shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-lg sm:text-xl font-bold text-white font-outfit">
                          {profile.name}
                        </h4>
                        <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-500/30 text-[10px] font-mono">
                          <CheckCircle2 size={11} className="mr-1 inline" /> Verified Candidate
                        </Badge>
                        <Badge className="bg-cyan-500/15 text-cyan-300 border-cyan-500/30 text-[10px] font-mono">
                          ISO 9001:2015 Accredited
                        </Badge>
                      </div>
                      <p className="text-xs sm:text-sm text-cyan-300 font-semibold mt-1">
                        {activePreset ? activePreset.roleTitle : profile.title} &bull; 4 Years Full-Time Production (.NET 8 &amp; FinTech)
                      </p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400 mt-2 font-mono">
                        <span className="flex items-center gap-1">
                          <MapPin size={12} className="text-cyan-400" />
                          {profile.location}
                        </span>
                        <a href={`mailto:${profile.email}`} className="flex items-center gap-1 hover:text-white transition-colors">
                          <Mail size={12} className="text-cyan-400" />
                          {profile.email}
                        </a>
                        <a href={`tel:${profile.phone}`} className="flex items-center gap-1 hover:text-white transition-colors">
                          <Phone size={12} className="text-cyan-400" />
                          {profile.phone}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Header Action Controls */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Button
                      size="sm"
                      onClick={handleCopySummary}
                      className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-9 px-3.5 rounded-xl shadow-md active:scale-95"
                    >
                      {copiedSummaryText ? (
                        <>
                          <Check size={13} className="mr-1.5 text-zinc-950" /> Summary Copied!
                        </>
                      ) : (
                        <>
                          <Copy size={13} className="mr-1.5" /> Copy CV Summary
                        </>
                      )}
                    </Button>

                    <Button
                      size="sm"
                      onClick={handleDownloadUploadedCv}
                      variant="outline"
                      className="border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs h-9 px-3.5 rounded-xl active:scale-95"
                    >
                      <Download size={13} className="mr-1.5 text-cyan-400" />
                      Download PDF CV
                    </Button>

                    <Button
                      size="sm"
                      onClick={() => {
                        window.dispatchEvent(
                          new CustomEvent("open-cv-pdf-preview", {
                            detail: { presetId: selectedPresetId },
                          })
                        );
                      }}
                      variant="outline"
                      className="border-cyan-500/30 bg-cyan-950/40 hover:bg-cyan-900/40 text-cyan-300 text-xs h-9 px-3 rounded-xl active:scale-95"
                    >
                      <Eye size={13} className="mr-1.5" />
                      Preview PDF
                    </Button>
                  </div>
                </div>

                {/* Key Candidate Metrics Grid - 6 Key Performance Indicators */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  <div className="p-3.5 rounded-2xl bg-zinc-950/70 border border-zinc-800/80">
                    <p className="text-[10px] text-zinc-500 uppercase font-semibold">Verified Tenure</p>
                    <p className="text-xs sm:text-sm font-bold text-zinc-100 font-mono mt-0.5">4 Yrs (2022-2026)</p>
                    <p className="text-[10px] text-cyan-400 truncate">PCS Capital (ISO 9001)</p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-zinc-950/70 border border-zinc-800/80">
                    <p className="text-[10px] text-zinc-500 uppercase font-semibold">Notice Period</p>
                    <p className="text-xs sm:text-sm font-bold text-emerald-400 font-mono mt-0.5">Immediate / 0 Days</p>
                    <p className="text-[10px] text-zinc-400">Handover Complete</p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-zinc-950/70 border border-zinc-800/80">
                    <p className="text-[10px] text-zinc-500 uppercase font-semibold">Primary Stack</p>
                    <p className="text-xs sm:text-sm font-bold text-cyan-300 font-mono mt-0.5">.NET 8 &amp; C#</p>
                    <p className="text-[10px] text-zinc-400">Clean Architecture</p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-zinc-950/70 border border-zinc-800/80">
                    <p className="text-[10px] text-zinc-500 uppercase font-semibold">Capital Markets</p>
                    <p className="text-xs sm:text-sm font-bold text-amber-300 font-mono mt-0.5">OPENEND &amp; SIP</p>
                    <p className="text-[10px] text-zinc-400">&lt;50ms Query Nav</p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-zinc-950/70 border border-zinc-800/80">
                    <p className="text-[10px] text-zinc-500 uppercase font-semibold">Frontend Core</p>
                    <p className="text-xs sm:text-sm font-bold text-zinc-100 font-mono mt-0.5">React 18 &amp; Next.js</p>
                    <p className="text-[10px] text-zinc-400">TypeScript / Redux</p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-zinc-950/70 border border-zinc-800/80">
                    <p className="text-[10px] text-zinc-500 uppercase font-semibold">Work Authorization</p>
                    <p className="text-xs sm:text-sm font-bold text-emerald-400 mt-0.5">Remote / Global</p>
                    <p className="text-[10px] text-zinc-400">Nepal Citizen</p>
                  </div>
                </div>

                {/* Executive Statement Narrative */}
                <div className="space-y-2 p-4 rounded-2xl bg-zinc-950/50 border border-zinc-800/80">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles size={13} />
                      <span>Executive Engineering Narrative {activePreset ? `(${activePreset.companyTarget} Alignment)` : ""}</span>
                    </p>
                    {activePreset && (
                      <Badge className="bg-cyan-500/20 text-cyan-300 text-[10px]">
                        Tailored for {activePreset.companyTarget}
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                    {activePreset ? activePreset.summary : (
                      "Full-Stack Software Engineer with 3 Years 10 Months of verified full-time production tenure (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited). Specialized in enterprise .NET Core (C#), Clean Architecture (Onion Pattern), CQRS (MediatR), MS SQL Server (T-SQL, Index Optimization, Execution Plan Tuning), PostgreSQL, Hangfire background task orchestration, and reactive frontends in React 18 & Next.js. Architected and maintained high-throughput mutual fund platforms (OPENEND, MUFFINS CAPMAN) handling Unit Purchase, SIP automation, DRIP dividend payouts, daily NAV reconciliation for 100K+ investor records with sub-50ms query response, and reusable multi-rail payment integrations (ConnectIPS, Khalti, eSewa) with HMAC-SHA256 verification."
                    )}
                  </p>
                </div>

                {/* Core Technical Proficiencies Matrix */}
                <div className="space-y-3">
                  <p className="text-[11px] font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Briefcase size={13} className="text-cyan-400" />
                    <span>Core Competencies &amp; Architectural Strengths</span>
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-2xl bg-zinc-950/60 border border-zinc-800/80 space-y-1.5">
                      <span className="text-xs font-bold text-cyan-300 block">Backend &amp; Distributed Architecture</span>
                      <p className="text-[11px] text-zinc-400 leading-relaxed">
                        C# (.NET 8/7/6), ASP.NET Core Web API, Clean Architecture (Onion), CQRS, MediatR, Entity Framework Core, Dapper, Hangfire Background Workers, RESTful APIs, gRPC, Dependency Injection.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-zinc-950/60 border border-zinc-800/80 space-y-1.5">
                      <span className="text-xs font-bold text-cyan-300 block">Database &amp; High-Throughput Storage</span>
                      <p className="text-[11px] text-zinc-400 leading-relaxed">
                        MS SQL Server (T-SQL, Stored Procedures, Index Tuning, Query Execution Plans), PostgreSQL, Three-tier Architecture Caching, MySQL, High-Volume ETL Migration.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-zinc-950/60 border border-zinc-800/80 space-y-1.5">
                      <span className="text-xs font-bold text-cyan-300 block">Frontend &amp; Reactive Portals</span>
                      <p className="text-[11px] text-zinc-400 leading-relaxed">
                        React 18, Next.js, TypeScript, Tailwind CSS, Redux Toolkit, Zustand, Blazor WebAssembly, Knockout.js, Responsive Accessible UI/UX (WCAG 2.1 AA).
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-zinc-950/60 border border-zinc-800/80 space-y-1.5">
                      <span className="text-xs font-bold text-emerald-400 block">FinTech &amp; Regional Payment Rails</span>
                      <p className="text-[11px] text-zinc-400 leading-relaxed">
                        Mutual Fund Systems (Unit Purchase, SIP, DRIP, NAV Calculations), Regional Gateways (ConnectIPS, Khalti, eSewa), ISO 9001:2015 compliance, HMAC-SHA256 verification, Transaction Idempotency.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-zinc-950/60 border border-zinc-800/80 space-y-1.5">
                      <span className="text-xs font-bold text-purple-300 block">DevOps, Cloud &amp; Automation</span>
                      <p className="text-[11px] text-zinc-400 leading-relaxed">
                        Azure DevOps (CI/CD Pipelines), Docker Containerization, IIS Deployment, Python Automation Tools (Muffins Manager, Auto-Prompt GUI), Serilog Structured Logging, Git.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-zinc-950/60 border border-zinc-800/80 space-y-1.5">
                      <span className="text-xs font-bold text-amber-300 block">Academic Credentials</span>
                      <p className="text-[11px] text-zinc-400 leading-relaxed">
                        B.Tech in Computer Science &amp; Engineering (Sharda University, 2016–2020) &bull; +2 Science (Maths with Bio) at National InfoTech, Birgunj.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Verified Audit References & Clearance Footer */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-950/30 via-zinc-900/60 to-zinc-950/80 border border-cyan-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                  <div className="space-y-1">
                    <p className="font-semibold text-white flex items-center gap-1.5">
                      <CheckCircle2 size={13} className="text-emerald-400" />
                      <span>Formal Tenure Verification &amp; Clearance References</span>
                    </p>
                    <p className="text-[11px] text-zinc-400 font-mono">
                      Experience Ref: PCS/EXP/2026/012 &bull; HR Ref: 2083/84-04 &bull; Handover: PCS/HANDOVER/2026/001 &bull; Signatory: Mahesh Manandhar (COO)
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSectionView("resume")}
                      className="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 text-xs font-medium transition-all"
                    >
                      View Full Technical Resume &rarr;
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : sectionView === "cover-letter" ? (
            /* PERSONALIZED CV & COVER LETTER STUDIO */
            <div className="space-y-6 relative z-10">
              <PersonalizedCoverLetterStudio />
            </div>
          ) : sectionView === "company-info" ? (
            /* COMPANY INFORMATION & PCS VERIFICATION HUB */
            <div className="space-y-6 relative z-10">
              <CompanyInformationHub
                onSelectCompanyForCoverLetter={(compId) => {
                  setSectionView("cover-letter");
                  setTimeout(() => {
                    window.dispatchEvent(
                      new CustomEvent("tailor-cover-letter-company", {
                        detail: { companyId: compId },
                      })
                    );
                  }, 50);
                }}
              />
            </div>
          ) : sectionView === "screening" ? (
            /* COMPANY SCREENING & APPLICATION QUESTION TAILOR */
            <CompanyScreeningSection
              onOpenHub={() => {
                setApplicationModalTab("screening");
                setIsApplicationModalOpen(true);
              }}
            />
          ) : sectionView === "handover" ? (
            /* OFFICIAL HANDOVER & SERVICE CLEARANCE RECORDS */
            <div className="space-y-6 relative z-10">
              <ResignationHandover />
            </div>
          ) : (
            /* ATS PERFORMANCE & SCANNER VIEW */
            <>

          {/* Target Company Tailored CV Presets Bar */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-zinc-900/90 via-zinc-900/60 to-zinc-950/90 border border-zinc-800 space-y-3 relative z-10 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-center gap-2">
                <Sliders size={16} className="text-cyan-400" />
                <h4 className="text-sm font-bold text-white flex items-center gap-2 flex-wrap">
                  <span>Target Company Tailored CV Presets</span>
                  {activePreset && (
                    <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 text-[10px] px-2 py-0.5">
                      {activePreset.companyTarget}
                    </Badge>
                  )}
                </h4>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <button
                  onClick={() => {
                    const devEvent = new CustomEvent("switch-dev-tab", {
                      detail: { tab: "cv-customizer", company: activePreset?.companyTarget || "KAii Group" }
                    });
                    window.dispatchEvent(devEvent);
                  }}
                  className="text-cyan-400 hover:text-cyan-300 font-medium inline-flex items-center gap-1 text-[11px] bg-cyan-950/40 border border-cyan-500/30 px-2.5 py-1 rounded-lg transition-colors"
                >
                  <Sparkles size={12} />
                  <span>Open Customization Studio</span>
                </button>
              </div>
            </div>

            <p className="text-xs text-zinc-400">
              Select a target employer to immediately tailor the ATS keywords, title alignment, and prioritized bullet points:
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                onClick={() => setSelectedPresetId("default")}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                  selectedPresetId === "default"
                    ? "bg-zinc-800 text-cyan-300 border-cyan-500/50 shadow-sm"
                    : "bg-zinc-950/80 text-zinc-400 border-zinc-800 hover:text-zinc-200"
                }`}
              >
                ★ Standard (.NET 8 & FinTech)
              </button>

              {CV_TAILORING_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => setSelectedPresetId(preset.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all border flex items-center gap-1.5 ${
                    selectedPresetId === preset.id
                      ? "bg-cyan-500/20 text-cyan-200 border-cyan-500/60 shadow-sm font-semibold"
                      : "bg-zinc-950/80 text-zinc-400 border-zinc-800 hover:text-zinc-200"
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>{preset.companyTarget}</span>
                  <span className="text-[10px] text-zinc-500 hidden md:inline">({preset.matchScore || 98}% Match)</span>
                </button>
              ))}
            </div>

            {/* Active Preset Quick Summary Banner */}
            {activePreset && (
              <div className="mt-3 p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/30 text-xs text-zinc-300 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="font-semibold text-cyan-300 flex items-center gap-2 flex-wrap">
                    <span>Active Target: {activePreset.roleTitle} @ {activePreset.companyTarget}</span>
                    {["sajilo-life-fullstack", "educonnect-integration", "jobssniper-fullstack", "tudoholic-fullstack"].includes(activePreset.id) && (
                      <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/40 text-[10px] px-1.5 py-0">
                        Application Suite Ready
                      </Badge>
                    )}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-emerald-400">
                      ATS Estimated Match: {activePreset.matchScore || 98}%
                    </span>
                    {["sajilo-life-fullstack", "educonnect-integration", "jobssniper-fullstack", "tudoholic-fullstack"].includes(activePreset.id) && (
                      <button
                        onClick={() => {
                          const suiteMap: Record<string, "educonnect" | "jobssniper" | "tudoholic" | "sajilo-life"> = {
                            "educonnect-integration": "educonnect",
                            "jobssniper-fullstack": "jobssniper",
                            "tudoholic-fullstack": "tudoholic",
                            "sajilo-life-fullstack": "sajilo-life",
                          };
                          setApplicationModalTab(suiteMap[activePreset.id] || "suites");
                          setIsApplicationModalOpen(true);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-gradient-to-r from-amber-400 to-cyan-400 text-zinc-950 font-bold text-[11px] flex items-center gap-1 shadow-sm transition-all active:scale-95"
                      >
                        <Sparkles size={11} />
                        <span>Open Application Suite</span>
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-[11px] text-zinc-400 line-clamp-2">
                  {activePreset.summary}
                </p>
                <div className="flex flex-wrap items-center gap-1 pt-1">
                  <span className="text-[10px] uppercase font-bold text-zinc-500 mr-1">ATS Keywords:</span>
                  {activePreset.targetKeywords.slice(0, 6).map((kw) => (
                    <span key={kw} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-300">
                      {kw}
                    </span>
                  ))}
                  {activePreset.targetKeywords.length > 6 && (
                    <span className="text-[10px] text-zinc-500">+{activePreset.targetKeywords.length - 6} more</span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* ATS Performance & Verification Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10">
            <div className="p-3.5 rounded-2xl bg-zinc-900/50 border border-zinc-800/80">
              <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">ATS Compatibility</p>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-lg sm:text-xl font-bold text-emerald-400 font-mono">99.4%</span>
                <span className="text-[10px] text-zinc-400">Score</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-zinc-900/50 border border-zinc-800/80">
              <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">Verified Production</p>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-lg sm:text-xl font-bold text-cyan-400 font-mono">4 Yrs</span>
                <span className="text-[10px] text-zinc-400">PCS Capital</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-zinc-900/50 border border-zinc-800/80">
              <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">Quality Standard</p>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-sm sm:text-base font-bold text-zinc-200 font-mono">ISO 9001</span>
                <span className="text-[10px] text-zinc-400">Certified</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-zinc-900/50 border border-zinc-800/80">
              <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">Work Authorization</p>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-sm sm:text-base font-bold text-emerald-400 font-mono">Remote / Global</span>
              </div>
            </div>
          </div>

          {/* ATS Live Match Scanner Section */}
          <div className="p-5 sm:p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 space-y-4 relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Zap size={16} className="text-cyan-400" />
                <h4 className="text-sm font-bold text-white">Live ATS Job Description Match Analyzer</h4>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SAMPLE_JDS.map((jd) => (
                  <button
                    key={jd.title}
                    onClick={() => {
                      setJobDescriptionInput(jd.text);
                      setActiveJdTitle(jd.title);
                    }}
                    className={`text-[11px] px-2.5 py-1 rounded-lg border transition-all ${
                      activeJdTitle === jd.title
                        ? "bg-zinc-800 text-cyan-300 border-cyan-500/40 font-semibold"
                        : "bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-zinc-200"
                    }`}
                  >
                    {jd.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-8">
                <Textarea
                  value={jobDescriptionInput}
                  onChange={(e) => {
                    setJobDescriptionInput(e.target.value);
                    setActiveJdTitle("Custom Paste");
                  }}
                  placeholder="Paste any target job description or requirements to see real-time ATS match metrics..."
                  className="bg-zinc-950 border-zinc-800 text-xs text-zinc-200 min-h-[100px] resize-none focus:border-cyan-500/50"
                />
              </div>

              <div className="md:col-span-4 p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-400 font-medium">ATS Match Rating</span>
                    <span className="text-lg font-bold font-mono text-emerald-400">{atsScanResults.score}%</span>
                  </div>
                  <div className="w-full bg-zinc-800 rounded-full h-1.5 mt-2 overflow-hidden">
                    <div
                      className="bg-emerald-400 h-full rounded-full transition-all duration-500"
                      style={{ width: `${atsScanResults.score}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-3">
                    {atsScanResults.matched.length} core keywords identified in target description.
                  </p>
                </div>

                <div className="pt-3 border-t border-zinc-800/80 mt-3 flex items-center justify-between">
                  <span className="text-[11px] text-zinc-500">Parser Format:</span>
                  <span className="text-[11px] font-mono text-cyan-400">Clean Standard ASCII</span>
                </div>
              </div>
            </div>

            {/* Matched Keywords Tags */}
            {atsScanResults.matched.length > 0 && (
              <div className="pt-2">
                <p className="text-[11px] uppercase tracking-wider text-zinc-500 font-bold mb-2">
                  Matched ATS Competencies ({atsScanResults.matched.length})
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {atsScanResults.matched.map((kw) => (
                    <span
                      key={kw}
                      className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-md bg-emerald-950/40 text-emerald-300 border border-emerald-500/30 font-mono"
                    >
                      <Check size={10} className="text-emerald-400" />
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* In-Page Interactive High-Fidelity Resume Document */}
          <div className="p-5 sm:p-8 rounded-3xl bg-zinc-950/90 border border-zinc-800 space-y-6 shadow-2xl relative">
            {/* Document Header Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <FileText size={16} className="text-cyan-400" />
                <h4 className="text-sm font-bold text-white font-outfit">
                  Full Technical Resume &bull; In-Page Document
                </h4>
                <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-500/30 text-[10px] font-mono">
                  Verified Document
                </Badge>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleCopyPlainText}
                  className="border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs h-8 px-2.5 sm:px-3 rounded-xl"
                  title="Copy plain-text ATS version"
                >
                  {copiedText ? <Check size={12} className="mr-1 text-emerald-400" /> : <Copy size={12} className="mr-1" />}
                  <span>{copiedText ? "Copied!" : "Copy Text"}</span>
                </Button>

                <Button
                  size="sm"
                  onClick={handleDownloadUploadedCv}
                  className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-8 px-3 rounded-xl shadow-md active:scale-95"
                  title="Download Vector PDF CV via jsPDF"
                >
                  <Download size={12} className="mr-1" />
                  <span>Download PDF</span>
                </Button>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent("open-cv-pdf-preview", {
                        detail: { presetId: selectedPresetId },
                      })
                    );
                  }}
                  className="border-cyan-500/30 bg-cyan-950/40 hover:bg-cyan-900/40 text-cyan-300 text-xs h-8 px-2.5 sm:px-3 rounded-xl"
                  title="Open Fullscreen PDF Preview Modal"
                >
                  <Eye size={12} className="mr-1" />
                  <span>PDF Modal</span>
                </Button>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={handlePrint}
                  className="border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs h-8 px-2.5 rounded-xl hidden sm:inline-flex"
                  title="Print Document"
                >
                  <Printer size={12} className="mr-1" />
                  <span>Print</span>
                </Button>
              </div>
            </div>

            {/* Document Body */}
            <div className="space-y-6 font-sans text-zinc-200">
              {/* Candidate Info Header */}
              <div className="border-b border-zinc-800/80 pb-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="relative group shrink-0">
                    <img
                      src={profile.photoUrl || "/shivam-photo.jpg"}
                      alt={profile.name || "Shivam Singh"}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover object-center border-2 border-cyan-500/50 shadow-lg bg-zinc-900"
                    />
                    <div className="absolute -bottom-1.5 inset-x-0 mx-auto w-max px-1.5 py-0.5 rounded bg-zinc-950/90 border border-cyan-500/40 text-[9px] text-cyan-300 font-mono font-bold uppercase">
                      Verified
                    </div>
                  </div>
                  <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-white font-outfit">
                      {(profile.name || "SHIVAM SINGH").toUpperCase()}
                    </h1>
                    <p className="text-xs sm:text-sm font-semibold text-cyan-400 mt-0.5">
                      {activePreset ? (
                        <span>
                          {activePreset.roleTitle}{" "}
                          <span className="text-zinc-400 font-normal">
                            [Tailored for {activePreset.companyTarget}]
                          </span>
                        </span>
                      ) : activeFormat === "dotnet-core" ? (
                        "Senior .NET 8 & Backend Software Engineer"
                      ) : activeFormat === "fintech-capital" ? (
                        "FinTech & Capital Market .NET Engineer"
                      ) : (
                        "Full-Stack Software Engineer (.NET 8 & Distributed FinTech)"
                      )}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400 mt-2 font-mono">
                      <span className="flex items-center gap-1">
                        <Mail size={12} className="text-cyan-400" />
                        {profile.email || "theshivamsingh@gmail.com"}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone size={12} className="text-cyan-400" />
                        {profile.phone || "+977 9827611505"}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={12} className="text-cyan-400" />
                        {profile.location || "Lalitpur / Kathmandu, Nepal"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-3.5 py-2 rounded-2xl bg-zinc-900 border border-zinc-800 text-center shrink-0 self-start sm:self-center">
                  <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">Verified Tenure</p>
                  <p className="text-sm font-bold text-emerald-400 font-mono">4 Years Full-Time</p>
                </div>
              </div>

              {/* Professional Summary */}
              <div>
                <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 mb-2 flex items-center gap-1.5">
                  <Sparkles size={13} />
                  <span>Executive Summary {activePreset ? `(${activePreset.companyTarget} Tailored)` : ""}</span>
                </h2>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {activePreset
                    ? activePreset.summary
                    : "Full-Stack Software Engineer with 3 Years 10 Months of verified full-time production tenure (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015). Specialized in enterprise .NET Core (C#), Clean Architecture, CQRS, MS SQL Server, PostgreSQL, Hangfire background task orchestration, and reactive frontend architectures in React 18 & Next.js. Architected high-throughput mutual fund systems (Unit Purchase, SIP, DRIP) and multi-rail regional payment integrations (ConnectIPS, Khalti, eSewa)."}
                </p>
              </div>

              {/* Skills Section */}
              <div>
                <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 mb-3 flex items-center gap-1.5">
                  <Briefcase size={13} />
                  <span>Core Technical Proficiencies &amp; ATS Keywords</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {activePreset ? (
                    activePreset.skillCategories.map((cat) => (
                      <div key={cat.category} className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/80">
                        <span className="font-bold text-zinc-200 block mb-1">{cat.category}:</span>
                        <p className="text-zinc-400">
                          {cat.skills.join(", ")}
                        </p>
                      </div>
                    ))
                  ) : (
                    <>
                      <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/80">
                        <span className="font-bold text-zinc-200 block mb-1">Backend &amp; Architecture:</span>
                        <p className="text-zinc-400">
                          C# (.NET 8/7/6), ASP.NET Core Web API, Clean Architecture (Onion Pattern), CQRS &amp; MediatR, Entity Framework Core, Dapper, Hangfire Background Jobs, RESTful APIs, gRPC.
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/80">
                        <span className="font-bold text-zinc-200 block mb-1">Database &amp; Storage:</span>
                        <p className="text-zinc-400">
                          MS SQL Server (T-SQL, Stored Procedures, Index Tuning), PostgreSQL, Three-tier Architecture Caching, MySQL, High-Volume Data ETL Migration.
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/80">
                        <span className="font-bold text-zinc-200 block mb-1">Frontend Engineering:</span>
                        <p className="text-zinc-400">
                          React 18, Next.js, TypeScript, Tailwind CSS, Redux Toolkit, Zustand, Blazor WebAssembly, Material UI, Responsive Design.
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/80">
                        <span className="font-bold text-zinc-200 block mb-1">FinTech, DevOps &amp; Cloud:</span>
                        <p className="text-zinc-400">
                          Mutual Fund Systems (Unit Purchase, SIP, DRIP), Payment APIs (ConnectIPS, Khalti, eSewa), Azure DevOps CI/CD, Docker, IIS Deployment, Python Automation.
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Experience Section */}
              <div>
                <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 mb-4 flex items-center gap-1.5">
                  <Landmark size={13} />
                  <span>Verified Professional Experience (4 Years Full-Time)</span>
                </h2>

                <div className="space-y-4">
                  {activePreset ? (
                    activePreset.experience.map((exp, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 space-y-3">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                          <div>
                            <h3 className="text-sm font-bold text-zinc-100">
                              {exp.role} &bull; {exp.company}
                            </h3>
                            <p className="text-xs text-zinc-400">
                              ISO 9001:2015 Certified &bull; {exp.location}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className="text-xs font-mono font-semibold text-emerald-400">
                              {exp.period}
                            </span>
                            {exp.refCode && (
                              <span className="text-[10px] text-zinc-500 block font-mono">
                                Ref: {exp.refCode}
                              </span>
                            )}
                          </div>
                        </div>

                        <ul className="list-disc list-inside space-y-1.5 text-xs text-zinc-300 leading-relaxed">
                          {exp.bullets.map((bullet, bIdx) => (
                            <li key={bIdx}>
                              <strong>{bullet.tags?.[0] ? `[${bullet.tags[0]}]: ` : ""}</strong>{bullet.text}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))
                  ) : (
                    <>
                      <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 space-y-3">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                          <div>
                            <h3 className="text-sm font-bold text-zinc-100">
                              Full-Stack Software Engineer &bull; Professional Computer System (P) Ltd.
                            </h3>
                            <p className="text-xs text-zinc-400">
                              PCS Capital &bull; ISO 9001:2015 Certified &bull; Lalitpur, Nepal
                            </p>
                          </div>
                          <div className="text-right">
                            <span className="text-xs font-mono font-semibold text-emerald-400">
                              September 2022 – July 2026 (3 Yrs 10 Mos Full-Time Verified)
                            </span>
                            <span className="text-[10px] text-zinc-500 block font-mono">
                              Ref: PCS/EXP/2026/012 &amp; HR:2083/84-04
                            </span>
                          </div>
                        </div>

                        <ul className="list-disc list-inside space-y-1.5 text-xs text-zinc-300 leading-relaxed">
                          <li>
                            <strong>[Core Architecture]: </strong>Designed and maintained RESTful API endpoints across 9 core domain modules using ASP.NET Core (.NET 8), CQRS (MediatR), Dapper, and Clean Architecture.
                          </li>
                          <li>
                            <strong>[Capital Markets]: </strong>Architected and maintained OPENEND &amp; MUFFINS CAPMAN mutual fund platforms processing unit purchase, SIP automation, DRIP dividend payouts, and daily NAV calculations for 100K+ investor records with sub-50ms query response.
                          </li>
                          <li>
                            <strong>[Payment Integrations]: </strong>Engineered the reusable Payment-API client library (.NET 4.8 / Core) integrating ConnectIPS, Khalti, and eSewa with HMAC-SHA256 signature verification and automated transaction reconciliation.
                          </li>
                          <li>
                            <strong>[Frontend &amp; Portals]: </strong>Developed reactive customer-facing investment portals and back-office administrative portals in Next.js, React 18, TypeScript, and Tailwind CSS.
                          </li>
                          <li>
                            <strong>[Background Jobs]: </strong>Orchestrated Hangfire background task processing for automated recurring SIP execution, payment webhook verification, and batch statement generation.
                          </li>
                          <li>
                            <strong>[DevOps &amp; Tooling]: </strong>Automated Azure CI/CD pipelines; built Python tools (Muffins Manager for one-click IIS releases/rollback &amp; Auto-Prompt GUI for AI prompt chaining and browser automation).
                          </li>
                        </ul>
                      </div>

                      <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 space-y-2">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                          <div>
                            <h3 className="text-sm font-bold text-zinc-100">
                              Software Engineering Intern &bull; Professional Computer System (P) Ltd.
                            </h3>
                            <p className="text-xs text-zinc-400">
                              PCS Capital &bull; Lalitpur, Nepal
                            </p>
                          </div>
                          <div className="text-right">
                            <span className="text-xs font-mono font-semibold text-zinc-400">
                              22 January 2022 – August 2022 (~7 Mos Internship · Ref: PCS/INT/2026/005)
                            </span>
                          </div>
                        </div>
                        <p className="text-xs text-zinc-300 leading-relaxed">
                          Assisted senior software architects on foundational capital market modules, database query optimization, and RESTful endpoint implementation.
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Featured Technical Projects & Production Systems */}
              <div>
                <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 mb-3 flex items-center gap-1.5">
                  <Terminal size={13} />
                  <span>Featured Technical Projects &amp; Sovereign Systems</span>
                </h2>
                <div className="space-y-3">
                  <div className="p-3.5 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 space-y-1.5 text-xs">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                      <span className="font-bold text-zinc-100">
                        OPENEND Mutual Fund Online Platform (Unit Purchase, SIP, DRIP &amp; Daily NAV)
                      </span>
                      <span className="text-cyan-400 font-mono text-[11px]">100K+ Unitholders &bull; Sub-50ms</span>
                    </div>
                    <div className="text-[11px] text-cyan-300 font-mono">
                      C# &bull; .NET Core &bull; ASP.NET Core Web API &bull; React &bull; MS SQL Server &bull; ConnectIPS NCHL &bull; Hangfire
                    </div>
                    <p className="text-zinc-300 leading-relaxed">
                      Architected and maintained high-throughput open-ended mutual fund platform handling automated unit purchase, SIP monthly debit scheduling, DRIP reinvestment payouts, and daily NAV recalculations with atomic transaction logs.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 space-y-1.5 text-xs">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                      <span className="font-bold text-zinc-100">
                        MUFFINS CAPMAN — Core Capital Market Management System
                      </span>
                      <span className="text-cyan-400 font-mono text-[11px]">9 Core Domain Modules &bull; 60% Faster</span>
                    </div>
                    <div className="text-[11px] text-cyan-300 font-mono">
                      .NET 8 &bull; C# &bull; Clean Architecture &bull; CQRS (MediatR) &bull; Dapper &bull; MS SQL Server
                    </div>
                    <p className="text-zinc-300 leading-relaxed">
                      Engineered core back-office capital market system spanning 9 domain modules (portfolio tracking, trade accounting, investor statements, corporate actions). Achieved 60% query latency reduction by refactoring stored procedures and index hierarchies.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 space-y-1.5 text-xs">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                      <span className="font-bold text-zinc-100">
                        IRD PAN Search &amp; Citizen KYC Verification Module (Government Integration)
                      </span>
                      <span className="text-cyan-400 font-mono text-[11px]">Nepal IRD API &bull; Zero Data Drift</span>
                    </div>
                    <div className="text-[11px] text-cyan-300 font-mono">
                      C# &bull; RESTful APIs &bull; Government Integration &bull; MS SQL Server &bull; HMAC-SHA256 &bull; Serilog
                    </div>
                    <p className="text-zinc-300 leading-relaxed">
                      Engineered real-time Inland Revenue Department (IRD) PAN search &amp; verification API integration for citizen/investor KYC, automated TDS tax deductions, and bulk shareholder PAN status synchronization with zero data drift.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 space-y-1.5 text-xs">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                      <span className="font-bold text-zinc-100">
                        National Payment Gateway &amp; Payment-API (ConnectIPS NCHL)
                      </span>
                      <span className="text-cyan-400 font-mono text-[11px]">HMAC-SHA256 &bull; Idempotency Safe</span>
                    </div>
                    <div className="text-[11px] text-cyan-300 font-mono">
                      C# &bull; .NET Core &bull; ConnectIPS API &bull; MS SQL Server &bull; Automated Reconciliation
                    </div>
                    <p className="text-zinc-300 leading-relaxed">
                      Architected production integration middleware connecting enterprise portals to ConnectIPS with cryptographic HMAC-SHA256 signature verification, transactional idempotency, and automated dispute resolution.
                    </p>
                  </div>
                </div>
              </div>

              {/* Education Section */}
              <div>
                <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 mb-2 flex items-center gap-1.5">
                  <GraduationCap size={13} />
                  <span>Education &amp; Academic Qualifications</span>
                </h2>
                <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 space-y-3 text-xs">
                  <div>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                      <span className="font-bold text-zinc-100 text-sm">
                        Bachelor of Technology (B.Tech) in Computer Science &amp; Engineering
                      </span>
                      <span className="text-zinc-400 font-mono">2016 – 2020</span>
                    </div>
                    <p className="text-zinc-400 mt-0.5">
                      Sharda University, Greater Noida, India
                    </p>
                    <p className="text-[11px] text-zinc-500 pt-1">
                      Core Coursework: Advanced Data Structures &amp; Algorithms, Distributed Systems &amp; Concurrent Architecture, Database Management &amp; Query Tuning, Computer Networks &amp; Cryptographic Protocols.
                    </p>
                  </div>

                  <div className="pt-2 border-t border-zinc-800/60 space-y-1">
                    <p className="text-zinc-300 font-medium">
                      &bull; National InfoTech, Birgunj: <span className="text-cyan-400 font-mono">+2 Science (Maths with Bio)</span> &bull; HSEB
                    </p>
                    <p className="text-zinc-400">
                      &bull; Delhi Public School (DPS), Birgunj: CBSE 10th (8.6 CGPA, Class Prefect &amp; House Captain)
                    </p>
                  </div>
                </div>
              </div>

              {/* Verification & Clearance Bar */}
              <div className="p-3.5 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-cyan-300">
                  <ShieldCheck size={16} className="text-cyan-400 shrink-0" />
                  <span>
                    Verified Production Tenure: Ref PCS/EXP/2026/012 &bull; Exit Handover: PCS/HANDOVER/2026/001 &bull; Immediate (0 Days) Notice
                  </span>
                </div>
                <button
                  onClick={() => setSectionView("summary")}
                  className="px-3 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-[11px] font-medium transition-colors shrink-0"
                >
                  View Executive Summary &rarr;
                </button>
              </div>
            </div>
          </div>
          </>
          )}
        </motion.div>
      </div>

      <JobApplicationModal
        isOpen={isApplicationModalOpen}
        onClose={() => setIsApplicationModalOpen(false)}
        defaultTab={applicationModalTab}
      />

      {/* ATS Resume Full-Screen Modal with Multi-Format Selector */}
      <AnimatePresence>
        {isPreviewOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-zinc-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsPreviewOpen(false)}
          >
            <motion.div
              className="bg-zinc-950 border border-zinc-800 rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl relative overflow-hidden"
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div className="flex flex-wrap items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900/60 shrink-0 gap-3">
                <div className="flex items-center gap-2.5">
                  <FileText className="w-5 h-5 text-cyan-400" />
                  <span className="font-bold text-sm text-zinc-100 font-outfit">
                    Shivam Singh &bull; ATS-Formatted Resume
                  </span>
                  <Badge variant="outline" className="border-emerald-500/40 text-emerald-300 bg-emerald-500/10 text-[10px]">
                    Verified
                  </Badge>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyPlainText}
                    className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-xs flex items-center gap-1.5 transition-colors"
                    title="Copy full plain text for ATS job applications"
                  >
                    {copiedText ? (
                      <>
                        <Check size={14} className="text-emerald-400" />
                        <span className="text-emerald-300 font-mono text-[11px]">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span className="font-medium text-[11px] hidden sm:inline">Copy Plain Text</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => {
                      downloadCvPdf({
                        profile,
                        preset: activePreset,
                        formatFocus: activeFormat,
                      });
                      toast({
                        title: "PDF Downloaded",
                        description: "Generated official CV via jsPDF.",
                      });
                    }}
                    className="px-3 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md active:scale-95"
                    title="Download Vector PDF via jsPDF"
                  >
                    <Download size={14} />
                    <span>Download PDF</span>
                  </button>

                  <button
                    onClick={handleDownloadTxtFile}
                    className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-xs flex items-center gap-1.5 transition-colors"
                    title="Download ATS Plain Text format (.txt)"
                  >
                    <FileText size={14} className="text-zinc-400" />
                    <span className="font-medium text-[11px] hidden sm:inline">Download TXT</span>
                  </button>

                  <button
                    onClick={handleDownloadBundleDual}
                    className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-cyan-400 hover:from-amber-300 hover:to-cyan-300 text-zinc-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md active:scale-95"
                    title="1-Click Dual Download: Exports BOTH Vector PDF and Plain Text Dossier"
                  >
                    <Zap size={14} className="fill-current text-zinc-950" />
                    <span>Bundle (PDF + TXT)</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsPreviewOpen(false);
                      window.dispatchEvent(
                        new CustomEvent("open-cv-pdf-preview", {
                          detail: { presetId: selectedPresetId },
                        })
                      );
                    }}
                    className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-zinc-850 hover:bg-zinc-800 text-cyan-300 border border-cyan-500/30 text-xs flex items-center gap-1.5 transition-colors"
                    title="Open View-Only PDF Preview Modal"
                  >
                    <Eye size={14} className="text-cyan-400" />
                    <span className="font-medium text-[11px] hidden sm:inline">PDF Modal</span>
                  </button>

                  <button
                    onClick={handlePrint}
                    className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-xs flex items-center gap-1.5 transition-all"
                    title="Print via browser"
                  >
                    <Printer size={14} />
                    <span className="font-medium text-[11px] hidden sm:inline">Print</span>
                  </button>

                  <button
                    onClick={() => setIsPreviewOpen(false)}
                    className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors"
                    aria-label="Close modal"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Format Filter Bar */}
              <div className="px-6 py-2.5 bg-zinc-900/30 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-zinc-500 text-[11px]">Format Focus:</span>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      onClick={() => setActiveFormat("chronological")}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
                        activeFormat === "chronological"
                          ? "bg-zinc-800 text-cyan-400 border border-zinc-700"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      Chronological
                    </button>
                    <button
                      onClick={() => setActiveFormat("dotnet-core")}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
                        activeFormat === "dotnet-core"
                          ? "bg-zinc-800 text-cyan-400 border border-zinc-700"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      .NET 8 Architecture
                    </button>
                    <button
                      onClick={() => setActiveFormat("fintech-capital")}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
                        activeFormat === "fintech-capital"
                          ? "bg-zinc-800 text-cyan-400 border border-zinc-700"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      FinTech Ledger
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-zinc-500 text-[11px]">Target Preset:</span>
                  <select
                    value={selectedPresetId}
                    onChange={(e) => setSelectedPresetId(e.target.value)}
                    className="bg-zinc-900 border border-zinc-700 text-zinc-200 rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-cyan-500"
                  >
                    <option value="default">Default (.NET 8 & FinTech)</option>
                    {CV_TAILORING_PRESETS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.companyTarget} ({p.matchScore || 98}% Match)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Resume Document Body (Print-optimized) */}
              <div className="p-4 sm:p-10 overflow-y-auto font-sans text-zinc-300 space-y-8 bg-zinc-950 print:bg-white print:text-black">
                {/* Resume Header */}
                <div className="border-b border-zinc-800 pb-6 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-zinc-100 print:text-black font-outfit">
                      {profile.name || "SHIVAM SINGH"}
                    </h1>
                    <p className="text-sm font-semibold text-cyan-400 print:text-black mt-1">
                      {activePreset ? (
                        <span>
                          {activePreset.roleTitle}{" "}
                          <span className="text-zinc-400 text-xs font-normal">
                            [Tailored for {activePreset.companyTarget}]
                          </span>
                        </span>
                      ) : activeFormat === "dotnet-core" ? (
                        "Senior .NET 8 & Backend Software Engineer"
                      ) : activeFormat === "fintech-capital" ? (
                        "FinTech & Capital Market .NET Engineer"
                      ) : (
                        "Full-Stack Software Engineer (.NET 8 & Distributed FinTech)"
                      )}
                    </p>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-zinc-400 print:text-black mt-2">
                      <span className="flex items-center gap-1">
                        <Mail size={12} className="text-cyan-400 print:text-black" />
                        {profile.email || "getuser.shivam@gmail.com"}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone size={12} className="text-cyan-400 print:text-black" />
                        {profile.phone || "+977 9827611505"}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={12} className="text-cyan-400 print:text-black" />
                        {profile.location || "Lalitpur / Kathmandu, Nepal"}
                      </span>
                    </div>
                  </div>

                  <div className="px-4 py-2 rounded-2xl bg-zinc-900 border border-zinc-800 print:border-black text-center shrink-0">
                    <p className="text-[11px] text-zinc-500 uppercase tracking-wider font-semibold">Total Verified Tenure</p>
                    <p className="text-base font-bold text-emerald-400 print:text-black font-mono">4 Years Full-Time</p>
                  </div>
                </div>

                {/* Professional Summary */}
                <div>
                  <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 print:text-black mb-2 flex items-center gap-2">
                    <Sparkles size={14} />
                    <span>Executive Summary {activePreset ? `(${activePreset.companyTarget} Tailored)` : ""}</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-300 print:text-black leading-relaxed">
                    {activePreset
                      ? activePreset.summary
                      : "Full-Stack Software Engineer with 3 Years 10 Months of verified full-time production tenure (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015). Specialized in enterprise .NET Core (C#), Clean Architecture, CQRS, MS SQL Server, PostgreSQL, Hangfire background task orchestration, and reactive frontend architectures in React 18 & Next.js. Architected high-throughput mutual fund systems (Unit Purchase, SIP, DRIP) and multi-rail regional payment integrations (ConnectIPS, Khalti, eSewa)."}
                  </p>
                </div>

                {/* Skills Section */}
                <div>
                  <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 print:text-black mb-3 flex items-center gap-2">
                    <Briefcase size={14} />
                    <span>Technical Proficiencies & ATS Keywords</span>
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {activePreset ? (
                      activePreset.skillCategories.map((cat) => (
                        <div key={cat.category} className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/80 print:border-black">
                          <span className="font-bold text-zinc-200 print:text-black block mb-1">{cat.category}:</span>
                          <p className="text-zinc-400 print:text-black">
                            {cat.skills.join(", ")}
                          </p>
                        </div>
                      ))
                    ) : (
                      <>
                        <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/80 print:border-black">
                          <span className="font-bold text-zinc-200 print:text-black block mb-1">Backend & Architecture:</span>
                          <p className="text-zinc-400 print:text-black">
                            C# (.NET 8/7/6), ASP.NET Core Web API, Clean Architecture (Onion Pattern), CQRS & MediatR, Entity Framework Core, Dapper, Hangfire Background Jobs, RESTful APIs, gRPC.
                          </p>
                        </div>
                        <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/80 print:border-black">
                          <span className="font-bold text-zinc-200 print:text-black block mb-1">Database & Storage:</span>
                          <p className="text-zinc-400 print:text-black">
                            MS SQL Server (T-SQL, Stored Procedures, Index Tuning), PostgreSQL, Three-tier Architecture Caching, MySQL, High-Volume Data ETL Migration.
                          </p>
                        </div>
                        <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/80 print:border-black">
                          <span className="font-bold text-zinc-200 print:text-black block mb-1">Frontend Engineering:</span>
                          <p className="text-zinc-400 print:text-black">
                            React 18, Next.js, TypeScript, Tailwind CSS, Redux Toolkit, Zustand, Blazor WebAssembly, Material UI, Responsive Design.
                          </p>
                        </div>
                        <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/80 print:border-black">
                          <span className="font-bold text-zinc-200 print:text-black block mb-1">FinTech, DevOps & Cloud:</span>
                          <p className="text-zinc-400 print:text-black">
                            Mutual Fund Systems (Unit Purchase, SIP, DRIP), Payment APIs (ConnectIPS, Khalti, eSewa), Azure DevOps CI/CD, Docker, IIS Deployment, Python Automation.
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Experience Section */}
                <div>
                  <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 print:text-black mb-4 flex items-center gap-2">
                    <Landmark size={14} />
                    <span>Verified Professional Experience (4 Years Full-Time)</span>
                  </h2>

                  <div className="space-y-6">
                    {activePreset ? (
                      activePreset.experience.map((exp, idx) => (
                        <div key={idx} className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 print:border-black space-y-3">
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                            <div>
                              <h3 className="text-sm font-bold text-zinc-100 print:text-black">
                                {exp.role} &bull; {exp.company}
                              </h3>
                              <p className="text-xs text-zinc-400 print:text-black">
                                ISO 9001:2015 Certified &bull; {exp.location}
                              </p>
                            </div>
                            <div className="text-right">
                              <span className="text-xs font-mono font-semibold text-emerald-400 print:text-black">
                                {exp.period}
                              </span>
                              {exp.refCode && (
                                <span className="text-[10px] text-zinc-500 block font-mono">
                                  Ref: {exp.refCode}
                                </span>
                              )}
                            </div>
                          </div>

                          <ul className="list-disc list-inside space-y-1.5 text-xs text-zinc-300 print:text-black leading-relaxed">
                            {exp.bullets.map((bullet, bIdx) => (
                              <li key={bIdx}>
                                <strong>{bullet.tags?.[0] ? `${bullet.tags[0]}: ` : ""}</strong>{bullet.text}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))
                    ) : (
                      <>
                        <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 print:border-black space-y-3">
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                            <div>
                              <h3 className="text-sm font-bold text-zinc-100 print:text-black">
                                Full-Stack Software Engineer &bull; Professional Computer System (P) Ltd.
                              </h3>
                              <p className="text-xs text-zinc-400 print:text-black">
                                PCS Capital &bull; ISO 9001:2015 Certified &bull; Lalitpur, Nepal
                              </p>
                            </div>
                            <div className="text-right">
                              <span className="text-xs font-mono font-semibold text-emerald-400 print:text-black">
                                September 2022 – July 2026 (3 Yrs 10 Mos Full-Time Verified)
                              </span>
                              <span className="text-[10px] text-zinc-500 block font-mono">
                                Ref: PCS/EXP/2026/012 & HR:2083/84-04
                              </span>
                            </div>
                          </div>

                          <ul className="list-disc list-inside space-y-1.5 text-xs text-zinc-300 print:text-black leading-relaxed">
                            <li>
                              <strong>API & Clean Architecture:</strong> Designed and maintained RESTful API endpoints across 9 core domain modules using ASP.NET Core (.NET 8) with Clean Architecture, CQRS, and MediatR.
                            </li>
                            <li>
                              <strong>Capital Market Systems:</strong> Engineered OPENEND & MUFFINS CAPMAN platforms handling unit purchase, SIP automation, DRIP dividend payouts, and Net Asset Value (NAV) computations for 100K+ transaction records.
                            </li>
                            <li>
                              <strong>Payment Gateways:</strong> Built a reusable .NET 4.8 / Core Payment-API client integrating ConnectIPS, Khalti, and eSewa with HMAC-SHA256 signature verification and idempotent webhooks.
                            </li>
                            <li>
                              <strong>Frontend Engineering:</strong> Developed reactive customer-facing portals and back-office administrative portals using Next.js, React 18, TypeScript, and Tailwind CSS.
                            </li>
                            <li>
                              <strong>DevOps & Tooling:</strong> Automated Azure CI/CD pipelines, Docker containers, and built Python desktop tools (Muffins Manager for one-click IIS releases and Auto-Prompt GUI for AI workflow orchestration).
                            </li>
                          </ul>
                        </div>

                        <div className="p-4 rounded-2xl bg-zinc-900/20 border border-zinc-800/60 print:border-black space-y-2">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-bold text-zinc-200 print:text-black">Software Engineering Intern &bull; PCS Capital</span>
                            <span className="text-zinc-500 font-mono">22 Jan 2022 – August 2022 (~7 Mos Internship · Ref: PCS/INT/2026/005)</span>
                          </div>
                          <p className="text-xs text-zinc-400 print:text-black">
                            Assisted senior architects on foundational capital market modules, database query design, and API endpoint implementation.
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Education */}
                <div>
                  <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 print:text-black mb-3 flex items-center gap-2">
                    <GraduationCap size={14} />
                    <span>Education & Certifications</span>
                  </h2>
                  <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 print:border-black flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-zinc-100 print:text-black">
                          Bachelor of Technology (B.Tech) in Computer Science & Engineering
                        </h3>
                        <span className="text-zinc-500 font-mono text-[11px]">2016 – 2020</span>
                      </div>
                      <p className="text-zinc-400 print:text-black mt-0.5">
                        Sharda University, Greater Noida, India &bull; First Division (2020–2022 COVID Gap / Self-Directed R&D)
                      </p>
                    </div>
                    <Badge variant="outline" className="border-cyan-500/40 text-cyan-300 print:text-black text-[10px] shrink-0">
                      First Class Honors
                    </Badge>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
