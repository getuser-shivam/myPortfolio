/**
 * @file LinkedInAutoConnectModal.tsx
 * @description LinkedIn Networking & Outreach Automation Modal.
 * Facilitates direct connection requests, personalized recruiter notes,
 * profile QR codes, and 1-click launch to Shivam Singh's official LinkedIn profile.
 */

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Linkedin,
  Copy,
  Check,
  ExternalLink,
  QrCode,
  Sparkles,
  ShieldCheck,
  Briefcase,
  Code2,
  Users,
  Send,
  MessageSquare
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { LinkedInAboutOptimizerModal } from "./LinkedInAboutOptimizerModal";

interface LinkedInAutoConnectModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultRole?: "recruiter" | "manager" | "engineer" | "custom";
}

export default function LinkedInAutoConnectModal({
  open,
  onOpenChange,
  defaultRole = "recruiter"
}: LinkedInAutoConnectModalProps) {
  const { toast } = useToast();
  const [selectedRole, setSelectedRole] = useState<"recruiter" | "manager" | "engineer" | "custom">(defaultRole);
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);

  const linkedinProfileUrl = "https://www.linkedin.com/in/getuser-shivam";

  const templateNotes = {
    recruiter: "Hi Shivam, I came across your portfolio and was impressed by your 4 years of production experience in C#, .NET 8, and React at PCS Capital. I am currently recruiting for software engineering roles and would love to connect!",
    manager: "Hi Shivam, saw your work architecting high-throughput capital market platforms and ConnectIPS payment rails. Impressive systems design background. Would love to connect and keep in touch!",
    engineer: "Hey Shivam! Loved checking out your interactive portfolio, .NET 8 architecture, and React projects. Always great to connect with fellow software engineers!",
    custom: "Hi Shivam, I checked out your portfolio and would like to connect with you on LinkedIn!"
  };

  const [customNote, setCustomNote] = useState(templateNotes[selectedRole]);

  const handleRoleSelect = (role: "recruiter" | "manager" | "engineer" | "custom") => {
    setSelectedRole(role);
    setCustomNote(templateNotes[role]);
  };

  const handleCopyAndOpen = () => {
    navigator.clipboard.writeText(customNote);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);

    toast({
      title: "Note Copied to Clipboard!",
      description: "Redirecting to Shivam's LinkedIn profile. Simply paste the note into the connection invite!"
    });

    window.open(linkedinProfileUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg bg-zinc-950/95 backdrop-blur-xl border border-zinc-800 text-white p-0 overflow-hidden shadow-2xl">
        {/* Top Header Card */}
        <div className="relative p-6 bg-gradient-to-br from-blue-950/50 via-zinc-900/80 to-zinc-950 border-b border-zinc-800/80">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="relative">
                <div className="w-14 h-14 rounded-full border-2 border-cyan-400 overflow-hidden shadow-lg shadow-cyan-500/20 bg-zinc-900">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256"
                    alt="Shivam Singh"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = "none";
                    }}
                  />
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cyan-600 to-blue-700 text-white font-bold text-lg">
                    SS
                  </div>
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#0A66C2] flex items-center justify-center text-white border-2 border-zinc-950 shadow-sm">
                  <Linkedin className="w-3 h-3 fill-current" />
                </div>
              </div>

              <div>
                <DialogTitle className="text-lg font-bold text-white flex items-center gap-2">
                  Shivam Singh
                  <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 text-[10px] font-mono py-0">
                    Open to Work
                  </Badge>
                </DialogTitle>
                <DialogDescription className="text-xs text-zinc-400 mt-0.5">
                  Full-Stack Software Engineer • .NET 8 • C# • React • FinTech
                </DialogDescription>
                <div className="text-[11px] text-zinc-500 mt-1 flex items-center gap-2">
                  <span>Kathmandu, Nepal (Remote &amp; Hybrid)</span>
                  <span>•</span>
                  <span className="text-cyan-400 font-mono">4+ Yrs at PCS Capital</span>
                </div>
              </div>
            </div>

            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowQr(!showQr)}
              className="border-zinc-700 bg-zinc-900/60 hover:bg-zinc-800 text-xs h-8 px-2.5 gap-1.5"
              title="Toggle Mobile QR Code"
            >
              <QrCode className="w-3.5 h-3.5 text-zinc-400" />
              <span className="hidden sm:inline">{showQr ? "Hide QR" : "Mobile QR"}</span>
            </Button>
          </div>

          {/* QR Code view */}
          {showQr && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 pt-4 border-t border-zinc-800/80 flex items-center justify-center gap-4 bg-zinc-950/80 p-3 rounded-xl"
            >
              <div className="bg-white p-2 rounded-lg shrink-0">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent(linkedinProfileUrl)}`}
                  alt="LinkedIn Profile QR"
                  className="w-24 h-24"
                />
              </div>
              <div className="text-xs space-y-1">
                <div className="font-semibold text-white flex items-center gap-1.5">
                  <Linkedin className="w-3.5 h-3.5 text-[#0A66C2]" />
                  Scan to Connect via Mobile
                </div>
                <p className="text-zinc-400 text-[11px] leading-relaxed">
                  Open your phone camera or LinkedIn app QR scanner to open Shivam's verified profile directly.
                </p>
                <div className="text-[10px] font-mono text-cyan-400 select-all">
                  linkedin.com/in/getuser-shivam
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
              <span>Select Your Role / Purpose for Connection:</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleRoleSelect("recruiter")}
                className={`p-2.5 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between ${
                  selectedRole === "recruiter"
                    ? "bg-cyan-950/40 border-cyan-500/50 text-white"
                    : "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:bg-zinc-900"
                }`}
              >
                <Briefcase className={`w-4 h-4 mb-1.5 ${selectedRole === "recruiter" ? "text-cyan-400" : "text-zinc-500"}`} />
                <div className="text-xs font-semibold">Recruiter / TA</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">Hiring for .NET/React</div>
              </button>

              <button
                type="button"
                onClick={() => handleRoleSelect("manager")}
                className={`p-2.5 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between ${
                  selectedRole === "manager"
                    ? "bg-purple-950/40 border-purple-500/50 text-white"
                    : "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:bg-zinc-900"
                }`}
              >
                <Code2 className={`w-4 h-4 mb-1.5 ${selectedRole === "manager" ? "text-purple-400" : "text-zinc-500"}`} />
                <div className="text-xs font-semibold">Engineering Lead</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">Architecture &amp; Tech</div>
              </button>

              <button
                type="button"
                onClick={() => handleRoleSelect("engineer")}
                className={`p-2.5 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between ${
                  selectedRole === "engineer"
                    ? "bg-emerald-950/40 border-emerald-500/50 text-white"
                    : "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:bg-zinc-900"
                }`}
              >
                <Users className={`w-4 h-4 mb-1.5 ${selectedRole === "engineer" ? "text-emerald-400" : "text-zinc-500"}`} />
                <div className="text-xs font-semibold">Peer Engineer</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">Networking &amp; Collab</div>
              </button>
            </div>
          </div>

          {/* Invitation Note Preview */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
                <span>Personalized Connection Note:</span>
              </label>
              <span className={`text-[10px] font-mono ${customNote.length > 280 ? "text-amber-400" : "text-zinc-500"}`}>
                {customNote.length} / 300 characters
              </span>
            </div>
            <Textarea
              rows={3}
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              className="text-xs bg-zinc-900/80 border-zinc-800 text-zinc-200 leading-relaxed resize-none focus:border-cyan-500/50"
            />
            <div className="flex items-center justify-between text-[10px] text-zinc-500">
              <span>Personalized notes boost connection acceptance rates above 80% on LinkedIn.</span>
              <button
                type="button"
                onClick={() => setShowAboutModal(true)}
                className="text-blue-400 hover:text-blue-300 font-semibold inline-flex items-center gap-1 underline"
              >
                <Sparkles className="w-3 h-3" />
                <span>Optimize LinkedIn About</span>
              </button>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
            <a
              href={linkedinProfileUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-zinc-400 hover:text-cyan-400 flex items-center justify-center sm:justify-start gap-1 py-1"
            >
              <span>View direct profile link</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onOpenChange(false)}
                className="text-xs text-zinc-400 hover:text-white"
              >
                Close
              </Button>

              <Button
                size="sm"
                onClick={handleCopyAndOpen}
                className="bg-[#0A66C2] hover:bg-[#084e96] text-white font-semibold text-xs px-4 h-9 shadow-lg shadow-blue-900/20 gap-2"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Send className="w-3.5 h-3.5" />}
                <span>{copied ? "Note Copied! Opening..." : "Copy Note & Connect on LinkedIn"}</span>
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>

      <LinkedInAboutOptimizerModal
        open={showAboutModal}
        onOpenChange={setShowAboutModal}
      />
    </Dialog>
  );
}
