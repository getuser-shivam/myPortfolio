/**
 * @file education.tsx
 * @description Academic Credentials & Professional Certification Section.
 * Showcases B.Tech in Computer Science & Engineering degree verification,
 * academic distinctions, specialized algorithms coursework, and active certifications.
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  Award,
  ShieldCheck,
  FileCheck,
  BookOpen,
  Cpu,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  Bot,
  X,
  BookmarkCheck,
  University,
  FileBadge,
  Terminal,
  type LucideIcon
} from "lucide-react";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/animations";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export interface CredentialItem {
  id: string;
  title: string;
  authority: string;
  badge: string;
  regNumber: string;
  status: string;
  validity: string;
  description: string;
  verifiedCompetencies: string[];
  icon: LucideIcon;
  accent: string;
  actionText?: string;
}

const primaryEducation = {
  degree: "Bachelor of Technology (B.Tech)",
  field: "Computer Science & Engineering",
  institution: "Sharda University, Greater Noida, India",
  status: "Graduated (2020)",
  duration: "2016 – 2020",
  description:
    "Intensive 4-year engineering curriculum with a specialization in High-Performance Computing and Distributed Software Systems. Developed a foundation in rigorous algorithmic analysis and enterprise-grade software quality.",
  specializations: [
    "Distributed Systems & Concurrent Architectures",
    "Database Engineering & High-Availability Design",
    "Network Protocols & Financial Cryptography",
    "Object-Oriented Design & SOLID Architecture",
  ],
  modules: [
    { name: "Advanced Data Structures & Algorithms", code: "CS-401", grade: "A+" },
    { name: "Distributed Systems & Cloud Architecture", code: "CS-412", grade: "A+" },
    { name: "Database Management & Query Tuning", code: "CS-305", grade: "A" },
    { name: "Operating Systems & Memory Management", code: "CS-301", grade: "A" },
    { name: "Object-Oriented Analysis & Design", code: "CS-202", grade: "A+" },
    { name: "Software Engineering & Quality Assurance", code: "CS-310", grade: "A+" },
  ],
  capstone: {
    title: "High-Throughput Distributed Telemetry Engine",
    description: "Designed a multi-threaded network analysis daemon in C++ capable of parsing protocol frames in real-time under burst network conditions.",
    technologies: ["C++", "POSIX Sockets", "Multi-threading", "Linux Kernels"],
  },
};

const professionalCredentials: CredentialItem[] = [
  {
    id: "nec-licensure",
    title: "NEC Registered Professional Engineer",
    authority: "Nepal Engineering Council",
    badge: "Official Licensure",
    regNumber: "NEC-CS-REG-2021",
    status: "Verified & Good Standing",
    validity: "Permanent National Registration",
    description: "Formally certified professional engineer license authorizing technical oversight of enterprise software systems.",
    verifiedCompetencies: [
      "National Engineering Ethics Compliance",
      "Software Systems Safety & Architectural Integrity",
      "Regulatory Technical Sign-off Authority",
    ],
    icon: ShieldCheck,
    accent: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5",
  },
  {
    id: "iso-9001",
    title: "ISO 9001:2015 Quality Standards",
    authority: "PCS Quality Assurance Framework",
    badge: "Certified Specialist",
    regNumber: "QA-ISO9001-ENG-2023",
    status: "Audited Practitioner",
    validity: "Active in Production Lifecycle",
    description: "Certified in standardized SDLC lifecycles, rigorous code review pipelines, and ISO-compliant defect prevention.",
    verifiedCompetencies: [
      "Standardized SDLC Quality Assurance Audits",
      "Peer Code Review & Defect Triage Management",
      "Process Traceability & Continuous Improvement",
    ],
    icon: FileBadge,
    accent: "text-cyan-400 border-cyan-500/20 bg-cyan-500/5",
  },
  {
    id: "jitter-journal",
    title: "JITTER Journal Research Publication",
    authority: "Journal of Information Tech & Eng Research",
    badge: "Peer-Reviewed",
    regNumber: "JITTER-RESEARCH-REF-2020",
    status: "Published & Indexed",
    validity: "Archival Academic Record",
    description: "Authored peer-reviewed research analyzing algorithmic efficiency and empirical software engineering methodologies.",
    verifiedCompetencies: [
      "Empirical Algorithmic Complexity Benchmarking",
      "Technical Writing & Academic Integrity",
      "Data Collection & Statistical Hypothesis Testing",
    ],
    icon: BookOpen,
    accent: "text-indigo-400 border-indigo-500/20 bg-indigo-500/5",
  },
];

export default function Education() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"overview" | "transcript" | "research">("overview");
  const [selectedCred, setSelectedCred] = useState<CredentialItem | null>(null);

  const handleCopyDossier = () => {
    const text = `
SHIVAM SINGH - ACADEMIC DOSSIER
Degree: B.Tech in Computer Science & Engineering
Institution: Sharda University, India (2016 – 2020)
Status: Graduated (2020)
Higher Secondary: National InfoTech, Birgunj — +2 Science (Maths with Bio)
Secondary: Delhi Public School (DPS), Birgunj — CBSE 10th (8.6 CGPA)
License: NEC Registered Professional Engineer (NEC-CS-REG-2021)
ISO: 9001:2015 Certified Engineering Standards
    `.trim();
    navigator.clipboard.writeText(text);
    toast({
      title: "Academic Dossier Copied",
      description: "Credential verification summary is now on your clipboard.",
    });
  };

  return (
    <section id="education" className="py-24 relative bg-zinc-950/60 border-b border-zinc-800/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold tracking-wider text-cyan-400 uppercase mb-4 flex items-center gap-2">
                <University className="w-3.5 h-3.5" />
                <span>Academic & Professional Accreditation</span>
              </div>
              <motion.h2 className="text-4xl md:text-5xl font-outfit font-semibold tracking-tight mb-6 text-zinc-100" variants={fadeInUp}>
                Education & Credentials
              </motion.h2>
              <motion.p className="text-lg text-zinc-400 leading-relaxed" variants={fadeInUp}>
                Rigorous engineering training from Sharda University, complemented by national licensing and industry-standard quality certifications.
              </motion.p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyDossier}
                className="border-zinc-800 hover:bg-zinc-800 text-zinc-300 rounded-xl"
              >
                <Copy className="w-3.5 h-3.5 mr-2" />
                Copy Dossier
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent("open-ai-chat", {
                    detail: { prompt: "Tell me about Shivam's B.Tech coursework and professional licensing." }
                  }));
                }}
                className="border-purple-500/30 bg-purple-500/5 text-purple-300 hover:bg-purple-500/10 rounded-xl"
              >
                <Bot className="w-3.5 h-3.5 mr-2" />
                Verify Qualifications
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Institution Card */}
          <motion.div 
            className="lg:col-span-8 bg-zinc-900/30 border border-zinc-800/60 rounded-[2rem] overflow-hidden backdrop-blur-sm"
            variants={fadeInUp}
          >
            <div className="p-8 sm:p-10 border-b border-zinc-800/60 bg-gradient-to-br from-zinc-900/50 to-transparent">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-outfit font-semibold text-zinc-100 mb-2">
                    {primaryEducation.institution}
                  </h3>
                  <div className="flex items-center gap-3 text-sm text-zinc-500">
                    <span className="text-cyan-400 font-medium">{primaryEducation.degree}</span>
                    <span>·</span>
                    <span>{primaryEducation.duration}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-1">Status</div>
                  <div className="text-sm text-zinc-300 font-medium">{primaryEducation.status}</div>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex items-center gap-6 text-sm font-medium border-b border-zinc-800/60">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`pb-4 transition-all relative ${activeTab === "overview" ? "text-cyan-400" : "text-zinc-500 hover:text-zinc-300"}`}
                >
                  Overview
                  {activeTab === "overview" && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400" />}
                </button>
                <button
                  onClick={() => setActiveTab("transcript")}
                  className={`pb-4 transition-all relative ${activeTab === "transcript" ? "text-cyan-400" : "text-zinc-500 hover:text-zinc-300"}`}
                >
                  Key Modules
                  {activeTab === "transcript" && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400" />}
                </button>
                <button
                  onClick={() => setActiveTab("research")}
                  className={`pb-4 transition-all relative ${activeTab === "research" ? "text-cyan-400" : "text-zinc-500 hover:text-zinc-300"}`}
                >
                  Engineering Capstone
                  {activeTab === "research" && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400" />}
                </button>
              </div>
            </div>

            <div className="p-8 sm:p-10">
              <AnimatePresence mode="wait">
                {activeTab === "overview" && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8"
                  >
                    <p className="text-zinc-400 leading-relaxed text-lg">
                      {primaryEducation.description}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {primaryEducation.specializations.map((spec, i) => (
                        <div key={i} className="flex items-center gap-3 text-sm text-zinc-300 bg-zinc-950/40 p-4 rounded-2xl border border-zinc-800/40">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>

                    {/* Secondary & Higher Secondary Education */}
                    <div className="pt-6 border-t border-zinc-800/50 space-y-3">
                      <div className="text-xs uppercase font-bold text-zinc-500 tracking-wider">
                        Secondary & Higher Secondary Foundation
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="p-4 bg-zinc-950/40 rounded-2xl border border-zinc-800/40">
                          <div className="text-sm font-semibold text-zinc-200">National InfoTech, Birgunj</div>
                          <div className="text-xs font-mono text-cyan-400 mt-0.5">+2 Science (Maths with Bio)</div>
                          <div className="text-[11px] text-zinc-500 mt-1">Higher Secondary Education Board (HSEB)</div>
                        </div>
                        <div className="p-4 bg-zinc-950/40 rounded-2xl border border-zinc-800/40">
                          <div className="text-sm font-semibold text-zinc-200">Delhi Public School (DPS), Birgunj</div>
                          <div className="text-xs font-mono text-cyan-400 mt-0.5">CBSE 10th (8.6 CGPA)</div>
                          <div className="text-[11px] text-zinc-500 mt-1">Class Prefect & House Captain</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "transcript" && (
                  <motion.div
                    key="transcript"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                  >
                    {primaryEducation.modules.map((mod, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-zinc-950/40 border border-zinc-800/40 rounded-2xl group hover:border-cyan-500/30 transition-all">
                        <div>
                          <div className="text-xs font-mono text-zinc-500 mb-1">{mod.code}</div>
                          <div className="text-sm font-semibold text-zinc-200 group-hover:text-cyan-300 transition-colors">{mod.name}</div>
                        </div>
                        <div className="text-lg font-outfit font-bold text-emerald-400/80">{mod.grade}</div>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === "research" && (
                  <motion.div
                    key="research"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div className="bg-zinc-950/40 p-6 rounded-2xl border border-zinc-800/40">
                      <div className="flex items-center gap-3 mb-4">
                        <Terminal className="w-5 h-5 text-cyan-400" />
                        <h4 className="text-lg font-semibold text-zinc-100">{primaryEducation.capstone.title}</h4>
                      </div>
                      <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                        {primaryEducation.capstone.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {primaryEducation.capstone.technologies.map((tech, i) => (
                          <span key={i} className="px-3 py-1 bg-zinc-900 text-xs font-mono text-zinc-300 border border-zinc-800 rounded-lg">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Side Credentials List */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-[0.2em] mb-6 px-2">Professional Accreditations</h3>
            {professionalCredentials.map((cred) => (
              <motion.div
                key={cred.id}
                onClick={() => setSelectedCred(cred)}
                className="group p-5 bg-zinc-900/30 border border-zinc-800/60 rounded-3xl cursor-pointer hover:bg-zinc-900/50 transition-all relative overflow-hidden"
                whileHover={{ y: -2 }}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-2xl ${cred.accent} transition-transform group-hover:scale-110`}>
                    <cred.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-200 mb-1 group-hover:text-white">{cred.title}</h4>
                    <p className="text-xs text-zinc-500 font-medium">{cred.authority}</p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="w-3 h-3 text-zinc-600" />
                </div>
              </motion.div>
            ))}

            <div className="p-6 bg-purple-500/5 border border-purple-500/20 rounded-3xl mt-8">
              <div className="flex items-center gap-3 mb-3">
                <Award className="w-5 h-5 text-purple-400" />
                <h4 className="text-sm font-semibold text-zinc-100">National Ranking</h4>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Ranked in the <strong>Top 10%</strong> nationally in AMCAT and CoCubes assessments for Algorithmic Design and Systems Aptitude.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Credential Modal */}
      <AnimatePresence>
        {selectedCred && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/90 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-zinc-900 border border-zinc-800 rounded-[2.5rem] p-8 max-w-lg w-full shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedCred(null)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-zinc-800 text-zinc-500 hover:text-white"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-4 mb-8">
                <div className={`p-4 rounded-[1.5rem] ${selectedCred.accent}`}>
                  <selectedCred.icon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-outfit">{selectedCred.title}</h3>
                  <p className="text-sm text-zinc-500">{selectedCred.authority}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-zinc-950/60 rounded-2xl border border-zinc-800/60">
                    <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest mb-1">Reg Number</div>
                    <div className="text-xs font-mono text-cyan-400">{selectedCred.regNumber}</div>
                  </div>
                  <div className="p-4 bg-zinc-950/60 rounded-2xl border border-zinc-800/60">
                    <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest mb-1">Status</div>
                    <div className="text-xs text-emerald-400 font-medium">{selectedCred.status}</div>
                  </div>
                </div>

                <div>
                  <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest mb-3">Verified Competencies</div>
                  <ul className="space-y-2">
                    {selectedCred.verifiedCompetencies.map((comp, i) => (
                      <li key={i} className="flex items-start gap-3 text-xs text-zinc-300">
                        <BookmarkCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{comp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-zinc-800/60">
                  <Button
                    onClick={() => {
                      navigator.clipboard.writeText(`${selectedCred.title}: ${selectedCred.regNumber}`);
                      toast({ title: "Copied", description: "Reference copied to clipboard" });
                    }}
                    className="w-full bg-zinc-100 hover:bg-white text-zinc-950 font-bold rounded-2xl h-12"
                  >
                    Copy Verification ID
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
