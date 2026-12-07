/**
 * @file job-application-modal.tsx
 * @description Candidate Job Application & ATS Profile Customizer Modal.
 * Allows recruiters and candidate to tailor profile data, target employers,
 * upload custom documents, generate cover letters, and export tailored packages.
 */

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Upload,
  User,
  FileText,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  CheckCircle2,
  Download,
  Copy,
  Check,
  Sparkles,
  RefreshCw,
  Camera,
  Trash2,
  Eye,
  Sliders,
  Send,
  Building,
  DollarSign,
  Calendar,
  Globe,
  Award,
  ShieldCheck,
  Printer,
  MessageSquare,
  Zap,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useCandidateProfile, DEFAULT_CANDIDATE_PROFILE } from "@/hooks";
import { optimizeImageFile } from "@/lib/image-utils";
import { CompanyScreeningSection } from "../sections";
import { CV_TAILORING_PRESETS } from "@/data/cv-customization-presets";
import { downloadCvPdf, downloadApplicationBundle } from "@/utils/generateCvPdf";

import {
  APPLICATION_SUITES,
  type CompanySuiteId,
  type ApplicationSuiteData,
  getSuiteById,
} from "@/data/job-application-suites";

export interface JobApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: "suites" | "sdoc" | "ivarainnovation" | "niural" | "smart-data-solutions" | "binet" | "sunnydata" | "leapfrog" | "verisk" | "educonnect" | "jobssniper" | "tudoholic" | "sajilo-life" | "frontbase" | "a5sync" | "photo" | "cv" | "cover-letter" | "package" | "screening";
  defaultSuiteId?: CompanySuiteId;
}

const SUITE_IDS: CompanySuiteId[] = [
  "sdoc",
  "ivarainnovation",
  "niural",
  "smart-data-solutions",
  "binet",
  "sunnydata",
  "leapfrog",
  "verisk",
  "educonnect",
  "jobssniper",
  "tudoholic",
  "sajilo-life",
  "frontbase",
  "a5sync",
];

export default function JobApplicationModal({
  isOpen,
  onClose,
  defaultTab = "suites",
  defaultSuiteId,
}: JobApplicationModalProps) {
  const { toast } = useToast();
  const { profile, updateProfile, resetProfile } = useCandidateProfile();

  const isSuiteTab = SUITE_IDS.includes(defaultTab as CompanySuiteId) || defaultTab === "suites";

  const [selectedCompanySuite, setSelectedCompanySuite] = useState<CompanySuiteId>(() => {
    if (defaultSuiteId && SUITE_IDS.includes(defaultSuiteId)) return defaultSuiteId;
    if (defaultTab && SUITE_IDS.includes(defaultTab as CompanySuiteId)) {
      return defaultTab as CompanySuiteId;
    }
    return "sdoc";
  });

  const [activeTab, setActiveTab] = useState<string>(isSuiteTab ? "suites" : defaultTab);

  useEffect(() => {
    if (isOpen) {
      if (defaultSuiteId && SUITE_IDS.includes(defaultSuiteId)) {
        setSelectedCompanySuite(defaultSuiteId);
        setActiveTab("suites");
      } else if (defaultTab && SUITE_IDS.includes(defaultTab as CompanySuiteId)) {
        setSelectedCompanySuite(defaultTab as CompanySuiteId);
        setActiveTab("suites");
      } else if (defaultTab) {
        setActiveTab(defaultTab);
      }
    }
  }, [isOpen, defaultTab, defaultSuiteId]);

  // Local state for photo editing
  const [tempPhotoUrl, setTempPhotoUrl] = useState(profile.photoUrl);
  const [isDraggingPhoto, setIsDraggingPhoto] = useState(false);
  const photoInputRef = useRef<HTMLInputElement>(null);

  // Local state for CV upload
  const [isDraggingCv, setIsDraggingCv] = useState(false);
  const cvInputRef = useRef<HTMLInputElement>(null);

  // Local state for Cover Letter
  const [clCompany, setClCompany] = useState(profile.coverLetter?.company || "Target Company");
  const [clRole, setClRole] = useState(profile.coverLetter?.role || "Full-Stack & FinTech .NET Software Engineer");
  const [clManager, setClManager] = useState(profile.coverLetter?.hiringManager || "Hiring Team");
  const [clContent, setClContent] = useState(profile.coverLetter?.content || "");
  const [isDraggingCl, setIsDraggingCl] = useState(false);
  const clInputRef = useRef<HTMLInputElement>(null);

  // Local state for Settings form
  const [settingsForm, setSettingsForm] = useState({
    name: profile.name,
    title: profile.title,
    email: profile.email,
    phone: profile.phone,
    location: profile.location,
    noticePeriod: profile.noticePeriod,
    expectedSalary: profile.expectedSalary,
    workAuthorization: profile.workAuthorization,
    linkedin: profile.linkedin,
    github: profile.github,
    portfolioUrl: profile.portfolioUrl,
  });

  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Multi-Company Application Suites State
  const [suiteSubTab, setSuiteSubTab] = useState<"cv" | "cover-letter" | "email" | "audit">("cv");
  const [suiteCoverLetters, setSuiteCoverLetters] = useState<Record<CompanySuiteId, string>>(() => {
    const letters = {} as Record<CompanySuiteId, string>;
    for (const suite of APPLICATION_SUITES) {
      letters[suite.id] = suite.defaultCoverLetter;
    }
    return letters;
  });

  const currentSuite = getSuiteById(selectedCompanySuite);
  const currentPreset =
    CV_TAILORING_PRESETS.find((p) => p.id === currentSuite.presetId) ||
    CV_TAILORING_PRESETS[0];
  const currentCoverLetter = suiteCoverLetters[selectedCompanySuite] || currentSuite.defaultCoverLetter;


  // Handle Photo File Upload
  const handlePhotoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid file type",
        description: "Please upload an image file (PNG, JPG, WEBP).",
        variant: "destructive",
      });
      return;
    }
    try {
      const optimizedDataUrl = await optimizeImageFile(file);
      setTempPhotoUrl(optimizedDataUrl);
      updateProfile({ photoUrl: optimizedDataUrl });
      toast({
        title: "Profile Photo Updated!",
        description: "Your new photo is now active and saved permanently.",
      });
    } catch (_err) {
      toast({
        title: "Upload Failed",
        description: "Unable to process the image file. Please try another image.",
        variant: "destructive",
      });
    }
  };

  // Handle Photo Drop
  const handlePhotoDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingPhoto(false);
    const file = e.dataTransfer.files?.[0];
    if (!file || !file.type.startsWith("image/")) {
      toast({
        title: "Invalid file type",
        description: "Please drop an image file (PNG, JPG, WEBP).",
        variant: "destructive",
      });
      return;
    }
    try {
      const optimizedDataUrl = await optimizeImageFile(file);
      setTempPhotoUrl(optimizedDataUrl);
      updateProfile({ photoUrl: optimizedDataUrl });
      toast({
        title: "Profile Photo Updated!",
        description: "Your new photo is now active and saved permanently.",
      });
    } catch (_err) {
      toast({
        title: "Upload Failed",
        description: "Unable to process the dropped image. Please try another image.",
        variant: "destructive",
      });
    }
  };

  // Handle CV File Upload
  const handleCvFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      const uploadedFile = {
        name: file.name,
        size: `${(file.size / 1024).toFixed(1)} KB`,
        type: file.type || "application/pdf",
        uploadDate: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        dataUrl,
      };
      updateProfile({ cvFile: uploadedFile });
      toast({
        title: "CV / Resume Uploaded!",
        description: `"${file.name}" is now set as your active downloadable resume.`,
      });
    };
    reader.readAsDataURL(file);
  };

  // Handle Cover Letter File Upload
  const handleClFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      const uploadedFile = {
        name: file.name,
        size: `${(file.size / 1024).toFixed(1)} KB`,
        type: file.type || "text/plain",
        uploadDate: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        dataUrl,
      };
      updateProfile({
        coverLetter: {
          ...profile.coverLetter,
          uploadedFile,
        },
      });
      toast({
        title: "Cover Letter Uploaded!",
        description: `"${file.name}" attached successfully.`,
      });
    };
    reader.readAsDataURL(file);
  };

  // Generate Tailored Cover Letter
  const handleGenerateTailoredCoverLetter = () => {
    const generated = `Dear ${clManager || "Hiring Team"},

I am writing to express my strong enthusiasm in joining ${clCompany || "your team"} as a ${clRole || "Full-Stack Software Engineer"}. With 3 Years 10 Months of verified full-time engineering experience (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015), I have architected mission-critical mutual fund management systems, high-throughput ASP.NET Core 8 Clean Architecture APIs, and reactive web applications.

Why my profile is a direct match for ${clCompany}:
• ASP.NET Core 8 & Clean Architecture: Engineered 9 domain API modules handling multi-tenant mutual fund transaction lifecycles, CQRS with MediatR, Dapper ORM, and resilient Hangfire background task orchestration.
• Modern Reactive Frontend: Built and maintained customer-facing and back-office portals in Next.js, React 18, and TypeScript for investor KYC, real-time transaction reconciliation, and automated reporting.
• Multi-Rail Financial Integrations: Authored the Payment-API library (.NET 4.8 / Core) integrating eSewa, Khalti, ConnectIPS, IMEPay, and NPS with idempotent ledger guarantees.
• DevOps & Database Performance: Set up Azure CI/CD pipelines, Docker containers, and optimized SQL Server / PostgreSQL query plans for high-concurrency order placement during market peak hours.

I am excited by ${clCompany}'s mission and would welcome the opportunity to discuss how my hands-on full-stack engineering expertise can deliver immediate impact to your product roadmap.

Thank you for your time and consideration.

Warm regards,
${profile.name}
${profile.title}
${profile.email} | ${profile.phone}
${profile.location}
LinkedIn: ${profile.linkedin}
Portfolio: ${profile.portfolioUrl}`;

    setClContent(generated);
    updateProfile({
      coverLetter: {
        company: clCompany,
        role: clRole,
        hiringManager: clManager,
        customIntro: "",
        content: generated,
        uploadedFile: profile.coverLetter?.uploadedFile || null,
      },
    });

    toast({
      title: "Cover Letter Tailored!",
      description: `Generated custom cover letter for ${clCompany}.`,
    });
  };

  // Save Settings Form
  const handleSaveSettings = () => {
    updateProfile(settingsForm);
    toast({
      title: "Settings Saved!",
      description: "Candidate profile and job application preferences updated.",
    });
  };

  // Copy Plain Text Application Bundle
  const handleCopyApplicationBundle = () => {
    const bundle = `=====================================================
CANDIDATE JOB APPLICATION PACKAGE - ${profile.name.toUpperCase()}
=====================================================
Position: ${settingsForm.title}
Email: ${settingsForm.email}
Phone: ${settingsForm.phone}
Location: ${settingsForm.location}
Notice Period: ${settingsForm.noticePeriod}
Expected Compensation: ${settingsForm.expectedSalary}
Work Authorization: ${settingsForm.workAuthorization}

Profiles & Links:
• Portfolio: ${settingsForm.portfolioUrl}
• LinkedIn: ${settingsForm.linkedin}
• GitHub: ${settingsForm.github}

-----------------------------------------------------
COVER LETTER
-----------------------------------------------------
${clContent || profile.coverLetter?.content}

-----------------------------------------------------
EXECUTIVE RESUME HIGHLIGHTS
-----------------------------------------------------
• 4 Years Continuous Verified Full-Time Tenure at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015).
• Backend Mastery: C# (.NET 8/7/6), ASP.NET Core Web API, Clean Architecture, CQRS (MediatR), Hangfire, Dapper, EF Core.
• Databases: MS SQL Server, PostgreSQL, Three-tier Architecture distributed caching, index optimization.
• Frontend: React 18, Next.js 14, TypeScript, Tailwind CSS.
• FinTech Systems: Mutual funds (Unit Purchase, SIP, DRIP), Payment rails (ConnectIPS, Khalti, eSewa).
• Official Experience Certificate Ref: HR:2083/84-04 | Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001
=====================================================`;

    navigator.clipboard.writeText(bundle);
    setCopiedId("bundle");
    toast({
      title: "Application Package Copied!",
      description: "Complete job application package copied to clipboard. Ready to paste in email or application portals.",
    });
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Download Cover Letter as Text
  const handleDownloadCoverLetter = () => {
    const blob = new Blob([clContent || profile.coverLetter?.content || ""], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Cover_Letter_${profile.name.replace(/\s+/g, "_")}_${clCompany.replace(/\s+/g, "_")}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Download Complete Application Bundle (PDF + TXT)
  const handleDownloadBundleFiles = () => {
    try {
      const { pdfFilename, txtFilename } = downloadApplicationBundle({ profile });
      toast({
        title: "⚡ Application Bundle Exported! (PDF + TXT)",
        description: `Exported ${pdfFilename} and ${txtFilename} in 1 click.`,
      });
    } catch (err) {
      console.error("Bundle export error:", err);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl w-[95vw] max-h-[90vh] p-0 bg-zinc-950 border border-zinc-800 text-zinc-100 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-zinc-800 bg-zinc-900/80 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={profile.photoUrl}
                alt={profile.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-cyan-500/60 shadow-md"
                referrerPolicy="no-referrer"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-zinc-950" />
            </div>
            <div>
              <DialogTitle className="text-lg font-bold font-outfit text-white flex items-center gap-2">
                Job Application & Profile Hub
                <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/30 text-[10px]">
                  Candidate Settings
                </Badge>
              </DialogTitle>
              <p className="text-xs text-zinc-400">
                Manage your profile photo, CV resume, tailored cover letters, and application preferences
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800"
          >
            <X size={18} />
          </Button>
        </div>

        {/* Modal Body with Tabs */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 bg-zinc-900 border border-zinc-800/80 p-1 rounded-2xl mb-6">
              <TabsTrigger
                value="suites"
                className="text-xs font-semibold py-2.5 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-cyan-400 data-[state=active]:text-zinc-950 flex items-center justify-center gap-1.5"
              >
                <Sparkles size={14} className="text-amber-400 data-[state=active]:text-zinc-950" />
                <span>Target Suites (6)</span>
              </TabsTrigger>
              <TabsTrigger
                value="cv"
                className="text-xs font-semibold py-2.5 rounded-xl data-[state=active]:bg-cyan-500 data-[state=active]:text-zinc-950 flex items-center justify-center gap-1.5"
              >
                <FileText size={14} />
                <span>CV / Resume</span>
              </TabsTrigger>
              <TabsTrigger
                value="cover-letter"
                className="text-xs font-semibold py-2.5 rounded-xl data-[state=active]:bg-cyan-500 data-[state=active]:text-zinc-950 flex items-center justify-center gap-1.5"
              >
                <Mail size={14} />
                <span>Cover Letter</span>
              </TabsTrigger>
              <TabsTrigger
                value="screening"
                className="text-xs font-semibold py-2.5 rounded-xl data-[state=active]:bg-cyan-500 data-[state=active]:text-zinc-950 flex items-center justify-center gap-1.5"
              >
                <MessageSquare size={14} />
                <span>Screening Q&A</span>
              </TabsTrigger>
              <TabsTrigger
                value="package"
                className="text-xs font-semibold py-2.5 rounded-xl data-[state=active]:bg-cyan-500 data-[state=active]:text-zinc-950 flex items-center justify-center gap-1.5"
              >
                <Sliders size={14} />
                <span>Apply Kit</span>
              </TabsTrigger>
              <TabsTrigger
                value="photo"
                className="text-xs font-semibold py-2.5 rounded-xl data-[state=active]:bg-cyan-500 data-[state=active]:text-zinc-950 flex items-center justify-center gap-1.5"
              >
                <Camera size={14} />
                <span>Profile Photo</span>
              </TabsTrigger>
            </TabsList>

            {/* TAB 0: MULTI-COMPANY APPLICATION SUITES */}
            <TabsContent value="suites" className="space-y-6">
              {/* Company Suite Switcher Segmented Bar */}
              <div className="p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800/90 space-y-2.5">
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <Building size={14} className="text-amber-400" />
                    <span className="text-xs font-bold uppercase tracking-wider text-zinc-300 font-mono">
                      Target Employer Suite
                    </span>
                  </div>
                  <span className="text-[11px] text-zinc-500 font-mono">
                    {APPLICATION_SUITES.length} Tailored Packages Loaded
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                  {APPLICATION_SUITES.map((suite) => {
                    const isSelected = selectedCompanySuite === suite.id;
                    return (
                      <button
                        key={suite.id}
                        type="button"
                        onClick={() => setSelectedCompanySuite(suite.id)}
                        className={`text-left p-3 rounded-xl border transition-all flex flex-col justify-between gap-1.5 ${
                          isSelected
                            ? "bg-gradient-to-br from-amber-500/15 via-zinc-900 to-cyan-500/10 border-amber-500/60 shadow-lg shadow-amber-500/10 ring-1 ring-amber-500/40"
                            : "bg-zinc-950/70 border-zinc-800/80 hover:bg-zinc-850 hover:border-zinc-700 text-zinc-400"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className={`text-xs font-bold truncate ${isSelected ? "text-white" : "text-zinc-300"}`}>
                            {suite.shortName}
                          </span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono shrink-0 font-bold ${
                            isSelected
                              ? "bg-amber-400 text-zinc-950"
                              : "bg-zinc-800 text-zinc-400"
                          }`}>
                            {suite.matchScore}%
                          </span>
                        </div>
                        <p className={`text-[11px] line-clamp-1 ${isSelected ? "text-cyan-300 font-medium" : "text-zinc-500"}`}>
                          {suite.roleTitle.split("(")[0].trim()}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Header Hero Card */}
              <div className="p-6 rounded-3xl bg-gradient-to-br from-zinc-900/90 via-zinc-950 to-zinc-900/80 border border-amber-500/30 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-amber-500/10 via-cyan-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 relative z-10">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/40 text-xs px-2.5 py-0.5">
                        <Sparkles size={12} className="mr-1 inline" /> {currentSuite.companyName}
                      </Badge>
                      <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-xs px-2.5 py-0.5 font-mono">
                        <CheckCircle2 size={12} className="mr-1 inline" /> {currentSuite.matchScore}% ATS Match Score
                      </Badge>
                      <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 text-xs px-2.5 py-0.5">
                        {currentSuite.locationBadge}
                      </Badge>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold font-outfit text-white tracking-tight">
                      {currentSuite.roleTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-300 max-w-3xl leading-relaxed">
                      {currentSuite.overview}
                    </p>
                  </div>

                  {/* Key Metrics Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 w-full lg:w-auto shrink-0 text-xs">
                    {currentSuite.metrics.map((metric, idx) => (
                      <div key={idx} className="p-2.5 rounded-2xl bg-zinc-950/80 border border-zinc-800 text-center">
                        <span className="text-[10px] text-zinc-500 block uppercase font-semibold">{metric.label}</span>
                        <span className={`font-bold font-mono text-xs sm:text-sm ${metric.colorClass || "text-cyan-300"}`}>
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact Recipient Line */}
                <div className="mt-5 pt-4 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400">
                  <div className="flex items-center gap-2">
                    <Building size={14} className="text-amber-400" />
                    <span><strong>Addressed to:</strong> {currentSuite.addressedTo}</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-cyan-300">
                    <Mail size={14} />
                    <span>{currentSuite.emailTo}</span>
                  </div>
                </div>
              </div>

              {/* Sub-Tabs Navigator */}
              <div className="flex items-center gap-1.5 p-1 bg-zinc-900 border border-zinc-800 rounded-2xl overflow-x-auto no-scrollbar">
                {[
                  { id: "cv", label: "Tailored ATS CV", icon: FileText, badge: `${currentSuite.matchScore}% Match` },
                  { id: "cover-letter", label: "Formal Cover Letter", icon: Mail, badge: "Addressed" },
                  { id: "email", label: "1-Click Email Draft", icon: Send, badge: "Ready to Send" },
                  { id: "audit", label: "Job Requirements Audit", icon: ShieldCheck, badge: "8/8 Verified" },
                ].map((st) => {
                  const Icon = st.icon;
                  const isActive = suiteSubTab === st.id;
                  return (
                    <button
                      key={st.id}
                      onClick={() => setSuiteSubTab(st.id as any)}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                        isActive
                          ? "bg-amber-400 text-zinc-950 shadow-md font-bold"
                          : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"
                      }`}
                    >
                      <Icon size={14} />
                      <span>{st.label}</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-md font-mono ${
                        isActive ? "bg-zinc-950/20 text-zinc-950" : "bg-zinc-800 text-zinc-400"
                      }`}>
                        {st.badge}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* SUB-TAB 1: TAILORED ATS CV */}
              {suiteSubTab === "cv" && (
                <div className="space-y-5">
                  {/* Actions Header Bar */}
                  <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <FileText size={18} className="text-amber-400" />
                      <div>
                        <h4 className="text-sm font-bold text-white">
                          {currentSuite.name} Tailored ATS CV
                        </h4>
                        <p className="text-[11px] text-zinc-400">
                          Pre-configured with verified 4-year tenure, ISO 9001:2015 controls, and exact JD keyword weighting.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        size="sm"
                        onClick={() => {
                          try {
                            const filename = downloadCvPdf({
                              profile,
                              preset: currentPreset,
                              formatFocus: "dotnet-core",
                            });
                            toast({
                              title: `${currentSuite.shortName} PDF CV Exported!`,
                              description: `Successfully downloaded ${filename}`,
                            });
                          } catch (_err) {
                            toast({
                              title: "PDF Generation Issue",
                              description: "Please use Download TXT or Print option.",
                              variant: "destructive",
                            });
                          }
                        }}
                        className="bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold text-xs h-8 px-3 rounded-xl flex items-center gap-1.5 shadow-sm"
                      >
                        <Download size={13} />
                        <span>Download PDF CV</span>
                      </Button>

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          const plainText = `SHIVAM SINGH - ${currentPreset.roleTitle}\nTarget Company: ${currentPreset.companyTarget}\nEmail: ${profile.email} | Phone: ${profile.phone} | Location: ${profile.location}\nPortfolio: ${profile.portfolioUrl} | GitHub: ${profile.github} | LinkedIn: ${profile.linkedin}\n\nEXECUTIVE SUMMARY:\n${currentPreset.summary}\n\nTECHNICAL PROFICIENCIES:\n${currentPreset.skillCategories.map(c => `${c.category}:\n${c.skills.map(s => `  • ${s}`).join("\n")}`).join("\n\n")}\n\nVERIFIED PROFESSIONAL TENURE (4 YEARS):\n${currentPreset.experience.map(e => `${e.role} - ${e.company} (${e.period})\nRef: ${e.refCode}\n${e.bullets.map(b => `  * ${b.text}`).join("\n")}`).join("\n\n")}\n\nFEATURED REPOSITORIES & PROJECTS:\n${currentPreset.projects.map(p => `${p.title} (${p.techStack.join(", ")})\n${p.description}\n${p.bullets.map(b => `  • ${b}`).join("\n")}`).join("\n\n")}\n\nEDUCATION:\n${currentPreset.education.degree}\n${currentPreset.education.institution} (${currentPreset.education.year}) - ${currentPreset.education.distinction}\n\nCREDENTIALS & COMPLIANCE:\n${currentPreset.credentials.map(c => `• ${c}`).join("\n")}`;
                          const blob = new Blob([plainText], { type: "text/plain;charset=utf-8" });
                          const url = URL.createObjectURL(blob);
                          const link = document.createElement("a");
                          link.href = url;
                          link.download = `Shivam_Singh_CV_${currentSuite.filenameSlug}.txt`;
                          link.click();
                          URL.revokeObjectURL(url);
                          toast({
                            title: "Downloaded Plain Text CV",
                            description: `Saved Shivam_Singh_CV_${currentSuite.filenameSlug}.txt`,
                          });
                        }}
                        className="border-zinc-800 bg-zinc-950 hover:bg-zinc-800 text-zinc-300 text-xs h-8 px-3 rounded-xl flex items-center gap-1.5"
                      >
                        <Download size={13} />
                        <span>Download TXT</span>
                      </Button>

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          const plainText = `SHIVAM SINGH - ${currentPreset.roleTitle}\nTarget Company: ${currentPreset.companyTarget}\nEmail: ${profile.email} | Phone: ${profile.phone} | Location: ${profile.location}\n\nEXECUTIVE SUMMARY:\n${currentPreset.summary}\n\nTECHNICAL SKILLS:\n${currentPreset.skillCategories.map(c => `${c.category}: ${c.skills.join(", ")}`).join("\n")}\n\nVERIFIED EXPERIENCE (4 YEARS):\n${currentPreset.experience[0].company} - ${currentPreset.experience[0].role} (${currentPreset.experience[0].period})\n${currentPreset.experience[0].bullets.map(b => `* ${b.text}`).join("\n")}`;
                          navigator.clipboard.writeText(plainText);
                          setCopiedId(`${currentSuite.id}-cv`);
                          toast({
                            title: `${currentSuite.shortName} ATS CV Copied!`,
                            description: "Ready to paste into application forms or send via email.",
                          });
                          setTimeout(() => setCopiedId(null), 2000);
                        }}
                        className="border-zinc-800 bg-zinc-950 hover:bg-zinc-800 text-zinc-300 text-xs h-8 px-3 rounded-xl flex items-center gap-1.5"
                      >
                        {copiedId === `${currentSuite.id}-cv` ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                        <span>{copiedId === `${currentSuite.id}-cv` ? "Copied!" : "Copy Text"}</span>
                      </Button>

                      <Button
                        size="sm"
                        onClick={() => {
                          const tailoredText = `SHIVAM SINGH - ${currentPreset.roleTitle}\nTarget: ${currentPreset.companyTarget}\nEmail: ${profile.email} | Phone: ${profile.phone}\n\nEXECUTIVE SUMMARY:\n${currentPreset.summary}`;
                          updateProfile({
                            cvFile: {
                              name: `Shivam_Singh_CV_${currentSuite.filenameSlug}.txt`,
                              size: "19.5 KB",
                              type: "text/plain",
                              uploadDate: `Tailored: ${currentSuite.name} (${currentSuite.matchScore}% Match)`,
                              dataUrl: `data:text/plain;charset=utf-8,${encodeURIComponent(tailoredText)}`,
                            },
                          });
                          toast({
                            title: "Applied as Active Portfolio CV!",
                            description: `All 'Download CV' buttons now point to the ${currentSuite.shortName} tailored CV.`,
                          });
                        }}
                        className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-8 px-3 rounded-xl flex items-center gap-1.5"
                      >
                        <Sparkles size={13} />
                        <span>Set Active in Profile</span>
                      </Button>
                    </div>
                  </div>

                  {/* CV Live Display Card */}
                  <div className="p-6 rounded-3xl bg-zinc-950 border border-zinc-800 space-y-6 text-xs text-zinc-300 leading-relaxed font-sans">
                    {/* Header */}
                    <div className="border-b border-zinc-800/80 pb-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <h2 className="text-xl font-bold font-outfit text-white tracking-tight uppercase">
                            SHIVAM SINGH
                          </h2>
                          <p className="text-amber-400 font-semibold text-xs mt-0.5">
                            {currentPreset.roleTitle}
                          </p>
                        </div>
                        <div className="text-right text-[11px] text-zinc-400 space-y-0.5">
                          <p>getuser.shivam@gmail.com &bull; +977 9827611505</p>
                          <p>Kathmandu / Lalitpur, Nepal &bull; Immediate 0-Day Onboarding</p>
                          <p className="text-cyan-400 font-mono">github.com/getuser-shivam &bull; shivam.my</p>
                        </div>
                      </div>
                    </div>

                    {/* Executive Summary */}
                    <div className="space-y-1.5">
                      <h4 className="text-[11px] uppercase tracking-wider text-amber-400 font-bold font-mono">
                        Executive Summary
                      </h4>
                      <p className="text-zinc-300 text-xs leading-relaxed bg-zinc-900/40 p-3.5 rounded-xl border border-zinc-800/80">
                        {currentPreset.summary}
                      </p>
                    </div>

                    {/* Technical Competencies Matrix */}
                    <div className="space-y-2">
                      <h4 className="text-[11px] uppercase tracking-wider text-amber-400 font-bold font-mono">
                        Technical Competencies Matrix
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {currentPreset.skillCategories.map((cat, i) => (
                          <div key={i} className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-1">
                            <span className="font-semibold text-white text-xs block text-cyan-300">
                              {cat.category}
                            </span>
                            <ul className="space-y-0.5 text-[11px] text-zinc-400">
                              {cat.skills.map((s, si) => (
                                <li key={si} className="flex items-start gap-1.5">
                                  <span className="text-cyan-500 shrink-0">•</span>
                                  <span>{s}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Verified Experience */}
                    <div className="space-y-2">
                      <h4 className="text-[11px] uppercase tracking-wider text-amber-400 font-bold font-mono">
                        Verified Professional Tenure (4 Continuous Years)
                      </h4>
                      <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-2.5">
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-1 border-b border-zinc-800 pb-2">
                          <div>
                            <span className="font-bold text-white text-xs">
                              {currentPreset.experience[0].role}
                            </span>
                            <p className="text-[11px] text-cyan-400">
                              {currentPreset.experience[0].company} &bull; {currentPreset.experience[0].location}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className="text-[11px] font-mono text-emerald-400 font-medium">
                              {currentPreset.experience[0].period}
                            </span>
                            <p className="text-[10px] text-zinc-500">ISO 9001:2015 Accredited</p>
                          </div>
                        </div>

                        <div className="text-[10px] font-mono text-zinc-400 bg-zinc-950 p-2 rounded-lg border border-zinc-800">
                          {currentPreset.experience[0].refCode}
                        </div>

                        <ul className="space-y-1.5 text-xs text-zinc-300 pt-1">
                          {currentPreset.experience[0].bullets.map((b) => (
                            <li key={b.id} className="flex items-start gap-2">
                              <span className="text-amber-400 font-bold shrink-0 mt-0.5">•</span>
                              <span>
                                {b.tags?.[0] && (
                                  <strong className="text-white mr-1">[{b.tags[0]}]</strong>
                                )}
                                {b.text}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Project Highlights */}
                    <div className="space-y-2">
                      <h4 className="text-[11px] uppercase tracking-wider text-amber-400 font-bold font-mono">
                        Key Architectural Projects & Repositories
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {currentPreset.projects.map((proj) => (
                          <div key={proj.id} className="p-3.5 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-1.5">
                            <h5 className="font-bold text-white text-xs">{proj.title}</h5>
                            <p className="text-[10px] text-cyan-400 font-mono">{proj.subtitle}</p>
                            <p className="text-[11px] text-zinc-400 line-clamp-3">{proj.description}</p>
                            <div className="flex flex-wrap gap-1 pt-1">
                              {proj.techStack.map((tech) => (
                                <span key={tech} className="text-[9px] px-1.5 py-0.2 rounded bg-zinc-950 border border-zinc-700 text-zinc-300 font-mono">
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Education */}
                    <div className="pt-2 border-t border-zinc-800 flex flex-col sm:flex-row justify-between sm:items-center gap-1 text-[11px] text-zinc-400">
                      <div>
                        <strong className="text-white">{currentPreset.education.degree}</strong> &bull; {currentPreset.education.institution}
                      </div>
                      <span className="text-cyan-400 font-mono">{currentPreset.education.year} &bull; {currentPreset.education.distinction}</span>
                    </div>

                    {/* Credentials */}
                    <div className="pt-2 border-t border-zinc-850">
                      <span className="text-[10px] uppercase font-bold text-zinc-500 font-mono block mb-1">
                        Credentials & Compliance
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {currentPreset.credentials.map((cred, ci) => (
                          <span key={ci} className="text-[10px] px-2 py-0.5 rounded-md bg-zinc-900 text-zinc-300 border border-zinc-800">
                            {cred}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SUB-TAB 2: FORMAL COVER LETTER */}
              {suiteSubTab === "cover-letter" && (
                <div className="space-y-5">
                  <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Mail size={18} className="text-amber-400" />
                      <div>
                        <h4 className="text-sm font-bold text-white">
                          Formal Cover Letter for {currentSuite.name}
                        </h4>
                        <p className="text-[11px] text-zinc-400">
                          Addressed directly to {currentSuite.addressedTo}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        onClick={() => {
                          navigator.clipboard.writeText(currentCoverLetter);
                          setCopiedId(`${currentSuite.id}-cl`);
                          toast({
                            title: "Formal Cover Letter Copied!",
                            description: "Ready to paste directly into your job application portal or email.",
                          });
                          setTimeout(() => setCopiedId(null), 2000);
                        }}
                        className="bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold text-xs h-8 px-3 rounded-xl flex items-center gap-1.5 shadow-sm"
                      >
                        {copiedId === `${currentSuite.id}-cl` ? <Check size={13} className="text-zinc-950" /> : <Copy size={13} />}
                        <span>{copiedId === `${currentSuite.id}-cl` ? "Copied!" : "Copy Cover Letter"}</span>
                      </Button>

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          const blob = new Blob([currentCoverLetter], { type: "text/plain;charset=utf-8" });
                          const url = URL.createObjectURL(blob);
                          const link = document.createElement("a");
                          link.href = url;
                          link.download = `Cover_Letter_Shivam_Singh_${currentSuite.filenameSlug}.txt`;
                          link.click();
                          URL.revokeObjectURL(url);
                          toast({
                            title: "Cover Letter Downloaded",
                            description: `Saved Cover_Letter_Shivam_Singh_${currentSuite.filenameSlug}.txt`,
                          });
                        }}
                        className="border-zinc-800 bg-zinc-950 hover:bg-zinc-800 text-zinc-300 text-xs h-8 px-3 rounded-xl flex items-center gap-1.5"
                      >
                        <Download size={13} />
                        <span>Download .TXT</span>
                      </Button>
                    </div>
                  </div>

                  {/* Editable Cover Letter Container */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-zinc-400 px-1">
                      <span>Editable Cover Letter Draft (Live Markdown & Text)</span>
                      <span className="font-mono text-[11px] text-cyan-400">{currentCoverLetter.length} Characters</span>
                    </div>

                    <Textarea
                      rows={18}
                      value={currentCoverLetter}
                      onChange={(e) => {
                        const newText = e.target.value;
                        setSuiteCoverLetters((prev) => ({
                          ...prev,
                          [selectedCompanySuite]: newText,
                        }));
                      }}
                      className="w-full bg-zinc-950 border-zinc-800 text-zinc-200 text-xs leading-relaxed font-mono focus:border-amber-400 rounded-2xl p-5 resize-none shadow-inner"
                    />
                  </div>
                </div>
              )}

              {/* SUB-TAB 3: 1-CLICK EMAIL APPLICATION DRAFT */}
              {suiteSubTab === "email" && (
                <div className="space-y-5">
                  <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Send size={18} className="text-amber-400" />
                      <div>
                        <h4 className="text-sm font-bold text-white">
                          1-Click Email Application Draft
                        </h4>
                        <p className="text-[11px] text-zinc-400">
                          Pre-composed for {currentSuite.emailTo} with complete candidate summary and attached portfolio links.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={`mailto:${currentSuite.emailTo}?subject=${encodeURIComponent(currentSuite.emailSubject)}&body=${encodeURIComponent(currentSuite.defaultEmailBody)}`}
                        className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold text-xs h-8 px-3.5 rounded-xl shadow-sm transition-all"
                      >
                        <Send size={13} />
                        <span>Launch Mail Client</span>
                      </a>

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          navigator.clipboard.writeText(currentSuite.defaultEmailBody);
                          setCopiedId(`${currentSuite.id}-email-body`);
                          toast({
                            title: "Email Body Copied!",
                            description: "Ready to paste into Gmail, Outlook, or mail client.",
                          });
                          setTimeout(() => setCopiedId(null), 2000);
                        }}
                        className="border-zinc-800 bg-zinc-950 hover:bg-zinc-800 text-zinc-300 text-xs h-8 px-3 rounded-xl flex items-center gap-1.5"
                      >
                        {copiedId === `${currentSuite.id}-email-body` ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                        <span>{copiedId === `${currentSuite.id}-email-body` ? "Body Copied!" : "Copy Email Body"}</span>
                      </Button>

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          navigator.clipboard.writeText(currentSuite.emailSubject);
                          setCopiedId(`${currentSuite.id}-email-subj`);
                          toast({
                            title: "Subject Line Copied!",
                            description: currentSuite.emailSubject,
                          });
                          setTimeout(() => setCopiedId(null), 2000);
                        }}
                        className="border-zinc-800 bg-zinc-950 hover:bg-zinc-800 text-zinc-300 text-xs h-8 px-3 rounded-xl flex items-center gap-1.5"
                      >
                        {copiedId === `${currentSuite.id}-email-subj` ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                        <span>{copiedId === `${currentSuite.id}-email-subj` ? "Subject Copied!" : "Copy Subject"}</span>
                      </Button>
                    </div>
                  </div>

                  {/* Email Preview Card */}
                  <div className="p-6 rounded-3xl bg-zinc-950 border border-zinc-800 space-y-4">
                    <div className="space-y-2 border-b border-zinc-800/80 pb-4 text-xs">
                      <div className="flex items-center gap-3">
                        <span className="w-16 font-mono text-zinc-500 uppercase font-semibold">To:</span>
                        <span className="font-mono text-cyan-300 font-semibold bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/30">
                          {currentSuite.emailTo}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="w-16 font-mono text-zinc-500 uppercase font-semibold">Subject:</span>
                        <span className="text-zinc-200 font-semibold">
                          {currentSuite.emailSubject}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="w-16 font-mono text-zinc-500 uppercase font-semibold">From:</span>
                        <span className="text-zinc-400 font-mono">
                          Shivam Singh &lt;getuser.shivam@gmail.com&gt;
                        </span>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80">
                      <pre className="text-xs text-zinc-300 leading-relaxed font-sans whitespace-pre-wrap">
                        {currentSuite.defaultEmailBody}
                      </pre>
                    </div>
                  </div>
                </div>
              )}

              {/* SUB-TAB 4: 8-POINT JOB REQUIREMENTS AUDIT */}
              {suiteSubTab === "audit" && (
                <div className="space-y-5">
                  <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <ShieldCheck size={18} className="text-emerald-400" />
                      <div>
                        <h4 className="text-sm font-bold text-white">
                          {currentSuite.name} Job Posting Verification Audit (8/8 Criteria Verified)
                        </h4>
                        <p className="text-[11px] text-zinc-400">
                          Direct evidence mapping between Shivam's verified portfolio assets and employer requirements.
                        </p>
                      </div>
                    </div>

                    <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-xs px-2.5 py-1">
                      100% Alignment Confirmed
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {currentSuite.auditCriteria.map((item, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 space-y-2">
                        <div className="flex items-center justify-between">
                          <h5 className="font-bold text-white text-xs">{item.title}</h5>
                          <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                            <CheckCircle2 size={12} /> Verified
                          </span>
                        </div>
                        <div className="text-[11px] text-zinc-400">
                          <span className="text-zinc-500 font-semibold block">{currentSuite.shortName} Requirement:</span>
                          {item.requirement}
                        </div>
                        <div className="text-[11px] text-zinc-200 bg-zinc-950 p-2.5 rounded-xl border border-zinc-800/60">
                          <span className="text-cyan-400 font-semibold block">Shivam's Proven Experience:</span>
                          {item.shivamProof}
                          <span className="text-[10px] text-zinc-500 font-mono block mt-1">
                            {item.ref}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>

            {/* TAB 1: PROFILE PHOTO */}
            <TabsContent value="photo" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                {/* Current Photo Preview Card */}
                <div className="md:col-span-5 flex flex-col items-center justify-center p-6 rounded-3xl bg-zinc-900/60 border border-zinc-800 text-center space-y-4">
                  <div className="relative group">
                    <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl overflow-hidden border-2 border-cyan-500/50 shadow-2xl shadow-cyan-500/20 bg-zinc-950 relative">
                      <img
                        src={profile.photoUrl}
                        alt="Profile Preview"
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent pointer-events-none" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 px-2.5 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/50 text-[10px] font-semibold text-emerald-300 flex items-center gap-1 shadow-lg">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Active Globally
                    </div>
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-white font-outfit">{profile.name}</h4>
                    <p className="text-xs text-cyan-400 font-mono mt-0.5">{profile.title}</p>
                    <p className="text-[11px] text-zinc-500 mt-1">{profile.location}</p>
                  </div>

                  <div className="w-full pt-3 border-t border-zinc-800/80 flex items-center justify-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        resetProfile();
                        setTempPhotoUrl(DEFAULT_CANDIDATE_PROFILE.photoUrl);
                        toast({
                          title: "Reset to Default Photo",
                          description: "Original verified Shivam Singh profile photo restored.",
                        });
                      }}
                      className="border-zinc-700 hover:bg-zinc-800 text-xs text-zinc-300"
                    >
                      <RefreshCw size={12} className="mr-1.5" />
                      Reset Default
                    </Button>
                  </div>
                </div>

                {/* Upload Controls */}
                <div className="md:col-span-7 space-y-4">
                  {/* Drag and Drop Zone */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDraggingPhoto(true);
                    }}
                    onDragLeave={() => setIsDraggingPhoto(false)}
                    onDrop={handlePhotoDrop}
                    onClick={() => photoInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center gap-3 ${
                      isDraggingPhoto
                        ? "border-cyan-400 bg-cyan-500/10"
                        : "border-zinc-800 hover:border-cyan-500/50 bg-zinc-900/30 hover:bg-zinc-900/50"
                    }`}
                  >
                    <input
                      ref={photoInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoFileChange}
                      className="hidden"
                    />
                    <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-inner">
                      <Upload size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-zinc-100">
                        Click to upload or drag & drop photo
                      </p>
                      <p className="text-xs text-zinc-500 mt-1">
                        Supports PNG, JPG, JPEG, WEBP (Max 5MB)
                      </p>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold text-xs mt-1"
                    >
                      Select Photo File
                    </Button>
                  </div>

                  {/* Image URL Alternative */}
                  <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-2">
                    <label className="block text-xs font-medium text-zinc-300">
                      Or paste an Image URL:
                    </label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="https://example.com/my-profile-photo.jpg"
                        value={tempPhotoUrl}
                        onChange={(e) => setTempPhotoUrl(e.target.value)}
                        className="bg-zinc-950 border-zinc-800 text-xs text-zinc-200 focus:border-cyan-500"
                      />
                      <Button
                        onClick={() => {
                          if (!tempPhotoUrl) return;
                          updateProfile({ photoUrl: tempPhotoUrl });
                          toast({
                            title: "Photo URL Applied!",
                            description: "New image URL loaded as your profile photo.",
                          });
                        }}
                        className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs shrink-0"
                      >
                        Apply URL
                      </Button>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-zinc-900/20 border border-zinc-800/60 text-xs text-zinc-400 flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      Uploading your photo here automatically updates the <strong>Navbar avatar</strong>, <strong>Hero presentation</strong>, <strong>About dossier</strong>, and <strong>ATS resume profile</strong> across the whole application.
                    </span>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* TAB 2: CV / RESUME */}
            <TabsContent value="cv" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                {/* Active CV Card */}
                <div className="md:col-span-5 p-6 rounded-3xl bg-zinc-900/60 border border-zinc-800 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                      <FileText size={24} />
                    </div>
                    <div className="overflow-hidden">
                      <h4 className="text-sm font-bold text-white truncate">
                        {profile.cvFile?.name || "Official_ATS_Resume.pdf"}
                      </h4>
                      <p className="text-[11px] text-zinc-400">
                        {profile.cvFile?.size || "148 KB"} &bull; {profile.cvFile?.uploadDate || "Active ATS File"}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-zinc-950 border border-zinc-800/80 space-y-2 text-xs">
                    <div className="flex justify-between items-center text-zinc-400">
                      <span>ATS Compatibility:</span>
                      <span className="font-semibold text-emerald-400 font-mono">98% Match</span>
                    </div>
                    <div className="flex justify-between items-center text-zinc-400">
                      <span>Target Role:</span>
                      <span className="font-medium text-zinc-200">Full-Stack .NET / FinTech</span>
                    </div>
                    <div className="flex justify-between items-center text-zinc-400">
                      <span>Verified Tenure:</span>
                      <span className="font-medium text-cyan-300">4 Yrs (PCS Capital)</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <Button
                      onClick={() => {
                        const plainText = `SHIVAM SINGH - Full-Stack Software Engineer (.NET 8 & FinTech)\nEmail: ${profile.email} | Phone: ${profile.phone}\nLinkedIn: ${profile.linkedin}\nGitHub: ${profile.github}\n\n4 Years Verified Full-Time Tenure at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015)\nCertificate Ref: HR:2083/84-04 | Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001`;
                        const blob = new Blob([plainText], { type: "text/plain" });
                        const url = URL.createObjectURL(blob);
                        const link = document.createElement("a");
                        link.href = profile.cvFile?.dataUrl || url;
                        link.download = profile.cvFile?.name || "Shivam_Singh_Resume.pdf";
                        link.click();
                        toast({
                          title: "Downloading Active CV...",
                          description: "Resume download started.",
                        });
                      }}
                      className="w-full bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs py-2.5 rounded-xl flex items-center justify-center gap-2"
                    >
                      <Download size={14} />
                      Download Active Resume
                    </Button>

                    <Button
                      variant="outline"
                      onClick={() => {
                        window.print();
                      }}
                      className="w-full border-zinc-800 hover:bg-zinc-800 text-zinc-300 text-xs py-2.5 rounded-xl flex items-center justify-center gap-2"
                    >
                      <Printer size={14} />
                      Print Official ATS Dossier
                    </Button>
                  </div>
                </div>

                {/* Upload New CV Form */}
                <div className="md:col-span-7 space-y-4">
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDraggingCv(true);
                    }}
                    onDragLeave={() => setIsDraggingCv(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDraggingCv(false);
                      const file = e.dataTransfer.files?.[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onload = (event) => {
                        const dataUrl = event.target?.result as string;
                        updateProfile({
                          cvFile: {
                            name: file.name,
                            size: `${(file.size / 1024).toFixed(1)} KB`,
                            type: file.type || "application/pdf",
                            uploadDate: new Date().toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            }),
                            dataUrl,
                          },
                        });
                        toast({
                          title: "CV / Resume Uploaded!",
                          description: `"${file.name}" is now set as the active CV.`,
                        });
                      };
                      reader.readAsDataURL(file);
                    }}
                    onClick={() => cvInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center gap-3 ${
                      isDraggingCv
                        ? "border-cyan-400 bg-cyan-500/10"
                        : "border-zinc-800 hover:border-cyan-500/50 bg-zinc-900/30 hover:bg-zinc-900/50"
                    }`}
                  >
                    <input
                      ref={cvInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx,.txt"
                      onChange={handleCvFileChange}
                      className="hidden"
                    />
                    <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-inner">
                      <Upload size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-zinc-100">
                        Upload custom CV / Resume document
                      </p>
                      <p className="text-xs text-zinc-500 mt-1">
                        Supports PDF, DOCX, DOC, TXT formats (Max 10MB)
                      </p>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold text-xs mt-1"
                    >
                      Select CV File
                    </Button>
                  </div>

                  <div className="p-4 rounded-2xl bg-zinc-900/30 border border-zinc-800 text-xs text-zinc-400 space-y-2">
                    <h5 className="font-semibold text-zinc-200 flex items-center gap-1.5">
                      <ShieldCheck size={14} className="text-cyan-400" />
                      What happens when you upload a new CV?
                    </h5>
                    <p className="leading-relaxed">
                      Whenever recruiters or hiring managers click <strong>"Official ATS Resume"</strong> or <strong>"Download CV"</strong> across the hero, footer, or navigation bar, they will receive your newly uploaded resume file.
                    </p>
                  </div>

                  {/* 1-Click Company-Tailored ATS CV Presets */}
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-zinc-900/80 to-zinc-950 border border-zinc-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <h5 className="font-semibold text-zinc-200 text-xs flex items-center gap-1.5">
                        <Sliders size={14} className="text-cyan-400" />
                        One-Click Company Tailored Presets
                      </h5>
                      <span className="text-[10px] text-zinc-500 font-mono">6 Target Employers</span>
                    </div>
                    <p className="text-[11px] text-zinc-400">
                      Instantly load a role-optimized ATS CV configured with exact JD match keywords and verified 4-year tenure:
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                      {CV_TAILORING_PRESETS.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => {
                            const matchScore = preset.matchScore || 98;
                            const tailoredText = `SHIVAM SINGH - ${preset.roleTitle}\nEmail: ${profile.email} | Phone: ${profile.phone} | Location: ${profile.location}\nLinkedIn: ${profile.linkedin} | Portfolio: ${profile.portfolioUrl}\n\nTARGET ALIGNMENT: ${preset.companyTarget} (${matchScore}% ATS Match Score)\nKEYWORDS: ${preset.targetKeywords.join(", ")}\n\nEXECUTIVE SUMMARY:\n${preset.summary}\n\nTECHNICAL PROFICIENCIES:\n${preset.skillCategories.map(c => `${c.category}: ${c.skills.join(", ")}`).join("\n")}\n\nVERIFIED PROFESSIONAL EXPERIENCE:\n${preset.experience.map(e => `${e.role} - ${e.company} (${e.period})${e.refCode ? ` [Ref: ${e.refCode}]` : ""}\n${e.bullets.map(b => `* ${b.tags?.[0] ? `${b.tags[0]}: ` : ""}${b.text}`).join("\n")}`).join("\n\n")}\n\nEDUCATION & CERTIFICATION:\n${preset.education.degree} - ${preset.education.institution} (${preset.education.year || "Graduated"}) - ${preset.education.distinction}`;
                            const dataUrl = `data:text/plain;charset=utf-8,${encodeURIComponent(tailoredText)}`;

                            updateProfile({
                              cvFile: {
                                name: `Shivam_Singh_CV_${preset.companyTarget.replace(/\s+/g, '_')}.txt`,
                                size: "18.2 KB",
                                type: "text/plain",
                                uploadDate: `Tailored: ${preset.companyTarget} (${matchScore}% Match)`,
                                dataUrl,
                              },
                            });

                            window.dispatchEvent(
                              new CustomEvent("apply-tailored-preset", {
                                detail: { presetId: preset.id, company: preset.companyTarget }
                              })
                            );

                            toast({
                              title: `CV Tailored for ${preset.companyTarget}!`,
                              description: `Profile CV updated with ${matchScore}% ATS match keywords.`,
                            });
                          }}
                          className="p-2 rounded-xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-cyan-500/50 text-left transition-all group"
                        >
                          <div className="font-semibold text-zinc-200 group-hover:text-cyan-300 text-xs truncate">
                            {preset.companyTarget}
                          </div>
                          <div className="text-[10px] text-emerald-400 font-mono mt-0.5">
                            {preset.matchScore || 98}% ATS Match
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* TAB 3: COVER LETTER */}
            <TabsContent value="cover-letter" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                {/* Generation Form */}
                <div className="md:col-span-5 p-5 rounded-3xl bg-zinc-900/60 border border-zinc-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <Sparkles size={16} className="text-cyan-400" />
                      Tailor for Target Job
                    </h4>
                    <Badge className="bg-cyan-500/20 text-cyan-300 text-[10px]">
                      Smart Generator
                    </Badge>
                  </div>

                  {/* Quick Preset Selector */}
                  <div className="space-y-1.5">
                    <label className="block text-[11px] text-zinc-400 font-medium">Quick Pick Target Employer:</label>
                    <div className="flex flex-wrap gap-1">
                      {CV_TAILORING_PRESETS.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            setClCompany(p.companyTarget);
                            setClRole(p.roleTitle);
                            setClManager("Hiring Team");
                          }}
                          className="px-2 py-0.5 rounded-lg bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-cyan-500/40 text-[10px] text-zinc-300 transition-colors"
                        >
                          {p.companyTarget}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="block text-zinc-400 mb-1 font-medium">Target Company</label>
                      <Input
                        placeholder="e.g. Goldman Sachs, F1Soft, Leapfrog, Nabil Bank"
                        value={clCompany}
                        onChange={(e) => setClCompany(e.target.value)}
                        className="bg-zinc-950 border-zinc-800 text-white focus:border-cyan-500 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-400 mb-1 font-medium">Job Title / Role</label>
                      <Input
                        placeholder="e.g. .NET Core Backend Engineer, Full Stack Developer"
                        value={clRole}
                        onChange={(e) => setClRole(e.target.value)}
                        className="bg-zinc-950 border-zinc-800 text-white focus:border-cyan-500 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-400 mb-1 font-medium">Hiring Manager / Team</label>
                      <Input
                        placeholder="e.g. Engineering Team, VP of Engineering"
                        value={clManager}
                        onChange={(e) => setClManager(e.target.value)}
                        className="bg-zinc-950 border-zinc-800 text-white focus:border-cyan-500 text-xs"
                      />
                    </div>

                    <Button
                      onClick={handleGenerateTailoredCoverLetter}
                      className="w-full bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs py-2.5 rounded-xl shadow-md flex items-center justify-center gap-2"
                    >
                      <Sparkles size={14} />
                      Generate Tailored Letter
                    </Button>
                  </div>

                  {/* Or upload custom cover letter file */}
                  <div className="pt-3 border-t border-zinc-800/80 space-y-2">
                    <p className="text-[11px] text-zinc-400 font-medium">Or attach custom cover letter file:</p>
                    <input
                      ref={clInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx,.txt"
                      onChange={handleClFileChange}
                      className="hidden"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => clInputRef.current?.click()}
                      className="w-full border-zinc-800 hover:bg-zinc-800 text-zinc-300 text-xs rounded-xl flex items-center justify-center gap-1.5"
                    >
                      <Upload size={13} />
                      {profile.coverLetter?.uploadedFile
                        ? `Attached: ${profile.coverLetter.uploadedFile.name}`
                        : "Upload Cover Letter File"}
                    </Button>
                  </div>
                </div>

                {/* Editor & Preview */}
                <div className="md:col-span-7 space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-zinc-300">
                      Live Cover Letter Content (Editable)
                    </label>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={handleDownloadCoverLetter}
                        className="border-zinc-800 hover:bg-zinc-800 text-zinc-300 text-xs h-7 px-2.5"
                      >
                        <Download size={12} className="mr-1" />
                        Download .TXT
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => {
                          navigator.clipboard.writeText(clContent || profile.coverLetter?.content || "");
                          setCopiedId("cover-letter");
                          toast({
                            title: "Cover Letter Copied!",
                            description: "Ready to paste directly into your job application.",
                          });
                          setTimeout(() => setCopiedId(null), 2000);
                        }}
                        className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold text-xs h-7 px-2.5"
                      >
                        {copiedId === "cover-letter" ? (
                          <>
                            <Check size={12} className="mr-1" /> Copied!
                          </>
                        ) : (
                          <>
                            <Copy size={12} className="mr-1" /> Copy Text
                          </>
                        )}
                      </Button>
                    </div>
                  </div>

                  <Textarea
                    rows={14}
                    value={clContent || profile.coverLetter?.content || ""}
                    onChange={(e) => {
                      setClContent(e.target.value);
                      updateProfile({
                        coverLetter: {
                          ...profile.coverLetter,
                          content: e.target.value,
                        },
                      });
                    }}
                    className="w-full bg-zinc-900/60 border-zinc-800 text-zinc-200 text-xs leading-relaxed font-mono focus:border-cyan-500 rounded-2xl p-4 resize-none"
                    placeholder="Enter or generate your cover letter..."
                  />
                </div>
              </div>
            </TabsContent>

            {/* TAB 4: SCREENING Q&A & TAILORED ANSWERS */}
            <TabsContent value="screening" className="space-y-6">
              <CompanyScreeningSection />
            </TabsContent>

            {/* TAB 5: COMPLETE JOB APPLICATION PACKAGE & SETTINGS */}
            <TabsContent value="package" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                {/* Profile Information Settings */}
                <div className="md:col-span-7 p-6 rounded-3xl bg-zinc-900/60 border border-zinc-800 space-y-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <User size={16} className="text-cyan-400" />
                      Candidate Profile & Contact Details
                    </h4>
                    <Badge className="bg-emerald-500/20 text-emerald-300 text-[10px]">
                      Verified Dossier
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block text-zinc-400 mb-1 font-medium">Full Name</label>
                      <Input
                        value={settingsForm.name}
                        onChange={(e) => setSettingsForm({ ...settingsForm, name: e.target.value })}
                        className="bg-zinc-950 border-zinc-800 text-white focus:border-cyan-500 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-400 mb-1 font-medium">Professional Title</label>
                      <Input
                        value={settingsForm.title}
                        onChange={(e) => setSettingsForm({ ...settingsForm, title: e.target.value })}
                        className="bg-zinc-950 border-zinc-800 text-white focus:border-cyan-500 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-400 mb-1 font-medium">Primary Email</label>
                      <Input
                        value={settingsForm.email}
                        onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                        className="bg-zinc-950 border-zinc-800 text-white focus:border-cyan-500 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-400 mb-1 font-medium">Phone Number</label>
                      <Input
                        value={settingsForm.phone}
                        onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                        className="bg-zinc-950 border-zinc-800 text-white focus:border-cyan-500 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-400 mb-1 font-medium">Location</label>
                      <Input
                        value={settingsForm.location}
                        onChange={(e) => setSettingsForm({ ...settingsForm, location: e.target.value })}
                        className="bg-zinc-950 border-zinc-800 text-white focus:border-cyan-500 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-400 mb-1 font-medium">Notice Period</label>
                      <Input
                        value={settingsForm.noticePeriod}
                        onChange={(e) => setSettingsForm({ ...settingsForm, noticePeriod: e.target.value })}
                        className="bg-zinc-950 border-zinc-800 text-white focus:border-cyan-500 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-400 mb-1 font-medium">Expected Salary / CTC</label>
                      <Input
                        value={settingsForm.expectedSalary}
                        onChange={(e) => setSettingsForm({ ...settingsForm, expectedSalary: e.target.value })}
                        className="bg-zinc-950 border-zinc-800 text-white focus:border-cyan-500 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-400 mb-1 font-medium">LinkedIn URL</label>
                      <Input
                        value={settingsForm.linkedin}
                        onChange={(e) => setSettingsForm({ ...settingsForm, linkedin: e.target.value })}
                        className="bg-zinc-950 border-zinc-800 text-white focus:border-cyan-500 text-xs"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <Button
                      onClick={handleSaveSettings}
                      className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold text-xs px-6 py-2 rounded-xl"
                    >
                      Save Profile Changes
                    </Button>
                  </div>
                </div>

                {/* 1-Click Job Application Package Generator */}
                <div className="md:col-span-5 p-6 rounded-3xl bg-zinc-900/60 border border-zinc-800 space-y-4">
                  <div className="flex items-center gap-2">
                    <Award size={18} className="text-cyan-400" />
                    <h4 className="text-sm font-bold text-white">
                      1-Click Job Application Package
                    </h4>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Bundles all your verified credentials, custom cover letter, ATS resume summary, and contact information into a clean single text block for 1-click submission.
                  </p>

                  <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800/80 space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-emerald-400">
                      <CheckCircle2 size={14} />
                      <span className="text-zinc-300">Verified PCS Capital Experience (4 Yrs)</span>
                    </div>
                    <div className="flex items-center gap-2 text-emerald-400">
                      <CheckCircle2 size={14} />
                      <span className="text-zinc-300">Customized Cover Letter Included</span>
                    </div>
                    <div className="flex items-center gap-2 text-emerald-400">
                      <CheckCircle2 size={14} />
                      <span className="text-zinc-300">Contact & Salary Expectations Ready</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <Button
                      onClick={handleDownloadBundleFiles}
                      className="w-full bg-gradient-to-r from-amber-400 via-amber-300 to-cyan-400 hover:from-amber-300 hover:to-cyan-300 text-zinc-950 font-bold text-xs py-3 rounded-xl shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2"
                    >
                      <Zap size={15} className="fill-current text-zinc-950" />
                      <span>Download Bundle (PDF + TXT)</span>
                    </Button>

                    <Button
                      onClick={handleCopyApplicationBundle}
                      variant="outline"
                      className="w-full border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-2"
                    >
                      {copiedId === "bundle" ? (
                        <>
                          <Check size={16} className="text-emerald-400" /> Package Copied!
                        </>
                      ) : (
                        <>
                          <Copy size={16} /> Copy Plain Text Package
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
