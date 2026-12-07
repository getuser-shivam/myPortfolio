import { useState, useRef } from "react";
import {
  Camera,
  Upload,
  FileText,
  Mail,
  User,
  CheckCircle2,
  RefreshCw,
  Download,
  Copy,
  Check,
  Sparkles,
  Sliders,
  Award,
  Printer,
  Globe,
  Briefcase
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useCandidateProfile, DEFAULT_CANDIDATE_PROFILE } from "@/hooks";
import { CandidateAvatar } from "../common";
import { optimizeImageFile } from "@/lib/image-utils";

export default function JobApplicationSettingsManager({
  onNavigateToCvStudio,
}: {
  onNavigateToCvStudio?: (company?: string) => void;
}) {
  const { toast } = useToast();
  const { profile, updateProfile, resetProfile } = useCandidateProfile();
  const [activeSubTab, setActiveSubTab] = useState("photo");

  // Local state for photo
  const [tempPhotoUrl, setTempPhotoUrl] = useState(profile.photoUrl);
  const photoInputRef = useRef<HTMLInputElement>(null);

  // Local state for CV
  const cvInputRef = useRef<HTMLInputElement>(null);

  // Local state for Cover Letter
  const [clCompany, setClCompany] = useState(profile.coverLetter?.company || "Target Tech Company");
  const [clRole, setClRole] = useState(profile.coverLetter?.role || "Full-Stack .NET & FinTech Software Engineer");
  const [clManager, setClManager] = useState(profile.coverLetter?.hiringManager || "Hiring Team");
  const [clContent, setClContent] = useState(profile.coverLetter?.content || "");
  const clInputRef = useRef<HTMLInputElement>(null);

  // Form state for profile settings
  const [formData, setFormData] = useState({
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

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const optimizedDataUrl = await optimizeImageFile(file);
      setTempPhotoUrl(optimizedDataUrl);
      updateProfile({ photoUrl: optimizedDataUrl });

      // Direct sync to backend photo endpoint to persist to disk & database
      await fetch("/api/candidate-photo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ photoUrl: optimizedDataUrl }),
      }).catch(() => {});

      toast({
        title: "Profile Photo Saved!",
        description: "Your official profile photo is now deployed and saved permanently across all views.",
      });
    } catch (_err) {
      toast({
        title: "Upload Failed",
        description: "Unable to process the image. Please try another image file.",
        variant: "destructive",
      });
    }
  };

  const handleCvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      updateProfile({
        cvFile: {
          name: file.name,
          size: `${(file.size / 1024).toFixed(1)} KB`,
          type: file.type || "application/pdf",
          uploadDate: new Date().toLocaleDateString(),
          dataUrl,
        },
      });
      toast({
        title: "CV / Resume Uploaded!",
        description: `"${file.name}" is now the active downloadable CV.`,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleClUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      updateProfile({
        coverLetter: {
          ...profile.coverLetter,
          uploadedFile: {
            name: file.name,
            size: `${(file.size / 1024).toFixed(1)} KB`,
            type: file.type || "text/plain",
            uploadDate: new Date().toLocaleDateString(),
            dataUrl,
          },
        },
      });
      toast({
        title: "Cover Letter Attached!",
        description: `"${file.name}" saved to profile.`,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateCoverLetter = () => {
    const generated = `Dear ${clManager || "Hiring Manager"},

I am writing to express my strong interest in joining ${clCompany || "your team"} as a ${clRole || "Full-Stack .NET Engineer"}. With 4 continuous years of verified full-time engineering experience at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015), I have architected and deployed high-throughput mutual fund platforms, enterprise ASP.NET Core 8 Clean Architecture APIs, and reactive web applications.

During my career at PCS Capital:
• Engineered RESTful API endpoints across 9 core domain modules using ASP.NET Core (.NET 8), CQRS with MediatR, Dapper ORM, and Hangfire background jobs.
• Built reactive investor and back-office portals in Next.js, React 18, and TypeScript for KYC, order settlements, and financial reporting.
• Authored the Payment-API library (.NET 4.8 / Core) integrating ConnectIPS, Khalti, and eSewa for instant multi-rail settlements.
• Maintained zero data loss during high-volume IPO data migrations and automated CI/CD deployments using Azure Pipelines and Docker.

I would welcome the opportunity to discuss how my full-stack engineering standards can add immediate value to ${clCompany}.

Warm regards,
${profile.name}
${profile.title}
${profile.email} | ${profile.phone}
${profile.location}`;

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
      title: "Cover Letter Generated!",
      description: `Tailored for ${clCompany}.`,
    });
  };

  const handleSaveProfile = () => {
    updateProfile(formData);
    toast({
      title: "Candidate Profile Saved!",
      description: "Application settings and contact details updated.",
    });
  };

  const handleCopyBundle = () => {
    const bundle = `CANDIDATE DOSSIER & APPLICATION - ${profile.name.toUpperCase()}
Role: ${formData.title}
Email: ${formData.email} | Phone: ${formData.phone}
Location: ${formData.location}
Notice Period: ${formData.noticePeriod}
Expected CTC: ${formData.expectedSalary}
Portfolio: ${formData.portfolioUrl}
LinkedIn: ${formData.linkedin}
GitHub: ${formData.github}

COVER LETTER:
${clContent || profile.coverLetter?.content}

VERIFIED EXPERIENCE (4 YEARS):
• Full-Stack Software Engineer @ Professional Computer System (P) Ltd. (PCS Capital)
• Certificate Ref: HR:2083/84-04 | Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001`;

    navigator.clipboard.writeText(bundle);
    setCopiedId("bundle");
    toast({
      title: "Full Application Package Copied!",
      description: "Ready to paste in job applications.",
    });
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <Card className="glass-effect border-gray-700 bg-zinc-950/80">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle className="text-xl font-bold text-gradient flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-cyan-400" />
              Job Application & Candidate Settings Hub
            </CardTitle>
            <CardDescription className="text-gray-400 text-xs mt-1">
              Upload your profile photo, active CV resume, cover letters, and configure job application parameters.
            </CardDescription>
          </div>
          <Button
            onClick={handleCopyBundle}
            size="sm"
            className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs shrink-0"
          >
            {copiedId === "bundle" ? <Check size={14} className="mr-1" /> : <Copy size={14} className="mr-1" />}
            Copy Complete Apply Package
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeSubTab} onValueChange={setActiveSubTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 bg-zinc-900 border border-zinc-800 p-1 mb-6">
            <TabsTrigger value="photo" className="text-xs font-semibold py-2">
              <Camera size={13} className="mr-1.5" />
              Profile Photo
            </TabsTrigger>
            <TabsTrigger value="cv" className="text-xs font-semibold py-2">
              <FileText size={13} className="mr-1.5" />
              CV & Resume
            </TabsTrigger>
            <TabsTrigger value="cover-letter" className="text-xs font-semibold py-2">
              <Mail size={13} className="mr-1.5" />
              Cover Letter
            </TabsTrigger>
            <TabsTrigger value="profile" className="text-xs font-semibold py-2">
              <Sliders size={13} className="mr-1.5" />
              Candidate Profile
            </TabsTrigger>
          </TabsList>

          {/* SUB-TAB 1: PHOTO */}
          <TabsContent value="photo" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-4 flex flex-col items-center p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-center">
                <div className="mb-3">
                  <CandidateAvatar
                    src={profile.photoUrl}
                    name={profile.name || "Shivam Singh"}
                    size="xl"
                  />
                </div>
                <h4 className="text-sm font-bold text-white">{profile.name || "Shivam Singh"}</h4>
                <p className="text-xs text-cyan-400 font-mono">{profile.title}</p>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    resetProfile();
                    toast({ title: "Reset Photo", description: "Default photo restored." });
                  }}
                  className="mt-4 border-zinc-700 text-xs text-zinc-300"
                >
                  <RefreshCw size={12} className="mr-1.5" /> Reset Default
                </Button>
              </div>

              <div className="md:col-span-8 space-y-4">
                <div
                  onClick={() => photoInputRef.current?.click()}
                  className="border-2 border-dashed border-zinc-800 hover:border-cyan-500/50 rounded-2xl p-6 text-center cursor-pointer bg-zinc-900/40 hover:bg-zinc-900/60 transition-colors"
                >
                  <input
                    ref={photoInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  <Upload size={24} className="mx-auto text-cyan-400 mb-2" />
                  <p className="text-sm font-semibold text-white">Upload New Profile Photo</p>
                  <p className="text-xs text-zinc-400 mt-1">PNG, JPG, WEBP (Max 5MB)</p>
                  <Button size="sm" className="mt-3 bg-cyan-500 text-zinc-950 text-xs font-semibold">
                    Browse Image
                  </Button>
                </div>

                <div className="p-3 rounded-xl bg-zinc-900/40 border border-zinc-800 flex gap-2">
                  <Input
                    placeholder="Or enter Image URL (e.g. https://...)"
                    value={tempPhotoUrl}
                    onChange={(e) => setTempPhotoUrl(e.target.value)}
                    className="bg-zinc-950 border-zinc-800 text-xs text-white"
                  />
                  <Button
                    onClick={async () => {
                      if (tempPhotoUrl) {
                        updateProfile({ photoUrl: tempPhotoUrl });
                        await fetch("/api/candidate-photo", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ photoUrl: tempPhotoUrl }),
                        }).catch(() => {});
                        toast({ title: "Photo Updated", description: "Image URL applied and synchronized." });
                      }
                    }}
                    className="bg-zinc-800 hover:bg-zinc-700 text-xs shrink-0"
                  >
                    Apply URL
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* SUB-TAB 2: CV */}
          <TabsContent value="cv" className="space-y-6">
            {/* CV Customization Studio Quick Banner */}
            <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-bold text-white">
                    Looking to tailor your CV for specific companies?
                  </span>
                  <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 text-[10px]">
                    ATS Engine
                  </Badge>
                </div>
                <p className="text-[11px] text-zinc-400">
                  Open the CV Customization Studio to customize summary, skills, experience highlights, and credentials for KAii Group, SoftUp, Verisk, Niural, and more.
                </p>
              </div>

              {onNavigateToCvStudio && (
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    onClick={() => onNavigateToCvStudio()}
                    className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-8 rounded-xl shadow-md"
                  >
                    <Sliders size={13} className="mr-1.5" />
                    Open CV Customizer Studio
                  </Button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5 p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-3">
                <div className="flex items-center gap-3">
                  <FileText className="w-10 h-10 text-cyan-400 shrink-0" />
                  <div className="overflow-hidden">
                    <h4 className="text-sm font-bold text-white truncate">{profile.cvFile?.name}</h4>
                    <p className="text-xs text-zinc-400">{profile.cvFile?.size} &bull; {profile.cvFile?.uploadDate}</p>
                  </div>
                </div>
                <div className="pt-2">
                  <Button
                    onClick={() => {
                      const plainText = `SHIVAM SINGH - Full-Stack Software Engineer (.NET & FinTech)\nEmail: ${profile.email}\nPhone: ${profile.phone}\nLinkedIn: ${profile.linkedin}\n4 Years Verified Tenure @ Professional Computer System (P) Ltd.`;
                      const blob = new Blob([plainText], { type: "text/plain" });
                      const url = URL.createObjectURL(blob);
                      const link = document.createElement("a");
                      link.href = profile.cvFile?.dataUrl || url;
                      link.download = profile.cvFile?.name || "Shivam_Singh_Resume.pdf";
                      link.click();
                    }}
                    className="w-full bg-cyan-500 hover:bg-cyan-400 text-zinc-950 text-xs font-bold py-2 rounded-xl"
                  >
                    <Download size={14} className="mr-1.5" /> Download Active CV
                  </Button>
                </div>
              </div>

              <div className="md:col-span-7">
                <div
                  onClick={() => cvInputRef.current?.click()}
                  className="border-2 border-dashed border-zinc-800 hover:border-cyan-500/50 rounded-2xl p-6 text-center cursor-pointer bg-zinc-900/40 hover:bg-zinc-900/60 transition-colors"
                >
                  <input
                    ref={cvInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx,.txt"
                    onChange={handleCvUpload}
                    className="hidden"
                  />
                  <Upload size={24} className="mx-auto text-cyan-400 mb-2" />
                  <p className="text-sm font-semibold text-white">Upload New CV / Resume Document</p>
                  <p className="text-xs text-zinc-400 mt-1">PDF, DOCX, TXT formats (Max 10MB)</p>
                  <Button size="sm" className="mt-3 bg-cyan-500 text-zinc-950 text-xs font-semibold">
                    Select CV File
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* SUB-TAB 3: COVER LETTER */}
          <TabsContent value="cover-letter" className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block text-zinc-400 mb-1">Company</label>
                <Input
                  value={clCompany}
                  onChange={(e) => setClCompany(e.target.value)}
                  className="bg-zinc-950 border-zinc-800 text-white text-xs"
                />
              </div>
              <div>
                <label className="block text-zinc-400 mb-1">Role Title</label>
                <Input
                  value={clRole}
                  onChange={(e) => setClRole(e.target.value)}
                  className="bg-zinc-950 border-zinc-800 text-white text-xs"
                />
              </div>
              <div>
                <label className="block text-zinc-400 mb-1">Hiring Manager</label>
                <Input
                  value={clManager}
                  onChange={(e) => setClManager(e.target.value)}
                  className="bg-zinc-950 border-zinc-800 text-white text-xs"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={handleGenerateCoverLetter}
                size="sm"
                className="bg-cyan-500 text-zinc-950 font-bold text-xs"
              >
                <Sparkles size={13} className="mr-1.5" /> Generate Tailored Letter
              </Button>
              <input
                ref={clInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleClUpload}
                className="hidden"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => clInputRef.current?.click()}
                className="border-zinc-800 text-zinc-300 text-xs"
              >
                <Upload size={13} className="mr-1.5" />
                {profile.coverLetter?.uploadedFile ? `Attached: ${profile.coverLetter.uploadedFile.name}` : "Upload File"}
              </Button>
            </div>

            <Textarea
              rows={10}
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
              className="bg-zinc-950 border-zinc-800 text-zinc-200 text-xs font-mono leading-relaxed p-4 rounded-xl resize-none"
            />
          </TabsContent>

          {/* SUB-TAB 4: CANDIDATE PROFILE & SETTINGS */}
          <TabsContent value="profile" className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block text-zinc-400 mb-1">Full Name</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-zinc-950 border-zinc-800 text-white text-xs"
                />
              </div>
              <div>
                <label className="block text-zinc-400 mb-1">Role Title</label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="bg-zinc-950 border-zinc-800 text-white text-xs"
                />
              </div>
              <div>
                <label className="block text-zinc-400 mb-1">Email</label>
                <Input
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-zinc-950 border-zinc-800 text-white text-xs"
                />
              </div>
              <div>
                <label className="block text-zinc-400 mb-1">Phone</label>
                <Input
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-zinc-950 border-zinc-800 text-white text-xs"
                />
              </div>
              <div>
                <label className="block text-zinc-400 mb-1">Location</label>
                <Input
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="bg-zinc-950 border-zinc-800 text-white text-xs"
                />
              </div>
              <div>
                <label className="block text-zinc-400 mb-1">Notice Period</label>
                <Input
                  value={formData.noticePeriod}
                  onChange={(e) => setFormData({ ...formData, noticePeriod: e.target.value })}
                  className="bg-zinc-950 border-zinc-800 text-white text-xs"
                />
              </div>
              <div>
                <label className="block text-zinc-400 mb-1">Expected CTC</label>
                <Input
                  value={formData.expectedSalary}
                  onChange={(e) => setFormData({ ...formData, expectedSalary: e.target.value })}
                  className="bg-zinc-950 border-zinc-800 text-white text-xs"
                />
              </div>
              <div>
                <label className="block text-zinc-400 mb-1">LinkedIn URL</label>
                <Input
                  value={formData.linkedin}
                  onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                  className="bg-zinc-950 border-zinc-800 text-white text-xs"
                />
              </div>
              <div>
                <label className="block text-zinc-400 mb-1">GitHub URL</label>
                <Input
                  value={formData.github}
                  onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                  className="bg-zinc-950 border-zinc-800 text-white text-xs"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button
                onClick={handleSaveProfile}
                className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs px-6"
              >
                Save Settings
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
