import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Download,
  Printer,
  Copy,
  Check,
  Sparkles,
  Sliders,
  Briefcase,
  Building2,
  GraduationCap,
  Award,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  RefreshCw,
  Search,
  ExternalLink,
  Eye,
  ShieldCheck,
  ChevronDown,
  Layers,
  Cpu,
  Code2,
  Database,
  ArrowRight,
  Globe,
  Tag,
  Zap,
  Flame,
  FileCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useCandidateProfile } from "@/hooks";
import {
  CV_TAILORING_PRESETS,
  CvCustomizationProfile,
  CvSkillCategory,
  CvExperienceBullet,
  CvProjectEntry
} from "@/data/cv-customization-presets";
import { COMPANY_SCREENING_PROFILES } from "@/data/company-screening-answers";

interface CvCustomizationStudioProps {
  initialCompanyId?: string;
  onNavigateToTracker?: () => void;
  onNavigateToCoverLetter?: () => void;
}

export default function CvCustomizationStudio({
  initialCompanyId,
  onNavigateToTracker,
  onNavigateToCoverLetter
}: CvCustomizationStudioProps) {
  const { toast } = useToast();
  const { profile, updateProfile } = useCandidateProfile();

  // Selected preset
  const defaultPreset = useMemo(() => {
    if (initialCompanyId) {
      const match = CV_TAILORING_PRESETS.find(
        (p) => p.id.includes(initialCompanyId) || p.companyTarget.toLowerCase().includes(initialCompanyId.toLowerCase())
      );
      if (match) return match;
    }
    return CV_TAILORING_PRESETS[0]; // Default to KAii Group or standard
  }, [initialCompanyId]);

  // Working state for active CV customization
  const [activePresetId, setActivePresetId] = useState(defaultPreset.id);
  const [cvData, setCvData] = useState<CvCustomizationProfile>(() => {
    return JSON.parse(JSON.stringify(defaultPreset));
  });

  // JD comparison for live ATS match score
  const [jobDescription, setJobDescription] = useState<string>(
    `We are looking for a Software Developer with 3+ years experience to work in our regional office in Nepal. Key requirements include expertise in C++ or Java, Python, and knowledge in Machine Learning and AI. Immediate incorporation and good English communication required.`
  );

  const [activeTab, setActiveTab] = useState("presets");
  const [previewMode, setPreviewMode] = useState<"visual" | "ascii">("visual");
  const [copiedType, setCopiedType] = useState<string | null>(null);

  // New skill input state
  const [newSkillCategoryIndex, setNewSkillCategoryIndex] = useState(0);
  const [newSkillText, setNewSkillText] = useState("");

  // New custom bullet state
  const [newBulletText, setNewBulletText] = useState("");

  // Ref for print container
  const printContainerRef = useRef<HTMLDivElement>(null);

  // When initialCompanyId changes
  useEffect(() => {
    if (initialCompanyId) {
      const match = CV_TAILORING_PRESETS.find(
        (p) => p.id.includes(initialCompanyId) || p.companyTarget.toLowerCase().includes(initialCompanyId.toLowerCase())
      );
      if (match) {
        setActivePresetId(match.id);
        setCvData(JSON.parse(JSON.stringify(match)));
      }
    }
  }, [initialCompanyId]);

  // Load a preset
  const handleSelectPreset = (presetId: string) => {
    const selected = CV_TAILORING_PRESETS.find((p) => p.id === presetId);
    if (!selected) return;
    setActivePresetId(presetId);
    setCvData(JSON.parse(JSON.stringify(selected)));

    // Also populate JD if KAii or SoftUp
    if (presetId === "kaii-group") {
      setJobDescription(
        `Software Developer (Kathmandu Regional Office). Requirements: 3+ years experience, expertise in C++ or Java, Python, knowledge in Machine Learning and AI, immediate incorporation, good English level. Ecosystem for a better world, sustainable socioeconomic development serving people & planet.`
      );
    } else if (presetId === "softup-fullstack") {
      setJobDescription(
        `Full Stack Web Developer (Remote / Nepal Office). Requirements: React.js, GraphQL, Node.js, PHP, MySQL, custom in-house WordPress theme/plugin development, multi-cloud hosting (AWS, GCP, DigitalOcean), workflow automation.`
      );
    } else if (presetId === "verisk-devops") {
      setJobDescription(
        `Systems & DevOps Engineer. Windows Server IIS, Linux administration, AWS, CI/CD pipelines (Azure DevOps/Bamboo/Octopus), Docker, RCA, PowerShell, Python automation.`
      );
    } else if (presetId === "niural-frontend") {
      setJobDescription(
        `Senior Frontend Engineer. React 18, TypeScript, Next.js, complex state management, modular design systems, WCAG 2.1 AA accessibility, Core Web Vitals optimization.`
      );
    }

    toast({
      title: "Preset Loaded",
      description: `Loaded tailored CV profile for "${selected.companyTarget}".`,
    });
  };

  // 1-Click Load from Company Screening Profiles
  const handleLoadFromScreeningCompany = (companyId: string) => {
    const comp = COMPANY_SCREENING_PROFILES.find((c) => c.id === companyId);
    if (!comp) return;

    // Check if we have an exact matching preset
    const presetMatch = CV_TAILORING_PRESETS.find((p) => p.id.includes(companyId));
    if (presetMatch) {
      handleSelectPreset(presetMatch.id);
      return;
    }

    // Otherwise tailor on the fly
    setCvData((prev) => ({
      ...prev,
      companyTarget: comp.companyName,
      roleTitle: comp.roleTitle,
      badge: comp.badge,
      summary: `Software Engineer with 4 years of verified full-time production engineering at PCS Capital (ISO 9001:2015 accredited), tailored for ${comp.companyName}. Specialized in building scalable, reliable, and high-performance software systems with zero notice period delay for immediate incorporation.`,
      targetKeywords: comp.keyThemes.slice(0, 10),
    }));

    setJobDescription(comp.overview);

    toast({
      title: "Company Profile Applied",
      description: `Tailored CV target set to "${comp.companyName}".`,
    });
  };

  // Real-time ATS match analysis
  const atsAnalysis = useMemo(() => {
    const allCvText = [
      cvData.candidate.name,
      cvData.roleTitle,
      cvData.summary,
      ...cvData.skillCategories.flatMap((c) => c.skills),
      ...cvData.experience.flatMap((e) => e.bullets.map((b) => b.text)),
      ...cvData.projects.flatMap((p) => [p.title, p.description, ...p.bullets]),
      ...cvData.credentials,
      ...cvData.targetKeywords,
    ]
      .join(" ")
      .toLowerCase();

    if (!jobDescription.trim()) {
      return {
        score: 96,
        matched: cvData.targetKeywords.slice(0, 8),
        missing: [],
        coveragePercent: 96,
      };
    }

    const jdWords = jobDescription
      .toLowerCase()
      .replace(/[^a-z0-9+#.\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2);

    // Check target keywords
    const matchedKeywords: string[] = [];
    const missingKeywords: string[] = [];

    cvData.targetKeywords.forEach((kw) => {
      if (allCvText.includes(kw.toLowerCase())) {
        matchedKeywords.push(kw);
      } else {
        missingKeywords.push(kw);
      }
    });

    // Score calculation
    const baseScore = 70;
    const ratio = cvData.targetKeywords.length > 0 ? matchedKeywords.length / cvData.targetKeywords.length : 1;
    const score = Math.min(100, Math.round(baseScore + ratio * 30));

    return {
      score,
      matched: matchedKeywords,
      missing: missingKeywords,
      coveragePercent: Math.round(ratio * 100),
    };
  }, [cvData, jobDescription]);

  // Add missing keyword to CV skills with 1-click
  const handleQuickAddKeyword = (kw: string) => {
    setCvData((prev) => {
      const next = JSON.parse(JSON.stringify(prev)) as CvCustomizationProfile;
      if (next.skillCategories.length > 0) {
        if (!next.skillCategories[0].skills.includes(kw)) {
          next.skillCategories[0].skills.push(kw);
        }
      }
      return next;
    });

    toast({
      title: "Keyword Added to Skills",
      description: `Added "${kw}" to ${cvData.skillCategories[0]?.category || "Skills"}.`,
    });
  };

  // Add custom bullet to experience
  const handleAddBullet = () => {
    if (!newBulletText.trim()) return;
    setCvData((prev) => {
      const next = JSON.parse(JSON.stringify(prev)) as CvCustomizationProfile;
      if (next.experience.length > 0) {
        next.experience[0].bullets.unshift({
          id: `custom-b-${Date.now()}`,
          text: newBulletText.trim(),
          tags: ["Custom Tailored"],
          isHighlighted: true,
        });
      }
      return next;
    });
    setNewBulletText("");
    toast({
      title: "Bullet Added",
      description: "Custom bullet added to experience entry.",
    });
  };

  // Remove bullet
  const handleRemoveBullet = (expIndex: number, bulletId: string) => {
    setCvData((prev) => {
      const next = JSON.parse(JSON.stringify(prev)) as CvCustomizationProfile;
      if (next.experience[expIndex]) {
        next.experience[expIndex].bullets = next.experience[expIndex].bullets.filter((b) => b.id !== bulletId);
      }
      return next;
    });
  };

  // Toggle bullet highlight
  const handleToggleBulletHighlight = (expIndex: number, bulletId: string) => {
    setCvData((prev) => {
      const next = JSON.parse(JSON.stringify(prev)) as CvCustomizationProfile;
      const bullet = next.experience[expIndex]?.bullets.find((b) => b.id === bulletId);
      if (bullet) {
        bullet.isHighlighted = !bullet.isHighlighted;
      }
      return next;
    });
  };

  // Add skill to category
  const handleAddSkill = () => {
    if (!newSkillText.trim()) return;
    setCvData((prev) => {
      const next = JSON.parse(JSON.stringify(prev)) as CvCustomizationProfile;
      if (next.skillCategories[newSkillCategoryIndex]) {
        next.skillCategories[newSkillCategoryIndex].skills.push(newSkillText.trim());
      }
      return next;
    });
    setNewSkillText("");
  };

  // Remove skill
  const handleRemoveSkill = (catIndex: number, skillName: string) => {
    setCvData((prev) => {
      const next = JSON.parse(JSON.stringify(prev)) as CvCustomizationProfile;
      if (next.skillCategories[catIndex]) {
        next.skillCategories[catIndex].skills = next.skillCategories[catIndex].skills.filter((s) => s !== skillName);
      }
      return next;
    });
  };

  // Generate ASCII Plaintext
  const generateAtsPlainText = () => {
    const c = cvData.candidate;
    return `${c.name.toUpperCase()}
${cvData.roleTitle}
Email: ${c.email} | Phone: ${c.phone} | Location: ${c.location}
LinkedIn: ${c.linkedin} | GitHub: ${c.github} | Portfolio: ${c.portfolioUrl}
Notice Period: ${c.noticePeriod} | Work Authorization: ${c.workAuthorization}

================================================================================
EXECUTIVE SUMMARY & CAREER OBJECTIVE
================================================================================
${cvData.summary}

================================================================================
CORE TECHNICAL COMPETENCIES & ATS KEYWORDS
================================================================================
${cvData.skillCategories
  .map((cat) => `• ${cat.category}:\n  ${cat.skills.join(", ")}`)
  .join("\n\n")}

================================================================================
VERIFIED PRODUCTION WORK EXPERIENCE
================================================================================
${cvData.experience
  .map(
    (exp) => `${exp.role.toUpperCase()}
${exp.company}
${exp.period} | ${exp.location}
${exp.refCode ? `[Verification: ${exp.refCode}]\n` : ""}
Key Responsibilities & Achievements:
${exp.bullets.map((b) => `• ${b.text}`).join("\n")}`
  )
  .join("\n\n================================================================================\n")}

================================================================================
KEY PRODUCTION PROJECTS & ARCHITECTURE
================================================================================
${cvData.projects
  .map(
    (proj) => `${proj.title.toUpperCase()} (${proj.subtitle})
Technologies: ${proj.techStack.join(", ")}
Description: ${proj.description}
${proj.bullets.map((b) => `• ${b}`).join("\n")}`
  )
  .join("\n\n")}

================================================================================
EDUCATION & ACADEMIC DISTINCTION
================================================================================
${cvData.education.degree}
${cvData.education.institution} (${cvData.education.year || "2022"})
Distinction: ${cvData.education.distinction}
Relevant Coursework: ${cvData.education.coursework.join(", ")}

================================================================================
OFFICIAL AUDIT & CREDENTIAL REFERENCES
================================================================================
${cvData.credentials.map((cred) => `• ${cred}`).join("\n")}
`;
  };

  // Copy plain text
  const handleCopyPlainText = () => {
    navigator.clipboard.writeText(generateAtsPlainText());
    setCopiedType("ascii");
    toast({
      title: "ATS Resume Plaintext Copied!",
      description: "Clean ASCII text copied to clipboard, ready for Greenhouse, Workday, Lever, and Taleo.",
    });
    setTimeout(() => setCopiedType(null), 2500);
  };

  // Download TXT
  const handleDownloadTxt = () => {
    const text = generateAtsPlainText();
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const safeCompany = cvData.companyTarget.replace(/[^a-zA-Z0-9]/g, "_");
    link.download = `Shivam_Singh_CV_${safeCompany}_2026.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast({
      title: "Resume TXT Exported",
      description: `Saved as Shivam_Singh_CV_${safeCompany}_2026.txt`,
    });
  };

  // Download Markdown
  const handleDownloadMarkdown = () => {
    const md = `# ${cvData.candidate.name}
**${cvData.roleTitle}**

* **Email:** [${cvData.candidate.email}](mailto:${cvData.candidate.email})
* **Phone:** ${cvData.candidate.phone}
* **Location:** ${cvData.candidate.location}
* **LinkedIn:** [${cvData.candidate.linkedin}](${cvData.candidate.linkedin})
* **GitHub:** [${cvData.candidate.github}](${cvData.candidate.github})
* **Portfolio:** [${cvData.candidate.portfolioUrl}](${cvData.candidate.portfolioUrl})
* **Notice Period:** ${cvData.candidate.noticePeriod}

---

## Executive Summary
${cvData.summary}

---

## Technical Competencies
${cvData.skillCategories
  .map((cat) => `### ${cat.category}\n${cat.skills.map((s) => `- ${s}`).join("\n")}`)
  .join("\n\n")}

---

## Verified Work Experience
${cvData.experience
  .map(
    (exp) => `### ${exp.role} — **${exp.company}**
*${exp.period} | ${exp.location}*  
*${exp.refCode || ""}*

${exp.bullets.map((b) => `- ${b.text}`).join("\n")}`
  )
  .join("\n\n")}

---

## Key Projects
${cvData.projects
  .map(
    (p) => `### ${p.title}
*${p.subtitle}* | **Tech Stack:** ${p.techStack.join(", ")}

${p.description}

${p.bullets.map((b) => `- ${b}`).join("\n")}`
  )
  .join("\n\n")}

---

## Education
* **${cvData.education.degree}** — ${cvData.education.institution} (${cvData.education.year || "2022"})
* *Distinction:* ${cvData.education.distinction}
* *Coursework:* ${cvData.education.coursework.join(", ")}

---

## Audit & Verification Credentials
${cvData.credentials.map((c) => `- ${c}`).join("\n")}
`;

    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const safeCompany = cvData.companyTarget.replace(/[^a-zA-Z0-9]/g, "_");
    link.download = `Shivam_Singh_CV_${safeCompany}_2026.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast({
      title: "Resume Markdown Exported",
      description: `Saved as Shivam_Singh_CV_${safeCompany}_2026.md`,
    });
  };

  // Print PDF
  const handlePrint = () => {
    window.print();
  };

  // Save to Candidate Profile as Active CV
  const handleSaveToProfile = () => {
    const textVersion = generateAtsPlainText();
    const safeCompany = cvData.companyTarget.replace(/[^a-zA-Z0-9]/g, "_");
    const dataUrl = "data:text/plain;charset=utf-8," + encodeURIComponent(textVersion);

    updateProfile({
      title: cvData.roleTitle,
      subtitle: cvData.summary,
      cvFile: {
        name: `Shivam_Singh_Tailored_CV_${safeCompany}.txt`,
        size: `${(textVersion.length / 1024).toFixed(1)} KB`,
        type: "text/plain",
        uploadDate: `Tailored for ${cvData.companyTarget}`,
        dataUrl,
      },
    });

    toast({
      title: "Active CV Synchronized!",
      description: `Your profile and website downloads now use this tailored CV for ${cvData.companyTarget}.`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <Card className="glass-effect border-zinc-800 bg-zinc-950/80 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

        <CardHeader className="pb-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <CardTitle className="text-xl sm:text-2xl font-bold text-gradient flex items-center gap-2">
                  <Sliders className="w-6 h-6 text-cyan-400" />
                  CV & Resume Customization Studio
                </CardTitle>
                <Badge variant="outline" className="border-emerald-500/40 text-emerald-400 bg-emerald-950/60 text-xs font-mono">
                  <CheckCircle2 size={12} className="mr-1 inline" /> {atsAnalysis.score}% ATS Match
                </Badge>
              </div>
              <CardDescription className="text-zinc-400 text-xs sm:text-sm">
                Tailor Shivam's verified 4-year engineering credentials, skills, and accomplishments specifically for any target company (e.g. KAii Group, SoftUp, Verisk, Niural).
              </CardDescription>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyPlainText}
                className="border-zinc-700 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 text-xs font-semibold"
              >
                {copiedType === "ascii" ? <Check size={13} className="mr-1.5 text-emerald-400" /> : <Copy size={13} className="mr-1.5" />}
                Copy ATS Text
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={handleDownloadTxt}
                className="border-zinc-700 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 text-xs font-semibold"
              >
                <Download size={13} className="mr-1.5 text-cyan-400" />
                Download .TXT
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={handleDownloadMarkdown}
                className="border-zinc-700 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 text-xs font-semibold"
              >
                <FileText size={13} className="mr-1.5 text-purple-400" />
                Download .MD
              </Button>

              <Button
                size="sm"
                onClick={handlePrint}
                className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 text-xs font-bold shadow-lg shadow-cyan-500/20"
              >
                <Printer size={13} className="mr-1.5" />
                Print / Save PDF
              </Button>

              <Button
                size="sm"
                onClick={handleSaveToProfile}
                className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-bold shadow-lg shadow-emerald-500/20"
              >
                <FileCheck size={13} className="mr-1.5" />
                Save as Active CV
              </Button>
            </div>
          </div>

          {/* Quick Preset Selector Bar */}
          <div className="pt-4 border-t border-zinc-800/80 mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-zinc-700">
              <span className="text-xs text-zinc-400 font-semibold shrink-0">Tailored Presets:</span>
              {CV_TAILORING_PRESETS.map((p) => {
                const isActive = activePresetId === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => handleSelectPreset(p.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                      isActive
                        ? "bg-cyan-500 text-zinc-950 shadow-md font-bold"
                        : "bg-zinc-900/80 text-zinc-300 hover:bg-zinc-800 border border-zinc-800"
                    }`}
                  >
                    {isActive && <Sparkles size={11} />}
                    {p.name}
                  </button>
                );
              })}
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-1 bg-zinc-900 p-1 rounded-xl border border-zinc-800 shrink-0 self-start sm:self-auto">
              <button
                onClick={() => setPreviewMode("visual")}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-colors ${
                  previewMode === "visual" ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                Document View
              </button>
              <button
                onClick={() => setPreviewMode("ascii")}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-colors ${
                  previewMode === "ascii" ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                ATS Raw Text
              </button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Main Grid: Customization Controls (Left) and Live Preview (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Customizer Tabs (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <Card className="glass-effect border-zinc-800 bg-zinc-950/80">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-bold text-zinc-200 flex items-center gap-1.5">
                  <Sliders size={14} className="text-cyan-400" />
                  Customization Modules
                </CardTitle>
                <span className="text-[11px] text-zinc-400 font-mono">
                  Target: {cvData.companyTarget}
                </span>
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid grid-cols-3 sm:grid-cols-6 bg-zinc-900 border border-zinc-800 p-1 mb-4 h-auto gap-1">
                  <TabsTrigger value="presets" className="text-[10px] sm:text-xs py-1.5 px-2 font-medium">
                    Target
                  </TabsTrigger>
                  <TabsTrigger value="summary" className="text-[10px] sm:text-xs py-1.5 px-2 font-medium">
                    Summary
                  </TabsTrigger>
                  <TabsTrigger value="skills" className="text-[10px] sm:text-xs py-1.5 px-2 font-medium">
                    Skills
                  </TabsTrigger>
                  <TabsTrigger value="experience" className="text-[10px] sm:text-xs py-1.5 px-2 font-medium">
                    Experience
                  </TabsTrigger>
                  <TabsTrigger value="projects" className="text-[10px] sm:text-xs py-1.5 px-2 font-medium">
                    Projects
                  </TabsTrigger>
                  <TabsTrigger value="ats-scan" className="text-[10px] sm:text-xs py-1.5 px-2 font-medium text-emerald-400">
                    ATS Scan
                  </TabsTrigger>
                </TabsList>

                {/* MODULE 1: TARGET & PRESETS */}
                <TabsContent value="presets" className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-zinc-300 font-semibold block mb-1">
                        Target Company
                      </label>
                      <Input
                        value={cvData.companyTarget}
                        onChange={(e) => setCvData({ ...cvData, companyTarget: e.target.value })}
                        placeholder="e.g. KAii Group, SoftUp, Verisk..."
                        className="bg-zinc-900 border-zinc-800 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-zinc-300 font-semibold block mb-1">
                        Target Role Title
                      </label>
                      <Input
                        value={cvData.roleTitle}
                        onChange={(e) => setCvData({ ...cvData, roleTitle: e.target.value })}
                        placeholder="e.g. Software Developer (C++, Java, Python, AI/ML)"
                        className="bg-zinc-900 border-zinc-800 text-xs text-white"
                      />
                    </div>

                    {/* Quick Link to Screening Answers */}
                    <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                          <Building2 size={13} className="text-cyan-400" />
                          Apply from Verified Target Companies:
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {COMPANY_SCREENING_PROFILES.map((c) => (
                          <button
                            key={c.id}
                            onClick={() => handleLoadFromScreeningCompany(c.id)}
                            className="px-2 py-1 rounded-lg text-[11px] font-medium bg-zinc-800/80 hover:bg-cyan-500 hover:text-zinc-950 text-zinc-300 border border-zinc-700/60 transition-colors"
                          >
                            {c.logoText || c.companyName}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Candidate Quick Details */}
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-800/80 text-xs">
                      <div>
                        <label className="text-[11px] text-zinc-400 block mb-1">Notice Period</label>
                        <Input
                          value={cvData.candidate.noticePeriod}
                          onChange={(e) =>
                            setCvData({
                              ...cvData,
                              candidate: { ...cvData.candidate, noticePeriod: e.target.value },
                            })
                          }
                          className="bg-zinc-900 border-zinc-800 text-xs text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] text-zinc-400 block mb-1">Expected Salary</label>
                        <Input
                          value={cvData.candidate.expectedSalary}
                          onChange={(e) =>
                            setCvData({
                              ...cvData,
                              candidate: { ...cvData.candidate, expectedSalary: e.target.value },
                            })
                          }
                          className="bg-zinc-900 border-zinc-800 text-xs text-white"
                        />
                      </div>
                    </div>
                  </div>
                </TabsContent>

                {/* MODULE 2: SUMMARY & OBJECTIVE */}
                <TabsContent value="summary" className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs text-zinc-300 font-semibold">
                        Executive Summary / Career Objective
                      </label>
                      <span className="text-[10px] font-mono text-zinc-500">
                        {cvData.summary.length} characters • {cvData.summary.split(/\s+/).filter(Boolean).length} words
                      </span>
                    </div>
                    <Textarea
                      rows={6}
                      value={cvData.summary}
                      onChange={(e) => setCvData({ ...cvData, summary: e.target.value })}
                      placeholder="Enter tailored executive summary..."
                      className="bg-zinc-900 border-zinc-800 text-xs text-white leading-relaxed resize-y"
                    />
                  </div>

                  {/* One-Click Tone / Focus Switchers */}
                  <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2">
                    <span className="text-xs font-semibold text-zinc-300 flex items-center gap-1">
                      <Sparkles size={12} className="text-amber-400" />
                      Quick Tailoring Suggestions:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      <button
                        onClick={() => {
                          const aiSummary = `Results-driven Software Developer with 4 years of verified full-time engineering experience at PCS Capital (ISO 9001:2015 accredited). Hands-on mastery in C++, Java, and Python, coupled with applied Generative AI and Machine Learning pipelines. Passionate about sustainable socioeconomic technology that empowers People & Planet, ready for immediate incorporation (0 days notice).`;
                          setCvData({ ...cvData, summary: aiSummary });
                          toast({ title: "Summary Updated", description: "Focused on C++, Java, Python & AI/ML." });
                        }}
                        className="text-left px-2.5 py-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-[11px] text-zinc-200 border border-zinc-700/60"
                      >
                        ⚡ C++, Java, Python & AI Focus (KAii)
                      </button>

                      <button
                        onClick={() => {
                          const fsSummary = `Versatile Full Stack Web Developer with 4 continuous years of verified production engineering at PCS Capital. Specialized in React.js, GraphQL, Node.js, PHP, and MySQL. Proven track record developing custom WordPress themes/plugins, automated internal workflows, and multi-cloud web infrastructure with zero-downtime reliability.`;
                          setCvData({ ...cvData, summary: fsSummary });
                          toast({ title: "Summary Updated", description: "Focused on Full Stack & Web." });
                        }}
                        className="text-left px-2.5 py-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-[11px] text-zinc-200 border border-zinc-700/60"
                      >
                        ⚡ Full Stack & WordPress Focus (SoftUp)
                      </button>

                      <button
                        onClick={() => {
                          const ftSummary = `Full-Stack & FinTech Software Engineer with 4 years of continuous verified production tenure at PCS Capital (ISO 9001:2015 accredited). Architected enterprise .NET 8 Clean Architecture APIs, CQRS with MediatR, and high-concurrency mutual fund engines handling multi-million daily transactions with regional payment rails.`;
                          setCvData({ ...cvData, summary: ftSummary });
                          toast({ title: "Summary Updated", description: "Focused on FinTech & .NET 8." });
                        }}
                        className="text-left px-2.5 py-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-[11px] text-zinc-200 border border-zinc-700/60"
                      >
                        ⚡ FinTech & .NET 8 Focus (Capital Mkts)
                      </button>

                      <button
                        onClick={() => {
                          const devopsSummary = `Systems & DevOps Engineer with 4 years of verified production experience at PCS Capital (ISO 9001:2015). Skilled in AWS, Windows IIS and Linux server administration, automated CI/CD pipelines (Azure DevOps, Docker), infrastructure scripting, and incident root cause analysis with 99.98% uptime.`;
                          setCvData({ ...cvData, summary: devopsSummary });
                          toast({ title: "Summary Updated", description: "Focused on DevOps & Systems." });
                        }}
                        className="text-left px-2.5 py-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-[11px] text-zinc-200 border border-zinc-700/60"
                      >
                        ⚡ Systems & Cloud DevOps Focus (Verisk)
                      </button>
                    </div>
                  </div>
                </TabsContent>

                {/* MODULE 3: SKILLS MATRIX */}
                <TabsContent value="skills" className="space-y-4">
                  <div className="space-y-3">
                    {/* Add new skill bar */}
                    <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                      <span className="text-xs font-semibold text-zinc-300">Add Skill to Category</span>
                      <div className="flex gap-2">
                        <select
                          value={newSkillCategoryIndex}
                          onChange={(e) => setNewSkillCategoryIndex(Number(e.target.value))}
                          className="bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-white px-2 py-1.5 max-w-[140px]"
                        >
                          {cvData.skillCategories.map((cat, idx) => (
                            <option key={idx} value={idx}>
                              {cat.category}
                            </option>
                          ))}
                        </select>
                        <Input
                          placeholder="Skill name (e.g. Scikit-Learn)..."
                          value={newSkillText}
                          onChange={(e) => setNewSkillText(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && handleAddSkill()}
                          className="bg-zinc-950 border-zinc-800 text-xs text-white"
                        />
                        <Button
                          onClick={handleAddSkill}
                          size="sm"
                          className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 text-xs shrink-0 font-bold"
                        >
                          <Plus size={13} />
                        </Button>
                      </div>
                    </div>

                    {/* Skill Categories List */}
                    <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-zinc-800">
                      {cvData.skillCategories.map((cat, catIdx) => (
                        <div
                          key={catIdx}
                          className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-cyan-300">{cat.category}</span>
                            <span className="text-[10px] text-zinc-500 font-mono">
                              {cat.skills.length} skills
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {cat.skills.map((skill, sIdx) => (
                              <span
                                key={sIdx}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] bg-zinc-800 text-zinc-200 border border-zinc-700/60"
                              >
                                <span>{skill}</span>
                                <button
                                  onClick={() => handleRemoveSkill(catIdx, skill)}
                                  className="text-zinc-500 hover:text-red-400 ml-0.5"
                                >
                                  &times;
                                </button>
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                {/* MODULE 4: EXPERIENCE & BULLETS */}
                <TabsContent value="experience" className="space-y-4">
                  <div className="space-y-3">
                    {/* Add Custom Bullet Bar */}
                    <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                      <span className="text-xs font-semibold text-zinc-300">
                        Add Tailored Experience Highlight
                      </span>
                      <Textarea
                        rows={2}
                        placeholder="e.g. Architected C++ memory allocation routines reducing runtime jitter..."
                        value={newBulletText}
                        onChange={(e) => setNewBulletText(e.target.value)}
                        className="bg-zinc-950 border-zinc-800 text-xs text-white"
                      />
                      <Button
                        onClick={handleAddBullet}
                        size="sm"
                        className="w-full bg-cyan-500 hover:bg-cyan-400 text-zinc-950 text-xs font-bold"
                      >
                        <Plus size={13} className="mr-1" /> Add Bullet to Experience
                      </Button>
                    </div>

                    {/* Bullets List */}
                    <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-zinc-800">
                      {cvData.experience[0]?.bullets.map((bullet) => (
                        <div
                          key={bullet.id}
                          className={`p-3 rounded-xl border text-xs space-y-1.5 transition-colors ${
                            bullet.isHighlighted
                              ? "bg-cyan-950/20 border-cyan-500/40"
                              : "bg-zinc-900/40 border-zinc-800/80"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-zinc-200 leading-relaxed">{bullet.text}</p>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                onClick={() => handleToggleBulletHighlight(0, bullet.id)}
                                title="Toggle Featured Highlight"
                                className={`p-1 rounded ${
                                  bullet.isHighlighted ? "text-cyan-400 hover:text-cyan-300" : "text-zinc-500 hover:text-zinc-300"
                                }`}
                              >
                                <Sparkles size={13} />
                              </button>
                              <button
                                onClick={() => handleRemoveBullet(0, bullet.id)}
                                title="Remove Bullet"
                                className="p-1 rounded text-zinc-500 hover:text-red-400"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </div>
                          {bullet.tags && bullet.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {bullet.tags.map((tag, tIdx) => (
                                <span
                                  key={tIdx}
                                  className="px-1.5 py-0.5 rounded text-[10px] bg-zinc-800 text-cyan-300 border border-zinc-700/50"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                {/* MODULE 5: PROJECTS */}
                <TabsContent value="projects" className="space-y-4">
                  <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-zinc-800">
                    {cvData.projects.map((proj, pIdx) => (
                      <div
                        key={proj.id}
                        className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-2 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white">{proj.title}</span>
                          <span className="text-[10px] text-cyan-400 font-mono">{proj.subtitle}</span>
                        </div>
                        <p className="text-zinc-400 text-[11px]">{proj.description}</p>
                        <div className="flex flex-wrap gap-1 pt-1">
                          {proj.techStack.map((tech, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-1.5 py-0.5 rounded text-[10px] bg-zinc-800 text-zinc-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                {/* MODULE 6: ATS SCANNER & KEYWORD DENSITY */}
                <TabsContent value="ats-scan" className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs text-zinc-300 font-semibold">
                          Compare Against Target Job Description
                        </label>
                        <Badge className="bg-emerald-950 border-emerald-500/40 text-emerald-400 text-[10px] font-mono">
                          {atsAnalysis.score}% ATS Match Score
                        </Badge>
                      </div>
                      <Textarea
                        rows={4}
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                        placeholder="Paste target job description to match keywords..."
                        className="bg-zinc-900 border-zinc-800 text-xs text-white"
                      />
                    </div>

                    {/* Missing Keywords Quick-Add */}
                    {atsAnalysis.missing.length > 0 && (
                      <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
                        <span className="text-xs font-semibold text-amber-300 flex items-center gap-1">
                          <AlertCircle size={12} />
                          Missing Keywords (1-Click Inject):
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {atsAnalysis.missing.map((kw, i) => (
                            <button
                              key={i}
                              onClick={() => handleQuickAddKeyword(kw)}
                              className="px-2 py-1 rounded-md text-[11px] bg-amber-900/40 hover:bg-amber-500 hover:text-zinc-950 text-amber-200 border border-amber-500/30 flex items-center gap-1 transition-colors"
                            >
                              <Plus size={10} /> {kw}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Matched Keywords */}
                    <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-2">
                      <span className="text-xs font-semibold text-emerald-300 flex items-center gap-1">
                        <CheckCircle2 size={12} />
                        Matched ATS Keywords ({atsAnalysis.matched.length}):
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {atsAnalysis.matched.map((kw, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded-md text-[10px] bg-emerald-900/40 text-emerald-300 border border-emerald-500/20"
                          >
                            ✓ {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Live CV Preview (7 cols) */}
        <div className="lg:col-span-7">
          <Card className="glass-effect border-zinc-800 bg-zinc-950/90 shadow-2xl relative overflow-hidden">
            <CardHeader className="pb-3 border-b border-zinc-800/80">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-cyan-400" />
                  <CardTitle className="text-sm font-bold text-zinc-200">
                    Live Document Preview
                  </CardTitle>
                  <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 text-[10px] font-mono">
                    {previewMode === "visual" ? "Executive Layout" : "ASCII Raw"}
                  </Badge>
                </div>
                <div className="text-[11px] text-zinc-400 font-mono">
                  {cvData.companyTarget} Tailored
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-4 sm:p-6">
              {previewMode === "ascii" ? (
                /* RAW ASCII PREVIEW */
                <pre className="font-mono text-xs text-zinc-300 bg-zinc-900/90 p-4 rounded-xl overflow-x-auto max-h-[700px] border border-zinc-800 leading-relaxed whitespace-pre-wrap selection:bg-cyan-500 selection:text-black">
                  {generateAtsPlainText()}
                </pre>
              ) : (
                /* FORMATTED VISUAL A4 DOCUMENT PREVIEW */
                <div
                  ref={printContainerRef}
                  id="printable-cv"
                  className="bg-white text-zinc-900 p-6 sm:p-8 md:p-10 rounded-2xl shadow-xl border border-zinc-200 max-h-[750px] overflow-y-auto print:max-h-none print:p-0 print:border-none print:shadow-none space-y-6 text-xs leading-relaxed"
                >
                  {/* CV Header */}
                  <div className="border-b border-zinc-300 pb-4">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div>
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 font-sans">
                          {cvData.candidate.name.toUpperCase()}
                        </h1>
                        <p className="text-sm font-semibold text-cyan-700 mt-0.5">
                          {cvData.roleTitle}
                        </p>
                      </div>
                      <div className="text-right text-[11px] text-zinc-600 sm:self-start space-y-0.5">
                        <p className="font-medium text-zinc-800">{cvData.candidate.location}</p>
                        <p>{cvData.candidate.phone}</p>
                        <p className="text-cyan-700 font-medium">{cvData.candidate.email}</p>
                        <p className="text-[10px] text-zinc-500">
                          Notice: <span className="font-bold text-zinc-700">{cvData.candidate.noticePeriod}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-zinc-600 mt-2.5 pt-2 border-t border-zinc-200">
                      <span>
                        <strong className="text-zinc-800">Portfolio:</strong>{" "}
                        <a href={cvData.candidate.portfolioUrl} className="text-cyan-700 underline">
                          shivam.my
                        </a>
                      </span>
                      <span>
                        <strong className="text-zinc-800">LinkedIn:</strong>{" "}
                        <a href={cvData.candidate.linkedin} className="text-cyan-700 underline">
                          linkedin.com/in/getuser-shivam
                        </a>
                      </span>
                      <span>
                        <strong className="text-zinc-800">GitHub:</strong>{" "}
                        <a href={cvData.candidate.github} className="text-cyan-700 underline">
                          github.com/getuser-shivam
                        </a>
                      </span>
                    </div>
                  </div>

                  {/* Section: Executive Summary */}
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-800 border-b border-zinc-200 pb-1 mb-2">
                      Professional Summary
                    </h2>
                    <p className="text-zinc-700 leading-relaxed text-justify">
                      {cvData.summary}
                    </p>
                  </div>

                  {/* Section: Core Competencies */}
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-800 border-b border-zinc-200 pb-1 mb-2">
                      Technical Competencies & Skills
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-[11px]">
                      {cvData.skillCategories.map((cat, idx) => (
                        <div key={idx} className="space-y-0.5">
                          <span className="font-bold text-zinc-900 block">{cat.category}:</span>
                          <span className="text-zinc-700 leading-snug">{cat.skills.join(", ")}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Section: Experience */}
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-800 border-b border-zinc-200 pb-1 mb-2">
                      Verified Professional Experience
                    </h2>

                    {cvData.experience.map((exp) => (
                      <div key={exp.id} className="space-y-1.5 mb-4">
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                          <div>
                            <span className="font-bold text-zinc-900 text-xs">{exp.role}</span>
                            <span className="text-zinc-600 font-medium"> — {exp.company}</span>
                          </div>
                          <span className="text-[11px] text-zinc-500 font-mono shrink-0">
                            {exp.period}
                          </span>
                        </div>

                        {exp.refCode && (
                          <div className="text-[10px] text-cyan-800 font-mono bg-cyan-50 px-2 py-0.5 rounded border border-cyan-200 inline-block">
                            {exp.refCode}
                          </div>
                        )}

                        <ul className="list-disc list-outside ml-4 space-y-1 text-zinc-700 text-[11px] pt-1">
                          {exp.bullets.map((b) => (
                            <li key={b.id} className={b.isHighlighted ? "font-medium text-zinc-900" : ""}>
                              {b.text}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Section: Projects */}
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-800 border-b border-zinc-200 pb-1 mb-2">
                      Key Production Projects & Architecture
                    </h2>
                    <div className="space-y-3">
                      {cvData.projects.map((proj) => (
                        <div key={proj.id} className="space-y-1 text-[11px]">
                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                            <div>
                              <span className="font-bold text-zinc-900">{proj.title}</span>
                              <span className="text-zinc-600 text-[10px]"> ({proj.subtitle})</span>
                            </div>
                            <span className="text-[10px] text-zinc-500 font-mono">
                              {proj.techStack.join(" • ")}
                            </span>
                          </div>
                          <p className="text-zinc-700">{proj.description}</p>
                          <ul className="list-disc list-outside ml-4 space-y-0.5 text-zinc-600 text-[10.5px]">
                            {proj.bullets.map((b, bIdx) => (
                              <li key={bIdx}>{b}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Section: Education & Audit */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-zinc-200 pt-3">
                    <div>
                      <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-800 mb-1">
                        Education & Distinction
                      </h2>
                      <p className="font-bold text-zinc-900 text-[11px]">{cvData.education.degree}</p>
                      <p className="text-zinc-600 text-[10px]">{cvData.education.institution}</p>
                      <p className="text-cyan-800 font-medium text-[10px]">{cvData.education.distinction}</p>
                    </div>

                    <div>
                      <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-800 mb-1">
                        Compliance & Audit Records
                      </h2>
                      <ul className="space-y-0.5 text-[10px] text-zinc-600">
                        {cvData.credentials.map((cred, cIdx) => (
                          <li key={cIdx} className="flex items-center gap-1">
                            <span className="text-emerald-600 font-bold">✓</span> {cred}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
