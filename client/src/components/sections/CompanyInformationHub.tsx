/**
 * @file CompanyInformationHub.tsx
 * @description Master Company Information & Verification Dossier Hub.
 * Details verified employer history (Professional Computer System (P) Ltd. / PCS Capital, ISO 9001:2015)
 * and target employer hiring intelligence across 14 enterprise tech firms.
 */

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Search,
  Sparkles,
  Award,
  Layers,
  Landmark,
  FileText,
  FileCheck,
  Copy,
  Check,
  Phone,
  Mail,
  MapPin,
  Calendar,
  ChevronRight,
  TrendingUp,
  Cpu,
  Send,
  Zap,
  Globe,
  Briefcase
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { VERIFIED_EMPLOYER_PCS, TARGET_COMPANIES_INTELLIGENCE, TargetCompanyData } from "@/data/company-intelligence";
import { trackGAEvent } from "@/lib/gtag";

type ViewTab = "verified-pcs" | "target-employers" | "credentials-audit";

interface CompanyInformationHubProps {
  onSelectCompanyForCoverLetter?: (companyId: string) => void;
}

export default function CompanyInformationHub({
  onSelectCompanyForCoverLetter,
}: CompanyInformationHubProps) {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<ViewTab>("verified-pcs");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Filtered target companies
  const filteredCompanies = useMemo(() => {
    return TARGET_COMPANIES_INTELLIGENCE.filter((company) => {
      const matchesCategory =
        categoryFilter === "all" || company.category === categoryFilter;
      const matchesSearch =
        !searchQuery ||
        company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        company.domain.toLowerCase().includes(searchQuery.toLowerCase()) ||
        company.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        company.techStack.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesSearch;
    });
  }, [categoryFilter, searchQuery]);

  const handleCopy = (text: string, label: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    toast({
      title: `${label} Copied`,
      description: `${text} is now on your clipboard.`,
    });
    trackGAEvent("copy_company_info", "company_hub", label);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleTailorForCompany = (comp: TargetCompanyData) => {
    trackGAEvent("tailor_for_company", "company_hub", comp.name);
    if (onSelectCompanyForCoverLetter) {
      onSelectCompanyForCoverLetter(comp.id);
    } else {
      // Dispatch switch-resume-view to cover letter
      window.dispatchEvent(
        new CustomEvent("switch-resume-view", {
          detail: { view: "cover-letter" },
        })
      );
      // Dispatch custom tailor event
      setTimeout(() => {
        window.dispatchEvent(
          new CustomEvent("tailor-cover-letter-company", {
            detail: { companyId: comp.id, role: comp.targetRole },
          })
        );
      }, 100);
    }
    toast({
      title: `Tailoring For ${comp.name}`,
      description: "Switched to Cover Letter & CV Studio with company parameters loaded.",
    });
  };

  return (
    <section id="company-info" className="space-y-8 relative">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-zinc-800/80 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-b border-zinc-800/80 pb-6 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
                <Landmark size={13} className="text-emerald-400" />
                Company Information &amp; Corporate Intelligence Dossier
              </span>
              <span className="text-zinc-600">&bull;</span>
              <span className="text-cyan-400 text-xs font-mono font-semibold">
                ISO 9001:2015 Verified Tenure
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-outfit text-zinc-100 tracking-tight">
              Corporate Records &amp; Employer Intelligence
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mt-1.5 leading-relaxed">
              Explore authentic employment records from Professional Computer System (P) Ltd. (PCS Capital) and review customized alignment profiles across 14 enterprise target tech firms.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full lg:w-auto">
            <Button
              size="sm"
              onClick={() => {
                handleCopy(
                  `CANDIDATE TENURE VERIFICATION:\nCandidate: Shivam Singh\nEmployer: Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015)\nTenure: September 2022 – September 2026 (4 Years Continuous Full-Time)\nExperience Ref: PCS/EXP/2026/012 & HR:2083/84-04\nHandover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001\nSignatories: Mahesh Manandhar (COO) & Dilip K. Raut (Team Lead & Senior Architect)\nContact: info@pcs.com.np | +977-1-5260111`,
                  "Verification Record",
                  "full-pcs-record"
                );
              }}
              className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs h-9 px-3.5 rounded-xl shadow-md shadow-emerald-500/20 active:scale-95"
            >
              {copiedKey === "full-pcs-record" ? (
                <>
                  <Check size={13} className="mr-1.5" /> Record Copied!
                </>
              ) : (
                <>
                  <Copy size={13} className="mr-1.5" /> Copy Official Verification
                </>
              )}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent("switch-resume-view", {
                    detail: { view: "cover-letter" },
                  })
                );
              }}
              className="border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs h-9 px-3.5 rounded-xl"
            >
              <Sparkles size={13} className="mr-1.5 text-cyan-400" />
              Open Cover Letter Studio
            </Button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-zinc-900/80 border border-zinc-800 rounded-2xl w-fit">
          <button
            onClick={() => setActiveTab("verified-pcs")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "verified-pcs"
                ? "bg-emerald-500 text-zinc-950 font-bold shadow-md shadow-emerald-500/20"
                : "text-zinc-300 hover:text-white"
            }`}
          >
            <ShieldCheck size={14} />
            <span>Verified Employer: PCS Capital (ISO 9001:2015)</span>
          </button>

          <button
            onClick={() => setActiveTab("target-employers")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "target-employers"
                ? "bg-cyan-500 text-zinc-950 font-bold shadow-md shadow-cyan-500/20"
                : "text-zinc-300 hover:text-white"
            }`}
          >
            <Building2 size={14} />
            <span>Target Employers &amp; Hiring Intelligence (14 Firms)</span>
          </button>

          <button
            onClick={() => setActiveTab("credentials-audit")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "credentials-audit"
                ? "bg-purple-500 text-white font-bold shadow-md shadow-purple-500/20"
                : "text-zinc-300 hover:text-white"
            }`}
          >
            <Award size={14} />
            <span>Certificates &amp; Handover Protocols</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Verified Employer Details (PCS Capital) */}
      {activeTab === "verified-pcs" && (
        <div className="space-y-6">
          {/* Company Identity Overview */}
          <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950/90 border border-zinc-800/80 shadow-2xl relative space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-500/30 text-xs px-2.5 py-0.5 font-mono">
                    Official Employer of Record
                  </Badge>
                  <span className="text-zinc-500 text-xs font-mono">
                    Continuous Full-Time: 2022 – 2026
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold font-outfit text-white">
                  {VERIFIED_EMPLOYER_PCS.companyName}
                </h3>
                <p className="text-xs text-emerald-400 font-medium">
                  {VERIFIED_EMPLOYER_PCS.tagline}
                </p>

                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800/80">
                  {VERIFIED_EMPLOYER_PCS.overview}
                </p>

                {/* Key Quick Corporate Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  <div className="p-3 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 text-center">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider block font-semibold">
                      Established
                    </span>
                    <span className="text-base font-bold text-white font-mono">
                      {VERIFIED_EMPLOYER_PCS.establishedYear} (38+ Yrs)
                    </span>
                  </div>

                  <div className="p-3 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 text-center">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider block font-semibold">
                      Accreditation
                    </span>
                    <span className="text-xs font-bold text-emerald-400 font-mono">
                      ISO 9001:2015
                    </span>
                  </div>

                  <div className="p-3 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 text-center">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider block font-semibold">
                      Shivam&apos;s Tenure
                    </span>
                    <span className="text-base font-bold text-cyan-400 font-mono">
                      4 Years Full-Time
                    </span>
                  </div>

                  <div className="p-3 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 text-center">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider block font-semibold">
                      Notice Period
                    </span>
                    <span className="text-base font-bold text-emerald-300 font-mono">
                      0-Day Immediate
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Contact & Verification Details */}
              <div className="lg:col-span-4 p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-3.5 text-xs">
                <span className="text-xs uppercase font-bold text-zinc-400 tracking-wider block border-b border-zinc-800 pb-2">
                  Corporate Verification Details
                </span>

                <div className="space-y-2.5 text-zinc-300">
                  <div className="flex items-start gap-2.5">
                    <MapPin size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] text-zinc-500 block">Registered Headquarters</span>
                      <span>{VERIFIED_EMPLOYER_PCS.headquarters}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Mail size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] text-zinc-500 block">Corporate Inquiries</span>
                      <a href={`mailto:${VERIFIED_EMPLOYER_PCS.contactEmail}`} className="hover:underline font-mono">
                        {VERIFIED_EMPLOYER_PCS.contactEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Phone size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] text-zinc-500 block">Verification Phone</span>
                      <span className="font-mono">{VERIFIED_EMPLOYER_PCS.verificationPhone}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Globe size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] text-zinc-500 block">Official Website</span>
                      <a
                        href={VERIFIED_EMPLOYER_PCS.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan-400 hover:underline flex items-center gap-1 font-mono"
                      >
                        {VERIFIED_EMPLOYER_PCS.website}
                        <ExternalLink size={10} />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-800">
                  <button
                    onClick={() => {
                      handleCopy(
                        `${VERIFIED_EMPLOYER_PCS.companyName}\n${VERIFIED_EMPLOYER_PCS.headquarters}\n${VERIFIED_EMPLOYER_PCS.website}\nExperience Ref: HR:2083/84-04`,
                        "PCS Details",
                        "pcs-address"
                      );
                    }}
                    className="w-full py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    {copiedKey === "pcs-address" ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                    <span>{copiedKey === "pcs-address" ? "Copied" : "Copy Company Info"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Capital Market Platforms Engineered by Shivam at PCS */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold font-outfit text-white flex items-center gap-2">
                  <Cpu size={18} className="text-emerald-400" />
                  <span>Flagship Platforms Engineered at PCS Capital</span>
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Core mission-critical software products architected and maintained during the 4-year tenure.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {VERIFIED_EMPLOYER_PCS.keyProducts.map((prod, idx) => (
                <div
                  key={idx}
                  className="p-5 sm:p-6 rounded-3xl bg-zinc-950/80 border border-zinc-800/80 space-y-3.5 shadow-lg relative overflow-hidden"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-base font-bold text-white font-outfit">{prod.name}</h4>
                      <p className="text-xs text-zinc-400 mt-0.5 leading-relaxed">
                        {prod.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-xs space-y-1">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">
                      Shivam&apos;s Engineering Impact:
                    </span>
                    <p className="text-zinc-300 leading-relaxed text-[11px]">
                      {prod.shivamImpact}
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold block mb-1.5">
                      Core Technologies Deployed:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {prod.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 text-[10px] font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Target Employers Intelligence (14 Firms) */}
      {activeTab === "target-employers" && (
        <div className="space-y-6">
          {/* Filter & Search Bar */}
          <div className="p-4 sm:p-5 rounded-2xl bg-zinc-950 border border-zinc-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "all", label: "All Companies (14)" },
                { id: "fintech", label: "FinTech & Banking (4)" },
                { id: "enterprise", label: "Enterprise (5)" },
                { id: "global", label: "Global Remote (3)" },
                { id: "integration", label: "Integration (2)" },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    categoryFilter === cat.id
                      ? "bg-cyan-500 text-zinc-950 font-bold shadow-md shadow-cyan-500/20"
                      : "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500 pointer-events-none" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search firm, tech, or location..."
                className="pl-9 bg-zinc-900 border-zinc-800 text-xs h-9 text-white rounded-xl"
              />
            </div>
          </div>

          {/* Target Company Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCompanies.map((comp) => (
              <div
                key={comp.id}
                className="p-5 rounded-3xl bg-zinc-950/90 border border-zinc-800/80 flex flex-col justify-between space-y-4 hover:border-cyan-500/40 transition-all group shadow-lg"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-lg font-bold text-white font-outfit group-hover:text-cyan-300 transition-colors">
                        {comp.name}
                      </h4>
                      <p className="text-xs text-cyan-400 font-medium">{comp.domain}</p>
                      <p className="text-[11px] text-zinc-500">{comp.location}</p>
                    </div>
                    <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-500/30 text-xs font-mono font-bold shrink-0">
                      {comp.matchScore}% Fit
                    </Badge>
                  </div>

                  <div className="p-3 rounded-2xl bg-zinc-900/60 border border-zinc-800/70 text-xs space-y-1">
                    <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block">
                      Target Role:
                    </span>
                    <p className="text-zinc-200 font-semibold">{comp.targetRole}</p>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed line-clamp-3">
                    {comp.whyMatch}
                  </p>

                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold block mb-1">
                      Matched Tech Stack:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {comp.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 text-[10px]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {comp.howICanBeUseful && comp.howICanBeUseful.length > 0 && (
                    <div className="p-3 rounded-2xl bg-zinc-900/50 border border-amber-500/20 text-xs space-y-1.5">
                      <div className="flex items-center gap-1.5">
                        <Sparkles size={11} className="text-amber-400" />
                        <span className="text-[10px] text-amber-300 font-bold uppercase tracking-wider block">
                          How Shivam Will Be Useful:
                        </span>
                      </div>
                      <ul className="space-y-1">
                        {comp.howICanBeUseful.map((point, pIdx) => (
                          <li key={pIdx} className="text-[11px] text-zinc-300 flex items-start gap-1.5 leading-snug">
                            <span className="text-emerald-400 text-xs shrink-0 mt-0.5">✓</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-zinc-800 space-y-2">
                  <Button
                    size="sm"
                    onClick={() => handleTailorForCompany(comp)}
                    className="w-full bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-8 rounded-xl shadow-md flex items-center justify-center gap-1.5"
                  >
                    <Sparkles size={12} />
                    <span>Generate Tailored CV &amp; Cover Letter</span>
                  </Button>

                  <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-1">
                    <a
                      href={comp.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-cyan-400 flex items-center gap-1 font-mono"
                    >
                      <Globe size={11} /> Website
                    </a>
                    {comp.careerEmail && (
                      <a
                        href={`mailto:${comp.careerEmail}`}
                        className="hover:text-emerald-400 flex items-center gap-1 font-mono"
                      >
                        <Mail size={11} /> {comp.careerEmail}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Official Certificates & Handover Audit */}
      {activeTab === "credentials-audit" && (
        <div className="space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-zinc-800/80 shadow-2xl space-y-6">
            <div className="border-b border-zinc-800 pb-4">
              <h3 className="text-xl sm:text-2xl font-bold font-outfit text-white">
                Official Experience Certificates &amp; Handover Protocols
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                Formal legal and engineering documents verifying Shivam Singh&apos;s tenure, exit clearance, and architectural deliverables.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {VERIFIED_EMPLOYER_PCS.credentials.map((cred, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-white font-outfit">{cred.type}</h4>
                      <p className="text-xs text-cyan-400 font-mono mt-0.5">{cred.reference}</p>
                    </div>
                    <Badge variant="outline" className="border-emerald-500/40 text-emerald-300 text-[10px]">
                      {cred.issueDate}
                    </Badge>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed">{cred.details}</p>

                  <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-[11px] text-zinc-400 flex items-center justify-between">
                    <span>Signatory: <strong className="text-white">{cred.signatory}</strong> ({cred.designation})</span>
                    <button
                      onClick={() => handleCopy(cred.reference, cred.type, `cred-${idx}`)}
                      className="text-cyan-400 hover:underline flex items-center gap-1 font-mono"
                    >
                      {copiedKey === `cred-${idx}` ? <Check size={11} /> : <Copy size={11} />}
                      <span>{copiedKey === `cred-${idx}` ? "Copied" : "Copy Ref"}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Handover Milestones Table */}
            <div className="pt-4 border-t border-zinc-800 space-y-3">
              <h4 className="text-sm font-bold text-zinc-200 uppercase tracking-wider flex items-center gap-2">
                <FileCheck size={15} className="text-emerald-400" />
                <span>Formal Engineering Handover Milestones</span>
              </h4>

              <div className="space-y-3">
                {VERIFIED_EMPLOYER_PCS.handoverMilestones.map((milestone, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-white">{milestone.title}</span>
                        <span className="font-mono text-cyan-400 text-[11px]">({milestone.ref})</span>
                      </div>
                      <ul className="list-disc list-inside space-y-0.5 text-zinc-400 text-[11px]">
                        {milestone.deliverables.map((item, dIdx) => (
                          <li key={dIdx}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="shrink-0 text-right">
                      <span className="text-[10px] text-emerald-400 font-mono bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20">
                        100% Verified
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
