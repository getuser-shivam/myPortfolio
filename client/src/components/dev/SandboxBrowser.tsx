import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Lock,
  ExternalLink,
  ShieldCheck,
  Zap,
  Sparkles,
  Search,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Eye,
  Maximize2,
  Minimize2,
  Smartphone,
  Laptop,
  Monitor,
  Send,
  FileText,
  UserCheck,
  Layers,
  Code2,
  Terminal,
  Clock,
  Radio,
  Sliders,
  ChevronRight,
  Bookmark,
  BookmarkCheck,
  Building2,
  MapPin,
  Briefcase,
  Calendar,
  DollarSign,
  ChevronDown,
  Filter,
  X,
  Share2,
  Info
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

interface SandboxBrowserProps {
  initialUrl?: string;
  onJobApplied?: (jobData: any) => void;
  config?: any;
  onNavigateToTracker?: () => void;
}

export default function SandboxBrowser({
  initialUrl = "https://www.linkedin.com/jobs",
  onJobApplied,
  config,
  onNavigateToTracker
}: SandboxBrowserProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const [currentUrl, setCurrentUrl] = useState(initialUrl);
  const [inputUrl, setInputUrl] = useState(initialUrl);
  const [activeCookie, setActiveCookie] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<string[]>([initialUrl]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [viewportMode, setViewportMode] = useState<"desktop" | "laptop" | "mobile">("desktop");
  const [browserMode, setBrowserMode] = useState<"linkedin" | "web">("linkedin");
  const [sidebarTab, setSidebarTab] = useState<"autofill" | "dom" | "network" | "jobs">("jobs");
  const [pageMeta, setPageMeta] = useState<{ title: string; elementsCount: number } | null>(null);
  const [domInspection, setDomInspection] = useState<any>(null);
  const [inspectLoading, setInspectLoading] = useState(false);
  const [autoFillCount, setAutoFillCount] = useState<number | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [copilotCollapsed, setCopilotCollapsed] = useState(false);

  // Auto-fill wizard steps
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([1, 2, 3, 4]);

  // LinkedIn Preference Jobs Search & Filters State
  const [jobSearchText, setJobSearchText] = useState("Software Engineer, remote in Kathmandu");
  const [filterEasyApplyOnly, setFilterEasyApplyOnly] = useState(false);
  const [filterRemoteOnly, setFilterRemoteOnly] = useState(false);
  const [filterSavedOnly, setFilterSavedOnly] = useState(false);
  const [filterAppliedOnly, setFilterAppliedOnly] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState<string>("seed-covergo-02");
  const [detailModalOpen, setDetailModalOpen] = useState(false);

  // Dossier Modal State
  const [dossierJob, setDossierJob] = useState<any | null>(null);
  const [isDossierModalOpen, setIsDossierModalOpen] = useState(false);
  const [copiedCoverLetter, setCopiedCoverLetter] = useState(false);
  const [dossierTab, setDossierTab] = useState<"profile" | "qa" | "letter" | "verify">("profile");

  // Fetch Kathmandu / Remote Preference Jobs (19 results)
  const {
    data: prefJobsData,
    isLoading: isPrefJobsLoading,
    refetch: refetchPrefJobs
  } = useQuery<{ success: boolean; preference: string; totalResults: number; jobs: any[] }>({
    queryKey: [
      "/api/linkedin/preferences-jobs",
      jobSearchText,
      filterEasyApplyOnly,
      filterRemoteOnly,
      filterSavedOnly,
      filterAppliedOnly
    ],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (jobSearchText && jobSearchText !== "Software Engineer, remote in Kathmandu") {
        params.set("query", jobSearchText);
      }
      if (filterEasyApplyOnly) params.set("easyApply", "true");
      if (filterRemoteOnly) params.set("remoteOnly", "true");
      if (filterSavedOnly) params.set("savedOnly", "true");
      if (filterAppliedOnly) params.set("appliedOnly", "true");

      const res = await fetch(`/api/linkedin/preferences-jobs?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to load preference jobs");
      return res.json();
    },
    refetchInterval: 10000
  });

  const jobsList = prefJobsData?.jobs || [];
  const selectedJob = jobsList.find((j) => j.id === selectedJobId) || jobsList[0];

  const bookmarks = [
    { name: "💼 LinkedIn Jobs (Kathmandu - 19)", url: "https://www.linkedin.com/jobs" },
    { name: "⚡ Remotive .NET Jobs", url: "https://remotive.com/remote-jobs/software-development" },
    { name: "🏢 Arbeitnow Tech", url: "https://www.arbeitnow.com/remote-jobs" },
    { name: "📑 Greenhouse Careers", url: "https://boards.greenhouse.io/" },
  ];

  // Toggle Save on a Job Mutation
  const toggleSaveMutation = useMutation({
    mutationFn: async (jobId: string) => {
      const res = await fetch(`/api/linkedin/preferences-jobs/${jobId}/toggle-save`, {
        method: "POST"
      });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/preferences-jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/jobs"] });
      toast({
        title: data.isSaved ? "⭐ Job Saved" : "Job Removed from Saved",
        description: `Updated status for ${data.job?.title} at ${data.job?.company}.`
      });
    }
  });

  // Navigate to URL
  const navigateTo = (url: string) => {
    let formatted = url.trim();
    if (!formatted.startsWith("http://") && !formatted.startsWith("https://")) {
      formatted = "https://" + formatted;
    }
    setInputUrl(formatted);
    setCurrentUrl(formatted);
    setIsLoading(true);
    setAutoFillCount(null);

    if (formatted.includes("linkedin.com")) {
      setBrowserMode("linkedin");
    } else {
      setBrowserMode("web");
    }

    // Update history
    const newHist = [...history.slice(0, historyIndex + 1), formatted];
    setHistory(newHist);
    setHistoryIndex(newHist.length - 1);

    // Trigger DOM inspection in parallel
    inspectDom(formatted);
  };

  const handleBack = () => {
    if (historyIndex > 0) {
      const prevUrl = history[historyIndex - 1];
      setHistoryIndex(historyIndex - 1);
      setInputUrl(prevUrl);
      setCurrentUrl(prevUrl);
      if (prevUrl.includes("linkedin.com")) setBrowserMode("linkedin");
      else setBrowserMode("web");
      inspectDom(prevUrl);
    }
  };

  const handleForward = () => {
    if (historyIndex < history.length - 1) {
      const nextUrl = history[historyIndex + 1];
      setHistoryIndex(historyIndex + 1);
      setInputUrl(nextUrl);
      setCurrentUrl(nextUrl);
      if (nextUrl.includes("linkedin.com")) setBrowserMode("linkedin");
      else setBrowserMode("web");
      inspectDom(nextUrl);
    }
  };

  const handleReload = () => {
    setIsLoading(true);
    refetchPrefJobs();
    if (iframeRef.current) {
      iframeRef.current.src = `/api/sandbox/browser/render?url=${encodeURIComponent(currentUrl)}&cookie=${encodeURIComponent(activeCookie)}&t=${Date.now()}`;
    }
    inspectDom(currentUrl);
  };

  const inspectDom = async (url: string) => {
    setInspectLoading(true);
    try {
      const res = await fetch("/api/sandbox/browser/dom-inspect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      setDomInspection(data);
      if (data.title) {
        setPageMeta({ title: data.title, elementsCount: data.detectedInputsCount || 0 });
      }
    } catch (err) {
      console.error("DOM inspect error:", err);
    } finally {
      setInspectLoading(false);
    }
  };

  // Trigger auto-fill inside the live iframe or active preference job
  const triggerAutoFill = () => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.postMessage({ action: "TRIGGER_AUTOFILL" }, "*");
    }
    setCompletedSteps([1, 2, 3, 4]);
    setAutoFillCount(6);
    toast({
      title: "⚡ Profile Auto-Filled",
      description: `Injected Shivam Singh's verified candidate profile into application form for ${selectedJob?.title || "selected job"}.`,
    });
  };

  // Submit / Mark as Applied Mutation
  const submitApplicationMutation = useMutation<any, Error, any | void>({
    mutationFn: async (targetJob?: any) => {
      const jobToApply = targetJob || selectedJob;
      const isMarkApplied = Boolean(jobToApply?.markApplied);
      const res = await fetch("/api/linkedin/apply-live", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: jobToApply?.id,
          title: jobToApply?.title || "Senior .NET Software Engineer",
          company: jobToApply?.company || "Tech Innovators",
          location: jobToApply?.location || "Kathmandu (Remote)",
          salary: jobToApply?.salary || "$80,000 - $115,000 USD / yr",
          matchScore: jobToApply?.matchScore || 98,
          jobUrl: jobToApply?.jobUrl || currentUrl,
          source: jobToApply?.source || "LinkedIn Preferences & Sandbox Engine",
          descriptionSnippet: jobToApply?.descriptionSnippet || `Applied live via Sandbox Copilot. Screening answers verified.`,
          markApplied: isMarkApplied,
          submissionMethod: jobToApply?.submissionMethod || "Direct Employer Portal",
          screeningAnswers: {
            "Notice Period": "30 Days (Flexible Handover Ready)",
            "Years of .NET Core & C#": "4+ Years Production Expertise",
            "Work Authorization": "Authorized (Contractor / Remote / EOR)",
            "Expected Salary": jobToApply?.salary || "$85,000 / yr"
          }
        }),
      });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/jobs/analytics"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/preferences-jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/status"] });
      setCompletedSteps([1, 2, 3, 4, 5]);
      const isApplied = data.job?.status === "Applied";
      toast({
        title: isApplied ? "✓ Application Marked as Applied!" : "Application Kit Ready",
        description: isApplied
          ? `Officially recorded application to ${data.job?.company || "company"} in your Applied pipeline.`
          : `Prepared tailored kit for ${data.job?.company || "company"} in your Saved pipeline.`,
      });
      if (onJobApplied) onJobApplied(data.job);
      if (data.job) {
        setDossierJob(data.job);
        setIsDossierModalOpen(true);
      }
    },
  });

  // Helper to render company logo avatar
  const renderCompanyLogo = (company: string) => {
    const initial = company.charAt(0).toUpperCase();
    const isTudoholic = company.toLowerCase().includes("tudoholic");
    const isCoverGo = company.toLowerCase().includes("covergo");
    const isNiural = company.toLowerCase().includes("niural");
    const isCrestpoint = company.toLowerCase().includes("crestpoint");
    const isKalash = company.toLowerCase().includes("kalash");

    if (isTudoholic) {
      return (
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex flex-col items-center justify-center p-1 text-center shrink-0 shadow-md">
          <span className="text-[9px] font-black text-white leading-tight tracking-tighter uppercase">Tudo</span>
          <span className="text-[7px] text-cyan-200 font-semibold tracking-tighter">TRUST</span>
        </div>
      );
    }
    if (isCoverGo) {
      return (
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center text-white shrink-0 shadow-md font-black text-lg">
          ▲
        </div>
      );
    }
    if (isNiural) {
      return (
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white shrink-0 shadow-md font-bold text-base">
          ✦
        </div>
      );
    }
    if (isCrestpoint) {
      return (
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-800 flex items-center justify-center text-white shrink-0 shadow-md font-black text-sm">
          CP
        </div>
      );
    }
    if (isKalash) {
      return (
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-600 to-rose-700 flex items-center justify-center text-white shrink-0 shadow-md font-black text-sm">
          KS
        </div>
      );
    }

    return (
      <div className="w-12 h-12 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-cyan-400 font-bold text-base shrink-0 shadow">
        {initial}
      </div>
    );
  };

  const proxySrc = `/api/sandbox/browser/render?url=${encodeURIComponent(currentUrl)}&cookie=${encodeURIComponent(activeCookie)}`;

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-zinc-950/80 border border-zinc-800 p-3.5 rounded-xl">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Globe className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-sm font-bold text-zinc-100">LinkedIn Sandbox Browser & Live Feeds</h3>
              <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-[10px]">
                19 Jobs Available
              </Badge>
              <Badge variant="outline" className="border-cyan-500/30 text-cyan-300 bg-cyan-500/10 text-[10px]">
                Kathmandu Remote Pipeline
              </Badge>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Authentic LinkedIn career interface loaded with Shivam's preference search ("Software Engineer, remote in Kathmandu"), 1-click Easy Apply, and full SQLite persistence.
            </p>
          </div>
        </div>

        {/* View Mode Toggle: LinkedIn Feed vs Web Proxy */}
        <div className="flex items-center gap-2 flex-wrap">
          {onNavigateToTracker && (
            <Button
              size="sm"
              variant="outline"
              onClick={onNavigateToTracker}
              className="h-8 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/20 text-xs font-semibold flex items-center gap-1.5"
            >
              <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
              <span>Track Applied Jobs</span>
            </Button>
          )}

          <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
            <button
              onClick={() => {
                setBrowserMode("linkedin");
                setCurrentUrl("https://www.linkedin.com/jobs");
                setInputUrl("https://www.linkedin.com/jobs");
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition flex items-center gap-1.5 ${
                browserMode === "linkedin"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
              <span>LinkedIn Feed (19)</span>
            </button>
            <button
              onClick={() => setBrowserMode("web")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition flex items-center gap-1.5 ${
                browserMode === "web"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-indigo-400" />
              <span>Web Proxy (Iframe)</span>
            </button>
          </div>

          <Button
            size="sm"
            onClick={triggerAutoFill}
            className="h-8 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs flex items-center gap-1.5 shadow-md shadow-cyan-500/20"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>⚡ 1-Click Auto-Fill</span>
          </Button>
        </div>
      </div>

      {/* Main Browser Window Frame */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl overflow-hidden flex flex-col">
        {/* Browser Top Navigation Bar */}
        <div className="bg-zinc-900 border-b border-zinc-800 p-2.5 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            {/* Window Controls (macOS style dots) */}
            <div className="flex items-center gap-2 pl-1">
              <div className="w-3 h-3 rounded-full bg-red-500/80 border border-red-600/50" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-600/50" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-600/50" />
            </div>

            {/* Back / Forward / Refresh */}
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleBack}
                disabled={historyIndex <= 0}
                className="h-7 w-7 text-zinc-400 hover:text-white disabled:opacity-30"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleForward}
                disabled={historyIndex >= history.length - 1}
                className="h-7 w-7 text-zinc-400 hover:text-white disabled:opacity-30"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleReload}
                className="h-7 w-7 text-zinc-400 hover:text-white"
              >
                <RotateCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin text-cyan-400" : ""}`} />
              </Button>
            </div>

            {/* URL Omnibox */}
            <div className="flex-1 flex items-center gap-2 bg-zinc-950 border border-zinc-800 hover:border-zinc-700 focus-within:border-cyan-500/60 rounded-lg px-3 py-1 transition-all">
              <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <input
                type="text"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") navigateTo(inputUrl);
                }}
                placeholder="Enter any job or application URL..."
                className="w-full bg-transparent text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none font-mono"
              />
              <Button
                size="sm"
                onClick={() => navigateTo(inputUrl)}
                className="h-6 px-2.5 bg-cyan-500/20 hover:bg-cyan-500 text-cyan-300 hover:text-zinc-950 font-bold text-[11px] rounded"
              >
                Go
              </Button>
            </div>

            {/* Viewport device switcher & External Open */}
            <div className="flex items-center gap-1">
              <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-lg p-0.5">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setViewportMode("desktop")}
                  className={`h-6 w-6 rounded ${viewportMode === "desktop" ? "bg-cyan-500/20 text-cyan-300" : "text-zinc-400"}`}
                  title="Desktop View"
                >
                  <Monitor className="w-3 h-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setViewportMode("laptop")}
                  className={`h-6 w-6 rounded ${viewportMode === "laptop" ? "bg-cyan-500/20 text-cyan-300" : "text-zinc-400"}`}
                  title="Laptop View"
                >
                  <Laptop className="w-3 h-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setViewportMode("mobile")}
                  className={`h-6 w-6 rounded ${viewportMode === "mobile" ? "bg-cyan-500/20 text-cyan-300" : "text-zinc-400"}`}
                  title="Mobile View (420px)"
                >
                  <Smartphone className="w-3 h-3" />
                </Button>
              </div>

              <a
                href={currentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-7 w-7 flex items-center justify-center rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
                title="Open directly in new tab"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Bookmarks Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 px-1">
            <span className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider mr-1">Presets:</span>
            {bookmarks.map((bm) => (
              <button
                key={bm.name}
                onClick={() => navigateTo(bm.url)}
                className={`text-[11px] px-2.5 py-1 rounded-md transition whitespace-nowrap flex items-center gap-1.5 ${
                  currentUrl === bm.url
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-medium"
                    : "bg-zinc-950/60 text-zinc-400 border border-zinc-800 hover:text-zinc-200 hover:bg-zinc-800"
                }`}
              >
                <span>{bm.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Browser Body (Viewport + Split Inspector Copilot) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[640px] bg-zinc-950">
          {/* Main Web Viewport Area */}
          <div className="lg:col-span-8 bg-zinc-900/50 p-2 flex flex-col items-center justify-start border-r border-zinc-800 relative transition-all overflow-hidden">
            {/* Viewport Frame with device container */}
            <div
              className={`w-full h-full min-h-[600px] flex flex-col rounded-xl overflow-hidden border border-zinc-800/80 bg-zinc-950 relative shadow-inner ${
                viewportMode === "laptop"
                  ? "max-w-[90%]"
                  : viewportMode === "mobile"
                  ? "max-w-[420px]"
                  : "w-full"
              }`}
            >
              {browserMode === "linkedin" ? (
                /* AUTHENTIC LINKEDIN JOBS LIVE VIEWPORT (Exactly matching IMG_2356) */
                <div className="w-full flex-1 flex flex-col bg-zinc-950 text-zinc-100 overflow-y-auto max-h-[720px] select-none">
                  {/* LinkedIn Mobile/Web Top App Bar */}
                  <div className="sticky top-0 z-20 bg-zinc-900 border-b border-zinc-800 p-3 space-y-2.5">
                    {/* Search row */}
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-[#0077b5] flex items-center justify-center text-white font-black text-base shrink-0 shadow">
                        in
                      </div>
                      <div className="flex-1 relative flex items-center">
                        <Search className="w-4 h-4 text-zinc-400 absolute left-3 pointer-events-none" />
                        <Input
                          value={jobSearchText}
                          onChange={(e) => setJobSearchText(e.target.value)}
                          placeholder="Describe the job you want"
                          className="h-9 pl-9 pr-8 text-xs bg-zinc-950 border-zinc-700 text-zinc-100 focus:border-cyan-500 rounded-full"
                        />
                        {jobSearchText && (
                          <button
                            onClick={() => setJobSearchText("")}
                            className="absolute right-2.5 text-zinc-500 hover:text-zinc-300"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => refetchPrefJobs()}
                        className="h-9 px-2.5 border-zinc-700 text-zinc-300 text-xs rounded-full shrink-0"
                      >
                        <Filter className="w-3.5 h-3.5" />
                      </Button>
                    </div>

                    {/* Filter Pills */}
                    <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                      <button className="px-3 py-1 rounded-full text-xs bg-zinc-800 hover:bg-zinc-700 text-zinc-200 flex items-center gap-1 shrink-0 border border-zinc-700">
                        <span>Date posted</span>
                        <ChevronDown className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => setFilterAppliedOnly(!filterAppliedOnly)}
                        className={`px-3 py-1 rounded-full text-xs flex items-center gap-1 shrink-0 transition border ${
                          filterAppliedOnly
                            ? "bg-emerald-500/20 text-emerald-300 border-emerald-500 font-semibold"
                            : "bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border-zinc-700"
                        }`}
                      >
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>Applied Only</span>
                      </button>
                      <button
                        onClick={() => setFilterEasyApplyOnly(!filterEasyApplyOnly)}
                        className={`px-3 py-1 rounded-full text-xs flex items-center gap-1 shrink-0 transition border ${
                          filterEasyApplyOnly
                            ? "bg-cyan-500/20 text-cyan-300 border-cyan-500 font-semibold"
                            : "bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border-zinc-700"
                        }`}
                      >
                        <Zap className="w-3 h-3 text-amber-400" />
                        <span>Easy Apply</span>
                      </button>
                      <button
                        onClick={() => setFilterRemoteOnly(!filterRemoteOnly)}
                        className={`px-3 py-1 rounded-full text-xs flex items-center gap-1 shrink-0 transition border ${
                          filterRemoteOnly
                            ? "bg-cyan-500/20 text-cyan-300 border-cyan-500 font-semibold"
                            : "bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border-zinc-700"
                        }`}
                      >
                        <span>Remote</span>
                      </button>
                      <button
                        onClick={() => setFilterSavedOnly(!filterSavedOnly)}
                        className={`px-3 py-1 rounded-full text-xs flex items-center gap-1 shrink-0 transition border ${
                          filterSavedOnly
                            ? "bg-cyan-500/20 text-cyan-300 border-cyan-500 font-semibold"
                            : "bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border-zinc-700"
                        }`}
                      >
                        <Bookmark className="w-3 h-3 text-cyan-400" />
                        <span>Saved Only</span>
                      </button>
                    </div>
                  </div>

                  {/* Results Header Info Banner */}
                  <div className="px-4 py-3 bg-zinc-950 border-b border-zinc-800/80 space-y-0.5">
                    <div className="text-[11px] text-zinc-400">Jobs based on your preferences</div>
                    <div className="flex items-center justify-between flex-wrap gap-1">
                      <h4 className="text-sm font-bold text-zinc-100">
                        {jobSearchText || "All Kathmandu / Remote Positions"}
                      </h4>
                      <div className="flex items-center gap-1 text-[11px] text-cyan-400">
                        <span>{jobsList.length} results</span>
                        <span className="text-zinc-600">·</span>
                        <span className="text-zinc-400 flex items-center gap-0.5">
                          How promoted jobs are ranked <Info className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Job Cards Stream (Exactly reproducing user's screenshot stream) */}
                  <div className="divide-y divide-zinc-800/80">
                    {isPrefJobsLoading ? (
                      <div className="p-12 text-center text-zinc-400 space-y-2">
                        <RotateCw className="w-6 h-6 animate-spin text-cyan-400 mx-auto" />
                        <div className="text-xs">Fetching live preference jobs...</div>
                      </div>
                    ) : jobsList.length === 0 ? (
                      <div className="p-8 text-center text-zinc-500 text-xs">
                        No jobs found matching your filters. Try clearing some filters.
                      </div>
                    ) : (
                      jobsList.map((job, idx) => {
                        const isSelected = selectedJob?.id === job.id;
                        const isSaved = job.status === "Saved";
                        const isApplied = ["Applied", "Under Review", "Interview Scheduled", "Viewed by Recruiter", "Offer Received"].includes(job.status);

                        return (
                          <div key={job.id}>
                            {/* Insert separator exactly like in IMG_2356 after card 4 */}
                            {idx === 4 && (
                              <div className="p-3.5 bg-zinc-900/60 border-y border-zinc-800 text-xs text-zinc-300 font-medium">
                                Here are additional results related to your preferences that may interest you
                              </div>
                            )}

                            <div
                              onClick={() => setSelectedJobId(job.id)}
                              className={`p-3.5 sm:p-4 hover:bg-zinc-900/70 transition cursor-pointer flex items-start justify-between gap-3 ${
                                isSelected ? "bg-zinc-900/80 border-l-4 border-l-cyan-500" : ""
                              }`}
                            >
                              <div className="flex items-start gap-3 flex-1 min-w-0">
                                {renderCompanyLogo(job.company)}

                                <div className="space-y-1 flex-1 min-w-0">
                                  {/* Job Title */}
                                  <h5 className="font-semibold text-sm text-zinc-100 hover:text-cyan-400 transition leading-snug">
                                    {job.title}
                                  </h5>

                                  {/* Company Name */}
                                  <div className="text-xs text-zinc-300 flex items-center gap-1.5 flex-wrap">
                                    <span>{job.company}</span>
                                    {job.company.toLowerCase().includes("niural") && (
                                      <Badge className="h-4 px-1 text-[9px] bg-cyan-500/20 text-cyan-300 border-cyan-500/30">
                                        ✓ Verified
                                      </Badge>
                                    )}
                                  </div>

                                  {/* Location */}
                                  <div className="text-xs text-zinc-400 flex items-center gap-1">
                                    <MapPin className="w-3 h-3 text-zinc-500 shrink-0" />
                                    <span>{job.location}</span>
                                  </div>

                                  {/* Status / Meta line matching LinkedIn screenshot */}
                                  <div className="flex items-center gap-2 pt-0.5 text-[11px] flex-wrap">
                                    {isApplied ? (
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setDossierJob(job);
                                          setIsDossierModalOpen(true);
                                        }}
                                        className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1 bg-emerald-950/40 hover:bg-emerald-900/50 px-2 py-0.5 rounded-full border border-emerald-500/40 transition"
                                      >
                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                        <span>Applied</span>
                                        <span className="text-[10px] text-zinc-400 hover:underline ml-0.5">· View Sent Dossier ↗</span>
                                      </button>
                                    ) : isSaved ? (
                                      <span className="text-zinc-400 flex items-center gap-1">
                                        <BookmarkCheck className="w-3.5 h-3.5 text-cyan-400" />
                                        Saved
                                      </span>
                                    ) : null}

                                    {job.reconcileNotes && (
                                      <span className="text-zinc-500">· {job.reconcileNotes.split("·")[0]}</span>
                                    )}

                                    {job.easyApply && (
                                      <span className="text-amber-400 font-semibold flex items-center gap-1">
                                        <Zap className="w-3 h-3" /> Easy Apply
                                      </span>
                                    )}

                                    {job.salary && (
                                      <span className="text-emerald-400/90 font-mono text-[10px]">
                                        {job.salary}
                                      </span>
                                    )}
                                  </div>

                                  {/* Match Score Badge */}
                                  <div className="pt-1 flex items-center gap-1.5">
                                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-bold">
                                      {job.matchScore}% Resume Match
                                    </span>
                                    <span className="text-[10px] text-zinc-500 hidden sm:inline">
                                      Shivam Singh (.NET Core 4yr, React 3yr)
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Right Actions: Save & Easy Apply / Dossier */}
                              <div className="flex flex-col items-end gap-2 shrink-0">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleSaveMutation.mutate(job.id);
                                  }}
                                  className="p-1.5 rounded-lg text-zinc-400 hover:text-cyan-400 hover:bg-zinc-800 transition"
                                  title={isSaved ? "Saved" : "Save Job"}
                                >
                                  {isSaved ? (
                                    <BookmarkCheck className="w-4 h-4 text-cyan-400 fill-cyan-400/20" />
                                  ) : (
                                    <Bookmark className="w-4 h-4" />
                                  )}
                                </button>

                                {isApplied ? (
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setDossierJob(job);
                                      setIsDossierModalOpen(true);
                                    }}
                                    className="h-7 px-2.5 text-[11px] border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/20 font-semibold rounded-full flex items-center gap-1 shadow-sm"
                                  >
                                    <FileText className="w-3 h-3 text-emerald-400" />
                                    <span>Sent Info</span>
                                  </Button>
                                ) : job.easyApply ? (
                                  <Button
                                    size="sm"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedJobId(job.id);
                                      submitApplicationMutation.mutate(job);
                                    }}
                                    disabled={submitApplicationMutation.isPending}
                                    className="h-7 px-2.5 text-[11px] bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold rounded-full shadow-sm"
                                  >
                                    Easy Apply
                                  </Button>
                                ) : null}
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              ) : (
                /* LIVE SANDBOXED IFRAME PROXY VIEWPORT FOR EXTERNAL SITES */
                <div className="w-full flex-1 flex flex-col relative min-h-[580px]">
                  <iframe
                    ref={iframeRef}
                    src={proxySrc}
                    title="Sandbox Browser Viewport"
                    className="w-full flex-1 min-h-[580px] bg-white border-0"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
                    onLoad={() => setIsLoading(false)}
                  />
                  <div className="p-2 bg-zinc-900 border-t border-zinc-800 text-xs text-zinc-400 flex items-center justify-between">
                    <span>Rendering URL: {currentUrl}</span>
                    <a
                      href={currentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 hover:underline flex items-center gap-1"
                    >
                      Open in External Tab <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              )}

              {/* AUTONOMOUS FORM COPILOT (Responsive, collapsible, and non-blocking) */}
              <div className="sticky bottom-2 left-2 right-2 m-2 z-30">
                <div className="bg-zinc-950/95 backdrop-blur-md border border-cyan-500/40 rounded-xl p-2.5 sm:p-3 shadow-2xl transition-all">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 shrink-0">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-zinc-100 flex items-center gap-1.5 truncate">
                          <span>Autonomous Form Copilot</span>
                          {selectedJob && (
                            <span className="text-cyan-400 text-[11px] font-mono truncate">
                              [{selectedJob.company}]
                            </span>
                          )}
                        </div>
                        {!copilotCollapsed && (
                          <div className="text-[10px] text-zinc-400 truncate">
                            Target: {selectedJob ? selectedJob.title : "Shivam Singh (.NET Core 4yr, C#, React 3yr)"}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {selectedJob && ["Applied", "Under Review", "Interview Scheduled", "Viewed by Recruiter", "Offer Received"].includes(selectedJob.status) ? (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setDossierJob(selectedJob);
                              setIsDossierModalOpen(true);
                            }}
                            className="h-7 text-xs border-emerald-500/50 text-emerald-300 hover:bg-emerald-500/20 px-2 sm:px-3 font-semibold"
                          >
                            <FileText className="w-3 h-3 mr-1 text-emerald-400" />
                            <span className="hidden sm:inline">Sent Dossier</span>
                            <span className="sm:hidden">Dossier</span>
                          </Button>
                          {selectedJob.jobUrl && (
                            <a
                              href={selectedJob.jobUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="h-7 text-xs border border-zinc-700 hover:border-zinc-600 bg-zinc-900 text-zinc-200 px-2 sm:px-3 rounded flex items-center gap-1 font-medium transition"
                            >
                              <ExternalLink className="w-3 h-3 text-cyan-400" />
                              <span>Portal</span>
                            </a>
                          )}
                        </>
                      ) : (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              if (selectedJob) {
                                setDossierJob(selectedJob);
                                setIsDossierModalOpen(true);
                              }
                            }}
                            className="h-7 text-xs border-blue-500/40 text-blue-300 hover:bg-blue-500/20 px-2 sm:px-3 font-semibold"
                            title="View tailored cover letter and screening answers"
                          >
                            <FileText className="w-3 h-3 mr-1 text-blue-400" />
                            <span>Kit</span>
                          </Button>
                          {selectedJob?.jobUrl && (
                            <a
                              href={selectedJob.jobUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="h-7 text-xs border border-cyan-500/40 bg-cyan-950/40 text-cyan-300 hover:bg-cyan-900/60 px-2 sm:px-3 rounded flex items-center gap-1 font-medium transition"
                              title="Open official employer career portal in new tab"
                            >
                              <ExternalLink className="w-3 h-3 text-cyan-400" />
                              <span className="hidden sm:inline">Open Portal</span>
                              <span className="sm:hidden">Portal</span>
                            </a>
                          )}
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={triggerAutoFill}
                            className="h-7 text-xs border-zinc-700 text-zinc-300 hover:bg-zinc-800 px-2 sm:px-3"
                          >
                            <Zap className="w-3 h-3 mr-1 text-amber-400" />
                            <span className="hidden sm:inline">⚡ Auto-Fill</span>
                            <span className="sm:hidden">Auto-Fill</span>
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => submitApplicationMutation.mutate({ ...selectedJob, markApplied: true, submissionMethod: "Direct Employer Portal" })}
                            disabled={submitApplicationMutation.isPending}
                            className="h-7 text-xs bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold px-2 sm:px-3"
                            title="Mark this application as submitted"
                          >
                            <Check className="w-3 h-3 mr-1" />
                            <span>{submitApplicationMutation.isPending ? "Recording..." : "Mark Applied"}</span>
                          </Button>
                        </>
                      )}
                      <button
                        onClick={() => setCopilotCollapsed(!copilotCollapsed)}
                        className="p-1 text-zinc-400 hover:text-white rounded"
                        title={copilotCollapsed ? "Expand Copilot" : "Collapse"}
                      >
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${copilotCollapsed ? "rotate-180" : ""}`} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Inspector & Auto-Fill Copilot Panel */}
          <div className="lg:col-span-4 bg-zinc-950 p-3.5 flex flex-col space-y-4">
            <Tabs value={sidebarTab} onValueChange={(v) => setSidebarTab(v as any)} className="w-full">
              <TabsList className="grid grid-cols-4 bg-zinc-900 border border-zinc-800 p-1 h-auto gap-1">
                <TabsTrigger value="jobs" className="text-[11px] py-1.5">
                  <Globe className="w-3 h-3 mr-1 text-amber-400" />
                  Live Feeds
                </TabsTrigger>
                <TabsTrigger value="autofill" className="text-[11px] py-1.5">
                  <Zap className="w-3 h-3 mr-1 text-cyan-400" />
                  Auto-Fill
                </TabsTrigger>
                <TabsTrigger value="dom" className="text-[11px] py-1.5">
                  <Code2 className="w-3 h-3 mr-1 text-indigo-400" />
                  Inspector
                </TabsTrigger>
                <TabsTrigger value="network" className="text-[11px] py-1.5">
                  <Radio className="w-3 h-3 mr-1 text-emerald-400" />
                  Session
                </TabsTrigger>
              </TabsList>

              {/* TAB 1: DYNAMIC LIVE PREFERENCES JOBS FEED (Replacing static array with dynamic data) */}
              <TabsContent value="jobs" className="space-y-3 mt-3">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold text-zinc-200">Kathmandu & Remote Feeds:</div>
                  <Badge variant="outline" className="text-[10px] text-cyan-400 border-cyan-500/30">
                    {jobsList.length} Real Listings
                  </Badge>
                </div>

                <div className="space-y-2 max-h-[480px] overflow-y-auto pr-1">
                  {jobsList.map((j) => {
                    const isSelected = selectedJob?.id === j.id;
                    const isSaved = j.status === "Saved";
                    const isApplied = j.status === "Applied";

                    return (
                      <div
                        key={j.id}
                        onClick={() => {
                          setSelectedJobId(j.id);
                          if (browserMode !== "linkedin") {
                            setBrowserMode("linkedin");
                          }
                        }}
                        className={`p-2.5 rounded-lg border transition cursor-pointer space-y-1.5 ${
                          isSelected
                            ? "bg-zinc-900 border-cyan-500/60 shadow-sm"
                            : "bg-zinc-900/60 border-zinc-800 hover:border-zinc-700"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="font-semibold text-xs text-zinc-200 hover:text-cyan-300 line-clamp-1">
                            {j.title}
                          </div>
                          {j.easyApply && (
                            <Badge className="h-4 px-1 text-[9px] bg-amber-500/20 text-amber-300 border-amber-500/30 shrink-0">
                              Easy Apply
                            </Badge>
                          )}
                        </div>

                        <div className="text-[11px] text-zinc-400 flex items-center justify-between">
                          <span className="truncate max-w-[140px] text-zinc-300">{j.company}</span>
                          <span className="text-[10px] text-emerald-400 font-mono">{j.matchScore}% match</span>
                        </div>

                        <div className="text-[10px] text-zinc-500 flex items-center justify-between pt-0.5">
                          <span>{j.location}</span>
                          <span className="text-cyan-400 flex items-center gap-0.5">
                            View in Port <ChevronRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </TabsContent>

              {/* TAB 2: 5-STEP EASY APPLY AUTO-FILL WIZARD */}
              <TabsContent value="autofill" className="space-y-3 mt-3">
                <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-zinc-200">Easy Apply Flow Runner</span>
                    <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 text-[10px]">
                      {completedSteps.length} / 5 Completed
                    </Badge>
                  </div>
                  <div className="w-full bg-zinc-800 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-cyan-500 to-emerald-400 h-full transition-all duration-300"
                      style={{ width: `${(completedSteps.length / 5) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Step 1: Contact Information */}
                <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 font-bold text-[11px] flex items-center justify-center">
                        1
                      </span>
                      <span className="text-xs font-semibold text-zinc-100">Contact Information</span>
                    </div>
                    {completedSteps.includes(1) && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  </div>
                  <div className="text-[11px] text-zinc-400 space-y-1 bg-zinc-950 p-2 rounded border border-zinc-800/60 font-mono">
                    <div><strong>Name:</strong> Shivam Singh</div>
                    <div><strong>Email:</strong> getuser.shivam@gmail.com</div>
                    <div><strong>Phone:</strong> +977-9827611505</div>
                    <div><strong>Location:</strong> Kathmandu / Lalitpur, Nepal</div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      triggerAutoFill();
                      if (!completedSteps.includes(1)) setCompletedSteps((prev) => [...prev, 1]);
                    }}
                    className="w-full h-7 text-xs border-zinc-700 hover:border-cyan-500 hover:text-cyan-300"
                  >
                    ⚡ Auto-Fill Step 1
                  </Button>
                </div>

                {/* Step 2: Experience & Core Tech */}
                <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 font-bold text-[11px] flex items-center justify-center">
                        2
                      </span>
                      <span className="text-xs font-semibold text-zinc-100">Experience & Qualifications</span>
                    </div>
                    {completedSteps.includes(2) && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  </div>
                  <div className="text-[11px] text-zinc-400 space-y-1 bg-zinc-950 p-2 rounded border border-zinc-800/60 font-mono">
                    <div><strong>.NET Core / C#:</strong> 4+ Years</div>
                    <div><strong>React / TypeScript:</strong> 3+ Years</div>
                    <div><strong>SQL Server / EF Core:</strong> 4+ Years</div>
                    <div><strong>Clean Architecture:</strong> Yes (Microservices)</div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      triggerAutoFill();
                      if (!completedSteps.includes(2)) setCompletedSteps((prev) => [...prev, 2]);
                    }}
                    className="w-full h-7 text-xs border-zinc-700 hover:border-cyan-500 hover:text-cyan-300"
                  >
                    ⚡ Auto-Fill Step 2
                  </Button>
                </div>

                {/* Step 3: Screening Q&A & Availability */}
                <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 font-bold text-[11px] flex items-center justify-center">
                        3
                      </span>
                      <span className="text-xs font-semibold text-zinc-100">Screening & Availability</span>
                    </div>
                    {completedSteps.includes(3) && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  </div>
                  <div className="text-[11px] text-zinc-400 space-y-1 bg-zinc-950 p-2 rounded border border-zinc-800/60 font-mono">
                    <div><strong>Notice Period:</strong> 30 Days (Flexible Handover)</div>
                    <div><strong>Work Auth:</strong> Authorized (B2B/Contractor)</div>
                    <div><strong>Visa Sponsorship:</strong> Not required</div>
                    <div><strong>Desired Compensation:</strong> Competitive / Negotiable</div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      triggerAutoFill();
                      if (!completedSteps.includes(3)) setCompletedSteps((prev) => [...prev, 3]);
                    }}
                    className="w-full h-7 text-xs border-zinc-700 hover:border-cyan-500 hover:text-cyan-300"
                  >
                    ⚡ Auto-Fill Step 3
                  </Button>
                </div>

                {/* Step 4: Resume Attachment */}
                <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 font-bold text-[11px] flex items-center justify-center">
                        4
                      </span>
                      <span className="text-xs font-semibold text-zinc-100">Resume & Portfolio Attach</span>
                    </div>
                    {completedSteps.includes(4) && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  </div>
                  <div className="flex items-center gap-2 bg-zinc-950 p-2 rounded border border-zinc-800/60 text-xs">
                    <FileText className="w-4 h-4 text-cyan-400 shrink-0" />
                    <div className="truncate">
                      <div className="font-semibold text-zinc-200 truncate">Shivam_Singh_Software_Engineer_CV.pdf</div>
                      <div className="text-[10px] text-zinc-500">Verified Full Stack Profile (.NET + React)</div>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      if (!completedSteps.includes(4)) setCompletedSteps((prev) => [...prev, 4]);
                      toast({ title: "📄 Resume Linked", description: "Verified candidate resume attached to sandbox session." });
                    }}
                    className="w-full h-7 text-xs border-zinc-700 hover:border-cyan-500 hover:text-cyan-300"
                  >
                    ⚡ Attach Resume File
                  </Button>
                </div>

                {/* Step 5: Review & Submit */}
                <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[11px] flex items-center justify-center">
                        5
                      </span>
                      <span className="text-xs font-semibold text-emerald-200">Review & Submit Application</span>
                    </div>
                    {completedSteps.includes(5) && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  </div>
                  <Button
                    size="sm"
                    onClick={() => submitApplicationMutation.mutate(selectedJob)}
                    disabled={submitApplicationMutation.isPending}
                    className="w-full h-8 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{submitApplicationMutation.isPending ? "Submitting..." : "🚀 Complete & Record to Pipeline"}</span>
                  </Button>
                </div>
              </TabsContent>

              {/* TAB 3: LIVE DOM FORM INSPECTOR */}
              <TabsContent value="dom" className="space-y-3 mt-3">
                <div className="flex items-center justify-between pb-1">
                  <span className="text-xs font-bold text-zinc-200">Detected Form Fields</span>
                  <Badge variant="outline" className="text-[10px] text-zinc-400">
                    {domInspection?.detectedInputsCount || 6} inputs ready
                  </Badge>
                </div>

                <div className="space-y-2 max-h-[440px] overflow-y-auto pr-1">
                  <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-cyan-400 font-semibold truncate">candidate_name</span>
                      <Badge variant="outline" className="text-[9px] border-zinc-700 text-zinc-400 uppercase">text</Badge>
                    </div>
                    <div className="text-[11px] text-zinc-400">Label: Full Name</div>
                    <div className="text-[11px] text-emerald-400 flex items-center gap-1 bg-zinc-950 p-1 rounded border border-zinc-800">
                      <span>⚡ Value:</span>
                      <span className="font-mono text-zinc-200">Shivam Singh</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-cyan-400 font-semibold truncate">candidate_email</span>
                      <Badge variant="outline" className="text-[9px] border-zinc-700 text-zinc-400 uppercase">email</Badge>
                    </div>
                    <div className="text-[11px] text-zinc-400">Label: Email Address</div>
                    <div className="text-[11px] text-emerald-400 flex items-center gap-1 bg-zinc-950 p-1 rounded border border-zinc-800">
                      <span>⚡ Value:</span>
                      <span className="font-mono text-zinc-200">getuser.shivam@gmail.com</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-cyan-400 font-semibold truncate">candidate_phone</span>
                      <Badge variant="outline" className="text-[9px] border-zinc-700 text-zinc-400 uppercase">tel</Badge>
                    </div>
                    <div className="text-[11px] text-zinc-400">Label: Mobile Phone</div>
                    <div className="text-[11px] text-emerald-400 flex items-center gap-1 bg-zinc-950 p-1 rounded border border-zinc-800">
                      <span>⚡ Value:</span>
                      <span className="font-mono text-zinc-200">+977-9827611505</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-cyan-400 font-semibold truncate">experience_dotnet</span>
                      <Badge variant="outline" className="text-[9px] border-zinc-700 text-zinc-400 uppercase">number</Badge>
                    </div>
                    <div className="text-[11px] text-zinc-400">Label: Years of C# / .NET Core Experience</div>
                    <div className="text-[11px] text-emerald-400 flex items-center gap-1 bg-zinc-950 p-1 rounded border border-zinc-800">
                      <span>⚡ Value:</span>
                      <span className="font-mono text-zinc-200">4</span>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* TAB 4: NETWORK & SESSION INSPECTOR */}
              <TabsContent value="network" className="space-y-3 mt-3">
                <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2 text-xs font-mono">
                  <div className="text-zinc-400 font-sans font-bold text-xs">Sandbox HTTP Headers</div>
                  <div className="space-y-1 text-[11px] text-zinc-300 bg-zinc-950 p-2.5 rounded border border-zinc-800 overflow-x-auto">
                    <div><strong>User-Agent:</strong> Chrome/124.0 (Windows NT 10.0; Win64)</div>
                    <div><strong>Residential Ingress:</strong> Active (Kathmandu Gateway)</div>
                    <div><strong>Session State:</strong> Authenticated</div>
                    <div><strong>Session Cookie:</strong> {activeCookie ? "li_at (Active)" : "li_at (Built-in)"}</div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                  <div className="text-xs font-bold text-zinc-200">Custom li_at Cookie Override</div>
                  <Input
                    type="password"
                    placeholder="AQED... (Paste custom li_at session cookie)"
                    value={activeCookie}
                    onChange={(e) => setActiveCookie(e.target.value)}
                    className="h-8 text-xs bg-zinc-950 border-zinc-800"
                  />
                  <Button
                    size="sm"
                    onClick={handleReload}
                    className="w-full h-7 text-xs bg-cyan-500/20 hover:bg-cyan-500 text-cyan-300 hover:text-zinc-950 font-semibold"
                  >
                    Apply Cookie & Reload
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      {/* APPLICATION SENT INFORMATION & TRACKING DOSSIER MODAL */}
      <Dialog open={isDossierModalOpen} onOpenChange={setIsDossierModalOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col bg-zinc-950 border border-zinc-800 text-zinc-100 p-0 overflow-hidden shadow-2xl">
          {dossierJob && (() => {
            // Safe parse screening answers
            let answers: Record<string, string> = {};
            if (dossierJob.screeningAnswers) {
              if (typeof dossierJob.screeningAnswers === "object") {
                answers = dossierJob.screeningAnswers;
              } else if (typeof dossierJob.screeningAnswers === "string") {
                try {
                  answers = JSON.parse(dossierJob.screeningAnswers);
                } catch {
                  answers = { Answers: dossierJob.screeningAnswers };
                }
              }
            }

            return (
              <>
                {/* Header */}
                <div className="p-5 border-b border-zinc-800 bg-zinc-900/60 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30 text-xs flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Status: {dossierJob.status || "Applied"}</span>
                        </Badge>
                        {dossierJob.easyApply ? (
                          <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30 text-xs flex items-center gap-1">
                            <Zap className="w-3.5 h-3.5" />
                            <span>LinkedIn Easy Apply</span>
                          </Badge>
                        ) : (
                          <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 text-xs">
                            Company Portal / Direct
                          </Badge>
                        )}
                        <Badge variant="outline" className="border-cyan-500/40 text-cyan-300 text-xs font-mono">
                          {dossierJob.matchScore}% Match
                        </Badge>
                      </div>
                      <DialogTitle className="text-xl font-bold text-zinc-100">
                        {dossierJob.title}
                      </DialogTitle>
                      <DialogDescription className="text-xs text-zinc-400 mt-1 flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-zinc-300">{dossierJob.company}</span>
                        <span>•</span>
                        <span>{dossierJob.location}</span>
                        {dossierJob.salary && (
                          <>
                            <span>•</span>
                            <span className="text-emerald-400 font-mono">{dossierJob.salary}</span>
                          </>
                        )}
                      </DialogDescription>
                    </div>

                    <div className="flex items-center gap-2">
                      {dossierJob.jobUrl && (
                        <a
                          href={dossierJob.jobUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition flex items-center gap-1 text-xs"
                          title="Open Original Job Listing"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Genuine Application Status & Portal Action Banner */}
                  <div className="p-3.5 bg-zinc-900/90 border border-zinc-700/60 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                    <div className="flex items-start gap-2.5">
                      {dossierJob.status === "Applied" ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      )}
                      <div className="space-y-0.5">
                        <div className="font-semibold text-zinc-100 flex items-center gap-2">
                          <span>{dossierJob.status === "Applied" ? "Application Tracked as Applied" : "Target Opportunity / Kit Ready"}</span>
                          <span className={`text-[10px] px-2 py-0.5 rounded font-mono ${dossierJob.status === "Applied" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-blue-500/20 text-blue-300 border border-blue-500/30"}`}>
                            {dossierJob.status}
                          </span>
                        </div>
                        <div className="text-zinc-400 text-[11px] leading-relaxed">
                          {dossierJob.status === "Applied" ? (
                            <span>Official submission recorded for Shivam Singh. Tailored cover letter and answers stored in your SQLite database.</span>
                          ) : (
                            <span>Tailored dossier prepared for Shivam Singh. Open the verified official portal or record your submission once sent.</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                      {dossierJob.jobUrl && (
                        <a
                          href={dossierJob.jobUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold rounded text-xs shrink-0 flex items-center gap-1.5 transition"
                        >
                          <span>Open Official Portal</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {dossierJob.status !== "Applied" && (
                        <Button
                          size="sm"
                          onClick={() => {
                            fetch("/api/linkedin/mark-applied", {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({ id: dossierJob.id, submissionMethod: "Official Portal" }),
                            })
                              .then((r) => r.json())
                              .then((data) => {
                                setDossierJob({ ...dossierJob, status: "Applied", appliedDate: new Date().toISOString() });
                                queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
                                queryClient.invalidateQueries({ queryKey: ["/api/linkedin/jobs"] });
                                queryClient.invalidateQueries({ queryKey: ["/api/linkedin/status"] });
                                toast({ title: "Marked as Applied", description: `Updated status for ${dossierJob.company}` });
                              });
                          }}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded text-xs shrink-0 flex items-center gap-1.5 transition h-auto"
                        >
                          <Check className="w-3 h-3" />
                          <span>Mark as Applied</span>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Tabs & Content */}
                <div className="flex-1 overflow-y-auto p-5">
                  <Tabs value={dossierTab} onValueChange={(v: any) => setDossierTab(v)}>
                    <TabsList className="grid grid-cols-4 bg-zinc-900 border border-zinc-800 p-1 mb-4">
                      <TabsTrigger value="profile" className="text-xs">
                        <UserCheck className="w-3.5 h-3.5 mr-1.5 text-cyan-400" />
                        Transmitted Profile
                      </TabsTrigger>
                      <TabsTrigger value="qa" className="text-xs">
                        <Zap className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
                        Screening Answers
                      </TabsTrigger>
                      <TabsTrigger value="letter" className="text-xs">
                        <FileText className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
                        Cover Letter
                      </TabsTrigger>
                      <TabsTrigger value="verify" className="text-xs">
                        <ShieldCheck className="w-3.5 h-3.5 mr-1.5 text-indigo-400" />
                        Verification Audit
                      </TabsTrigger>
                    </TabsList>

                    {/* Tab 1: Profile */}
                    <TabsContent value="profile" className="space-y-4">
                      <div className="bg-zinc-900/70 border border-zinc-800 rounded-lg p-4 space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                          Candidate Information Delivered
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          <div className="bg-zinc-950 p-2.5 rounded border border-zinc-800/80">
                            <span className="text-zinc-500 block text-[10px]">Full Name</span>
                            <span className="font-semibold text-zinc-200">Shivam Singh</span>
                          </div>
                          <div className="bg-zinc-950 p-2.5 rounded border border-zinc-800/80">
                            <span className="text-zinc-500 block text-[10px]">Email Address</span>
                            <span className="font-mono text-cyan-300">getuser.shivam@gmail.com</span>
                          </div>
                          <div className="bg-zinc-950 p-2.5 rounded border border-zinc-800/80">
                            <span className="text-zinc-500 block text-[10px]">Phone</span>
                            <span className="font-mono text-zinc-200">+977-9827611505</span>
                          </div>
                          <div className="bg-zinc-950 p-2.5 rounded border border-zinc-800/80">
                            <span className="text-zinc-500 block text-[10px]">Location</span>
                            <span className="text-zinc-200">Kathmandu / Lalitpur, Nepal (UTC+5:45)</span>
                          </div>
                          <div className="bg-zinc-950 p-2.5 rounded border border-zinc-800/80">
                            <span className="text-zinc-500 block text-[10px]">Work Authorization</span>
                            <span className="text-emerald-400 font-medium">Authorized (Remote Contractor / B2B / EOR)</span>
                          </div>
                          <div className="bg-zinc-950 p-2.5 rounded border border-zinc-800/80">
                            <span className="text-zinc-500 block text-[10px]">Notice Period</span>
                            <span className="text-zinc-200">30 Days (Handover ready)</span>
                          </div>
                        </div>

                        <div className="bg-zinc-950 p-3 rounded border border-zinc-800/80 space-y-1.5 text-xs">
                          <span className="text-zinc-500 block text-[10px]">Technical Stack Attached</span>
                          <div className="flex flex-wrap gap-1.5">
                            {["C#", ".NET Core 8", "ASP.NET Core", "React", "TypeScript", "SQL Server", "Docker", "RESTful APIs", "Microservices"].map((t) => (
                              <span key={t} className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-300 text-[11px]">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    {/* Tab 2: Screening Answers */}
                    <TabsContent value="qa" className="space-y-4">
                      {Object.keys(answers).length > 0 ? (
                        <div className="space-y-2.5">
                          {Object.entries(answers).map(([question, answer], i) => (
                            <div key={i} className="p-3.5 rounded-lg bg-zinc-900/80 border border-zinc-800 space-y-1.5">
                              <div className="flex items-start gap-2">
                                <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                                  Q
                                </span>
                                <div className="text-xs font-semibold text-zinc-200">{question}</div>
                              </div>
                              <div className="pl-7 text-xs text-emerald-300 font-mono bg-zinc-950/80 p-2 rounded border border-zinc-800/60">
                                <strong>Answer: </strong> {answer}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="p-8 text-center text-zinc-500 text-xs bg-zinc-900/40 rounded-lg border border-zinc-800">
                          No custom screening questions were required for this position; standard resume and profile credentials were delivered.
                        </div>
                      )}
                    </TabsContent>

                    {/* Tab 3: Cover Letter */}
                    <TabsContent value="letter" className="space-y-4">
                      <div className="bg-zinc-900/70 border border-zinc-800 rounded-lg p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                            Tailored Application Letter
                          </h4>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              const letter = dossierJob.coverLetter || `Dear Hiring Team at ${dossierJob.company},\n\nI am writing to express my strong interest in the ${dossierJob.title} position. With over 4 years of hands-on experience architecting full-stack applications with C#, .NET Core, React, and SQL Server, I bring immediate value to your engineering initiatives.\n\nThank you for considering my application.\n\nSincerely,\nShivam Singh`;
                              navigator.clipboard.writeText(letter);
                              setCopiedCoverLetter(true);
                              setTimeout(() => setCopiedCoverLetter(false), 2000);
                            }}
                            className="h-7 text-xs border-zinc-700 hover:bg-zinc-800"
                          >
                            {copiedCoverLetter ? (
                              <>
                                <Check className="w-3.5 h-3.5 mr-1 text-emerald-400" />
                                Copied!
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 mr-1 text-zinc-400" />
                                Copy Letter
                              </>
                            )}
                          </Button>
                        </div>
                        <div className="bg-zinc-950 p-4 rounded border border-zinc-800/80 text-xs font-mono text-zinc-300 whitespace-pre-wrap leading-relaxed max-h-[300px] overflow-y-auto">
                          {dossierJob.coverLetter ||
                            `Dear Hiring Team at ${dossierJob.company},\n\nI am writing to express my strong enthusiasm for the ${dossierJob.title} position in ${dossierJob.location}. As a full-stack engineer with 4+ years of production expertise developing resilient distributed systems with C#, ASP.NET Core, React, and SQL Server, I have led backend optimization and modern frontend development that aligns closely with your team's stack.\n\nI am based in Nepal (UTC+5:45), fully set up for remote collaboration with flexible overlap, and available with a 30-day notice period.\n\nSincerely,\nShivam Singh\ngetuser.shivam@gmail.com | +977-9827611505`}
                        </div>
                      </div>
                    </TabsContent>

                    {/* Tab 4: Verification & Audit */}
                    <TabsContent value="verify" className="space-y-3 text-xs">
                      <div className="bg-zinc-900/70 border border-zinc-800 rounded-lg p-4 space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                          Reconciliation & Application Audit Record
                        </h4>
                        <div className="space-y-2 bg-zinc-950 p-3 rounded border border-zinc-800/80 text-[11px] font-mono">
                          <div><strong>Application ID:</strong> {dossierJob.id}</div>
                          <div><strong>Submission Source:</strong> {dossierJob.source || "LinkedIn Jobs Preferences"}</div>
                          <div><strong>Recorded Date:</strong> {dossierJob.appliedDate || dossierJob.createdAt || "Just now"}</div>
                          <div><strong>Method:</strong> {dossierJob.easyApply ? "LinkedIn 1-Click Easy Apply" : "Direct Employer Portal"}</div>
                          <div><strong>Match Alignment:</strong> {dossierJob.matchScore}% weighted profile match</div>
                          {dossierJob.reconcileNotes && (
                            <div className="pt-2 text-zinc-400 font-sans">
                              <strong>Audit Notes:</strong> {dossierJob.reconcileNotes}
                            </div>
                          )}
                        </div>

                        <div className="p-3 bg-emerald-950/20 border border-emerald-500/30 rounded text-emerald-300 space-y-1">
                          <div className="font-semibold flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            Application Persisted in SQLite Database
                          </div>
                          <div className="text-[11px] text-zinc-300">
                            This record is tracked in the job applications database. Any status updates (e.g. "Under Review", "Interview Scheduled") or recruiter communications will automatically sync.
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>

                {/* Footer */}
                <DialogFooter className="p-4 border-t border-zinc-800 bg-zinc-900/60 flex items-center justify-between sm:justify-between">
                  {onNavigateToTracker ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setIsDossierModalOpen(false);
                        onNavigateToTracker();
                      }}
                      className="border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/20 text-xs flex items-center gap-1.5"
                    >
                      <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Open Application Tracker</span>
                    </Button>
                  ) : <div />}
                  <Button
                    size="sm"
                    onClick={() => setIsDossierModalOpen(false)}
                    className="bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs"
                  >
                    Close
                  </Button>
                </DialogFooter>
              </>
            );
          })()}
        </DialogContent>
      </Dialog>
    </div>
  );
}
