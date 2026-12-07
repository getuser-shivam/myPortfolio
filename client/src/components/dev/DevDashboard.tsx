import { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings,
  Palette,
  FileText,
  LogOut,
  DatabaseZap,
  ShieldCheck,
  Upload,
  Briefcase,
  Home,
  ArrowLeft,
  Key,
  Globe,
  FileCode2,
  CheckCircle2,
  Mail,
  Activity,
  Eye,
  Sparkles,
  Sliders,
  Filter,
  Layers,
  Send,
  UserCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks";
import { useCandidateProfile } from "@/hooks";
import { useQuery } from "@tanstack/react-query";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import AdvancedSectionEditor from "./AdvancedSectionEditor";
import AdvancedThemeManager from "./AdvancedThemeManager";
import AdvancedSettingsManager from "./AdvancedSettingsManager";
import SecretsManager from "./SecretsManager";
import GoogleToolsSuiteManager from "./GoogleToolsSuiteManager";
import GoogleSitesEmbedHub from "./GoogleSitesEmbedHub";
import OfficialDocumentsManager from "./OfficialDocumentsManager";
import LinkedInAutomationManager from "./LinkedInAutomationManager";
import JobApplicationTracker from "./JobApplicationTracker";
import NepalCompanyTargetingManager from "./NepalCompanyTargetingManager";
import JobApplicationSettingsManager from "./JobApplicationSettingsManager";
import InquiriesManager from "./InquiriesManager";
import SystemDiagnosticsManager from "./SystemDiagnosticsManager";
import CvCustomizationStudio from "./CvCustomizationStudio";
import PortfolioPreviewModal from "./PortfolioPreviewModal";
import { WaftTechDotNetPrep } from "./WaftTechDotNetPrep";
import { CandidateAvatar } from "../common";
import { Link, useSearchParams, useNavigate } from "react-router-dom";

export default function DevDashboard() {
  const { developer, logout } = useAuth();
  const navigate = useNavigate();
  const { profile } = useCandidateProfile();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get("tab") || "candidate-uploads";
  const [activeTab, setActiveTab] = useState(initialTab);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [targetCompanyForCv, setTargetCompanyForCv] = useState<string | undefined>(undefined);
  const [hubCategory, setHubCategory] = useState<"all" | "career" | "portfolio" | "system">("all");

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const handleTabChange = (val: string) => {
    setActiveTab(val);
    setSearchParams({ tab: val });
  };

  const { data: sectionsData, isLoading: sectionsLoading } = useQuery<any[]>({
    queryKey: ["/api/portfolio/sections"],
  });

  const { data: themesData, isLoading: themesLoading } = useQuery<any[]>({
    queryKey: ["/api/themes"],
  });

  const { data: settingsData, isLoading: settingsLoading } = useQuery<any[]>({
    queryKey: ["/api/settings"],
  });

  const { data: inquiriesData } = useQuery<{ success: boolean; inquiries: any[] }>({
    queryKey: ["/api/inquiries"],
  });

  const sections = sectionsData ?? [];
  const themes = themesData ?? [];
  const settings = settingsData ?? [];
  const inquiries = inquiriesData?.inquiries ?? [];
  const unreadInquiriesCount = inquiries.filter((i: any) => i.status === "unread").length;

  const heroSection = Array.isArray(sections)
    ? sections.find((section: any) => section.sectionKey === "hero")
    : null;
  const heroName =
    heroSection &&
    heroSection.content &&
    typeof heroSection.content === "object" &&
    "name" in heroSection.content
      ? (heroSection.content as { name?: string }).name
      : null;

  const normalizedUsername = developer?.username?.trim();
  const greetingName =
    (normalizedUsername && normalizedUsername.includes(" ") ? normalizedUsername : null) ??
    heroName ??
    normalizedUsername ??
    "Developer";

  return (
    <div className="min-h-screen bg-[hsl(var(--dark))] text-white pb-16">
      {/* Header */}
      <motion.header
        className="glass-effect border-b border-gray-800 px-4 py-4 sm:px-6 sticky top-0 z-30 backdrop-blur-xl bg-zinc-950/85"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Candidate Profile / Title */}
          <div className="flex items-center gap-3 min-w-0">
            <CandidateAvatar
              src={profile.photoUrl || "/shivam-photo.jpg"}
              name={profile.name || "Shivam Singh"}
              size="md"
              title="Click to preview candidate photo & full profile"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-bold text-gradient truncate">
                  Developer Dashboard
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono shrink-0 hidden sm:inline-block">
                  Live Control Hub
                </span>
              </div>
              <p className="text-zinc-400 text-xs truncate">
                {profile.name || greetingName} • {profile.location || "Kathmandu, Nepal"} • 4-Yr FinTech .NET Lead
              </p>
            </div>
          </div>

          {/* Quick Action Navigation Buttons */}
          <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto w-full sm:w-auto justify-between sm:justify-end">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsPreviewOpen(true)}
              className="border-cyan-500/40 bg-cyan-950/30 hover:bg-cyan-900/40 text-cyan-300 text-xs h-8 px-2.5"
            >
              <Eye size={13} className="mr-1 text-cyan-400 shrink-0" />
              <span>Preview Simulator</span>
            </Button>

            <Button
              asChild
              variant="outline"
              size="sm"
              className="border-zinc-700/80 bg-zinc-900/90 hover:bg-zinc-800 hover:text-cyan-400 hover:border-cyan-500/50 text-xs h-8 px-3"
            >
              <Link to="/" className="flex items-center gap-1.5">
                <Home size={13} className="text-cyan-400 shrink-0" />
                <span className="truncate">Public Site</span>
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="sm"
              className="border-zinc-700/80 bg-zinc-900/90 hover:bg-zinc-800 hover:text-cyan-400 text-xs h-8 px-2.5"
            >
              <Link to="/sql-test" className="flex items-center gap-1.5">
                <DatabaseZap size={13} className="text-cyan-400 shrink-0" />
                <span className="hidden sm:inline">SQL Check</span>
              </Link>
            </Button>

            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="border-zinc-700/80 bg-zinc-900/90 hover:bg-red-500/10 hover:border-red-500 hover:text-red-400 text-xs h-8 px-3"
            >
              <LogOut size={13} className="mr-1.5 shrink-0" />
              <span>Logout</span>
            </Button>
          </div>
        </div>

        {/* Secondary Navigation Sub-bar */}
        <div className="max-w-7xl mx-auto mt-3 pt-2.5 border-t border-zinc-800/60 flex items-center justify-between text-xs text-zinc-400">
          <Link
            to="/"
            className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft size={13} />
            <span>Back to Public Portfolio</span>
          </Link>
          <div className="flex items-center gap-3 text-[11px] font-mono text-zinc-400">
            {unreadInquiriesCount > 0 && (
              <button
                onClick={() => handleTabChange("inquiries")}
                className="text-emerald-400 hover:underline flex items-center gap-1"
              >
                <Mail className="w-3 h-3" />
                <span>{unreadInquiriesCount} Unread Recruiter Messages</span>
              </button>
            )}
            <span className="text-zinc-500 hidden sm:inline">
              Node.js v20 • ASP.NET Core & TypeScript SSR
            </span>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="space-y-6"
        >
          {/* Stats Cards */}
          <motion.div
            variants={fadeInUp}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <Card
              onClick={() => handleTabChange("inquiries")}
              className="glass-effect border-zinc-800 bg-zinc-900/60 cursor-pointer hover:border-cyan-500/40 transition-colors"
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs sm:text-sm font-medium text-zinc-300">Recruiter Inquiries</CardTitle>
                <Mail className="h-4 w-4 text-emerald-400" />
              </CardHeader>
              <CardContent>
                <div className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                  <span>{inquiries.length || 0}</span>
                  {unreadInquiriesCount > 0 && (
                    <Badge className="bg-emerald-950 border-emerald-500/40 text-emerald-400 text-[10px]">
                      {unreadInquiriesCount} new
                    </Badge>
                  )}
                </div>
                <p className="text-[11px] sm:text-xs text-zinc-400">
                  Inbound candidate messages
                </p>
              </CardContent>
            </Card>

            <Card
              onClick={() => handleTabChange("sections")}
              className="glass-effect border-zinc-800 bg-zinc-900/60 cursor-pointer hover:border-cyan-500/40 transition-colors"
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs sm:text-sm font-medium text-zinc-300">Portfolio Sections</CardTitle>
                <FileText className="h-4 w-4 text-cyan-400" />
              </CardHeader>
              <CardContent>
                <div className="text-xl sm:text-2xl font-bold text-white">{sections.length || 0}</div>
                <p className="text-[11px] sm:text-xs text-zinc-400">
                  Active editable sections
                </p>
              </CardContent>
            </Card>

            <Card
              onClick={() => handleTabChange("themes")}
              className="glass-effect border-zinc-800 bg-zinc-900/60 cursor-pointer hover:border-cyan-500/40 transition-colors"
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs sm:text-sm font-medium text-zinc-300">Available Themes</CardTitle>
                <Palette className="h-4 w-4 text-purple-400" />
              </CardHeader>
              <CardContent>
                <div className="text-xl sm:text-2xl font-bold text-white">{themes.length || 0}</div>
                <p className="text-[11px] sm:text-xs text-zinc-400">
                  Custom color & font presets
                </p>
              </CardContent>
            </Card>

            <Card
              onClick={() => handleTabChange("diagnostics")}
              className="glass-effect border-zinc-800 bg-zinc-900/60 cursor-pointer hover:border-cyan-500/40 transition-colors"
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs sm:text-sm font-medium text-zinc-300">System Telemetry</CardTitle>
                <Activity className="h-4 w-4 text-cyan-400" />
              </CardHeader>
              <CardContent>
                <div className="text-xl sm:text-2xl font-bold text-emerald-400 font-mono">100% HEALTHY</div>
                <p className="text-[11px] sm:text-xs text-zinc-400">
                  Services online & operational
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Management Tabs */}
          <motion.div variants={fadeInUp} className="space-y-4">
            {/* Category Cluster Organizer Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-2 rounded-2xl bg-zinc-900/80 border border-zinc-800">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                <span className="text-xs text-zinc-400 font-semibold px-2 flex items-center gap-1">
                  <Filter size={12} className="text-cyan-400" />
                  View Group:
                </span>
                <button
                  onClick={() => setHubCategory("all")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    hubCategory === "all"
                      ? "bg-zinc-800 text-white shadow-sm border border-zinc-700"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  All Hubs (13)
                </button>
                <button
                  onClick={() => setHubCategory("career")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1 ${
                    hubCategory === "career"
                      ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <Briefcase size={12} />
                  <span>Job Hunt & Career (6)</span>
                </button>
                <button
                  onClick={() => setHubCategory("portfolio")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1 ${
                    hubCategory === "portfolio"
                      ? "bg-purple-500/20 text-purple-300 border border-purple-500/40"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <Palette size={12} />
                  <span>Portfolio Craft (3)</span>
                </button>
                <button
                  onClick={() => setHubCategory("system")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1 ${
                    hubCategory === "system"
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <Activity size={12} />
                  <span>System & APIs (4)</span>
                </button>
              </div>

              {/* Quick Jump to CV Customizer */}
              <Button
                size="sm"
                onClick={() => handleTabChange("cv-customizer")}
                className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-8 rounded-xl shadow-sm"
              >
                <Sliders size={13} className="mr-1.5" />
                Open CV Customizer Studio
              </Button>
            </div>

            <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full space-y-5">
              {/* Responsive Tabs Navigation Bar */}
              <div className="w-full overflow-x-auto pb-1.5 scrollbar-thin scrollbar-thumb-zinc-700">
                <TabsList className="flex md:grid md:grid-cols-6 lg:grid-cols-12 bg-zinc-900/90 border border-zinc-800 h-auto p-1.5 gap-1.5 w-max md:w-full min-w-full">
                  {/* CV Customizer Studio (New First-Class Tab) */}
                  {(hubCategory === "all" || hubCategory === "career") && (
                    <TabsTrigger
                      value="cv-customizer"
                      className="text-xs py-2 px-3 text-cyan-300 font-bold bg-cyan-950/50 border border-cyan-500/40 data-[state=active]:bg-cyan-500 data-[state=active]:text-zinc-950 flex items-center justify-center gap-1.5 shrink-0"
                    >
                      <Sliders size={13} className="shrink-0" />
                      <span className="whitespace-nowrap">CV Studio</span>
                      <Badge className="bg-cyan-500/20 text-cyan-300 text-[10px] px-1 py-0 h-4 border-none">
                        Tailor
                      </Badge>
                    </TabsTrigger>
                  )}

                  {(hubCategory === "all" || hubCategory === "career") && (
                    <TabsTrigger
                      value="candidate-uploads"
                      className="text-xs py-2 px-3 text-emerald-300 font-semibold bg-emerald-950/40 border border-emerald-500/30 data-[state=active]:bg-emerald-500 data-[state=active]:text-zinc-950 flex items-center justify-center gap-1.5 shrink-0"
                    >
                      <Upload size={13} className="shrink-0" />
                      <span className="whitespace-nowrap">Photo & CV</span>
                    </TabsTrigger>
                  )}

                  {(hubCategory === "all" || hubCategory === "career") && (
                    <TabsTrigger
                      value="inquiries"
                      className="text-xs py-2 px-3 text-emerald-300 font-semibold bg-emerald-950/40 border border-emerald-500/30 data-[state=active]:bg-emerald-500 data-[state=active]:text-zinc-950 shrink-0 whitespace-nowrap flex items-center gap-1"
                    >
                      <Mail size={13} />
                      <span>Inquiries {unreadInquiriesCount > 0 ? `(${unreadInquiriesCount})` : ""}</span>
                    </TabsTrigger>
                  )}

                  {(hubCategory === "all" || hubCategory === "career") && (
                    <TabsTrigger
                      value="nepal-targets"
                      className="text-xs py-2 px-3 text-cyan-300 font-semibold bg-cyan-950/40 border border-cyan-500/30 data-[state=active]:bg-cyan-500 data-[state=active]:text-zinc-950 shrink-0 whitespace-nowrap"
                    >
                      Nepal (67+)
                    </TabsTrigger>
                  )}

                  {(hubCategory === "all" || hubCategory === "career") && (
                    <TabsTrigger
                      value="wafttech"
                      className="text-xs py-2 px-3 text-indigo-300 font-semibold bg-indigo-950/40 border border-indigo-500/30 data-[state=active]:bg-indigo-600 data-[state=active]:text-white shrink-0 whitespace-nowrap"
                    >
                      WaftTech Prep
                    </TabsTrigger>
                  )}

                  {(hubCategory === "all" || hubCategory === "career") && (
                    <TabsTrigger
                      value="job-tracker"
                      className="text-xs py-2 px-3 text-emerald-300 font-semibold bg-emerald-950/40 border border-emerald-500/20 data-[state=active]:bg-emerald-500 data-[state=active]:text-zinc-950 shrink-0 whitespace-nowrap"
                    >
                      Job Tracker
                    </TabsTrigger>
                  )}

                  {(hubCategory === "all" || hubCategory === "career") && (
                    <TabsTrigger
                      value="linkedin"
                      className="text-xs py-2 px-3 text-blue-300 font-semibold bg-blue-950/40 border border-blue-500/20 data-[state=active]:bg-blue-500 data-[state=active]:text-zinc-950 shrink-0 whitespace-nowrap"
                    >
                      LinkedIn Auto
                    </TabsTrigger>
                  )}

                  {(hubCategory === "all" || hubCategory === "portfolio") && (
                    <TabsTrigger value="sections" className="text-xs py-2 px-3 shrink-0 whitespace-nowrap">
                      Sections
                    </TabsTrigger>
                  )}

                  {(hubCategory === "all" || hubCategory === "portfolio") && (
                    <TabsTrigger value="themes" className="text-xs py-2 px-3 shrink-0 whitespace-nowrap">
                      Themes
                    </TabsTrigger>
                  )}

                  {(hubCategory === "all" || hubCategory === "portfolio") && (
                    <TabsTrigger value="documents" className="text-xs py-2 px-3 text-amber-300 font-medium shrink-0 whitespace-nowrap">
                      Official Docs
                    </TabsTrigger>
                  )}

                  {(hubCategory === "all" || hubCategory === "system") && (
                    <TabsTrigger
                      value="diagnostics"
                      className="text-xs py-2 px-3 text-cyan-300 font-medium shrink-0 whitespace-nowrap flex items-center gap-1"
                    >
                      <Activity size={13} />
                      <span>Diagnostics</span>
                    </TabsTrigger>
                  )}

                  {(hubCategory === "all" || hubCategory === "portfolio" || hubCategory === "system") && (
                    <TabsTrigger
                      value="embeds"
                      className="text-xs py-2 px-3 text-cyan-300 font-semibold bg-cyan-950/30 border border-cyan-500/20 data-[state=active]:bg-cyan-500 data-[state=active]:text-zinc-950 shrink-0 whitespace-nowrap flex items-center gap-1.5"
                    >
                      <Globe size={13} />
                      <span>Google Sites Embeds</span>
                    </TabsTrigger>
                  )}

                  {(hubCategory === "all" || hubCategory === "system") && (
                    <TabsTrigger value="google" className="text-xs py-2 px-3 shrink-0 whitespace-nowrap">
                      Google & SEO
                    </TabsTrigger>
                  )}

                  {(hubCategory === "all" || hubCategory === "system") && (
                    <TabsTrigger value="settings" className="text-xs py-2 px-3 shrink-0 whitespace-nowrap">
                      Settings
                    </TabsTrigger>
                  )}

                  {(hubCategory === "all" || hubCategory === "system") && (
                    <TabsTrigger value="secrets" className="text-xs py-2 px-3 shrink-0 whitespace-nowrap">
                      API Keys
                    </TabsTrigger>
                  )}
                </TabsList>
              </div>

              {/* Tab Contents */}
              <TabsContent value="cv-customizer" className="space-y-4">
                <CvCustomizationStudio
                  initialCompanyId={targetCompanyForCv}
                  onNavigateToTracker={() => handleTabChange("job-tracker")}
                  onNavigateToCoverLetter={() => handleTabChange("candidate-uploads")}
                />
              </TabsContent>

              <TabsContent value="candidate-uploads" className="space-y-4">
                <JobApplicationSettingsManager
                  onNavigateToCvStudio={(company) => {
                    if (company) setTargetCompanyForCv(company);
                    handleTabChange("cv-customizer");
                  }}
                />
              </TabsContent>

              <TabsContent value="inquiries" className="space-y-4">
                <InquiriesManager />
              </TabsContent>

              <TabsContent value="nepal-targets" className="space-y-4">
                <NepalCompanyTargetingManager
                  onNavigateToTracker={() => handleTabChange("job-tracker")}
                  onNavigateToLinkedIn={() => handleTabChange("linkedin")}
                  onNavigateToCvStudio={(company) => {
                    if (company) setTargetCompanyForCv(company);
                    handleTabChange("cv-customizer");
                  }}
                />
              </TabsContent>

              <TabsContent value="wafttech" className="space-y-4">
                <WaftTechDotNetPrep />
              </TabsContent>

              <TabsContent value="job-tracker" className="space-y-4">
                <JobApplicationTracker
                  onNavigateToLinkedIn={() => handleTabChange("linkedin")}
                  onNavigateToNepalTargets={() => handleTabChange("nepal-targets")}
                  onNavigateToCvStudio={(company) => {
                    if (company) setTargetCompanyForCv(company);
                    handleTabChange("cv-customizer");
                  }}
                />
              </TabsContent>

              <TabsContent value="sections" className="space-y-4">
                {sectionsLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="h-32 bg-gray-800 rounded-lg animate-pulse" />
                    ))}
                  </div>
                ) : (
                  <AdvancedSectionEditor sections={sections || []} />
                )}
              </TabsContent>

              <TabsContent value="themes" className="space-y-4">
                {themesLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[1, 2].map((i) => (
                      <div key={i} className="h-40 bg-gray-800 rounded-lg animate-pulse" />
                    ))}
                  </div>
                ) : (
                  <AdvancedThemeManager themes={themes || []} />
                )}
              </TabsContent>

              <TabsContent value="linkedin" className="space-y-4">
                <LinkedInAutomationManager />
              </TabsContent>

              <TabsContent value="documents" className="space-y-4">
                <OfficialDocumentsManager />
              </TabsContent>

              <TabsContent value="diagnostics" className="space-y-4">
                <SystemDiagnosticsManager />
              </TabsContent>

              <TabsContent value="embeds" className="space-y-4">
                <GoogleSitesEmbedHub />
              </TabsContent>

              <TabsContent value="google" className="space-y-4">
                <GoogleToolsSuiteManager />
              </TabsContent>

              <TabsContent value="settings" className="space-y-4">
                {settingsLoading ? (
                  <div className="space-y-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="h-16 bg-gray-800 rounded-lg animate-pulse" />
                    ))}
                  </div>
                ) : (
                  <AdvancedSettingsManager settings={settings || []} />
                )}
              </TabsContent>

              <TabsContent value="secrets" className="space-y-4">
                <SecretsManager />
              </TabsContent>
            </Tabs>
          </motion.div>
        </motion.div>
      </div>

      {/* Live Responsive Portfolio Preview Modal */}
      <PortfolioPreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
      />
    </div>
  );
}
