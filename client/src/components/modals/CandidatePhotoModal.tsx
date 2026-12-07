/**
 * @file CandidatePhotoModal.tsx
 * @description High-Resolution Candidate Photo & Verified Identity Inspector.
 * Enables recruiters to inspect identity credentials, download official headshots,
 * switch custom avatar frames, and verify direct contact coordinates.
 */

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Download,
  Mail,
  Phone,
  Copy,
  Check,
  ShieldCheck,
  MapPin,
  CheckCircle2,
  Maximize2,
  Minimize2,
  Settings,
  Linkedin,
  Github,
  Upload,
  Camera,
  RotateCcw,
  Sparkles,
  FileText,
  Eye,
} from "lucide-react";
import { useCandidateProfile } from "@/hooks";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import defaultShivamPhoto from "@/assets/shivam-photo.jpg";
import { optimizeImageFile } from "@/lib/image-utils";
import { downloadCvPdf } from "@/utils/generateCvPdf";

interface CandidatePhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  customSrc?: string;
  customName?: string;
}

export default function CandidatePhotoModal({
  isOpen,
  onClose,
  customSrc,
  customName,
}: CandidatePhotoModalProps) {
  const { profile, updateProfile, resetProfile } = useCandidateProfile();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [isZoomed, setIsZoomed] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const photoSrc = customSrc || profile.photoUrl || defaultShivamPhoto;
  const candidateName = customName || profile.name || "Shivam Singh";

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.stopPropagation();
    const email = profile.email || "getuser.shivam@gmail.com";
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    toast({
      title: "Email Copied",
      description: `${email} copied to your clipboard.`,
    });
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = (e: React.MouseEvent) => {
    e.stopPropagation();
    const phone = profile.phone || "+977 9827611505";
    navigator.clipboard.writeText(phone);
    setCopiedPhone(true);
    toast({
      title: "Phone Copied",
      description: `${phone} copied to your clipboard.`,
    });
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleDirectPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      const optimizedDataUrl = await optimizeImageFile(file, 800, 0.9);
      
      // Update global profile & sync to backend
      updateProfile({ photoUrl: optimizedDataUrl });

      // Direct save to backend endpoint
      await fetch("/api/candidate-photo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ photoUrl: optimizedDataUrl }),
      }).catch(() => {});

      toast({
        title: "Photo Saved & Synchronized",
        description: "Your new profile portrait is active across the entire portfolio.",
      });
    } catch (err: any) {
      toast({
        title: "Upload Failed",
        description: err.message || "Could not process image file.",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleRestoreDefaultPhoto = () => {
    updateProfile({ photoUrl: defaultShivamPhoto });
    toast({
      title: "Default Portrait Restored",
      description: "Restored official verified executive portrait.",
    });
  };

  const handleDownloadCv = (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const filename = downloadCvPdf({ profile });
      toast({
        title: "Resume Download Started",
        description: `Exported ${filename} via jsPDF Vector Engine.`,
      });
    } catch (err) {
      console.error("Download error:", err);
      toast({
        title: "Download Issue",
        description: "Failed to generate PDF. Opening preview modal...",
      });
      window.dispatchEvent(new CustomEvent("open-cv-pdf-preview"));
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 overflow-hidden">
        {/* Hidden file input for direct photo uploads */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleDirectPhotoUpload}
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
        />

        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          transition={{ type: "spring", duration: 0.35, bounce: 0.1 }}
          className="relative w-full max-w-xl max-h-[88vh] flex flex-col bg-zinc-950 border border-zinc-800 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden z-10 text-white my-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Gradient Accent Bar */}
          <div className="h-1 w-full bg-gradient-to-r from-cyan-500 via-emerald-400 to-cyan-500 shrink-0" />

          {/* Modal Header */}
          <div className="px-4 py-3 sm:px-6 sm:py-3.5 border-b border-zinc-800/80 flex items-center justify-between shrink-0 bg-zinc-950/90">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                Verified Candidate Profile & Photo
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-700/60 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Modal Scrollable Body */}
          <div className="p-4 sm:p-6 overflow-y-auto space-y-4 sm:space-y-5 scrollbar-thin scrollbar-thumb-zinc-800">
            {/* Top Candidate Summary Section */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5 text-center sm:text-left">
              {/* Photo & Controls Wrapper */}
              <div className="flex flex-col items-center shrink-0">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/30 to-emerald-500/30 rounded-full blur-md opacity-70" />
                  
                  <div
                    className={`relative rounded-full overflow-hidden border-2 border-cyan-400/80 bg-zinc-900 shadow-xl transition-all duration-300 ${
                      isZoomed ? "w-44 h-44 sm:w-52 sm:h-52" : "w-28 h-28 sm:w-32 sm:h-32"
                    }`}
                  >
                    <img
                      src={photoSrc}
                      alt={candidateName}
                      className="w-full h-full object-cover object-center"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        if (target.src !== defaultShivamPhoto) {
                          target.src = defaultShivamPhoto;
                        }
                      }}
                    />
                  </div>

                  {/* Zoom Button */}
                  <button
                    onClick={() => setIsZoomed(!isZoomed)}
                    className="absolute bottom-0 right-0 p-1.5 rounded-full bg-zinc-900/90 text-cyan-400 hover:text-white border border-zinc-700 shadow-md hover:bg-zinc-800 transition-all text-xs"
                    title={isZoomed ? "Zoom Out" : "Zoom In"}
                  >
                    {isZoomed ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
                  </button>
                </div>

                {/* Upload / Change Photo Quick Action */}
                <div className="mt-2.5 flex items-center gap-1.5">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    className="h-7 text-[11px] px-2.5 bg-zinc-900/90 hover:bg-zinc-800 border-zinc-700 text-cyan-300 hover:text-cyan-200"
                  >
                    <Camera className="w-3 h-3 mr-1 text-cyan-400" />
                    <span>{isUploading ? "Saving..." : "Change Photo"}</span>
                  </Button>
                  
                  {profile.photoUrl && profile.photoUrl !== defaultShivamPhoto && (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={handleRestoreDefaultPhoto}
                      title="Reset to Official Portrait"
                      className="h-7 w-7 p-0 text-zinc-400 hover:text-white"
                    >
                      <RotateCcw className="w-3 h-3" />
                    </Button>
                  )}
                </div>

                {/* Status indicator pill */}
                <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/70 border border-emerald-500/30 text-emerald-400 text-[11px] font-medium">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span>Available for Hire</span>
                </div>
              </div>

              {/* Title, Name & Details */}
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h2 className="text-xl sm:text-2xl font-bold font-outfit text-white tracking-tight">
                    {candidateName}
                  </h2>
                  <Badge variant="outline" className="flex-1 min-w-[130px] border-cyan-500/40 text-cyan-400 bg-cyan-950/30 text-[11px] px-2 py-0">
                    4-Yr Experience
                  </Badge>
                </div>
                
                <p className="text-xs sm:text-sm font-semibold text-cyan-400 font-mono">
                  {profile.title || "Full-Stack & FinTech .NET Software Engineer"}
                </p>
                
                <p className="text-xs text-zinc-400 flex items-center justify-center sm:justify-start gap-1.5 pt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                  <span className="truncate">{profile.location || "Lalitpur / Kathmandu, Nepal"} • Open to Global & Remote</span>
                </p>

                {/* Micro tech pills */}
                <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 pt-1.5">
                  <span className="px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-300">
                    C# .NET 8
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-300">
                    ASP.NET Core API
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-300">
                    MS SQL & Postgres
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-300">
                    React & TypeScript
                  </span>
                </div>
              </div>
            </div>

            {/* Core Competencies Box */}
            <div className="p-3 sm:p-3.5 rounded-xl bg-zinc-900/70 border border-zinc-800/80 space-y-1.5 text-xs text-zinc-300">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Architecture:</strong> CQRS, MediatR, Repository Pattern & Microservices in ASP.NET Core 8.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>FinTech:</strong> PCS Capital unit purchase, SIP/DRIP, ConnectIPS & payment gateways.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Data Engineering:</strong> Complex stored procedures, indexing, & TypeORM / Dapper performance.</span>
              </div>
            </div>

            {/* Direct Contact Buttons (Email & Phone) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <button
                onClick={handleCopyEmail}
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-cyan-500/40 text-zinc-300 hover:text-white transition-all group"
              >
                <span className="flex items-center gap-2 truncate">
                  <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span className="truncate">{profile.email || "getuser.shivam@gmail.com"}</span>
                </span>
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-zinc-500 group-hover:text-cyan-400 shrink-0" />
                )}
              </button>

              <button
                onClick={handleCopyPhone}
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-cyan-500/40 text-zinc-300 hover:text-white transition-all group"
              >
                <span className="flex items-center gap-2 truncate">
                  <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="truncate">{profile.phone || "+977 9827611505"}</span>
                </span>
                {copiedPhone ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400 shrink-0" />
                )}
              </button>
            </div>

            {/* Primary Action Buttons: Download CV, Preview PDF, Cover Letter, LinkedIn, GitHub */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-2 pt-1">
              <Button
                onClick={handleDownloadCv}
                size="sm"
                className="flex-1 min-w-[130px] min-h-[44px] bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs py-2.5 flex items-center justify-center gap-1.5 shadow-md shadow-cyan-500/20 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download CV</span>
              </Button>

              <Button
                onClick={() => {
                  onClose();
                  window.dispatchEvent(new CustomEvent("open-cv-pdf-preview"));
                }}
                variant="outline"
                size="sm"
                className="flex-1 min-w-[130px] min-h-[44px] border-cyan-500/40 bg-cyan-950/30 hover:bg-cyan-900/50 text-cyan-300 text-xs px-2.5 flex items-center justify-center gap-1.5 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Eye className="w-3.5 h-3.5 text-cyan-400" />
                <span>Preview PDF</span>
              </Button>

              <Button
                onClick={() => {
                  onClose();
                  const resumeEl = document.getElementById("resume");
                  if (resumeEl) {
                    resumeEl.scrollIntoView({ behavior: "smooth" });
                    window.dispatchEvent(new CustomEvent("switch-resume-view", { detail: { view: "cover-letter" } }));
                  }
                }}
                variant="outline"
                size="sm"
                className="flex-1 min-w-[130px] min-h-[44px] border-zinc-800 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 text-xs px-2.5 flex items-center justify-center gap-1.5 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-600"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>Cover Letter</span>
              </Button>

              <Button
                asChild
                variant="outline"
                size="sm"
                className="flex-1 min-w-[130px] min-h-[44px] border-zinc-800 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 hover:text-blue-400 text-xs px-2.5 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <a
                  href={profile.linkedin || "https://linkedin.com/in/getuser-shivam"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 min-h-[44px]"
                >
                  <Linkedin className="w-3.5 h-3.5 text-blue-400" />
                  <span>LinkedIn</span>
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="sm"
                className="flex-1 min-w-[130px] min-h-[44px] border-zinc-800 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 hover:text-white text-xs px-2.5 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-600"
              >
                <a
                  href={profile.github || "https://github.com/getuser-shivam"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 min-h-[44px]"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              </Button>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="px-4 py-2.5 sm:px-6 bg-zinc-950 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500 shrink-0">
            <span className="text-[10px] sm:text-[11px] font-mono">
              Kathmandu • .NET FinTech
            </span>
            <Link
              to="/developer?tab=candidate-uploads"
              onClick={onClose}
              className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-cyan-400 transition-colors"
            >
              <Settings className="w-3 h-3 text-cyan-400" />
              <span>Full Profile Settings</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
