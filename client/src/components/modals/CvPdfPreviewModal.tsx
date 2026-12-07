/**
 * @file CvPdfPreviewModal.tsx
 * @description In-Browser Vector ATS CV PDF Previewer & Print Engine.
 * Features live dynamic preset switching, multi-page vector rendering, zoom controls,
 * print dialog invocation, and direct PDF download.
 */

import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Download,
  Printer,
  Copy,
  Check,
  X,
  Sparkles,
  ExternalLink,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  RefreshCw,
  Eye,
  CheckCircle2,
  Building2,
  Briefcase,
  Layers,
  ShieldCheck,
  ChevronRight,
  Zap,
} from "lucide-react";
import { useCandidateProfile } from "@/hooks";
import {
  CV_TAILORING_PRESETS,
  type CvCustomizationProfile,
} from "@/data/cv-customization-presets";
import {
  generateCvPdf,
  downloadCvPdf,
  getCvPdfBlobUrl,
  downloadAtsTxtResume,
  downloadApplicationBundle,
} from "@/utils/generateCvPdf";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface CvPdfPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPresetId?: string;
  initialFormatFocus?: "chronological" | "dotnet-core" | "fintech-capital";
}

export function CvPdfPreviewModal({
  isOpen,
  onClose,
  initialPresetId = "default",
  initialFormatFocus = "dotnet-core",
}: CvPdfPreviewModalProps) {
  const { profile } = useCandidateProfile();
  const { toast } = useToast();

  const [selectedPresetId, setSelectedPresetId] = useState<string>(initialPresetId);
  const [formatFocus, setFormatFocus] = useState<"chronological" | "dotnet-core" | "fintech-capital">(initialFormatFocus);
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [viewMode, setViewMode] = useState<"pdf" | "interactive" | "summary">("pdf");
  const revokeRef = useRef<(() => void) | null>(null);

  // Sync initial preset if it changes externally
  useEffect(() => {
    if (initialPresetId) {
      setSelectedPresetId(initialPresetId);
    }
  }, [initialPresetId]);

  const activePreset = useMemo<CvCustomizationProfile | null>(() => {
    if (selectedPresetId === "default") return null;
    return CV_TAILORING_PRESETS.find((p) => p.id === selectedPresetId) || null;
  }, [selectedPresetId]);

  // Re-generate PDF Blob whenever preset, formatFocus, or profile changes
  useEffect(() => {
    if (!isOpen) return;

    setIsGenerating(true);

    // Clean up previous blob URL
    if (revokeRef.current) {
      revokeRef.current();
      revokeRef.current = null;
    }

    try {
      const { url, revoke } = getCvPdfBlobUrl({
        profile,
        preset: activePreset,
        formatFocus,
      });

      setPdfBlobUrl(url);
      revokeRef.current = revoke;
    } catch (err) {
      console.error("Failed to generate PDF blob URL:", err);
      toast({
        title: "PDF Render Notice",
        description: "Viewing interactive version while generating PDF format.",
      });
      setViewMode("interactive");
    } finally {
      setIsGenerating(false);
    }

    return () => {
      if (revokeRef.current) {
        revokeRef.current();
        revokeRef.current = null;
      }
    };
  }, [isOpen, selectedPresetId, formatFocus, profile, activePreset, toast]);

  // Handle Download PDF
  const handleDownload = () => {
    try {
      const filename = downloadCvPdf({
        profile,
        preset: activePreset,
        formatFocus,
      });

      toast({
        title: "Download Started",
        description: `Successfully exported ${filename}`,
      });
    } catch (err) {
      console.error("PDF Download error:", err);
      toast({
        title: "Download Issue",
        description: "Failed to generate PDF file. Please try again or use Print.",
        variant: "destructive",
      });
    }
  };

  // Handle Download ATS Plain Text (.txt)
  const handleDownloadTxt = () => {
    try {
      const filename = downloadAtsTxtResume({
        profile,
        preset: activePreset,
        formatFocus,
      });
      toast({
        title: "TXT Resume Exported",
        description: `Saved ${filename} for ATS parsers (Workday, Taleo, Greenhouse).`,
      });
    } catch (err) {
      console.error("TXT Download error:", err);
      toast({
        title: "Export Error",
        description: "Failed to download text format.",
        variant: "destructive",
      });
    }
  };

  // Handle Download Complete Bundle (PDF + TXT in 1-Click)
  const handleDownloadBundle = () => {
    try {
      const { pdfFilename, txtFilename } = downloadApplicationBundle({
        profile,
        preset: activePreset,
        formatFocus,
      });
      toast({
        title: "⚡ Application Bundle Exported! (PDF + TXT)",
        description: `Saved ${pdfFilename} and ${txtFilename} in 1 click.`,
      });
    } catch (err) {
      console.error("Bundle export error:", err);
      toast({
        title: "Export Error",
        description: "Failed to download bundle package.",
        variant: "destructive",
      });
    }
  };

  // Handle Print PDF
  const handlePrint = () => {
    if (pdfBlobUrl) {
      const iframe = document.createElement("iframe");
      iframe.style.position = "fixed";
      iframe.style.right = "0";
      iframe.style.bottom = "0";
      iframe.style.width = "0";
      iframe.style.height = "0";
      iframe.style.border = "0";
      iframe.src = pdfBlobUrl;
      document.body.appendChild(iframe);
      setTimeout(() => {
        try {
          iframe.contentWindow?.focus();
          iframe.contentWindow?.print();
        } catch (e) {
          window.print();
        }
        setTimeout(() => {
          document.body.removeChild(iframe);
        }, 1000);
      }, 500);
      return;
    }
    window.print();
  };

  // Handle Copy Plain Text ATS
  const handleCopyText = () => {
    const text = activePreset
      ? `${profile.name || "SHIVAM SINGH"}\n${activePreset.roleTitle} [${activePreset.companyTarget}]\n\nSummary:\n${activePreset.summary}\n\nKey Skills:\n${activePreset.skillCategories.map((s) => `${s.category}: ${s.skills.join(", ")}`).join("\n")}`
      : `${profile.name || "SHIVAM SINGH"}\nFull-Stack & FinTech .NET Software Engineer (3 Years 10 Months Full-Time Verified Tenure · ~4 Yrs Total at PCS Capital)\n\nEmail: ${profile.email} | Phone: ${profile.phone}\nLinkedIn: ${profile.linkedin}\n\nSummary:\nFull-Stack Software Engineer with 3 Years 10 Months of verified full-time engineering experience (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015). Architect of OPENEND, MUFFINS CAPMAN, and Payment-API client library.`;

    navigator.clipboard.writeText(text);
    setCopiedText(true);
    toast({
      title: "ATS Plain Text Copied!",
      description: "Clean text copied to clipboard for job applications.",
    });
    setTimeout(() => setCopiedText(false), 2500);
  };

  // Keyboard shortcut ESC to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[120] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden bg-black/85 backdrop-blur-md">
        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className={`bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-zinc-100 transition-all duration-300 w-full ${
            isFullscreen ? "fixed inset-2 z-50 h-[calc(100vh-1rem)]" : "max-w-5xl h-[92vh] max-h-[900px]"
          }`}
        >
          {/* Header Bar */}
          <div className="px-4 sm:px-6 py-3.5 bg-zinc-900/90 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 shadow-inner">
                <FileText size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-outfit font-bold text-base sm:text-lg text-white flex items-center gap-2">
                    <span>Curriculum Vitae (PDF Preview)</span>
                  </h3>
                  <Badge variant="outline" className="border-emerald-500/40 text-emerald-300 bg-emerald-500/10 text-[10px] font-mono hidden sm:inline-flex">
                    <CheckCircle2 size={10} className="mr-1" /> Verified Resume
                  </Badge>
                </div>
                <p className="text-zinc-400 text-xs flex items-center gap-2">
                  <span>jsPDF Vector Engine</span>
                  <span className="text-zinc-600">•</span>
                  <span className="text-cyan-400 font-mono text-[11px]">Production Verified (~4 Yrs Tenure)</span>
                </p>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <Button
                onClick={handleDownload}
                size="sm"
                className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-9 px-3 sm:px-3.5 rounded-xl shadow-md shadow-cyan-500/20 flex items-center gap-1.5 transition-transform active:scale-95"
                title="Download Vector ATS PDF (jsPDF)"
              >
                <Download size={14} />
                <span>PDF Format</span>
              </Button>

              <Button
                onClick={handleDownloadTxt}
                size="sm"
                variant="outline"
                className="border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white text-xs h-9 px-2.5 sm:px-3 rounded-xl flex items-center gap-1.5 transition-transform active:scale-95"
                title="Download ATS Plain Text (.txt)"
              >
                <FileText size={14} className="text-zinc-400" />
                <span>TXT Format</span>
              </Button>

              <Button
                onClick={handleDownloadBundle}
                size="sm"
                className="bg-gradient-to-r from-amber-400 via-amber-300 to-cyan-400 hover:from-amber-300 hover:to-cyan-300 text-zinc-950 font-bold text-xs h-9 px-3 sm:px-3.5 rounded-xl shadow-md shadow-amber-500/20 flex items-center gap-1.5 transition-transform active:scale-95"
                title="1-Click Dual Download: Exports BOTH Vector PDF and ATS TXT Dossier"
              >
                <Zap size={14} className="fill-current text-zinc-950" />
                <span>Bundle (PDF + TXT)</span>
              </Button>

              {pdfBlobUrl && (
                <a
                  href={pdfBlobUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white text-xs h-9 px-2.5 sm:px-3 rounded-xl flex items-center gap-1.5 transition-colors"
                  title="Open raw PDF directly in a new browser tab"
                >
                  <ExternalLink size={14} />
                  <span className="hidden sm:inline">Open Tab</span>
                </a>
              )}

              <Button
                onClick={handlePrint}
                variant="outline"
                size="sm"
                className="border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white text-xs h-9 px-2.5 sm:px-3 rounded-xl hidden sm:flex items-center gap-1.5"
                title="Print or Save via System Dialog"
              >
                <Printer size={15} />
                <span className="hidden md:inline">Print</span>
              </Button>

              <Button
                onClick={handleCopyText}
                variant="outline"
                size="sm"
                className="border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white text-xs h-9 px-2.5 sm:px-3 rounded-xl flex items-center gap-1.5"
                title="Copy Plain Text ATS format"
              >
                {copiedText ? (
                  <>
                    <Check size={14} className="text-emerald-400" />
                    <span className="text-emerald-300 font-mono text-[11px]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span className="hidden md:inline">Copy Text</span>
                  </>
                )}
              </Button>

              <button
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="p-2 rounded-xl bg-zinc-850 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors hidden sm:block"
                title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                aria-label="Toggle fullscreen"
              >
                {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
              </button>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-zinc-850 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
                title="Close Modal (Esc)"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Recruiter Customization & View Controls Strip */}
          <div className="px-4 sm:px-6 py-2 bg-zinc-900/60 border-b border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
            {/* Target Preset Selector */}
            <div className="flex items-center gap-2">
              <span className="text-zinc-400 text-[11px] font-medium flex items-center gap-1">
                <Building2 size={13} className="text-cyan-400" />
                <span>Target Preset:</span>
              </span>
              <select
                value={selectedPresetId}
                onChange={(e) => setSelectedPresetId(e.target.value)}
                className="bg-zinc-950 border border-zinc-700 hover:border-cyan-500/50 text-zinc-200 rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-cyan-500 transition-colors cursor-pointer font-medium"
              >
                <option value="default">Default (.NET 8 & FinTech Specialist)</option>
                {CV_TAILORING_PRESETS.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.companyTarget} ({preset.matchScore || 98}% Match)
                  </option>
                ))}
              </select>
            </div>

            {/* Format Focus Pill Switcher */}
            <div className="flex items-center gap-2">
              <span className="text-zinc-400 text-[11px] font-medium hidden md:flex items-center gap-1">
                <Layers size={13} className="text-emerald-400" />
                <span>Format:</span>
              </span>
              <div className="flex items-center bg-zinc-950 border border-zinc-800 p-0.5 rounded-lg">
                <button
                  onClick={() => setFormatFocus("dotnet-core")}
                  className={`px-2 py-1 rounded text-[11px] font-medium transition-all ${
                    formatFocus === "dotnet-core"
                      ? "bg-zinc-800 text-cyan-300 font-semibold"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  .NET 8
                </button>
                <button
                  onClick={() => setFormatFocus("fintech-capital")}
                  className={`px-2 py-1 rounded text-[11px] font-medium transition-all ${
                    formatFocus === "fintech-capital"
                      ? "bg-zinc-800 text-cyan-300 font-semibold"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  FinTech
                </button>
                <button
                  onClick={() => setFormatFocus("chronological")}
                  className={`px-2 py-1 rounded text-[11px] font-medium transition-all ${
                    formatFocus === "chronological"
                      ? "bg-zinc-800 text-cyan-300 font-semibold"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  Chronological
                </button>
              </div>
            </div>

            {/* View Mode (PDF / Paper / CV Summary) */}
            <div className="flex items-center gap-1.5 ml-auto">
              <div className="flex items-center bg-zinc-950 border border-zinc-800 p-0.5 rounded-lg text-[11px]">
                <button
                  onClick={() => setViewMode("pdf")}
                  className={`px-2 py-1 rounded flex items-center gap-1 font-medium transition-all ${
                    viewMode === "pdf"
                      ? "bg-cyan-950 text-cyan-300 border border-cyan-500/30 font-semibold"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                  title="Embedded PDF vector render"
                >
                  <Eye size={12} />
                  <span>Vector PDF</span>
                </button>
                <button
                  onClick={() => setViewMode("interactive")}
                  className={`px-2 py-1 rounded flex items-center gap-1 font-medium transition-all ${
                    viewMode === "interactive"
                      ? "bg-cyan-950 text-cyan-300 border border-cyan-500/30 font-semibold"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                  title="Interactive HTML formatted preview"
                >
                  <FileText size={12} />
                  <span>Paper View</span>
                </button>
                <button
                  onClick={() => setViewMode("summary")}
                  className={`px-2 py-1 rounded flex items-center gap-1 font-medium transition-all ${
                    viewMode === "summary"
                      ? "bg-cyan-950 text-cyan-300 border border-cyan-500/30 font-semibold"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                  title="Concise Executive CV Summary"
                >
                  <Sparkles size={12} />
                  <span>CV Summary</span>
                </button>
              </div>

              {/* Zoom Controls for PDF view */}
              {viewMode === "pdf" && (
                <div className="hidden sm:flex items-center gap-1 bg-zinc-950 border border-zinc-800 px-1.5 py-0.5 rounded-lg">
                  <button
                    onClick={() => setZoomLevel((prev) => Math.max(75, prev - 15))}
                    className="p-1 text-zinc-400 hover:text-white transition-colors"
                    title="Zoom Out"
                  >
                    <ZoomOut size={13} />
                  </button>
                  <span className="text-[10px] text-zinc-400 font-mono w-9 text-center">{zoomLevel}%</span>
                  <button
                    onClick={() => setZoomLevel((prev) => Math.min(150, prev + 15))}
                    className="p-1 text-zinc-400 hover:text-white transition-colors"
                    title="Zoom In"
                  >
                    <ZoomIn size={13} />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Main Preview Content Area */}
          <div className="flex-1 overflow-hidden relative bg-zinc-900/40 flex items-center justify-center">
            {isGenerating ? (
              <div className="flex flex-col items-center justify-center p-12 text-center space-y-3">
                <RefreshCw size={28} className="animate-spin text-cyan-400" />
                <p className="text-sm font-medium text-zinc-300">Generating publication-grade PDF...</p>
                <p className="text-xs text-zinc-500 font-mono">Formatting with jsPDF vector typography engine</p>
              </div>
            ) : viewMode === "summary" ? (
              /* Executive CV Summary Mode */
              <div className="w-full h-full overflow-y-auto p-4 sm:p-8 flex justify-center bg-zinc-950">
                <div className="w-full max-w-3xl space-y-5 text-zinc-200">
                  <div className="p-6 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-5">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-800/80 pb-4">
                      <div>
                        <h2 className="text-xl font-bold text-white font-outfit">
                          {(profile.name || "SHIVAM SINGH").toUpperCase()}
                        </h2>
                        <p className="text-xs sm:text-sm text-cyan-300 font-semibold mt-0.5">
                          {activePreset ? activePreset.roleTitle : profile.title} &bull; 4 Years Verified Full-Time Tenure
                        </p>
                        <p className="text-xs text-zinc-400 mt-1 font-mono">
                          {profile.email} &bull; {profile.phone} &bull; {profile.location}
                        </p>
                      </div>
                      <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-500/30 text-xs font-mono">
                        <CheckCircle2 size={12} className="mr-1 inline" /> Verified Resume
                      </Badge>
                    </div>

                    {/* 4 Quick Stat Cards */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                      <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                        <p className="text-[10px] text-zinc-500 uppercase font-semibold">Tenure</p>
                        <p className="text-sm font-bold text-zinc-100 font-mono">4 Years Verified</p>
                        <p className="text-[10px] text-cyan-400">PCS Capital</p>
                      </div>
                      <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                        <p className="text-[10px] text-zinc-500 uppercase font-semibold">Availability</p>
                        <p className="text-sm font-bold text-emerald-400 font-mono">Immediate / 0 Days</p>
                        <p className="text-[10px] text-zinc-400">Handover Complete</p>
                      </div>
                      <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                        <p className="text-[10px] text-zinc-500 uppercase font-semibold">Core Stack</p>
                        <p className="text-sm font-bold text-cyan-300 font-mono">.NET 8 &amp; C#</p>
                        <p className="text-[10px] text-zinc-400">Clean Architecture</p>
                      </div>
                      <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                        <p className="text-[10px] text-zinc-500 uppercase font-semibold">Quality Standard</p>
                        <p className="text-sm font-bold text-zinc-100 font-mono">ISO 9001:2015</p>
                        <p className="text-[10px] text-zinc-400">Certified Process</p>
                      </div>
                    </div>

                    {/* Narrative */}
                    <div className="space-y-1.5 pt-2">
                      <p className="text-xs uppercase font-bold text-cyan-400 tracking-wider flex items-center gap-1.5">
                        <Sparkles size={13} />
                        <span>Executive Summary Narrative</span>
                      </p>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        {activePreset ? activePreset.summary : (
                          "Full-Stack Software Engineer with 3 Years 10 Months of verified full-time engineering experience (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited). Specialized in enterprise .NET Core (C#), Clean Architecture (Onion Pattern), CQRS (MediatR), MS SQL Server (T-SQL, Index Optimization), PostgreSQL, Hangfire background task orchestration, and reactive frontends in React 18 & Next.js. Architected high-throughput mutual fund platforms (OPENEND, MUFFINS CAPMAN) handling Unit Purchase, SIP, DRIP, and multi-rail payment integrations (ConnectIPS, Khalti, eSewa) with sub-50ms query response."
                        )}
                      </p>
                    </div>

                    {/* Key Technical Highlights */}
                    <div className="space-y-2 pt-2 border-t border-zinc-800/80">
                      <p className="text-xs uppercase font-bold text-zinc-400 tracking-wider">
                        Core Technical Competencies
                      </p>
                      <ul className="text-xs text-zinc-300 space-y-1 list-disc list-inside">
                        <li><strong>Backend: </strong>ASP.NET Core (.NET 8/7/6), Clean Architecture, CQRS, MediatR, Dapper, EF Core, Hangfire</li>
                        <li><strong>Database: </strong>MS SQL Server (T-SQL, Stored Procedures, Index Tuning), PostgreSQL, Three-tier Architecture Caching</li>
                        <li><strong>Frontend: </strong>React 18, Next.js, TypeScript, Tailwind CSS, Redux Toolkit, Zustand</li>
                        <li><strong>FinTech &amp; Rails: </strong>Mutual Fund Systems (Unit Purchase, SIP, DRIP, NAV), ConnectIPS, Khalti, eSewa HMAC-SHA256</li>
                        <li><strong>DevOps: </strong>Azure DevOps CI/CD, Docker, IIS Deployment, Python Automation Tools</li>
                      </ul>
                    </div>

                    {/* Formal References */}
                    <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-[11px] text-zinc-400 font-mono">
                      <span>Experience Ref: PCS/EXP/2026/012 &bull; HR Ref: 2083/84-04 &bull; Handover: PCS/HANDOVER/2026/001 &bull; Signatory: Mahesh Manandhar (COO)</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : viewMode === "pdf" && pdfBlobUrl ? (
              <div className="w-full h-full flex flex-col items-center justify-center overflow-auto p-1 sm:p-3 bg-zinc-900/60">
                {/* Mobile helper notice */}
                <div className="w-full max-w-4xl px-3 py-1.5 mb-1.5 rounded-lg bg-cyan-950/40 border border-cyan-500/20 text-[11px] text-cyan-300 flex items-center justify-between sm:hidden">
                  <span>Viewing on mobile?</span>
                  <div className="flex items-center gap-2 font-semibold">
                    <button onClick={() => setViewMode("interactive")} className="underline">Paper View</button>
                    <span>&bull;</span>
                    <a href={pdfBlobUrl} target="_blank" rel="noopener noreferrer" className="underline">Open Tab</a>
                  </div>
                </div>
                <div
                  className="w-full h-full max-w-4xl bg-white rounded-lg shadow-2xl overflow-hidden border border-zinc-700/50 transition-transform duration-200"
                  style={{
                    transform: zoomLevel !== 100 ? `scale(${zoomLevel / 100})` : undefined,
                    transformOrigin: "top center",
                  }}
                >
                  {/* Embedded PDF iframe */}
                  <iframe
                    src={`${pdfBlobUrl}#toolbar=0&navpanes=0&scrollbar=1`}
                    title="CV PDF Preview"
                    className="w-full h-full min-h-[500px] border-0"
                  />
                </div>
              </div>
            ) : (
              /* Interactive fallback & formatted high-res paper preview */
              <div className="w-full h-full overflow-y-auto p-4 sm:p-8 flex justify-center bg-zinc-950">
                <div className="w-full max-w-3xl bg-white text-zinc-900 rounded-xl shadow-2xl p-6 sm:p-10 font-sans space-y-6 border border-zinc-300">
                  {/* Header */}
                  <div className="border-b-2 border-slate-900 pb-4 flex flex-col-reverse sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex-1">
                      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-outfit">
                        {(profile.name || "SHIVAM SINGH").toUpperCase()}
                      </h1>
                      <p className="text-sm font-semibold text-cyan-700 mt-1">
                        {activePreset
                          ? `${activePreset.roleTitle} [Tailored for ${activePreset.companyTarget}]`
                          : formatFocus === "dotnet-core"
                          ? "Senior .NET 8 & Backend Software Engineer"
                          : formatFocus === "fintech-capital"
                          ? "FinTech & Capital Market .NET Engineer"
                          : "Full-Stack Software Engineer (.NET 8 & Distributed FinTech)"}
                      </p>
                      <p className="text-[10px] sm:text-xs text-slate-700 mt-1 font-mono font-medium">
                        OPENEND • MUFFINS CAPMAN • IRD PAN API • ConnectIPS NCHL
                      </p>
                      <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5">
                        3 Years 10 Months Full-Time Verified (~4 Yrs Total Verified Tenure) • Immediate / 0-Day Notice
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-700 mt-2 font-mono">
                        <span>Email: {profile.email || "theshivamsingh@gmail.com"}</span>
                        <span>Phone: {profile.phone || "+977 9827611505"}</span>
                        <span className="flex-1 min-w-[200px]">Location: Kathmandu / Lalitpur, Nepal</span>
                      </div>
                    </div>
                    {/* DP Photo */}
                    <div className="shrink-0 flex flex-col items-center">
                      <div className="w-20 h-24 rounded-lg overflow-hidden border-2 border-slate-300 shadow-sm bg-slate-100">
                        <img
                          src={profile.photoUrl || "/assets/profile-photo.png"}
                          alt="Shivam Singh"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="text-[9px] font-mono font-bold text-cyan-800 bg-cyan-50 border border-cyan-200 rounded px-1.5 py-0.5 mt-1">
                        VERIFIED ENG
                      </span>
                    </div>
                  </div>

                  {/* Summary */}
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-800 border-b border-cyan-800/30 pb-1 mb-2">
                      Executive Summary {activePreset ? `(${activePreset.companyTarget} Tailored)` : ""}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                      {activePreset
                        ? activePreset.summary
                        : `Full-Stack Software Engineer with 3 Years 10 Months of verified full-time engineering experience (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015). Specialized in enterprise .NET Core (C#), Clean Architecture (Onion Pattern), CQRS (MediatR), MS SQL Server (T-SQL, Index Optimization), PostgreSQL, Hangfire background task orchestration, and reactive frontends in React 18 & Next.js. Architected high-throughput mutual fund platforms (OPENEND, MUFFINS CAPMAN) handling Unit Purchase, SIP, DRIP, and multi-rail payment integrations (ConnectIPS, Khalti, eSewa).`}
                    </p>
                  </div>

                  {/* Core Skills */}
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-800 border-b border-cyan-800/30 pb-1 mb-2">
                      Core Technical Skills & ATS Keywords
                    </h2>
                    <ul className="space-y-1.5 text-xs text-slate-800">
                      {(activePreset?.skillCategories || [
                        { category: "Backend & Frameworks", skills: ["C# (.NET 8/7/6)", "ASP.NET Core Web API", "Clean Architecture", "CQRS", "MediatR", "EF Core", "Dapper", "Hangfire"] },
                        { category: "Databases & Caching", skills: ["MS SQL Server", "T-SQL", "Stored Procedures", "PostgreSQL", "Three-tier Architecture Caching"] },
                        { category: "Frontend Engineering", skills: ["React 18", "Next.js", "TypeScript", "Tailwind CSS", "Redux Toolkit", "Zustand"] },
                        { category: "FinTech & Payments", skills: ["ConnectIPS", "Khalti", "eSewa", "HMAC-SHA256", "Mutual Fund Platforms", "ISO 9001:2015"] },
                        { category: "DevOps & Tooling", skills: ["Azure DevOps", "Docker", "IIS Deployment", "Python Automation Scripts", "Git"] },
                      ]).map((cat) => (
                        <li key={cat.category} className="flex flex-col sm:flex-row sm:items-baseline gap-1">
                          <span className="font-bold text-slate-900 shrink-0">• {cat.category}:</span>
                          <span className="text-slate-700">{cat.skills.join(", ")}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Experience */}
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-800 border-b border-cyan-800/30 pb-1 mb-2">
                      Verified Professional Experience (3 Years 10 Months Full-Time · ~4 Yrs Total)
                    </h2>
                    <div className="space-y-4">
                      {(activePreset?.experience || [
                        {
                          id: "default-exp",
                          role: "Full-Stack Software Engineer",
                          period: "September 2022 – July 2026 (3 Yrs 10 Mos Full-Time Verified)",
                          company: "Professional Computer System (P) Ltd. (PCS Capital) — ISO 9001:2015 Certified",
                          refCode: "PCS/EXP/2026/012 (HR:2083/84-04) | Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001 | Signatory: Mahesh Manandhar (COO)",
                          bullets: [
                            { id: "b1", text: "Designed and maintained RESTful API endpoints across 9 core domain modules using ASP.NET Core (.NET 8), CQRS (MediatR), Dapper, and Clean Architecture." },
                            { id: "b2", text: "Architected and maintained OPENEND & MUFFINS CAPMAN mutual fund platforms processing unit purchase, SIP automation, DRIP dividend payouts, and daily NAV calculations." },
                            { id: "b3", text: "Engineered the reusable Payment-API client library integrating ConnectIPS, Khalti, and eSewa with HMAC-SHA256 signature verification." },
                            { id: "b4", text: "Developed reactive customer-facing investment portals and back-office administrative portals in Next.js, React 18, and TypeScript." },
                            { id: "b5", text: "Orchestrated Hangfire background task processing for automated recurring SIP execution and transaction reconciliation." },
                            { id: "b6", text: "Automated Azure CI/CD pipelines and built internal Python automation tools for zero-loss legacy IPO data migrations." }
                          ]
                        },
                        {
                          id: "default-intern",
                          role: "Software Engineering Intern",
                          period: "22 January 2022 – August 2022 (~7 Months Internship)",
                          company: "Professional Computer System (P) Ltd. (PCS Capital)",
                          refCode: "Ref: PCS/INT/2026/005 & HR:2083/84-03 | Signatories: Mahesh Manandhar (COO) & Dilip K. Raut (Lead)",
                          bullets: [
                            { id: "bi1", text: "Hands-on training and foundational development on OpenEnd capital market solutions; implemented RESTful endpoints and optimized database stored procedures." }
                          ]
                        }
                      ]).map((exp, idx) => (
                        <div key={exp.id || idx}>
                          <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-1 md:gap-2 mb-0.5">
                            <h3 className="text-sm font-bold text-slate-900 leading-tight break-words">{exp.role}</h3>
                            <span className="text-[10px] sm:text-xs text-slate-600 font-mono shrink-0">{exp.period}</span>
                          </div>
                          <p className="text-xs font-semibold text-cyan-700 leading-snug mb-0.5">
                            {exp.company}
                          </p>
                          <p className="text-[10px] text-slate-500 font-mono leading-tight whitespace-normal break-words">
                            {exp.refCode || ("isVerified" in exp && exp.isVerified ? "ISO 9001:2015 Verified Tenure" : "PCS/EXP/2026/012 & HR:2083/84-04")}
                          </p>
                          <ul className="mt-2 space-y-1 text-xs text-slate-800 list-disc list-inside leading-relaxed">
                            {(exp.bullets || []).map((bullet, bIdx) => (
                              <li key={bullet.id || bIdx}>{bullet.text}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Education */}
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-800 border-b border-cyan-800/30 pb-1 mb-2">
                      Education & Academic Qualifications
                    </h2>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-4 text-xs">
                      <div>
                        <p className="font-bold text-slate-900 leading-tight">{activePreset?.education?.degree || "Bachelor of Technology (B.Tech) in Computer Science & Engineering"}</p>
                        <p className="text-slate-700 leading-snug mt-0.5">
                          {activePreset?.education?.distinction || "Graduated (2020)"} • {activePreset?.education?.institution || "Sharda University, Greater Noida, India"}
                        </p>
                        <p className="text-[11px] text-slate-600 mt-1">
                          • National InfoTech, Birgunj: +2 Science (Maths with Bio) &bull; DPS Birgunj (CBSE 10th)
                        </p>
                        <div className="mt-2 p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                          <p className="text-[9px] font-bold uppercase text-cyan-800 mb-1 tracking-wider">Verified Curricular Modules & Coursework:</p>
                          <p className="text-[10px] text-slate-600 leading-relaxed">
                            {(activePreset?.education?.coursework || [
                              "Advanced Data Structures & Algorithms",
                              "Distributed Systems & Concurrent Architecture",
                              "Database Management & Query Tuning",
                              "Computer Networks & Cryptographic Protocols",
                              "Object-Oriented Analysis & Design (OOAD)",
                              "Operating Systems & Memory Management",
                              "Software Engineering & Quality Assurance",
                              "Discrete Mathematics & Automata Theory"
                            ]).join(", ")}
                          </p>
                        </div>
                      </div>
                      <span className="text-slate-600 font-mono shrink-0 sm:text-right">{activePreset?.education?.year || "2016 – 2020"}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Info Strip */}
          <div className="px-4 sm:px-6 py-2.5 bg-zinc-950 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400 shrink-0">
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
              <span className="text-[11px]">
                HR Verified Certificate Ref: <strong className="text-zinc-200 font-mono">PCS/EXP/2026/012 (HR:2083/84-04)</strong>
              </span>
              <span className="text-zinc-700">•</span>
              <span className="text-[11px] text-zinc-400">
                Notice Period: <strong className="text-cyan-300">Immediate / 0 Days</strong>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Button
                onClick={handleDownload}
                size="sm"
                variant="ghost"
                className="text-xs text-cyan-400 hover:text-cyan-300 hover:bg-cyan-950/40 h-7 px-2"
              >
                <Download size={13} className="mr-1" />
                <span>Save to Device</span>
              </Button>
              <Button
                onClick={onClose}
                size="sm"
                variant="outline"
                className="text-xs border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 h-7 px-3 rounded-lg"
              >
                Close
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
