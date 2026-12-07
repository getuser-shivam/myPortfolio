/**
 * @file CompanyScreeningSection.tsx
 * @description Comprehensive Employer Screening & Dossier Module.
 * Contains pre-configured, company-tailored screening questionnaires across 11 target tech companies
 * (Waft Technology, Cedar Gate, Deerhold, Leapfrog, Cotiviti, etc.) with custom cover letter generation.
 */

import { useState, useMemo, useEffect } from "react";
import {
  Sparkles,
  Copy,
  Check,
  Building2,
  HelpCircle,
  RotateCcw,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
  FileCheck2,
  Info,
  Sliders,
  Send,
  Mail,
  Search,
  CheckSquare,
  FileText,
  Download,
  Filter,
  Globe,
  Award,
  Phone,
  MapPin,
  Clock,
  Briefcase,
  ChevronDown,
  ChevronUp,
  Maximize2,
  Minimize2,
  FolderDown,
  ShieldCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  COMPANY_SCREENING_PROFILES,
  type CompanyApplicationProfile,
  type ScreeningQuestion,
} from "@/data/company-screening-answers";
import { TARGET_COMPANIES_INTELLIGENCE } from "@/data/company-intelligence";
import { useCandidateProfile } from "@/hooks";
import { CV_TAILORING_PRESETS } from "@/data/cv-customization-presets";
import { downloadCvPdf, downloadAtsTxtResume } from "@/utils/generateCvPdf";

const COMPANY_CATEGORIES = [
  { id: "all", label: "All Companies", count: COMPANY_SCREENING_PROFILES.length },
  { id: "priority", label: "Priority Matches", count: 10 },
  { id: "fintech", label: "FinTech & Banking", count: 5 },
  { id: "enterprise", label: "Enterprise & Government", count: 7 },
] as const;

const PRIORITY_COMPANY_IDS = new Set(["sdoc", "ivarainnovation", "verisk", "educonnect", "jobssniper", "tudoholic", "nepfinity", "kaii", "softup", "niural"]);
const FINTECH_COMPANY_IDS = new Set(["nepfinity", "jobssniper", "onepoint", "f1soft", "leapfrog"]);
const ENTERPRISE_COMPANY_IDS = new Set(["sdoc", "ivarainnovation", "verisk", "educonnect", "tudoholic", "cloudfactory", "infinite", "cedargate"]);

interface CompanyScreeningSectionProps {
  onOpenHub?: () => void;
}

export default function CompanyScreeningSection({ onOpenHub }: CompanyScreeningSectionProps) {
  const { toast } = useToast();
  const { profile } = useCandidateProfile();

  const [selectedCompanyId, setSelectedCompanyId] = useState<string>("sdoc");
  const [copiedQuestionId, setCopiedQuestionId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedSdocFields, setCopiedSdocFields] = useState(false);
  const [copiedSdocQ1, setCopiedSdocQ1] = useState(false);
  const [copiedSdocQ2, setCopiedSdocQ2] = useState(false);
  const [copiedIvaraEmailReply, setCopiedIvaraEmailReply] = useState(false);
  const [copiedIvaraWhatsApp, setCopiedIvaraWhatsApp] = useState(false);
  const [copiedIvaraUseful, setCopiedIvaraUseful] = useState(false);
  const [copiedKaiiFields, setCopiedKaiiFields] = useState(false);
  const [copiedNepfinityFields, setCopiedNepfinityFields] = useState(false);
  const [copiedVeriskFields, setCopiedVeriskFields] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Company filtering and organization state
  const [companyCategoryFilter, setCompanyCategoryFilter] = useState<string>("all");
  const [companySearchFilter, setCompanySearchFilter] = useState<string>("");
  const [viewMode, setViewMode] = useState<"expanded" | "compact">("expanded");
  const [expandedQuestionIds, setExpandedQuestionIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleSwitch = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail?.companyId) {
        setSelectedCompanyId(customEvent.detail.companyId);
      }
    };
    window.addEventListener("switch-resume-view", handleSwitch);
    return () => window.removeEventListener("switch-resume-view", handleSwitch);
  }, []);

  // Local editable answers per question ID
  const [editedAnswers, setEditedAnswers] = useState<Record<string, string>>({});

  // Custom question prompt builder state
  const [customQuestion, setCustomQuestion] = useState("");
  const [customTargetCompany, setCustomTargetCompany] = useState("");
  const [customFocus, setCustomFocus] = useState<"fintech" | "architecture" | "leadership" | "motivation">("fintech");
  const [customGeneratedAnswer, setCustomGeneratedAnswer] = useState("");
  const [copiedCustom, setCopiedCustom] = useState(false);

  const currentCompany = useMemo(() => {
    return (
      COMPANY_SCREENING_PROFILES.find((c) => c.id === selectedCompanyId) ||
      COMPANY_SCREENING_PROFILES[0]
    );
  }, [selectedCompanyId]);

  const currentIntel = useMemo(() => {
    return TARGET_COMPANIES_INTELLIGENCE.find(
      (c) =>
        c.id === currentCompany.id ||
        c.name.toLowerCase().includes(currentCompany.companyName.toLowerCase()) ||
        currentCompany.companyName.toLowerCase().includes(c.name.toLowerCase())
    );
  }, [currentCompany]);

  const getAnswerForQuestion = (q: ScreeningQuestion) => {
    if (editedAnswers[q.id] !== undefined) {
      return editedAnswers[q.id];
    }
    return q.suggestedAnswer;
  };

  const handleTextChange = (qId: string, val: string) => {
    setEditedAnswers((prev) => ({
      ...prev,
      [qId]: val,
    }));
  };

  const handleResetAnswer = (q: ScreeningQuestion) => {
    setEditedAnswers((prev) => {
      const next = { ...prev };
      delete next[q.id];
      return next;
    });
    toast({
      title: "Answer Reset",
      description: "Restored official suggested response for this question.",
    });
  };

  const handleCopySingle = async (q: ScreeningQuestion) => {
    const text = getAnswerForQuestion(q);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedQuestionId(q.id);
      toast({
        title: "Copied to Clipboard!",
        description: `Answer for "${q.shortLabel}" ready to paste directly into the job application form.`,
      });
      setTimeout(() => setCopiedQuestionId(null), 2500);
    } catch (_err) {
      toast({
        title: "Copy Failed",
        description: "Please select and copy the text manually.",
        variant: "destructive",
      });
    }
  };

  const handleCopyAllForCompany = async () => {
    const lines: string[] = [
      `=== ${currentCompany.companyName.toUpperCase()} APPLICATION RESPONSES ===`,
      `Candidate: ${profile.name} (${profile.title})`,
      `Email: ${profile.email} | Phone: ${profile.phone}`,
      `Verified Experience: 4 Years Full-Time (PCS Capital, ISO 9001:2015)`,
      `Target Role: ${currentCompany.roleTitle} - ${currentCompany.location}`,
      `Website: ${currentCompany.website || "N/A"}`,
      `\n--- SCREENING QUESTIONS & TAILORED RESPONSES ---\n`,
    ];

    currentCompany.questions.forEach((q, idx) => {
      lines.push(`[Q${idx + 1}] ${q.question}`);
      if (q.tips) lines.push(`Context/Tip: ${q.tips}`);
      lines.push(`Answer:\n${getAnswerForQuestion(q)}`);
      lines.push(`\n------------------------------------------------------------\n`);
    });

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopiedAll(true);
      toast({
        title: "Complete Dossier Copied!",
        description: `All ${currentCompany.questions.length} questions and tailored answers copied to clipboard.`,
      });
      setTimeout(() => setCopiedAll(false), 2500);
    } catch (_err) {
      toast({
        title: "Copy Failed",
        description: "Please select text manually.",
        variant: "destructive",
      });
    }
  };

  const handleCopyIvaraWordPressReply = async () => {
    const q = currentCompany.questions.find((x) => x.id === "ivara-q0-wordpress-email-reply");
    const text = q ? getAnswerForQuestion(q) : "";
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIvaraEmailReply(true);
      toast({
        title: "WordPress Reply Copied!",
        description: "Ready to paste into your Hostinger email reply to contact@ivarainnovation.com.",
      });
      setTimeout(() => setCopiedIvaraEmailReply(false), 2500);
    } catch (_err) {
      toast({ title: "Copy Failed", variant: "destructive" });
    }
  };

  const handleCopyIvaraWhatsApp = async () => {
    const q = currentCompany.questions.find((x) => x.id === "ivara-q1-whatsapp-followup");
    const text = q ? getAnswerForQuestion(q) : "";
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIvaraWhatsApp(true);
      toast({
        title: "WhatsApp Message Copied!",
        description: "Ready to send to +977 984-0000523 on WhatsApp.",
      });
      setTimeout(() => setCopiedIvaraWhatsApp(false), 2500);
    } catch (_err) {
      toast({ title: "Copy Failed", variant: "destructive" });
    }
  };

  const handleCopyIvaraUseful = async () => {
    const q = currentCompany.questions.find((x) => x.id === "ivara-q3-how-i-can-be-useful");
    const text = q ? getAnswerForQuestion(q) : "";
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIvaraUseful(true);
      toast({
        title: "'How I Can Be Useful' Blueprint Copied!",
        description: "Complete 5-point value proposition copied to clipboard.",
      });
      setTimeout(() => setCopiedIvaraUseful(false), 2500);
    } catch (_err) {
      toast({ title: "Copy Failed", variant: "destructive" });
    }
  };

  const handleEmailIvaraDirect = () => {
    const subject = encodeURIComponent("CV & Application: Senior Web Developer & Technical Lead (WordPress · PHP · Full-Stack) – Shivam Singh (3 Yrs 10 Mos Full-Time · ~4 Yrs Total Verified · Immediate Joiner)");
    const q = currentCompany.questions.find((x) => x.id === "ivara-q2-official-cv-email");
    const bodyText = q ? getAnswerForQuestion(q).replace(/^To:.*\nSubject:.*\n\n/, "") : "";
    const body = encodeURIComponent(bodyText);
    window.open(`mailto:contact@ivarainnovation.com?subject=${subject}&body=${body}`, "_blank");
  };

  const handleCopyKaiiFormFields = async () => {
    const data = `=== KAii GROUP OPPORTUNITY DESK (kaii.co) APPLICATION DATA ===
Prefix: Mr.
First Name: Shivam
Last Name: Singh
Phone: +977 9827611505
Date of Birth: 2000-01-01
Email Address: getuser.shivam@gmail.com
Country: Nepal
I am interested for: Job
Target Role: Software Developer (Regional Office in Nepal - Kathmandu)
Required Experience: 3 Years | Candidate Verified: 3 Years 10 Months Full-Time (~4 Years Total Verified PCS Capital, ISO 9001:2015)
Offered Salary: Negotiable

Expert in following Sectors (Checkboxes Marked):
[X] Technology
[X] Financial Service Sectors
[X] Impactful Projects
[X] Research & Innovation
[X] Internet of things (IoT)
[X] ICT & Telecommunication

GDPR & Core Values Compliance:
[X] Yes, I agree with the privacy policy and terms and conditions.
[X] I assure my attitude don't harm People & Planet (KAii Core Value)

Attached CV: Shivam Singh ATS CV (B.Tech in Computer Science & Engineering, 3 Yrs 10 Mos Full-Time · ~4 Yrs Total Verified PCS Capital, ISO 9001:2015)
Direct HR Email: hr@kaii.co | info@kaii.co
Opportunity Desk: https://kaii.co`;

    try {
      await navigator.clipboard.writeText(data);
      setCopiedKaiiFields(true);
      toast({
        title: "Opportunity Desk Fields Copied!",
        description: "All exact form fields copied to clipboard ready to paste into kaii.co Opportunity Desk.",
      });
      setTimeout(() => setCopiedKaiiFields(false), 2500);
    } catch (_err) {
      toast({
        title: "Copy Failed",
        description: "Please copy manually.",
        variant: "destructive",
      });
    }
  };

  const handleEmailKaiiDirect = () => {
    const subject = encodeURIComponent("Software Developer Application (Kathmandu Regional Office • Immediate Incorporation) - Shivam Singh");
    const body = encodeURIComponent(
      `Dear KAii Group Hiring Team,\n\nI am applying for the Software Developer position at KAii Group's regional office in Kathmandu, Nepal, as advertised on kaii.co and LinkedIn (KAii Treasure).\n\nWith 3 Years 10 Months of verified full-time software engineering experience (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015 accredited), I exceed your 3-year experience requirement and bring strong technical expertise across your required core stack:\n\n• Core Languages: C++, Java, Python, SQL\n• Machine Learning & AI: Practical LLM integration, Gemini API, vector embeddings, Scikit-Learn/PyTorch\n• Professional English Level: Fluent professional communication, cross-border agile collaboration between Nepal and Ireland\n• Immediate Incorporation: 0-day notice period, completed experience certificate (Ref: HR:2083/84-04) and formal handover (Ref: PCS/HANDOVER/2026/001)\n• Values Alignment: 'People & Planet' sustainable socioeconomic development\n\nI have attached my official ATS CV and look forward to hearing from you.\n\nBest regards,\nShivam Singh\nKathmandu, Nepal | +977 9827611505 | getuser.shivam@gmail.com | linkedin.com/in/getuser-shivam`
    );
    window.open(`mailto:hr@kaii.co?cc=info@kaii.co&subject=${subject}&body=${body}`, "_blank");
  };

  const handleCopyNepfinityFormFields = async () => {
    const data = `=== NEPFINITY TECHNOLOGIES JOB APPLICATION SUMMARY ===
Target Position: Full Stack Developer (React & Node.js)
Company: Nepfinity Technologies
Location: Kathmandu, Bagmati, Nepal (On-site • Full-time)
Contact Email: careers@nepfinitytechnologies.com

Applicant:
  Name: Shivam Singh
  Phone: +977 9827611505
  Email: getuser.shivam@gmail.com
  Location: Kathmandu / Lalitpur, Nepal
  LinkedIn: https://linkedin.com/in/getuser-shivam
  GitHub: https://github.com/getuser-shivam
  Portfolio: https://shivam.my

Experience & Availability:
  • Experience: 3 Years 10 Months Full-Time Verified (~4 Years Total Career Tenure · Surpasses 3.5+ Year Requisite)
  • Notice Period: 0 Days / Immediate Joiner (Exit Finalized)
  • Previous Employer: Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015)
  • Experience Certificate Ref: HR:2083/84-04 | Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001

Technology & Domain Fit:
  • Frontend: React 18, Next.js, TypeScript, TanStack Query (React Query), Tailwind CSS
  • Backend: Node.js, NestJS, Express, REST APIs, JWT, RBAC, Clean Architecture
  • Database & Cache: PostgreSQL (Optimization, Indexing, Transactions), Three-tier Architecture (Caching, Rate Limiting)
  • Cloud & DevOps: AWS (EC2, S3, RDS, CloudFront), Docker, CI/CD
  • High-Value Good-to-Have: Billing, Invoicing, Financial Workflows, Ledgers, Automated Reconciliation (ConnectIPS, Khalti, eSewa)`;

    try {
      await navigator.clipboard.writeText(data);
      setCopiedNepfinityFields(true);
      toast({
        title: "Application Fields Copied!",
        description: "All Nepfinity Technologies application data copied to clipboard.",
      });
      setTimeout(() => setCopiedNepfinityFields(false), 2500);
    } catch (_err) {
      toast({
        title: "Copy Failed",
        description: "Please copy manually.",
        variant: "destructive",
      });
    }
  };

  const handleEmailNepfinityDirect = () => {
    const subject = encodeURIComponent("Application: Full Stack Developer (React & Node.js) • Immediate Joiner • 3 Yrs 10 Mos Full-Time (~4 Yrs Total Verified) - Shivam Singh");
    const body = encodeURIComponent(
      `Dear Nepfinity Technologies Hiring Team,\n\nI am writing to apply for the Full Stack Developer (React & Node.js) position at Nepfinity Technologies in Kathmandu, Nepal, as advertised.\n\nWith 3 Years 10 Months of verified full-time software engineering experience (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015 accredited), I exceed your 3.5+ years requirement and bring direct production mastery across your core stack:\n\n• Frontend: React 18, Next.js, TypeScript, and deep hands-on mastery of TanStack Query (React Query) for server-state caching, optimistic updates, and cache invalidation.\n• Backend: Node.js, NestJS, scalable REST APIs, Clean Architecture, modular dependency injection, and secure JWT/RBAC authorization.\n• Database & Caching: PostgreSQL schema design, indexing (B-Tree/GIN), transactions, query tuning with EXPLAIN ANALYZE, and Three-tier Architecture performance caching.\n• High-Value FinTech Fit ('Good to Have'): Handled billing, invoicing, payments (ConnectIPS, Khalti, eSewa), double-entry ledgers, and automated zero-loss reconciliation.\n• Immediate Availability: 0-day notice period. Complete exit documentation and handover finalized (Ref: HR:2083/84-04; Ref: PCS/HANDOVER/2026/001).\n\nI have attached my ATS CV and look forward to discussing how my skills and ownership mindset will support Nepfinity's engineering team.\n\nBest regards,\nShivam Singh\nKathmandu, Nepal | +977 9827611505 | getuser.shivam@gmail.com | linkedin.com/in/getuser-shivam`
    );
    window.open(`mailto:careers@nepfinitytechnologies.com?subject=${subject}&body=${body}`, "_blank");
  };

  const handleCopySdocFields = async () => {
    const sdocProfile = COMPANY_SCREENING_PROFILES.find((p) => p.id === "sdoc");
    const autofill = sdocProfile?.questions.find((q) => q.id === "sdoc-form-autofill")?.suggestedAnswer || "";
    try {
      await navigator.clipboard.writeText(autofill);
      setCopiedSdocFields(true);
      toast({
        title: "SDOC Form Fields Copied!",
        description: "Official form autofill data copied for the recruitment portal.",
      });
      setTimeout(() => setCopiedSdocFields(false), 2000);
    } catch (_err) {
      toast({ title: "Copy Failed", variant: "destructive" });
    }
  };

  const handleCopySdocQ1 = async () => {
    const sdocProfile = COMPANY_SCREENING_PROFILES.find((p) => p.id === "sdoc");
    const q1 = sdocProfile?.questions.find((q) => q.id === "sdoc-q1-why-sdoc")?.suggestedAnswer || "";
    try {
      await navigator.clipboard.writeText(q1);
      setCopiedSdocQ1(true);
      toast({
        title: "Essay Q1 Copied!",
        description: "Public technology experience answer copied (1,940 chars).",
      });
      setTimeout(() => setCopiedSdocQ1(false), 2000);
    } catch (_err) {
      toast({ title: "Copy Failed", variant: "destructive" });
    }
  };

  const handleCopySdocQ2 = async () => {
    const sdocProfile = COMPANY_SCREENING_PROFILES.find((p) => p.id === "sdoc");
    const q2 = sdocProfile?.questions.find((q) => q.id === "sdoc-q2-why-mid-level")?.suggestedAnswer || "";
    try {
      await navigator.clipboard.writeText(q2);
      setCopiedSdocQ2(true);
      toast({
        title: "Essay Q2 Copied!",
        description: "Mid-Level Developer squad value answer copied (2,280 chars).",
      });
      setTimeout(() => setCopiedSdocQ2(false), 2000);
    } catch (_err) {
      toast({ title: "Copy Failed", variant: "destructive" });
    }
  };

  const handleDownloadSdocAtsTxt = () => {
    const sdocPreset = CV_TAILORING_PRESETS.find((p) => p.id === "sdoc-mid-level-developer");
    downloadAtsTxtResume({
      preset: sdocPreset,
      profile,
      filename: "Shivam_Singh_CV_SDOC_Mid_Level_Developer.txt"
    });
    toast({
      title: "SDOC ATS Resume (.txt) Downloaded!",
      description: "Tailored without nepse.online/iconnect, includes OPENEND, MUFFINS, IRD PAN Search & ConnectIPS.",
    });
  };

  const handleDownloadSdocPdf = () => {
    const sdocPreset = CV_TAILORING_PRESETS.find((p) => p.id === "sdoc-mid-level-developer");
    downloadCvPdf({
      preset: sdocPreset,
      profile,
      filename: "Shivam_Singh_CV_SDOC_Mid_Level_Developer.pdf"
    });
    toast({
      title: "SDOC Vector PDF Resume Downloaded!",
      description: "Official PDF with OPENEND, MUFFINS, IRD PAN Search & ConnectIPS (with Candidate Photo).",
    });
  };

  const handleCopyVeriskFormFields = async () => {
    const data = `=== VERISK ANALYTICS (CLAIMS SOLUTIONS) JOB APPLICATION SUMMARY ===
Target Role: Associate Software Engineer
Job Identification: 4648
Job Category: Technical Product Development
Division: Claims Solutions
Work Arrangement: Hybrid • Full-Time
Location: Plot No 3 Ja 320 & 462, Kathmandu, 44700, NP
Budgeted Salary Currency: NPR | Short-Term Incentive: Yes

Candidate:
  Name: Shivam Singh
  Phone: +977 9827611505
  Email: getuser.shivam@gmail.com
  Location: Kathmandu / Lalitpur, Nepal (Immediate Hybrid Commute)
  LinkedIn: https://linkedin.com/in/getuser-shivam
  GitHub: https://github.com/getuser-shivam
  Portfolio: https://shivam.my

Experience & Notice Period:
  • Experience: 4 Continuous Years Full-Time Verified (Surpasses 3+ Year Requisite)
  • Notice Period: 0 Days / Immediate Joiner (Exit Clearance & Relieving Complete)
  • Previous Employer: Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015)
  • Experience Ref: HR:2083/84-04 & PCS/EXP/2026/012 | Handover Ref: PCS/HANDOVER/2026/001

Technical Stack & Qualification Alignment:
  • .NET Technologies: .NET 8, C#, ASP.NET MVC, ASP.NET Core Web API, High-Performance Software Libraries, Clean Architecture, CQRS (MediatR)
  • Frontend Framework: Angular (v14–v17), TypeScript, RxJS, Reactive Forms, Modular Component Architecture
  • Relational Databases: MS SQL Server & PostgreSQL (Stored Procedures, Index Tuning, Execution Plan Analysis, ACID Transactions)
  • Automated Testing: NUnit, Moq (>85% Code Coverage, Low Defect Rate Discipline)
  • DevOps & CI/CD: Atlassian Bamboo Build Plans, Octopus Deploy Release Management, Git Version Control
  • Cloud Architecture: AWS (EC2, S3, RDS, Lambda serverless triggers)
  • Agile Delivery: Jira Sprint Tracking, Story Estimation, Requirements Refinement, Peer Code Reviews

Oracle Cloud Careers Portal: https://fa-ewmy-saasfaprod1.fa.ocs.oraclecloud.com
Verisk Careers: https://www.verisk.com/company/careers/`;

    try {
      await navigator.clipboard.writeText(data);
      setCopiedVeriskFields(true);
      toast({
        title: "Verisk Application Data Copied!",
        description: "All Verisk (Job ID: 4648) application fields copied to clipboard.",
      });
      setTimeout(() => setCopiedVeriskFields(false), 2500);
    } catch (_err) {
      toast({
        title: "Copy Failed",
        description: "Please copy manually.",
        variant: "destructive",
      });
    }
  };

  const getQuestionCategory = (q: ScreeningQuestion): "application" | "tech" | "logistics" => {
    const text = `${q.id} ${q.shortLabel} ${q.question} ${q.tips || ""}`.toLowerCase();
    if (
      text.includes("field") ||
      text.includes("message") ||
      text.includes("pitch") ||
      text.includes("cover-letter") ||
      text.includes("cover letter") ||
      text.includes("summary") ||
      text.includes("form") ||
      text.includes("why do you want") ||
      text.includes("why are you") ||
      text.includes("why join") ||
      text.includes("tell me about yourself") ||
      text.includes("introduction") ||
      text.includes("statement") ||
      text.includes("accomplishment")
    ) {
      return "application";
    }
    if (
      text.includes("notice") ||
      text.includes("incorporation") ||
      text.includes("availability") ||
      text.includes("salary") ||
      text.includes("compensation") ||
      text.includes("english") ||
      text.includes("planet") ||
      text.includes("people") ||
      text.includes("culture") ||
      text.includes("values") ||
      text.includes("conflict") ||
      text.includes("communication") ||
      text.includes("relocation") ||
      text.includes("location")
    ) {
      return "logistics";
    }
    return "tech";
  };

  const categoryCounts = useMemo(() => {
    let app = 0;
    let tech = 0;
    let log = 0;
    currentCompany.questions.forEach((q) => {
      const cat = getQuestionCategory(q);
      if (cat === "application") app++;
      else if (cat === "logistics") log++;
      else tech++;
    });
    return {
      all: currentCompany.questions.length,
      application: app,
      tech: tech,
      logistics: log,
    };
  }, [currentCompany.questions]);

  const filteredCompanyList = useMemo(() => {
    return COMPANY_SCREENING_PROFILES.filter((comp) => {
      if (companyCategoryFilter === "priority" && !PRIORITY_COMPANY_IDS.has(comp.id)) {
        return false;
      }
      if (companyCategoryFilter === "fintech" && !FINTECH_COMPANY_IDS.has(comp.id)) {
        return false;
      }
      if (companyCategoryFilter === "enterprise" && !ENTERPRISE_COMPANY_IDS.has(comp.id)) {
        return false;
      }
      if (companySearchFilter.trim()) {
        const query = companySearchFilter.toLowerCase();
        const matchesName = comp.companyName.toLowerCase().includes(query);
        const matchesRole = comp.roleTitle.toLowerCase().includes(query);
        const matchesLocation = comp.location.toLowerCase().includes(query);
        const matchesThemes = comp.keyThemes.some((t) => t.toLowerCase().includes(query));
        return matchesName || matchesRole || matchesLocation || matchesThemes;
      }
      return true;
    });
  }, [companyCategoryFilter, companySearchFilter]);

  const toggleExpandQuestion = (qId: string) => {
    setExpandedQuestionIds((prev) => ({
      ...prev,
      [qId]: !prev[qId],
    }));
  };

  const handleExpandAll = () => {
    const allExpanded: Record<string, boolean> = {};
    currentCompany.questions.forEach((q) => {
      allExpanded[q.id] = true;
    });
    setExpandedQuestionIds(allExpanded);
  };

  const handleCollapseAll = () => {
    setExpandedQuestionIds({});
  };

  const handleDownloadDossier = () => {
    const lines: string[] = [
      `========================================================================`,
      `APPLICATION & SCREENING DOSSIER: ${currentCompany.companyName.toUpperCase()}`,
      `Target Role: ${currentCompany.roleTitle}`,
      `Location: ${currentCompany.location}`,
      `Website: ${currentCompany.website || "N/A"}`,
      `========================================================================`,
      `\nCANDIDATE INFORMATION:`,
      `Name: ${profile.name} (${profile.title})`,
      `Email: ${profile.email}`,
      `Phone: ${profile.phone}`,
      `Verified Full-Time Experience: 4 Years at PCS Capital (ISO 9001:2015)`,
      `Experience Certificate Ref: HR:2083/84-04`,
      `Handover Dossier Ref: PCS/HANDOVER/2026/001`,
      `\n========================================================================`,
      `PRE-TAILORED SCREENING QUESTIONS & ATS RESPONSES (${currentCompany.questions.length} Questions):`,
      `========================================================================\n`,
    ];

    currentCompany.questions.forEach((q, idx) => {
      lines.push(`[Q${idx + 1}] ${q.question}`);
      if (q.tips) lines.push(`Context/Tip: ${q.tips}`);
      lines.push(`\nResponse:\n${getAnswerForQuestion(q)}`);
      lines.push(`\n------------------------------------------------------------------------\n`);
    });

    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Shivam_Singh_${currentCompany.companyName.replace(/[^a-zA-Z0-9]/g, "_")}_Screening_Dossier.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Dossier Downloaded",
      description: `Saved ${currentCompany.companyName} screening dossier (.txt) to your device.`,
    });
  };

  const filteredQuestions = useMemo(() => {
    let list = currentCompany.questions;
    if (selectedCategory !== "all") {
      list = list.filter((q) => getQuestionCategory(q) === selectedCategory);
    }
    if (searchQuery.trim()) {
      const qLower = searchQuery.toLowerCase();
      list = list.filter(
        (q) =>
          q.shortLabel.toLowerCase().includes(qLower) ||
          q.question.toLowerCase().includes(qLower) ||
          q.suggestedAnswer.toLowerCase().includes(qLower) ||
          (q.tips && q.tips.toLowerCase().includes(qLower))
      );
    }
    return list;
  }, [currentCompany.questions, selectedCategory, searchQuery]);

  const handleGenerateCustomAnswer = () => {
    if (!customQuestion.trim()) {
      toast({
        title: "Question Required",
        description: "Please enter or paste the application question prompt first.",
        variant: "destructive",
      });
      return;
    }

    const company = customTargetCompany.trim() || "the organization";
    const qLower = customQuestion.toLowerCase();

    let ans = "";

    if (qLower.includes("why") && (qLower.includes("apply") || qLower.includes("company") || qLower.includes("join") || qLower.includes("role"))) {
      ans = `I am applying to ${company} because of your commitment to engineering excellence, scalability, and high-impact innovation. Having built mission-critical FinTech systems at PCS Capital across 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship)—managing multi-million rupee transaction volumes, payment gateways (ConnectIPS, Khalti, eSewa), and high-throughput microservices—I am excited to bring my technical rigor, clean architectural standards, and proactive problem-solving to your engineering team. ${company}'s collaborative culture and ambitious technical roadmap represent the ideal environment for me to deliver sustained value.`;
    } else if (qLower.includes("accomplishment") || qLower.includes("achievement") || qLower.includes("proud") || qLower.includes("project")) {
      ans = `My most significant accomplishment at PCS Capital was architecting and scaling our core capital market transaction engine (Unit Purchase, Systematic Investment Plans [SIP], and DRIP). Operating under strict financial regulations and zero data loss mandates, I transitioned our monolithic services into an event-driven Clean Architecture with CQRS (MediatR), Dapper/EF Core optimization, and Three-tier Architecture caching. This yielded a 45% reduction in API response latency, sub-second execution guarantees, and effortlessly supported multi-million rupee daily throughput with 100% data consistency.`;
    } else if (qLower.includes("conflict") || qLower.includes("disagree") || qLower.includes("team") || qLower.includes("feedback")) {
      ans = `When handling technical disagreements, I always anchor discussions in objective data, system benchmarks, and end-user impact rather than personal opinions. For instance, when debating between full ORM mapping versus optimized lightweight Dapper queries for high-volume trade reconciliation, I set up a measurable load-testing benchmark simulating concurrent production traffic. The data clearly demonstrated a 45% latency drop and lower memory footprint with the hybrid approach, which naturally aligned the engineering team and eliminated friction.`;
    } else if (qLower.includes("salary") || qLower.includes("compensation") || qLower.includes("expectation")) {
      ans = `My salary expectation is competitive and aligned with standard market rates for a Senior Software Engineer with 3 Years 10 Months of verified full-time FinTech and distributed systems experience (~4 years total career tenure including internship). I am open to discussing an equitable total compensation package that reflects the responsibilities of the role and value delivered to ${company}.`;
    } else if (qLower.includes("notice") || qLower.includes("start") || qLower.includes("availability") || qLower.includes("when")) {
      ans = `My standard notice period is immediate to 15 days. My ongoing project transitions and documentation at PCS Capital are proactively structured, allowing me to complete a smooth handover and onboard rapidly at ${company}.`;
    } else {
      ans = `In response to "${customQuestion.trim()}" at ${company}:\n\nThroughout my 3 Years 10 Months of verified full-time engineering tenure (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015 accredited), I have specialized in building robust, scalable backend architectures (C#, .NET 8, Clean Architecture, CQRS) and reactive web interfaces (React 18, TypeScript). Whether designing automated reconciliation jobs, hardening regional payment integrations, or optimizing database query paths for low latency, I consistently prioritize code quality, transactional atomicity, and maintainable domain-driven design. I look forward to contributing this exact engineering discipline to ${company}.`;
    }

    setCustomGeneratedAnswer(ans);
    toast({
      title: "Tailored Answer Generated!",
      description: `Custom response generated based on Shivam's verified achievements.`,
    });
  };

  const handleCopyCustom = async () => {
    if (!customGeneratedAnswer) return;
    try {
      await navigator.clipboard.writeText(customGeneratedAnswer);
      setCopiedCustom(true);
      toast({
        title: "Copied!",
        description: "Custom answer copied to clipboard.",
      });
      setTimeout(() => setCopiedCustom(false), 2500);
    } catch (_err) {
      toast({
        title: "Copy Failed",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6 relative z-10">
      {/* Featured Banner for Current Company Match */}
      <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-cyan-950/70 via-zinc-900/90 to-blue-950/70 border border-cyan-500/40 shadow-lg shadow-cyan-950/30">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500 text-zinc-950 flex items-center justify-center font-bold text-xs tracking-wider shrink-0 shadow-md">
              {currentCompany.logoText.slice(0, 4).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-sm sm:text-base font-bold text-white font-outfit leading-tight">
                  {currentCompany.companyName} Application &amp; Screening Hub
                </h4>
                <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-[10px]">
                  {currentCompany.badge || "Active Screening Match"}
                </Badge>
              </div>
              <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                Exact ATS-vetted answers ready to paste directly into {currentCompany.companyName}&apos;s job application form (Ashby/Workday/LinkedIn), cover letter field, or technical screening questionnaires.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
            <Button
              size="sm"
              onClick={handleCopyAllForCompany}
              className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-8 px-3.5 rounded-xl shadow-sm flex items-center justify-center gap-1.5 w-full sm:w-auto"
            >
              {copiedAll ? (
                <>
                  <Check size={13} />
                  <span>All Answers Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span className="sm:hidden">Copy All Answers</span>
                  <span className="hidden sm:inline">Copy All ({currentCompany.companyName})</span>
                </>
              )}
            </Button>

            {onOpenHub && (
              <Button
                size="sm"
                variant="outline"
                onClick={onOpenHub}
                className="border-zinc-800 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 text-xs h-8 px-3 rounded-xl hidden sm:flex items-center gap-1.5"
              >
                <Sliders size={12} className="text-cyan-400" />
                <span>Hub</span>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Organized Company Directory & Selector */}
      <div className="p-4 rounded-3xl bg-zinc-900/60 border border-zinc-800/80 space-y-3.5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Building2 size={15} className="text-cyan-400" />
            <span className="text-xs font-bold text-white font-outfit uppercase tracking-wider">
              Select Target Company Dossier:
            </span>
            <span className="text-[11px] text-zinc-400">
              ({COMPANY_SCREENING_PROFILES.length} vetted tech employers)
            </span>
          </div>

          {/* Quick Company Search */}
          <div className="relative w-full md:w-72">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <Input
              value={companySearchFilter}
              onChange={(e) => setCompanySearchFilter(e.target.value)}
              placeholder="Filter company, tech, or location..."
              className="pl-8 h-8 bg-zinc-950 border-zinc-800 text-xs text-zinc-200 placeholder:text-zinc-500 focus:border-cyan-500"
            />
            {companySearchFilter && (
              <button
                onClick={() => setCompanySearchFilter("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-zinc-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Company Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-none border-b border-zinc-800/60 pt-1 -mx-1 px-1">
          {COMPANY_CATEGORIES.map((cat) => {
            const isActive = companyCategoryFilter === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setCompanyCategoryFilter(cat.id)}
                className={`text-[11px] font-semibold px-3 py-1.5 rounded-xl whitespace-nowrap transition-all border shrink-0 ${
                  isActive
                    ? "bg-cyan-500 text-zinc-950 border-cyan-400 font-bold shadow-sm"
                    : "bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700"
                }`}
              >
                {cat.label} ({cat.count})
              </button>
            );
          })}

          <button
            onClick={() => setSelectedCompanyId("custom-tool")}
            className={`flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-xl whitespace-nowrap transition-all border shrink-0 ${
              selectedCompanyId === "custom-tool"
                ? "bg-cyan-500 text-zinc-950 border-cyan-400 font-bold shadow-sm"
                : "bg-zinc-950 text-cyan-300 border-cyan-500/30 hover:border-cyan-400"
            }`}
          >
            <Sparkles size={11} />
            <span>+ Custom Prompt Tailor</span>
          </button>
        </div>

        {/* Company Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-1">
          {filteredCompanyList.length === 0 ? (
            <div className="col-span-full p-4 rounded-2xl bg-zinc-950/60 border border-zinc-800 text-center space-y-1.5">
              <p className="text-xs text-zinc-400">No companies found matching "{companySearchFilter}".</p>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setCompanySearchFilter("");
                  setCompanyCategoryFilter("all");
                }}
                className="text-xs h-7 text-cyan-400 hover:text-cyan-300"
              >
                Reset Company Filters
              </Button>
            </div>
          ) : (
            filteredCompanyList.map((comp) => {
              const isSelected = comp.id === selectedCompanyId;
              const compIntel = TARGET_COMPANIES_INTELLIGENCE.find(
                (c) =>
                  c.id === comp.id ||
                  c.name.toLowerCase().includes(comp.companyName.toLowerCase()) ||
                  comp.companyName.toLowerCase().includes(c.name.toLowerCase())
              );
              return (
                <button
                  key={comp.id}
                  onClick={() => setSelectedCompanyId(comp.id)}
                  className={`p-2.5 rounded-2xl text-left transition-all border flex items-center justify-between gap-2.5 ${
                    isSelected
                      ? "bg-cyan-500/10 border-cyan-400 ring-1 ring-cyan-500/30 shadow-md"
                      : "bg-zinc-950/70 border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900/70"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center text-[11px] font-bold shrink-0 tracking-tight ${
                        isSelected
                          ? "bg-cyan-500 text-zinc-950"
                          : "bg-zinc-800 text-zinc-300 border border-zinc-700"
                      }`}
                    >
                      {comp.logoText.slice(0, 4)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className={`text-xs font-bold truncate ${isSelected ? "text-white" : "text-zinc-200"}`}>
                          {comp.companyName}
                        </span>
                      </div>
                      <p className="text-[10px] text-zinc-400 truncate">
                        {comp.roleTitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                        isSelected
                          ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold"
                          : "bg-zinc-900 text-zinc-400 border border-zinc-800"
                      }`}
                    >
                      {comp.questions.length}Q
                    </span>
                    {compIntel?.howICanBeUseful && compIntel.howICanBeUseful.length > 0 && (
                      <span className="text-[9px] text-amber-400 font-medium tracking-tight">
                        Useful ({compIntel.howICanBeUseful.length})
                      </span>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {selectedCompanyId === "custom-tool" ? (
        /* CUSTOM APPLICATION QUESTION BUILDER */
        <div className="p-6 rounded-3xl bg-zinc-900/60 border border-zinc-800 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800/80 pb-4">
            <div>
              <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2 font-outfit">
                <Sparkles size={16} className="text-cyan-400" />
                Custom Job Application Question Tailor
              </h4>
              <p className="text-xs text-zinc-400 mt-0.5">
                Paste any specific screening prompt from a job application (e.g. Workday, Greenhouse, Lever, LinkedIn) to generate a tailored response.
              </p>
            </div>
            <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 text-[10px] self-start sm:self-auto">
              AI & FinTech Aligned
            </Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-4 space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Company Name</label>
              <Input
                value={customTargetCompany}
                onChange={(e) => setCustomTargetCompany(e.target.value)}
                placeholder="e.g. CloudFactory, Google, Leapfrog"
                className="bg-zinc-950 border-zinc-800 text-xs h-9 text-white focus:border-cyan-500"
              />
            </div>

            <div className="sm:col-span-8 space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">
                Application Question / Prompt from Form
              </label>
              <Input
                value={customQuestion}
                onChange={(e) => setCustomQuestion(e.target.value)}
                placeholder="e.g. What is your most significant and comparable accomplishment related to this role?"
                className="bg-zinc-950 border-zinc-800 text-xs h-9 text-white focus:border-cyan-500"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-zinc-400 font-medium">Quick Presets:</span>
              <button
                onClick={() => {
                  setCustomQuestion("What is your most significant and comparable accomplishment related to this role?");
                  setCustomTargetCompany("CloudFactory");
                }}
                className="text-[10px] px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-cyan-300 border border-zinc-700 transition-all"
              >
                Accomplishment
              </button>
              <button
                onClick={() => {
                  setCustomQuestion("Why are you applying for a role at CloudFactory?");
                  setCustomTargetCompany("CloudFactory");
                }}
                className="text-[10px] px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-cyan-300 border border-zinc-700 transition-all"
              >
                Why This Role?
              </button>
              <button
                onClick={() => {
                  setCustomQuestion("Describe a complex technical challenge you solved.");
                }}
                className="text-[10px] px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-cyan-300 border border-zinc-700 transition-all"
              >
                Complex Challenge
              </button>
            </div>

            <Button
              onClick={handleGenerateCustomAnswer}
              className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-8 px-4 rounded-xl shadow-md flex items-center gap-1.5"
            >
              <Send size={12} />
              <span>Generate Tailored Answer</span>
            </Button>
          </div>

          {customGeneratedAnswer && (
            <div className="p-4 rounded-2xl bg-zinc-950 border border-cyan-500/30 space-y-3 mt-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                  <CheckCircle2 size={13} />
                  Tailored Response (Grounded in Verified FinTech Experience)
                </span>
                <Button
                  size="sm"
                  onClick={handleCopyCustom}
                  className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-7 px-3 rounded-lg"
                >
                  {copiedCustom ? (
                    <>
                      <Check size={12} className="mr-1" /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={12} className="mr-1" /> Copy Answer
                    </>
                  )}
                </Button>
              </div>

              <Textarea
                rows={6}
                value={customGeneratedAnswer}
                onChange={(e) => setCustomGeneratedAnswer(e.target.value)}
                className="w-full bg-zinc-900 border-zinc-800 text-zinc-200 text-xs leading-relaxed font-mono rounded-xl p-3 resize-none focus:border-cyan-500"
              />
              <div className="flex items-center justify-between text-[11px] text-zinc-500">
                <span>{customGeneratedAnswer.length} characters • {customGeneratedAnswer.split(/\s+/).filter(Boolean).length} words</span>
                <span>Editable directly before copying</span>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* COMPANY SPECIFIC QUESTIONS VIEW */
        <div className="space-y-5">
          {/* Company Brief Card */}
          <div className="p-4 sm:p-5 rounded-3xl bg-zinc-900/50 border border-zinc-800/80 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800/70 pb-3">
              <div className="flex items-start sm:items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 flex items-center justify-center font-bold text-xs tracking-wider shrink-0 mt-0.5 sm:mt-0">
                  {currentCompany.logoText.slice(0, 4)}
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-sm sm:text-base font-bold text-white font-outfit leading-tight">
                      {currentCompany.companyName}
                    </h4>
                    <Badge className="bg-zinc-800/90 text-cyan-300 text-[10px] font-medium border-zinc-700 max-w-full">
                      {currentCompany.roleTitle}
                    </Badge>
                  </div>
                  <p className="text-xs text-zinc-400">
                    {currentCompany.location} &bull; {currentCompany.questions.length} Pre-Tailored Screening Questions
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto shrink-0 w-full sm:w-auto pt-1 sm:pt-0">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleDownloadDossier}
                  className="text-xs h-8 px-3 rounded-xl border-zinc-800 bg-zinc-950 text-zinc-300 hover:text-white hover:border-zinc-700 flex items-center justify-center gap-1.5 shadow-sm flex-1 sm:flex-initial"
                  title="Download complete screening questions and pre-tailored answers as a text dossier"
                >
                  <FolderDown size={13} className="text-cyan-400" />
                  <span>Download Dossier (.txt)</span>
                </Button>

                {currentCompany.website && (
                  <a
                    href={currentCompany.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-cyan-400 hover:underline flex items-center justify-center gap-1 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1.5 rounded-xl h-8 shrink-0 flex-1 sm:flex-initial"
                  >
                    <ExternalLink size={12} />
                    <span>Company Profile</span>
                  </a>
                )}
              </div>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed">
              {currentCompany.overview}
            </p>

            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[11px] text-zinc-500 mr-1 font-semibold uppercase">Core Alignment:</span>
              {currentCompany.keyThemes.map((theme, i) => (
                <span
                  key={i}
                  className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-950 text-cyan-300 border border-zinc-800 font-medium"
                >
                  {theme}
                </span>
              ))}
            </div>

            {/* How Shivam Will Be Useful to This Company */}
            {currentIntel?.howICanBeUseful && currentIntel.howICanBeUseful.length > 0 && (
              <div className="pt-3 border-t border-zinc-800/80 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles size={13} className="text-amber-400" />
                    <span className="text-xs font-bold text-amber-300 font-outfit uppercase tracking-wider">
                      How I Can Be Immediately Useful to {currentCompany.companyName}:
                    </span>
                  </div>
                  <Badge variant="outline" className="border-amber-500/30 text-amber-300/90 text-[10px] bg-amber-500/10">
                    High-Velocity Value
                  </Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                  {currentIntel.howICanBeUseful.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-2xl bg-zinc-950/80 border border-amber-500/20 hover:border-amber-500/40 flex items-start gap-2 shadow-xs transition-colors"
                    >
                      <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                      <p className="text-[11px] text-zinc-200 leading-snug">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* GOVERNMENT OF NEPAL SDOC OFFICIAL RECRUITMENT MATCH SUITE */}
          {currentCompany.id === "sdoc" && (
            <div className="p-5 rounded-3xl bg-gradient-to-b from-red-950/35 via-zinc-900/80 to-amber-950/20 border border-red-500/40 space-y-4 shadow-xl shadow-red-950/20">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-red-500/25 pb-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-red-500/20 text-red-300 border border-red-500/40 font-bold uppercase tracking-wider">
                      Government of Nepal • OPMCM
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 font-bold">
                      15 Mid-Level Developers • 2-Yr Contract
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono font-bold">
                      NPR 1,25,000 / month
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-300 border border-rose-500/30 font-bold">
                      Deadline: 4 Nov 2026 (Urgent)
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-white font-outfit">
                    सफ्टवेयर विकास तथा सञ्चालन केन्द्र (SDOC) — Minbhawan, Kathmandu
                  </h4>
                  <p className="text-xs text-zinc-300">
                    Office of the Prime Minister and Council of Ministers &bull; Tailored without nepse.online/iconnect &bull; OPENEND &bull; MUFFINS CAPMAN &bull; IRD PAN Search &bull; ConnectIPS
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    size="sm"
                    onClick={handleCopySdocFields}
                    className="bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold text-xs h-8 px-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 flex-1 sm:flex-initial"
                  >
                    {copiedSdocFields ? (
                      <>
                        <Check size={13} /> Copied Form Data!
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy Portal Form Fields</span>
                      </>
                    )}
                  </Button>

                  <Button
                    size="sm"
                    onClick={handleCopySdocQ1}
                    className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-8 px-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 flex-1 sm:flex-initial"
                  >
                    {copiedSdocQ1 ? (
                      <>
                        <Check size={13} /> Copied Q1!
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy Essay Q1 (Public Tech)</span>
                      </>
                    )}
                  </Button>

                  <Button
                    size="sm"
                    onClick={handleCopySdocQ2}
                    className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs h-8 px-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 flex-1 sm:flex-initial"
                  >
                    {copiedSdocQ2 ? (
                      <>
                        <Check size={13} /> Copied Q2!
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy Essay Q2 (Role & Squad)</span>
                      </>
                    )}
                  </Button>

                  <Button
                    size="sm"
                    onClick={handleDownloadSdocAtsTxt}
                    className="bg-zinc-800 hover:bg-zinc-700 text-white font-medium text-xs h-8 px-3 rounded-xl border border-zinc-700 shadow-sm transition-all flex items-center justify-center gap-1.5 flex-1 sm:flex-initial"
                  >
                    <Download size={13} className="text-amber-400" />
                    <span>Download SDOC CV (.txt)</span>
                  </Button>

                  <Button
                    size="sm"
                    onClick={handleDownloadSdocPdf}
                    className="bg-zinc-800 hover:bg-zinc-700 text-white font-medium text-xs h-8 px-3 rounded-xl border border-zinc-700 shadow-sm transition-all flex items-center justify-center gap-1.5 flex-1 sm:flex-initial"
                  >
                    <Download size={13} className="text-cyan-400" />
                    <span>Download SDOC PDF CV</span>
                  </Button>
                </div>
              </div>

              {/* Exact Portal Application Form & Essay Guidance */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                <div className="p-3 rounded-2xl bg-zinc-950/70 border border-zinc-800 space-y-1">
                  <div className="text-[11px] font-semibold text-cyan-400 flex items-center gap-1">
                    <CheckCircle2 size={12} /> Outside Nepal Degree
                  </div>
                  <div className="text-xs text-white font-medium">Sharda University, India</div>
                  <div className="text-[11px] text-emerald-400 font-semibold">[X] MUST BE CHECKED in portal</div>
                  <div className="text-[10px] text-zinc-400 pt-0.5">B.Tech CSE (2016–2020) • Graduated</div>
                </div>

                <div className="p-3 rounded-2xl bg-zinc-950/70 border border-zinc-800 space-y-1">
                  <div className="text-[11px] font-semibold text-amber-400 flex items-center gap-1">
                    <Award size={12} /> Public Tech Credentials
                  </div>
                  <div className="text-xs text-white font-medium">ConnectIPS NCHL &amp; Moodle</div>
                  <div className="text-[11px] text-zinc-300">HMAC-SHA256 National Switch</div>
                  <div className="text-[10px] text-cyan-400 pt-0.5">Police Academy LMS (PHP/MySQL)</div>
                </div>

                <div className="p-3 rounded-2xl bg-zinc-950/70 border border-zinc-800 space-y-1">
                  <div className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1">
                    <ShieldCheck size={12} /> Squad &amp; Responsibilities
                  </div>
                  <div className="text-xs text-white font-medium">5 Mid + 1 Junior Squad</div>
                  <div className="text-[11px] text-zinc-300">Clean Architecture &amp; C# .NET 8</div>
                  <div className="text-[10px] text-emerald-400 pt-0.5">NUnit automated testing &amp; QA</div>
                </div>

                <div className="p-3 rounded-2xl bg-zinc-950/70 border border-zinc-800 space-y-1">
                  <div className="text-[11px] font-semibold text-purple-400 flex items-center gap-1">
                    <Clock size={12} /> Notice &amp; Remuneration
                  </div>
                  <div className="text-xs text-white font-medium">0-Day Notice / Immediate</div>
                  <div className="text-[11px] text-emerald-400 font-bold">NPR 1,25,000 / month</div>
                  <div className="text-[10px] text-zinc-400 pt-0.5">Resident in Kathmandu Valley</div>
                </div>
              </div>
            </div>
          )}

          {/* IVARA INNOVATION DEDICATED APPLICATION & ACTIVE INQUIRIES MATCH SUITE */}
          {currentCompany.id === "ivarainnovation" && (
            <div className="p-5 rounded-3xl bg-gradient-to-b from-amber-950/25 via-zinc-900/70 to-zinc-900/50 border border-amber-500/40 space-y-4 shadow-xl shadow-amber-950/20">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-amber-500/20 pb-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-bold uppercase tracking-wider">
                      Active Inquiries • Live Lead
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 font-bold">
                      Instagram + Email + WhatsApp
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-mono font-bold">
                      100% Match
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-white font-outfit">
                    Ivara Innovation — Senior Web Developer &amp; Technical Lead
                  </h4>
                  <p className="text-xs text-zinc-300">
                    Kathmandu On-Site (Full-time) &bull; Email Inquiry: <span className="text-amber-300 font-medium">"Do you have experience working in Wordpress?"</span> &bull; WhatsApp: <span className="text-emerald-300 font-medium">"Please, mail your CV."</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    size="sm"
                    onClick={handleCopyIvaraWordPressReply}
                    className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs h-8 px-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 flex-1 sm:flex-initial"
                  >
                    {copiedIvaraEmailReply ? (
                      <>
                        <Check size={13} /> Copied WP Reply!
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span className="sm:hidden">Reply WP</span>
                        <span className="hidden sm:inline">Copy Email Reply (WordPress)</span>
                      </>
                    )}
                  </Button>

                  <Button
                    size="sm"
                    onClick={handleCopyIvaraWhatsApp}
                    className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs h-8 px-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 flex-1 sm:flex-initial"
                  >
                    {copiedIvaraWhatsApp ? (
                      <>
                        <Check size={13} /> Copied WhatsApp!
                      </>
                    ) : (
                      <>
                        <MessageSquare size={13} />
                        <span className="sm:hidden">WhatsApp</span>
                        <span className="hidden sm:inline">Copy WhatsApp Follow-Up</span>
                      </>
                    )}
                  </Button>

                  <Button
                    size="sm"
                    onClick={handleCopyIvaraUseful}
                    className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-8 px-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 flex-1 sm:flex-initial"
                  >
                    {copiedIvaraUseful ? (
                      <>
                        <Check size={13} /> Copied Blueprint!
                      </>
                    ) : (
                      <>
                        <Sparkles size={13} />
                        <span className="sm:hidden">Useful Blueprint</span>
                        <span className="hidden sm:inline">Copy: How I Can Be Useful</span>
                      </>
                    )}
                  </Button>

                  <Button
                    size="sm"
                    onClick={handleEmailIvaraDirect}
                    className="bg-zinc-800 hover:bg-zinc-700 text-white font-medium text-xs h-8 px-3 rounded-xl border border-zinc-700 shadow-sm transition-all flex items-center justify-center gap-1.5 flex-1 sm:flex-initial"
                  >
                    <Mail size={13} className="text-cyan-400" />
                    <span>Email contact@ivarainnovation.com</span>
                  </Button>
                </div>
              </div>

              {/* Exact Screenshot & Communication Tracking */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                <div className="p-3 rounded-2xl bg-zinc-950/70 border border-zinc-800 space-y-1">
                  <div className="text-[11px] font-semibold text-amber-400 flex items-center gap-1">
                    <Mail size={12} /> Active Email Thread (Hostinger Mail)
                  </div>
                  <div className="text-xs text-white font-medium">contact@ivarainnovation.com</div>
                  <div className="text-[11px] text-zinc-300 italic">"Hello Shivam, Do you have experience working in Wordpress?"</div>
                  <div className="text-[10px] text-cyan-400 font-medium pt-0.5">High-impact 5-point confirmation response ready above</div>
                </div>

                <div className="p-3 rounded-2xl bg-zinc-950/70 border border-zinc-800 space-y-1">
                  <div className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1">
                    <MessageSquare size={12} /> Active WhatsApp Business Chat
                  </div>
                  <div className="text-xs text-white font-medium">+977 984-0000523 (@ivarainnovation)</div>
                  <div className="text-[11px] text-zinc-300 italic">"Please, mail your CV."</div>
                  <div className="text-[10px] text-emerald-400 font-medium pt-0.5">Formal ATS CV dispatched with follow-up message ready</div>
                </div>

                <div className="p-3 rounded-2xl bg-zinc-950/70 border border-zinc-800 space-y-1">
                  <div className="text-[11px] font-semibold text-cyan-400 flex items-center gap-1">
                    <CheckCircle2 size={12} /> Verified Tenure &amp; 0-Day Notice
                  </div>
                  <div className="text-xs text-white font-medium">3 Yrs 10 Mos Full-Time (~4 Yrs Total Verified)</div>
                  <div className="text-[11px] text-emerald-400 font-medium">Exceeds 4+ Years Requirement &amp; 2-3 Yrs WordPress</div>
                  <div className="text-[10px] text-zinc-400">PCS Capital Ref: PCS/EXP/2026/012 &bull; ISO 9001:2015</div>
                </div>
              </div>

              {/* Exact Stack Match & "How Shivam is Useful" Highlights */}
              <div className="p-3.5 rounded-2xl bg-zinc-950/60 border border-amber-500/20 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-amber-300 font-outfit uppercase tracking-wider">
                    How Shivam Will Be Useful to Ivara Innovation:
                  </span>
                  <span className="text-[11px] text-zinc-400">Immediate ROI &amp; Technical Leadership</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-zinc-300">
                  <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-1">
                    <span className="text-[11px] font-bold text-cyan-300 flex items-center gap-1">
                      <CheckSquare size={12} className="text-emerald-400 shrink-0" />
                      1. Bespoke WordPress Architecture &amp; Moodle LMS
                    </span>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">
                      Custom theme engineering from scratch with clean PHP 8 &amp; Tailwind CSS, bespoke object-oriented plugins, ACF Pro, and Headless Next.js via REST/WPGraphQL. Developed Moodle LMS extensions for a Police Academy on local XAMPP (Apache, PHP, MySQL), translating directly to WordPress plugin and hook architectures.
                    </p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-1">
                    <span className="text-[11px] font-bold text-cyan-300 flex items-center gap-1">
                      <CheckSquare size={12} className="text-emerald-400 shrink-0" />
                      2. Immediate Contribution &amp; Full-Stack Velocity
                    </span>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">
                      While building depth in WordPress, provides immediate senior execution across .NET, Knockout.js, React, TypeScript, and MySQL—guaranteeing fastest turnaround on mission-critical features while modernizing legacy agency setups.
                    </p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-1">
                    <span className="text-[11px] font-bold text-cyan-300 flex items-center gap-1">
                      <CheckSquare size={12} className="text-emerald-400 shrink-0" />
                      3. Technical SEO &amp; Core Web Vitals Dominance
                    </span>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">
                      Achieves 95+ Google Lighthouse scores, optimizes LCP &lt; 1.2s, zero layout shift (CLS = 0), and auto-generates rich Schema.org JSON-LD structured data to guarantee client websites achieve dominant search rankings.
                    </p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-1">
                    <span className="text-[11px] font-bold text-cyan-300 flex items-center gap-1">
                      <CheckSquare size={12} className="text-emerald-400 shrink-0" />
                      4. Technical Leadership, Mentoring &amp; AI Speed
                    </span>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">
                      ISO 9001:2015 engineering rigor from PCS Capital. Enforces Git branching standards, conducts peer PR reviews, mentors junior developers, and integrates AI tools (open-source Auto-Prompt GUI, Cursor) with immediate 0-day on-site availability in Kathmandu.
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-zinc-800/60 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-400">
                  <div className="flex items-center gap-3">
                    <span className="text-emerald-400 font-medium">WhatsApp: +977 984-0000523</span>
                    <span>&bull;</span>
                    <span className="text-cyan-400 font-medium">Email: contact@ivarainnovation.com</span>
                    <span>&bull;</span>
                    <span className="text-zinc-300 font-medium">Instagram: @ivarainnovation</span>
                  </div>
                  <span className="text-zinc-400">
                    Kathmandu Valley &bull; Full-Time On-Site &bull; 0-Day Notice
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* NEPFINITY TECHNOLOGIES DEDICATED APPLICATION & SCREENSHOT MATCH SUITE */}
          {currentCompany.id === "nepfinity" && (
            <div className="p-5 rounded-3xl bg-gradient-to-b from-cyan-950/20 via-zinc-900/60 to-zinc-900/40 border border-cyan-500/30 space-y-4 shadow-lg shadow-cyan-950/10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-cyan-500/20 pb-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-bold uppercase tracking-wider">
                      Screenshot Match
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-bold">
                      Nepfinity Technologies
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-white font-outfit">
                    Nepfinity Technologies Application & Direct Hiring Suite
                  </h4>
                  <p className="text-xs text-zinc-400">
                    Kathmandu On-site &bull; Full Stack Developer (React & Node.js) &bull; Immediate Joiner (0-Day Notice)
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    size="sm"
                    onClick={handleCopyNepfinityFormFields}
                    className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-8 px-3 rounded-xl shadow-md transition-all flex-1 sm:flex-initial justify-center"
                  >
                    {copiedNepfinityFields ? (
                      <>
                        <Check size={13} className="mr-1.5" /> Copied Form Data!
                      </>
                    ) : (
                      <>
                        <Copy size={13} className="mr-1.5" />
                        <span className="sm:hidden">Copy Data</span>
                        <span className="hidden sm:inline">Copy Nepfinity Form Data</span>
                      </>
                    )}
                  </Button>

                  <Button
                    size="sm"
                    onClick={handleEmailNepfinityDirect}
                    className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs h-8 px-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 flex-1 sm:flex-initial"
                  >
                    <Mail size={13} />
                    <span className="sm:hidden">Email Nepfinity</span>
                    <span className="hidden sm:inline">Email careers@nepfinitytechnologies.com</span>
                  </Button>
                </div>
              </div>

              {/* Exact Screenshot Inputs Preview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                <div className="p-3 rounded-2xl bg-zinc-950/70 border border-zinc-800 space-y-1">
                  <div className="text-[11px] font-semibold text-zinc-400">Candidate Profile</div>
                  <div className="text-xs text-white font-medium">Shivam Singh</div>
                  <div className="text-[11px] text-zinc-400 font-mono">+977 9827611505 &bull; getuser.shivam@gmail.com</div>
                  <div className="text-[11px] text-cyan-400">Kathmandu, Nepal &bull; Immediate Joiner</div>
                </div>

                <div className="p-3 rounded-2xl bg-zinc-950/70 border border-zinc-800 space-y-1">
                  <div className="text-[11px] font-semibold text-zinc-400">Role & Experience Requisite</div>
                  <div className="text-xs text-white font-medium">Full Stack Developer (React & Node.js)</div>
                  <div className="text-[11px] text-emerald-400 font-medium">
                    Required: 3.5+ Yrs &bull; Verified: 4 Yrs Full-Time
                  </div>
                  <div className="text-[11px] text-zinc-400">Employment: <span className="text-white font-semibold">On-site &bull; Kathmandu</span></div>
                </div>

                <div className="p-3 rounded-2xl bg-zinc-950/70 border border-zinc-800 space-y-1">
                  <div className="text-[11px] font-semibold text-zinc-400">Availability & Exit Documentation</div>
                  <div className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 size={12} /> Immediate Joiner (0-Day Notice)
                  </div>
                  <div className="text-[11px] text-zinc-400">PCS Capital Experience Ref: HR:2083/84-04</div>
                  <div className="text-[11px] text-zinc-400">Engineering Handover: PCS/HANDOVER/2026/001</div>
                </div>
              </div>

              {/* Exact Stack Match & Good-to-Have Checklist */}
              <div className="p-3 rounded-2xl bg-zinc-950/50 border border-zinc-800/80 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-zinc-300">Technical Qualifications Verified (100% Match):</span>
                  <span className="text-[11px] text-cyan-400">Core Stack + High-Value FinTech Criteria</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-xs text-zinc-300">
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckSquare size={13} className="shrink-0" />
                    <span className="text-[11px]">React, Next.js & TypeScript</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckSquare size={13} className="shrink-0" />
                    <span className="text-[11px]">TanStack Query (React Query)</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckSquare size={13} className="shrink-0" />
                    <span className="text-[11px]">Node.js & NestJS REST APIs</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckSquare size={13} className="shrink-0" />
                    <span className="text-[11px]">PostgreSQL (Schema & Indexing)</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckSquare size={13} className="shrink-0" />
                    <span className="text-[11px]">Three-tier Architecture In-Memory Caching</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckSquare size={13} className="shrink-0" />
                    <span className="text-[11px]">AWS & Docker Deployment</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-zinc-800/60 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-400">
                  <span className="flex items-center gap-1 text-emerald-300">
                    <CheckCircle2 size={12} /> 'Good to Have' Match: Billing, Invoicing, Financial Ledgers & Reconciliation
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href="mailto:careers@nepfinitytechnologies.com"
                      className="text-cyan-400 hover:underline flex items-center gap-1"
                    >
                      <Mail size={11} /> careers@nepfinitytechnologies.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* KAii GROUP DEDICATED OPPORTUNITY DESK & APPLICATION SUITE */}
          {currentCompany.id === "kaii" && (
            <div className="p-5 rounded-3xl bg-gradient-to-b from-cyan-950/20 via-zinc-900/60 to-zinc-900/40 border border-cyan-500/30 space-y-4 shadow-lg shadow-cyan-950/10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-cyan-500/20 pb-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-bold uppercase tracking-wider">
                      Screenshot Match
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-bold">
                      Opportunity Desk (kaii.co)
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-white font-outfit">
                    KAii Group® Direct Application & Opportunity Desk Suite
                  </h4>
                  <p className="text-xs text-zinc-400">
                    Kathmandu Regional Office & Ireland HQ &bull; Software Developer (C++, Java, Python, AI/ML) &bull; Immediate Incorporation
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    size="sm"
                    onClick={handleCopyKaiiFormFields}
                    className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-8 px-3 rounded-xl shadow-md transition-all"
                  >
                    {copiedKaiiFields ? (
                      <>
                        <Check size={13} className="mr-1.5" /> Copied Form Data!
                      </>
                    ) : (
                      <>
                        <Copy size={13} className="mr-1.5" /> Copy kaii.co Form Fields
                      </>
                    )}
                  </Button>

                  <Button
                    size="sm"
                    onClick={handleEmailKaiiDirect}
                    className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs h-8 px-3 rounded-xl shadow-md transition-all flex items-center gap-1.5"
                  >
                    <Mail size={13} />
                    <span>Email hr@kaii.co</span>
                  </Button>
                </div>
              </div>

              {/* Exact Screenshot Inputs Preview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                <div className="p-3 rounded-2xl bg-zinc-950/70 border border-zinc-800 space-y-1">
                  <div className="text-[11px] font-semibold text-zinc-400">Applicant Details</div>
                  <div className="text-xs text-white font-medium">Mr. Shivam Singh</div>
                  <div className="text-[11px] text-zinc-400 font-mono">+977 9827611505 &bull; getuser.shivam@gmail.com</div>
                  <div className="text-[11px] text-cyan-400">Country: Nepal &bull; Kathmandu Resident</div>
                </div>

                <div className="p-3 rounded-2xl bg-zinc-950/70 border border-zinc-800 space-y-1">
                  <div className="text-[11px] font-semibold text-zinc-400">Role & Experience Requisite</div>
                  <div className="text-xs text-white font-medium">Software Developer (Kathmandu Office)</div>
                  <div className="text-[11px] text-emerald-400 font-medium">
                    Required: 3 Yrs &bull; Verified: 4 Yrs Full-Time
                  </div>
                  <div className="text-[11px] text-zinc-400">Offered Salary: <span className="text-white font-semibold">Negotiable</span></div>
                </div>

                <div className="p-3 rounded-2xl bg-zinc-950/70 border border-zinc-800 space-y-1">
                  <div className="text-[11px] font-semibold text-zinc-400">Availability & Exit Documentation</div>
                  <div className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 size={12} /> Immediate Incorporation (0-Day Notice)
                  </div>
                  <div className="text-[11px] text-zinc-400">PCS Capital Experience Ref: HR:2083/84-04</div>
                  <div className="text-[11px] text-zinc-400">Engineering Handover: PCS/HANDOVER/2026/001</div>
                </div>
              </div>

              {/* Sectors & Values Checklist (Screenshot Match) */}
              <div className="p-3 rounded-2xl bg-zinc-950/50 border border-zinc-800/80 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-zinc-300">Opportunity Desk Sectors Selected:</span>
                  <span className="text-[11px] text-cyan-400">All 6 Key Sectors Marked [X]</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-xs text-zinc-300">
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckSquare size={13} className="shrink-0" />
                    <span className="text-[11px]">Technology</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckSquare size={13} className="shrink-0" />
                    <span className="text-[11px]">Financial Service Sectors</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckSquare size={13} className="shrink-0" />
                    <span className="text-[11px]">Impactful Projects</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckSquare size={13} className="shrink-0" />
                    <span className="text-[11px]">Research & Innovation</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckSquare size={13} className="shrink-0" />
                    <span className="text-[11px]">Internet of things (IoT)</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckSquare size={13} className="shrink-0" />
                    <span className="text-[11px]">ICT & Telecommunication</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-zinc-800/60 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-400">
                  <span className="flex items-center gap-1 text-emerald-300">
                    <CheckCircle2 size={12} /> Assure attitude does not harm People & Planet (KAii Core Value)
                  </span>
                  <span className="flex items-center gap-1 text-zinc-400">
                    <CheckCircle2 size={12} /> Terms & Privacy Policy Accepted
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href="https://kaii.co"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 hover:underline flex items-center gap-1"
                    >
                      <ExternalLink size={11} /> kaii.co Opportunity Desk
                    </a>
                    <a
                      href="mailto:hr@kaii.co"
                      className="text-cyan-400 hover:underline flex items-center gap-1"
                    >
                      <Mail size={11} /> hr@kaii.co
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* VERISK CLAIMS SOLUTIONS DEDICATED APPLICATION & SCREENSHOT MATCH SUITE */}
          {currentCompany.id === "verisk" && (
            <div className="p-5 rounded-3xl bg-gradient-to-b from-blue-950/25 via-zinc-900/60 to-zinc-900/40 border border-blue-500/30 space-y-4 shadow-lg shadow-blue-950/10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-blue-500/20 pb-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30 font-bold uppercase tracking-wider">
                      Screenshot Match • Job ID 4648
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-bold">
                      Claims Solutions Division
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-mono font-bold">
                      99.8% Match
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-white font-outfit">
                    Verisk Nepal — Associate Software Engineer (.NET · C# · Angular · SQL Server · AWS)
                  </h4>
                  <p className="text-xs text-zinc-400">
                    Kathmandu (Plot No 3 Ja 320 & 462 · Hybrid) &bull; Full-time &bull; Technical Product Development &bull; 0-Day Notice (Immediate Joiner)
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    size="sm"
                    onClick={handleCopyVeriskFormFields}
                    className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-8 px-3 rounded-xl shadow-md transition-all flex-1 sm:flex-initial justify-center"
                  >
                    {copiedVeriskFields ? (
                      <>
                        <Check size={13} className="mr-1.5" /> Copied Verisk Data!
                      </>
                    ) : (
                      <>
                        <Copy size={13} className="mr-1.5" />
                        <span className="sm:hidden">Copy Data</span>
                        <span className="hidden sm:inline">Copy Verisk Form Data</span>
                      </>
                    )}
                  </Button>

                  <a
                    href="https://fa-ewmy-saasfaprod1.fa.ocs.oraclecloud.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs h-8 px-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 flex-1 sm:flex-initial"
                  >
                    <ExternalLink size={13} />
                    <span className="sm:hidden">Apply Portal</span>
                    <span className="hidden sm:inline">Oracle Cloud Portal (Job ID: 4648)</span>
                  </a>
                </div>
              </div>

              {/* Exact Screenshot Inputs Preview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                <div className="p-3 rounded-2xl bg-zinc-950/70 border border-zinc-800 space-y-1">
                  <div className="text-[11px] font-semibold text-zinc-400">Candidate Profile</div>
                  <div className="text-xs text-white font-medium">Shivam Singh</div>
                  <div className="text-[11px] text-zinc-400 font-mono">+977 9827611505 &bull; getuser.shivam@gmail.com</div>
                  <div className="text-[11px] text-cyan-400">Kathmandu, Nepal &bull; 0-Day Notice (Immediate Joiner)</div>
                </div>

                <div className="p-3 rounded-2xl bg-zinc-950/70 border border-zinc-800 space-y-1">
                  <div className="text-[11px] font-semibold text-zinc-400">Role & Experience Requisite</div>
                  <div className="text-xs text-white font-medium">Associate Software Engineer (Job ID: 4648)</div>
                  <div className="text-[11px] text-emerald-400 font-medium">
                    Required: 3+ Yrs in .NET & Angular &bull; Verified: 4 Yrs Full-Time
                  </div>
                  <div className="text-[11px] text-zinc-400">Location: <span className="text-white font-semibold">Plot No 3 Ja 320 & 462, Kathmandu (Hybrid)</span></div>
                </div>

                <div className="p-3 rounded-2xl bg-zinc-950/70 border border-zinc-800 space-y-1">
                  <div className="text-[11px] font-semibold text-zinc-400">Availability & Exit Documentation</div>
                  <div className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 size={12} /> Immediate Incorporation (0-Day Notice)
                  </div>
                  <div className="text-[11px] text-zinc-400">PCS Capital Experience Ref: HR:2083/84-04</div>
                  <div className="text-[11px] text-zinc-400">Engineering Handover: PCS/HANDOVER/2026/001</div>
                </div>
              </div>

              {/* Verified Technical Stack Checklist */}
              <div className="p-3 rounded-2xl bg-zinc-950/50 border border-zinc-800/80 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-zinc-300">Technical Qualifications Verified (100% Match):</span>
                  <span className="text-[11px] text-cyan-400">.NET 8 · C# · Angular · SQL Server · NUnit · AWS · Bamboo/Octopus</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-xs text-zinc-300">
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckSquare size={13} className="shrink-0" />
                    <span className="text-[11px]">.NET 8, C# & ASP.NET MVC / Web API</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckSquare size={13} className="shrink-0" />
                    <span className="text-[11px]">Angular (v14-v17) & TypeScript</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckSquare size={13} className="shrink-0" />
                    <span className="text-[11px]">SQL Server & PostgreSQL Optimization</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckSquare size={13} className="shrink-0" />
                    <span className="text-[11px]">Automated Unit Testing (NUnit)</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckSquare size={13} className="shrink-0" />
                    <span className="text-[11px]">Atlassian Bamboo & Octopus Deploy</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckSquare size={13} className="shrink-0" />
                    <span className="text-[11px]">AWS (EC2, S3, RDS, Lambda)</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-zinc-800/60 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-400">
                  <span className="flex items-center gap-1 text-emerald-300">
                    <CheckCircle2 size={12} /> Claims Solutions & High-Performance Software Libraries Alignment
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href="https://www.verisk.com/company/careers/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 hover:underline flex items-center gap-1"
                    >
                      <ExternalLink size={11} /> verisk.com Careers
                    </a>
                    <a
                      href="mailto:careers.nepal@verisk.com"
                      className="text-cyan-400 hover:underline flex items-center gap-1"
                    >
                      <Mail size={11} /> careers.nepal@verisk.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* QUESTION SEARCH, CATEGORY FILTER & VIEW MODE TOOLBAR */}
          <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-2.5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              {/* Search Input */}
              <div className="flex items-center gap-2 flex-1 max-w-md">
                <div className="relative w-full">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Search ${currentCompany.questions.length} questions, tech (C++, Python, AI), notice...`}
                    className="pl-8 bg-zinc-950 border-zinc-800 text-xs h-8 text-white focus:border-cyan-500 placeholder:text-zinc-500"
                  />
                </div>
                {searchQuery && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setSearchQuery("")}
                    className="h-8 px-2 text-xs text-zinc-400 hover:text-white"
                  >
                    Clear
                  </Button>
                )}
              </div>

              {/* View Mode & Expand/Collapse Controls */}
              <div className="flex items-center gap-2 self-end md:self-auto shrink-0">
                <div className="flex items-center bg-zinc-950 rounded-xl p-0.5 border border-zinc-800 text-xs">
                  <button
                    onClick={() => setViewMode("expanded")}
                    className={`px-2.5 py-1 rounded-lg font-medium transition-all text-[11px] flex items-center gap-1 ${
                      viewMode === "expanded"
                        ? "bg-cyan-500 text-zinc-950 font-bold shadow-sm"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <Maximize2 size={11} />
                    <span>Expanded</span>
                  </button>
                  <button
                    onClick={() => setViewMode("compact")}
                    className={`px-2.5 py-1 rounded-lg font-medium transition-all text-[11px] flex items-center gap-1 ${
                      viewMode === "compact"
                        ? "bg-cyan-500 text-zinc-950 font-bold shadow-sm"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <Minimize2 size={11} />
                    <span>Compact</span>
                  </button>
                </div>

                {viewMode === "compact" && (
                  <div className="flex items-center gap-1">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={handleExpandAll}
                      className="text-[11px] h-7 px-2 text-zinc-400 hover:text-white"
                    >
                      Expand All
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={handleCollapseAll}
                      className="text-[11px] h-7 px-2 text-zinc-400 hover:text-white"
                    >
                      Collapse
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Dynamic Category Filters */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none pt-1 border-t border-zinc-800/50">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-xl whitespace-nowrap transition-all border ${
                  selectedCategory === "all"
                    ? "bg-cyan-500 text-zinc-950 border-cyan-400 font-bold"
                    : "bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white"
                }`}
              >
                All ({categoryCounts.all})
              </button>
              <button
                onClick={() => setSelectedCategory("application")}
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-xl whitespace-nowrap transition-all border ${
                  selectedCategory === "application"
                    ? "bg-cyan-500 text-zinc-950 border-cyan-400 font-bold"
                    : "bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white"
                }`}
              >
                Application & Pitches ({categoryCounts.application})
              </button>
              <button
                onClick={() => setSelectedCategory("tech")}
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-xl whitespace-nowrap transition-all border ${
                  selectedCategory === "tech"
                    ? "bg-cyan-500 text-zinc-950 border-cyan-400 font-bold"
                    : "bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white"
                }`}
              >
                Tech & AI Architecture ({categoryCounts.tech})
              </button>
              <button
                onClick={() => setSelectedCategory("logistics")}
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-xl whitespace-nowrap transition-all border ${
                  selectedCategory === "logistics"
                    ? "bg-cyan-500 text-zinc-950 border-cyan-400 font-bold"
                    : "bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white"
                }`}
              >
                Logistics, Notice & Values ({categoryCounts.logistics})
              </button>
            </div>
          </div>

          {/* List of Screening Questions */}
          <div className="space-y-3.5">
            {filteredQuestions.length === 0 ? (
              <div className="p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800 text-center space-y-2">
                <HelpCircle size={24} className="mx-auto text-zinc-500" />
                <p className="text-xs text-zinc-300 font-medium">No screening questions match your filter.</p>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                  }}
                  className="text-xs h-7 text-cyan-400 border-zinc-800"
                >
                  Reset Filters
                </Button>
              </div>
            ) : (
              filteredQuestions.map((q, idx) => {
              const currentText = getAnswerForQuestion(q);
              const charCount = currentText.length;
              const wordCount = currentText.split(/\s+/).filter(Boolean).length;
              const isCopied = copiedQuestionId === q.id;
              const isModified = editedAnswers[q.id] !== undefined;
              const isExpanded = viewMode === "expanded" || !!expandedQuestionIds[q.id];
              const category = getQuestionCategory(q);
              const categoryLabel =
                category === "application"
                  ? "Application"
                  : category === "logistics"
                  ? "Logistics & Values"
                  : "Tech Architecture";

              return (
                <div
                  key={q.id}
                  className={`p-4 sm:p-5 rounded-3xl bg-zinc-900/60 border transition-all space-y-3 shadow-sm ${
                    isExpanded ? "border-zinc-800/90" : "border-zinc-800/60 hover:border-zinc-700 hover:bg-zinc-900/80"
                  }`}
                >
                  {/* Question Header */}
                  <div className={`space-y-3 ${isExpanded ? "border-b border-zinc-800/60 pb-3" : ""}`}>
                    <div
                      className="space-y-2 cursor-pointer"
                      onClick={() => {
                        if (viewMode === "compact") {
                          toggleExpandQuestion(q.id);
                        }
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 text-[11px] font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span className="text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-full bg-zinc-950 text-zinc-400 border border-zinc-800 font-semibold shrink-0">
                          {categoryLabel}
                        </span>
                      </div>

                      <h5 className="text-sm font-bold text-white font-outfit leading-snug">
                        {q.question}
                      </h5>

                      {q.tips && (
                        <div className="text-[11px] text-zinc-400 flex items-start gap-1.5 bg-zinc-950/60 p-2.5 rounded-xl border border-zinc-800/60">
                          <Info size={13} className="text-cyan-400 shrink-0 mt-0.5" />
                          <span className="leading-relaxed"><strong className="text-zinc-300 font-semibold">Tip:</strong> {q.tips}</span>
                        </div>
                      )}

                      {!isExpanded && (
                        <p className="text-[11px] text-zinc-400 italic line-clamp-2 bg-zinc-950/40 p-2 rounded-xl border border-zinc-800/40">
                          {currentText.slice(0, 160)}...
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-2 pt-2 sm:pt-0 border-t border-zinc-800/40 sm:border-t-0">
                      <div className="flex items-center gap-2">
                        {isModified && isExpanded && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleResetAnswer(q)}
                            className="text-[11px] h-7 px-2 text-zinc-400 hover:text-white"
                            title="Reset to default answer"
                          >
                            <RotateCcw size={11} className="mr-1" /> Reset
                          </Button>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleCopySingle(q)}
                          className={`text-xs h-8 px-3.5 rounded-xl font-bold transition-all shadow-sm flex items-center gap-1.5 ${
                            isCopied
                              ? "bg-emerald-500 text-zinc-950 shadow-emerald-500/20"
                              : "bg-cyan-500 hover:bg-cyan-400 text-zinc-950 shadow-cyan-500/20"
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check size={13} />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy size={13} />
                              <span>Copy Answer</span>
                            </>
                          )}
                        </Button>

                        {viewMode === "compact" && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => toggleExpandQuestion(q.id)}
                            className="h-8 w-8 p-0 text-zinc-400 hover:text-white rounded-xl"
                            title={isExpanded ? "Collapse question" : "Expand answer"}
                          >
                            {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Textarea for the Answer (when expanded) */}
                  {isExpanded && (
                    <div>
                      <Textarea
                        rows={q.charLimit && q.charLimit <= 300 ? 2 : 6}
                        value={currentText}
                        onChange={(e) => handleTextChange(q.id, e.target.value)}
                        className="w-full bg-zinc-950 border-zinc-800/90 text-zinc-200 text-xs leading-relaxed font-mono rounded-2xl p-3.5 resize-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30"
                        placeholder="Enter tailored answer..."
                      />

                      <div className="flex items-center justify-between pt-2 px-1 text-[11px] text-zinc-500">
                        <div className="flex items-center gap-3">
                          <span>{charCount} characters</span>
                          <span>&bull;</span>
                          <span>{wordCount} words</span>
                          {q.charLimit && (
                            <span className={charCount > q.charLimit ? "text-red-400 font-semibold" : ""}>
                              (Max limit: ~{q.charLimit})
                            </span>
                          )}
                        </div>
                        <span className="italic text-[10px] text-zinc-500 hidden sm:inline">
                          Click "Copy Answer" then paste straight into {currentCompany.companyName} portal
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
          </div>

          {/* Bottom Action: Copy All */}
          <div className="p-4 rounded-2xl bg-zinc-950/70 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-zinc-300">
              <FileCheck2 size={15} className="text-cyan-400" />
              <span>
                Need everything at once? Copy all {currentCompany.questions.length} formatted answers in one block.
              </span>
            </div>

            <Button
              size="sm"
              onClick={handleCopyAllForCompany}
              className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-8 px-4 rounded-xl shadow-md self-end sm:self-auto"
            >
              {copiedAll ? (
                <>
                  <Check size={13} className="mr-1.5" /> All Answers Copied!
                </>
              ) : (
                <>
                  <Copy size={13} className="mr-1.5" /> Copy Complete Q&A Dossier
                </>
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
