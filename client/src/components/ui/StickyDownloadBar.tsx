/**
 * @file StickyDownloadBar.tsx
 * @description Top Sticky Multi-Format Action Bar for Recruiter & Candidate Downloads.
 * Provides 1-click access to Vector PDF CV, Addressed PDF Cover Letter,
 * ATS Plain Text (TXT), and Complete Application Bundle (PDF + TXT),
 * synchronized with the active target company/preset (SDOC, Ivara, Verisk, etc.).
 */

import { useState, useEffect } from "react";
import {
  Download,
  FileText,
  Mail,
  Zap,
  Check,
  Building,
  ChevronDown,
  ShieldCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useCandidateProfile } from "@/hooks";
import { CV_TAILORING_PRESETS, type CvCustomizationProfile } from "@/data/cv-customization-presets";
import { TARGET_COMPANIES_INTELLIGENCE } from "@/data/company-intelligence";
import { downloadCvPdf, downloadAtsTxtResume, downloadApplicationBundle } from "@/utils/generateCvPdf";
import { downloadCoverLetterPdf } from "@/utils/generateCoverLetterPdf";

export default function StickyDownloadBar() {
  const { profile } = useCandidateProfile();
  const { toast } = useToast();

  const [activeCompanyId, setActiveCompanyId] = useState<string>("sdoc");
  const [downloadingFormat, setDownloadingFormat] = useState<string | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Sync with external company switch events
  useEffect(() => {
    const handleCompanySwitch = (e: Event) => {
      const customEvent = e as CustomEvent<{ companyId?: string; presetId?: string }>;
      if (customEvent.detail?.companyId) {
        setActiveCompanyId(customEvent.detail.companyId);
      } else if (customEvent.detail?.presetId) {
        if (customEvent.detail.presetId.includes("sdoc")) {
          setActiveCompanyId("sdoc");
        } else if (customEvent.detail.presetId.includes("ivara")) {
          setActiveCompanyId("ivarainnovation");
        } else if (customEvent.detail.presetId.includes("verisk")) {
          setActiveCompanyId("verisk");
        }
      }
    };

    window.addEventListener("tailor-cover-letter-company", handleCompanySwitch);
    window.addEventListener("switch-target-company", handleCompanySwitch);
    return () => {
      window.removeEventListener("tailor-cover-letter-company", handleCompanySwitch);
      window.removeEventListener("switch-target-company", handleCompanySwitch);
    };
  }, []);

  // Resolve active target intelligence & preset
  const activeCompany =
    TARGET_COMPANIES_INTELLIGENCE.find((c) => c.id === activeCompanyId) ||
    TARGET_COMPANIES_INTELLIGENCE[0];

  const activePreset =
    CV_TAILORING_PRESETS.find(
      (p) =>
        p.id === activeCompany.presetId ||
        p.companyTarget.toLowerCase().includes(activeCompany.name.toLowerCase()) ||
        activeCompany.name.toLowerCase().includes(p.companyTarget.toLowerCase())
    ) || CV_TAILORING_PRESETS[0];

  // 1. Download Vector PDF CV
  const handleDownloadPdfCv = () => {
    setDownloadingFormat("pdf-cv");
    try {
      const filename = downloadCvPdf({
        profile,
        preset: activePreset,
        formatFocus: "dotnet-core",
        filename: `Shivam_Singh_CV_${activeCompany.name.replace(/[^a-zA-Z0-9]/g, "_")}.pdf`,
      });
      toast({
        title: "Vector PDF CV Downloaded!",
        description: `Exported ${filename} tailored for ${activeCompany.name}.`,
      });
    } catch (_err) {
      toast({
        title: "Download Issue",
        description: "Please try downloading the plain text or print version.",
        variant: "destructive",
      });
    } finally {
      setTimeout(() => setDownloadingFormat(null), 1500);
    }
  };

  // 2. Download Addressed PDF Cover Letter
  const handleDownloadPdfCover = () => {
    setDownloadingFormat("pdf-cover");
    try {
      const isSdoc = activeCompany.id === "sdoc";
      const customLetterContent = isSdoc
        ? `To,\nThe Selection Committee & Senior Leadership\nSoftware Development and Operation Centre (SDOC)\nOffice of the Prime Minister and Council of Ministers (OPMCM)\nMinbhawan, Kathmandu, Nepal\n\nSubject: Application for Mid-Level Developer Position (2-Year Contract · 15 Posts · Monthly Salary: NPR 1,25,000)\n\nDear Members of the Selection Committee,\n\nI am writing to formally submit my candidature for the position of Mid-Level Developer at SDOC, Office of the Prime Minister and Council of Ministers (OPMCM), Minbhawan, Kathmandu. With 3 Years 10 Months of verified full-time engineering experience (~4 years total tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), combined with a Bachelor of Technology degree (awarded outside Nepal by Sharda University, Greater Noida, India, Graduated 2020), I possess the technical rigor, API development expertise, database optimization proficiency, and public technology passion required for this role.\n\nThroughout my tenure at PCS Capital, I engineered scalable web applications, RESTful microservices, and high-concurrency relational data pipelines. Notably, I engineered core platforms including OPENEND (high-throughput mutual fund platform managing Unit Purchase, SIP automation, DRIP dividend payouts, and daily NAV calculations for 100K+ unitholders), MUFFINS CAPMAN (core capital market system across 9 domain modules with 60% query latency reduction), IRD PAN Search & Citizen KYC API integration (automating TDS withholding and taxpayer data sync), and the production Payment-API client integrating ConnectIPS (the national payment interface operated by NCHL under Nepal Rastra Bank regulatory oversight) with cryptographic HMAC-SHA256 signature verification, idempotent transaction handling, and automated ledger reconciliation to guarantee zero data drift.\n\nIn addition, I have hands-on experience developing customized educational modules for a Police Academy on the Moodle Learning Management System (PHP 8, MySQL, local XAMPP Apache stack), engineering course tracking workflows for law enforcement trainees. I also architected iConvert Cloud (iconvert.cloud), a privacy-first document and file transformation engine running entirely client-side via WebAssembly and Web Workers.\n\nWith an immediate 0-day notice period and residency in Kathmandu Valley, I am prepared to begin full-time on-site work at SDOC Minbhawan immediately.\n\nRespectfully yours,\nShivam Singh\nMid-Level Developer & Full-Stack Software Engineer\nKathmandu, Nepal | +977 9827611505 | theshivamsingh@gmail.com`
        : `Dear ${activeCompany.hiringManager},\n\nI am writing to express my strong interest in the ${activeCompany.targetRole} position at ${activeCompany.name}. With 3 Years 10 Months of verified full-time engineering experience (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I specialize in building high-throughput backend services in C# .NET 8, Clean Architecture, CQRS (MediatR), MS SQL Server, and reactive frontends in React 18 & Next.js.\n\nDuring my tenure, I developed mission-critical financial systems, automated multi-rail payment integrations (ConnectIPS, Khalti, eSewa), and tuned complex SQL stored procedures achieving sub-50ms query latency for 100K+ citizen records with zero ledger drift.\n\nHaving completed all formal handovers at PCS Capital (Ref: PCS/HANDOVER/2026/001 & HR:2083/84-04), I have an immediate 0-day notice period.\n\nSincerely,\nShivam Singh\nKathmandu, Nepal | +977 9827611505 | getuser.shivam@gmail.com`;

      downloadCoverLetterPdf({
        profile,
        companyName: activeCompany.name,
        roleTitle: activeCompany.targetRole,
        hiringManager: activeCompany.hiringManager,
        letterContent: customLetterContent,
        filename: `Shivam_Singh_Cover_Letter_${activeCompany.name.replace(/[^a-zA-Z0-9]/g, "_")}.pdf`,
      });

      toast({
        title: "PDF Cover Letter Downloaded!",
        description: `Exported official letterhead for ${activeCompany.name}.`,
      });
    } catch (_err) {
      toast({
        title: "Download Issue",
        description: "Could not generate cover letter PDF. Please try TXT format.",
        variant: "destructive",
      });
    } finally {
      setTimeout(() => setDownloadingFormat(null), 1500);
    }
  };

  // 3. Download ATS Plain Text (TXT)
  const handleDownloadTxt = () => {
    setDownloadingFormat("txt");
    try {
      const filename = downloadAtsTxtResume({
        profile,
        preset: activePreset,
        formatFocus: "dotnet-core",
        filename: `Shivam_Singh_Resume_${activeCompany.name.replace(/[^a-zA-Z0-9]/g, "_")}.txt`,
      });
      toast({
        title: "ATS Plain Text (.txt) Downloaded!",
        description: `Saved clean text dossier ${filename}.`,
      });
    } catch (_err) {
      toast({
        title: "Export Failed",
        variant: "destructive",
      });
    } finally {
      setTimeout(() => setDownloadingFormat(null), 1500);
    }
  };

  // 4. Download 1-Click Dual Bundle (PDF + TXT)
  const handleDownloadBundle = () => {
    setDownloadingFormat("bundle");
    try {
      const { pdfFilename, txtFilename } = downloadApplicationBundle({
        profile,
        preset: activePreset,
        formatFocus: "dotnet-core",
      });
      toast({
        title: "Application Bundle Downloaded!",
        description: `Downloaded ${pdfFilename} and ${txtFilename} in 1 click.`,
      });
    } catch (_err) {
      toast({
        title: "Bundle Export Failed",
        variant: "destructive",
      });
    } finally {
      setTimeout(() => setDownloadingFormat(null), 1500);
    }
  };

  return (
    <aside
      aria-label="Application Downloads Bar"
      className="hidden md:block sticky top-16 mt-16 z-30 w-full bg-zinc-950/92 backdrop-blur-xl border-b border-zinc-800/80 shadow-lg transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-4">
        {/* Left: Active Target Company Switcher */}
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-[11px] font-medium text-zinc-500 hidden lg:inline whitespace-nowrap shrink-0">
            Target Firm
          </span>

          {/* Target Dropdown Button */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 text-white text-xs font-semibold transition-colors max-w-[220px] lg:max-w-[270px] whitespace-nowrap"
              aria-expanded={isDropdownOpen}
            >
              <Building size={13} className="text-amber-400 shrink-0" />
              <span className="truncate">{activeCompany.name}</span>
              <ChevronDown
                size={12}
                className={`text-zinc-400 transition-transform shrink-0 ${
                  isDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isDropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setIsDropdownOpen(false)}
                />
                <div className="absolute top-full left-0 mt-1.5 z-50 w-72 max-h-72 overflow-y-auto rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl p-1.5 space-y-1">
                  <div className="px-2.5 py-1 text-[11px] font-semibold text-zinc-500">
                    Select Employer / Vacancy
                  </div>
                  {TARGET_COMPANIES_INTELLIGENCE.map((comp) => {
                    const isSelected = comp.id === activeCompanyId;
                    return (
                      <button
                        key={comp.id}
                        type="button"
                        onClick={() => {
                          setActiveCompanyId(comp.id);
                          setIsDropdownOpen(false);
                          window.dispatchEvent(
                            new CustomEvent("tailor-cover-letter-company", {
                              detail: { companyId: comp.id, role: comp.targetRole },
                            })
                          );
                        }}
                        className={`w-full text-left px-2.5 py-2 rounded-xl text-xs flex items-center justify-between gap-2 transition-colors ${
                          isSelected
                            ? "bg-amber-400/15 text-amber-300 font-semibold border border-amber-500/30"
                            : "text-zinc-300 hover:bg-zinc-900 hover:text-white"
                        }`}
                      >
                        <span className="truncate">{comp.name}</span>
                        <span className="text-[11px] font-mono tabular-nums text-zinc-400 shrink-0">
                          {comp.matchScore}%
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          <span className="hidden lg:inline-flex items-center gap-1.5 text-xs text-emerald-400 font-medium whitespace-nowrap shrink-0 tabular-nums">
            <ShieldCheck size={13} className="shrink-0" />
            <span>{activeCompany.matchScore}% Match Verified</span>
          </span>
        </div>

        {/* Right: 1-Click Multi-Format Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          {/* 1. Vector PDF CV */}
          <Button
            size="sm"
            onClick={handleDownloadPdfCv}
            disabled={downloadingFormat === "pdf-cv"}
            className="bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold text-xs h-8 px-3 rounded-lg flex items-center gap-1.5 shadow-sm whitespace-nowrap shrink-0"
            title="Download Tailored Vector PDF Resume (A4 ATS Standard)"
          >
            {downloadingFormat === "pdf-cv" ? (
              <Check size={13} className="text-zinc-950" />
            ) : (
              <Download size={13} />
            )}
            <span>PDF CV</span>
          </Button>

          {/* 2. Vector PDF Cover Letter */}
          <Button
            size="sm"
            onClick={handleDownloadPdfCover}
            disabled={downloadingFormat === "pdf-cover"}
            className="bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-xs h-8 px-3 rounded-lg flex items-center gap-1.5 shadow-sm whitespace-nowrap shrink-0"
            title="Download Official Addressed PDF Cover Letter"
          >
            {downloadingFormat === "pdf-cover" ? (
              <Check size={13} className="text-zinc-950" />
            ) : (
              <Mail size={13} />
            )}
            <span>PDF Cover</span>
          </Button>

          {/* 3. Plain Text (TXT) */}
          <Button
            size="sm"
            variant="outline"
            onClick={handleDownloadTxt}
            disabled={downloadingFormat === "txt"}
            className="border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs h-8 px-3 rounded-lg flex items-center gap-1.5 whitespace-nowrap shrink-0"
            title="Download Plain Text Format for Workday, Taleo, Greenhouse"
          >
            <FileText size={13} className="text-zinc-400" />
            <span>ATS TXT</span>
          </Button>

          {/* 4. 1-Click Dual Bundle */}
          <Button
            size="sm"
            onClick={handleDownloadBundle}
            disabled={downloadingFormat === "bundle"}
            className="bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-bold text-xs h-8 px-3 rounded-lg flex items-center gap-1.5 shadow-sm whitespace-nowrap shrink-0"
            title="Download Both PDF and Plain Text files in 1 click"
          >
            <Zap size={13} className="fill-current" />
            <span>Bundle (PDF+TXT)</span>
          </Button>
        </div>
      </div>
    </aside>
  );
}
