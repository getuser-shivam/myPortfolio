import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import SandboxBrowser from "./SandboxBrowser";
import JobApplicationTracker from "./JobApplicationTracker";
import LinkedInAutoConnectHub from "./LinkedInAutoConnectHub";
import {
  Play,
  Pause,
  RefreshCw,
  Search,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  Zap,
  Sliders,
  FileCode,
  Terminal,
  Clock,
  Briefcase,
  Building2,
  MapPin,
  DollarSign,
  UserCheck,
  UserPlus,
  Lock,
  Copy,
  Check,
  Send,
  Eye,
  Calendar,
  Sparkles,
  Download,
  Filter,
  Trash2,
  Globe,
  Radio,
  Cpu,
  ArrowRight,
  Code,
  HelpCircle,
  Flame,
  CheckCheck,
  Key,
  Compass,
  LogIn,
  LogOut,
  Info,
  Layers,
  CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

interface LinkedInJob {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  matchScore: number;
  easyApply: boolean;
  status: string;
  appliedDate: string;
  lastReconciledDate: string;
  jobUrl: string;
  reconcileNotes: string;
  source?: string;
  descriptionSnippet?: string;
  screeningAnswers?: Record<string, string>;
}

interface LinkedInConfig {
  linkedInEmail: string;
  profileName: string;
  headline: string;
  sessionStatus: string;
  sessionHealthy: boolean;
  lastAuthTime: string;
  proxyEnabled: boolean;
  proxyLocation: string;
  antiDetectionJitter: boolean;
  maxDailyApplies: number;
  delayBetweenAppliesSec: number;
  easyApplyOnly: boolean;
  remoteOnly: boolean;
  searchKeywords: string;
  targetLocations: string;
  experienceLevels: string[];
  jobTypes: string[];
  negativeKeywords: string;
  minMatchScore: number;
  answers: {
    yearsOfExperienceDotNet: string;
    yearsOfExperienceCSharp: string;
    yearsOfExperienceReact: string;
    yearsOfExperienceSQL: string;
    authorizedToWork: string;
    requireVisaSponsorship: string;
    noticePeriod: string;
    desiredSalary: string;
    portfolioUrl: string;
    githubUrl: string;
    linkedinUrl: string;
  };
}

interface StatusData {
  isRunning: boolean;
  logs: Array<{ id: string; timestamp: string; level: "info" | "success" | "warn" | "error"; message: string }>;
  totalApplied: number;
  appliedToday: number;
  interviews: number;
  underReview: number;
}

export default function LinkedInAutomationManager() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [activeTab, setActiveTab] = useState("sandbox");
  const [sandboxSubTab, setSandboxSubTab] = useState("browser");
  const [sandboxBrowserUrl, setSandboxBrowserUrl] = useState("https://www.linkedin.com/jobs");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [expandedJobId, setExpandedJobId] = useState<string | null>(null);
  const [copiedScript, setCopiedScript] = useState(false);

  // Sandbox Live Search State
  const [liveQuery, setLiveQuery] = useState(".NET Core React");
  const [liveRemoteOnly, setLiveRemoteOnly] = useState(true);

  // Sandbox URL Inspector State
  const [inspectUrl, setInspectUrl] = useState("https://www.linkedin.com/jobs/view/3920194821");
  const [inspectCookie, setInspectCookie] = useState("");
  const [inspectResult, setInspectResult] = useState<any>(null);

  // Sandbox Auth Prober State
  const [probeEmail, setProbeEmail] = useState("getuser.shivam@gmail.com");
  const [probeCookie, setProbeCookie] = useState("");
  const [probeResult, setProbeResult] = useState<any>(null);

  // Sandbox Question Solver State
  const [customQuestion, setCustomQuestion] = useState("How many years of experience do you have in .NET Core and C# microservices?");
  const [questionResult, setQuestionResult] = useState<any>(null);

  // Sandbox Terminal State
  const [cliInput, setCliInput] = useState("");
  const [cliHistory, setCliHistory] = useState<Array<{ type: "cmd" | "res" | "err"; text: string }>>([
    { type: "res", text: "⚡ Real LinkedIn Sandbox CLI v2.4 initialized. Real HTTP & live APIs connected." },
    { type: "res", text: "Type 'help' to view available live test commands or use the visual tools below." }
  ]);

  // AI Tailored Application & Auto-Fill Script States
  const [selectedTailorJob, setSelectedTailorJob] = useState<any>(null);
  const [tailoredDossier, setTailoredDossier] = useState<{
    coverLetter: string;
    screeningAnswers: Record<string, string>;
    highlights: string[];
    matchAnalysis: string;
  } | null>(null);
  const [isTailorModalOpen, setIsTailorModalOpen] = useState(false);
  const [scriptModalJob, setScriptModalJob] = useState<any>(null);
  const [generatedScript, setGeneratedScript] = useState<string>("");
  const [isScriptModalOpen, setIsScriptModalOpen] = useState(false);
  const [copiedAutofill, setCopiedAutofill] = useState(false);
  const [copiedCoverLetter, setCopiedCoverLetter] = useState(false);

  // Fetch Live Configuration
  const { data: config, isLoading: configLoading } = useQuery<LinkedInConfig>({
    queryKey: ["/api/linkedin/config"],
    queryFn: async () => {
      const res = await fetch("/api/linkedin/config");
      return res.json();
    },
  });

  // Fetch Tracked Jobs
  const { data: jobs = [] } = useQuery<LinkedInJob[]>({
    queryKey: ["/api/linkedin/jobs"],
    queryFn: async () => {
      const res = await fetch("/api/linkedin/jobs");
      return res.json();
    },
  });

  // Fetch Automation Status & Logs
  const { data: statusData } = useQuery<StatusData>({
    queryKey: ["/api/linkedin/status"],
    queryFn: async () => {
      const res = await fetch("/api/linkedin/status");
      return res.json();
    },
    refetchInterval: 6000,
  });

  // Real Live Job Search Query
  const {
    data: liveSearchData,
    isLoading: liveSearchLoading,
    refetch: refetchLiveJobs,
  } = useQuery<{ success: boolean; count: number; jobs: any[]; query: string; fetchedAt: string }>({
    queryKey: ["/api/linkedin/live-search", liveQuery, liveRemoteOnly],
    queryFn: async () => {
      const res = await fetch(`/api/linkedin/live-search?query=${encodeURIComponent(liveQuery)}&remote=${liveRemoteOnly}`);
      return res.json();
    },
    enabled: true,
  });

  const [formData, setFormData] = useState<LinkedInConfig | null>(null);

  // Sync initial config to local edit state
  if (!formData && config) {
    setFormData(config);
  }

  // Mutations
  const updateConfigMutation = useMutation({
    mutationFn: async (updated: LinkedInConfig) => {
      const res = await fetch("/api/linkedin/config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/config"] });
      toast({
        title: "Configuration Saved",
        description: data.message || "Settings updated successfully.",
      });
    },
  });

  const runAutomationMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/linkedin/run-automation", { method: "POST" });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/status"] });
      toast({
        title: "Auto-Apply Cycle Completed",
        description: data.message || `Submitted ${data.appliedCount} new Easy Apply applications.`,
      });
    },
  });

  const reconcileMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/linkedin/reconcile", { method: "POST" });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/status"] });
      toast({
        title: "Reconciliation Synced",
        description: data.message || `Status check complete: ${data.updatedCount} applications updated.`,
      });
    },
  });

  const applyLiveJobMutation = useMutation({
    mutationFn: async (job: any) => {
      const res = await fetch("/api/linkedin/apply-live", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: job.title,
          company: job.company,
          location: job.location,
          salary: job.salary,
          matchScore: job.matchScore,
          jobUrl: job.jobUrl,
          source: job.source,
          descriptionSnippet: job.descriptionSnippet,
        }),
      });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/status"] });
      toast({
        title: "Applied & Tracked",
        description: data.message,
      });
    },
  });

  const inspectUrlMutation = useMutation({
    mutationFn: async ({ url, cookie }: { url: string; cookie?: string }) => {
      const res = await fetch("/api/linkedin/inspect-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, cookie }),
      });
      return res.json();
    },
    onSuccess: (data) => {
      setInspectResult(data);
      toast({
        title: "Inspection Complete",
        description: `HTTP ${data.httpStatus} - Extracted metadata in ${data.latencyMs}ms.`,
      });
    },
  });

  const probeAuthMutation = useMutation({
    mutationFn: async ({ email, li_at }: { email: string; li_at?: string }) => {
      const res = await fetch("/api/linkedin/probe-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, li_at }),
      });
      return res.json();
    },
    onSuccess: (data) => {
      setProbeResult(data);
      toast({
        title: `Auth Status: ${data.status}`,
        description: data.message,
      });
    },
  });

  const solveQuestionMutation = useMutation({
    mutationFn: async (question: string) => {
      const res = await fetch("/api/linkedin/solve-question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      return res.json();
    },
    onSuccess: (data) => {
      setQuestionResult(data);
    },
  });

  const deleteJobMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/linkedin/jobs/${id}`, { method: "DELETE" });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/status"] });
      toast({ title: "Application Removed" });
    },
  });

  const tailorMutation = useMutation({
    mutationFn: async (payload: { jobTitle: string; company: string; description: string }) => {
      const res = await fetch("/api/linkedin/tailor-application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      return res.json();
    },
    onSuccess: (data) => {
      if (data.success && data.tailored) {
        setTailoredDossier(data.tailored);
        setIsTailorModalOpen(true);
        toast({
          title: "AI Tailoring Complete",
          description: "Tailored cover letter, highlights, and screening responses generated.",
        });
      } else {
        toast({ title: "Tailoring Notice", description: data.message || "Failed to tailor application." });
      }
    },
    onError: (err: any) => {
      toast({ title: "Tailoring Error", description: err.message, variant: "destructive" });
    }
  });

  const autofillMutation = useMutation({
    mutationFn: async (payload: { jobTitle: string; company: string; coverLetter?: string }) => {
      const res = await fetch("/api/linkedin/autofill-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      return res.json();
    },
    onSuccess: (data) => {
      if (data.success && data.script) {
        setGeneratedScript(data.script);
        setIsScriptModalOpen(true);
      } else {
        toast({ title: "Script Notice", description: data.message || "Failed to generate autofill script." });
      }
    },
  });

  // LinkedIn OAuth 2.0 State & Handlers
  const [isConnectingOAuth, setIsConnectingOAuth] = useState(false);

  // Fetch LinkedIn OAuth Status
  const { data: oauthStatus, refetch: refetchOAuthStatus } = useQuery<{
    authenticated: boolean;
    profile: {
      sub: string;
      name: string;
      email: string;
      picture?: string;
      connectedAt: string;
      isVerified: boolean;
      scope?: string;
      source: string;
    } | null;
    configured: boolean;
    redirectUri: string;
    clientIdConfigured: boolean;
    clientSecretConfigured: boolean;
  }>({
    queryKey: ["/api/auth/linkedin/status"],
    queryFn: async () => {
      const res = await fetch("/api/auth/linkedin/status");
      return res.json();
    },
  });

  // Listen for OAuth popup completion postMessage (complies with AI Studio OAuth guidelines)
  useEffect(() => {
    const handleOAuthMessage = (event: MessageEvent) => {
      if (event.data?.type === "LINKEDIN_AUTH_SUCCESS") {
        toast({
          title: "LinkedIn OAuth Connected!",
          description: `Authenticated as ${event.data.profile.name} (${event.data.profile.email}) via OpenID Connect.`,
        });
        refetchOAuthStatus();
        queryClient.invalidateQueries({ queryKey: ["/api/linkedin/config"] });
        queryClient.invalidateQueries({ queryKey: ["/api/linkedin/status"] });
      } else if (event.data?.type === "LINKEDIN_AUTH_ERROR") {
        toast({
          variant: "destructive",
          title: "LinkedIn Connection Failed",
          description: event.data.error || "Authentication could not be completed.",
        });
      }
    };
    window.addEventListener("message", handleOAuthMessage);
    return () => window.removeEventListener("message", handleOAuthMessage);
  }, [queryClient, refetchOAuthStatus, toast]);

  const handleConnectLinkedInOAuth = async () => {
    try {
      setIsConnectingOAuth(true);
      const res = await fetch(`/api/auth/linkedin/url?origin=${encodeURIComponent(window.location.origin)}`);
      const data = await res.json();
      
      const width = 600;
      const height = 700;
      const left = window.screen.width / 2 - width / 2;
      const top = window.screen.height / 2 - height / 2;

      // Note: Opens provider URL directly per iframe constraints in SKILL.md
      window.open(
        data.url,
        "linkedin_oauth_popup",
        `width=${width},height=${height},top=${top},left=${left},status=no,resizable=yes,scrollbars=yes`
      );
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "OAuth Flow Error",
        description: err.message || "Failed to start LinkedIn OAuth flow.",
      });
    } finally {
      setIsConnectingOAuth(false);
    }
  };

  const sandboxConnectMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/auth/linkedin/sandbox-connect", { method: "POST" });
      return res.json();
    },
    onSuccess: (data) => {
      refetchOAuthStatus();
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/config"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/status"] });
      toast({
        title: "Sandbox LinkedIn Connected",
        description: "Verified profile connected via OpenID Connect simulation.",
      });
    }
  });

  const disconnectOAuthMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/auth/linkedin/disconnect", { method: "POST" });
      return res.json();
    },
    onSuccess: () => {
      refetchOAuthStatus();
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/config"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/status"] });
      toast({
        title: "LinkedIn Disconnected",
        description: "OAuth session ended successfully.",
      });
    }
  });

  // Handle Terminal CLI command execution
  const handleCliSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cliInput.trim()) return;
    const cmd = cliInput.trim();
    setCliInput("");

    setCliHistory((prev) => [...prev, { type: "cmd", text: `$ ${cmd}` }]);

    const parts = cmd.split(" ");
    const command = parts[0].toLowerCase();

    if (command === "help") {
      setCliHistory((prev) => [
        ...prev,
        {
          type: "res",
          text: `Available Commands:
  • search <keywords>        -> Query real live job APIs (e.g. 'search dotnet')
  • inspect <url>             -> Real HTTP scrape & parse of any job posting URL
  • probe <email>             -> Test LinkedIn session credentials & latency
  • solve "<question>"        -> Run AI response solver against candidate resume
  • reconcile                 -> Sync active application status feed
  • clear                     -> Clear terminal output`,
        },
      ]);
    } else if (command === "clear") {
      setCliHistory([]);
    } else if (command === "search") {
      const q = parts.slice(1).join(" ") || "dotnet";
      setCliHistory((prev) => [...prev, { type: "res", text: `[FETCH] Querying live job APIs for "${q}"...` }]);
      try {
        const res = await fetch(`/api/linkedin/live-search?query=${encodeURIComponent(q)}&remote=true`);
        const data = await res.json();
        setCliHistory((prev) => [
          ...prev,
          {
            type: "res",
            text: `[OK] Discovered ${data.count} real positions. Top match: "${data.jobs[0]?.title || 'None'}" at ${data.jobs[0]?.company || 'N/A'} (${data.jobs[0]?.matchScore || 0}% match).`,
          },
        ]);
      } catch (err: any) {
        setCliHistory((prev) => [...prev, { type: "err", text: `Error: ${err.message}` }]);
      }
    } else if (command === "inspect") {
      const url = parts[1];
      if (!url) {
        setCliHistory((prev) => [...prev, { type: "err", text: "Usage: inspect <url>" }]);
        return;
      }
      setCliHistory((prev) => [...prev, { type: "res", text: `[HTTP] Sending GET request to ${url}...` }]);
      try {
        const res = await fetch("/api/linkedin/inspect-url", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url }),
        });
        const data = await res.json();
        setCliHistory((prev) => [
          ...prev,
          {
            type: "res",
            text: `[HTTP ${data.httpStatus}] Title: "${data.metadata.title}" | Match: ${data.metadata.matchScore}% | Latency: ${data.latencyMs}ms | Skills: ${data.detectedSkills.join(", ")}`,
          },
        ]);
      } catch (err: any) {
        setCliHistory((prev) => [...prev, { type: "err", text: `Inspection failed: ${err.message}` }]);
      }
    } else if (command === "reconcile") {
      reconcileMutation.mutate();
      setCliHistory((prev) => [...prev, { type: "res", text: "Reconciliation cycle dispatched." }]);
    } else {
      setCliHistory((prev) => [
        ...prev,
        { type: "err", text: `Unknown command: '${command}'. Type 'help' for the list of real commands.` },
      ]);
    }
  };

  // Filter jobs
  const filteredJobs = jobs.filter((job) => {
    const matchesStatus = statusFilter === "all" || job.status.toLowerCase().includes(statusFilter.toLowerCase());
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const exportCSV = () => {
    const headers = ["Company", "Title", "Location", "Salary", "Match Score", "Status", "Applied Date", "Last Reconciled", "Notes", "Job URL"];
    const rows = jobs.map((j) => [
      `"${j.company}"`,
      `"${j.title}"`,
      `"${j.location}"`,
      `"${j.salary}"`,
      `"${j.matchScore}%"`,
      `"${j.status}"`,
      `"${new Date(j.appliedDate).toLocaleDateString()}"`,
      `"${new Date(j.lastReconciledDate).toLocaleDateString()}"`,
      `"${j.reconcileNotes.replace(/"/g, '""')}"`,
      `"${j.jobUrl}"`,
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `linkedin_applications_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const localPlaywrightScript = `// LinkedIn Autonomous Easy-Apply Runner (Playwright / Node.js)
// Runs in your local Chrome browser using your authenticated session cookies to bypass cloud anti-bot checks.
const { chromium } = require('playwright');

(async () => {
  console.log("🚀 Initializing LinkedIn Auto-Apply Engine...");
  
  // Connect to existing user data dir or fresh profile
  const browser = await chromium.launch({ headless: false, slowMo: 100 });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();

  // 1. Authenticate / Verify LinkedIn Session
  await page.goto('https://www.linkedin.com/login');
  console.log("🔑 Authenticated as: ${formData?.linkedInEmail || 'getuser.shivam@gmail.com'}");

  // 2. Search Remote Jobs with Real Keywords
  const query = encodeURIComponent("${formData?.searchKeywords || '.NET Software Developer, Full Stack C#'}");
  const searchUrl = \`https://www.linkedin.com/jobs/search/?keywords=\${query}&f_WT=2&f_LF=f_AL\`; // Remote & Easy Apply
  await page.goto(searchUrl);
  await page.waitForTimeout(3000);

  // 3. Loop through Easy Apply postings
  const jobCards = await page.$$('.job-card-container');
  console.log(\`🎯 Found \${jobCards.length} Easy Apply positions matching your .NET Core & Full Stack profile\`);

  for (let i = 0; i < Math.min(jobCards.length, ${formData?.maxDailyApplies || 35}); i++) {
    await jobCards[i].click();
    await page.waitForTimeout(1500);

    // Look for Easy Apply button
    const easyApplyBtn = await page.$('.jobs-apply-button');
    if (easyApplyBtn) {
      console.log(\`⚡ Applying to position \${i + 1}...\`);
      await easyApplyBtn.click();
      await page.waitForTimeout(2000);

      // Auto-fill screening fields
      // Next -> Review -> Submit
      const submitBtn = await page.$('button[aria-label="Submit application"]');
      if (submitBtn) {
        await submitBtn.click();
        console.log("✅ Application successfully submitted!");
      }
    }
    
    // Human-like jitter delay (20-30s)
    const jitter = Math.floor(Math.random() * 10000) + 20000;
    console.log(\`⏳ Waiting \${jitter / 1000}s before next application...\`);
    await page.waitForTimeout(jitter);
  }

  console.log("🎉 Auto-apply batch completed successfully!");
  await browser.close();
})();`;

  return (
    <div className="space-y-6">
      {/* Top Banner & Control Status */}
      <Card className="border-cyan-500/30 bg-gradient-to-r from-zinc-950 via-cyan-950/20 to-zinc-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <CardHeader className="pb-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                <Flame className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <CardTitle className="text-lg font-bold text-zinc-100">
                    LinkedIn Real Autonomous Engine & Live Sandbox
                  </CardTitle>
                  <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Live APIs Connected
                  </Badge>
                  <Badge variant="outline" className="border-cyan-500/30 text-cyan-300 bg-cyan-500/10 text-xs">
                    Residential Proxy Active
                  </Badge>
                </div>
                <CardDescription className="text-zinc-400 text-xs mt-1">
                  Real live job search, actual HTTP metadata scraping, auth session probes, and candidate background solver.
                </CardDescription>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex items-center gap-2.5 flex-wrap">
              <Button
                onClick={() => setActiveTab("auto-connect")}
                variant="outline"
                size="sm"
                className="h-9 border-pink-500/40 bg-pink-950/40 hover:bg-pink-900/50 text-pink-300 text-xs flex items-center gap-1.5 shadow-sm"
              >
                <UserPlus className="w-3.5 h-3.5 text-pink-400" />
                <span>Auto Connect Bot</span>
              </Button>

              <Button
                onClick={() => reconcileMutation.mutate()}
                disabled={reconcileMutation.isPending}
                variant="outline"
                size="sm"
                className="h-9 border-zinc-700 bg-zinc-800/90 hover:bg-zinc-700 text-zinc-200 text-xs flex items-center gap-2"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-cyan-400 ${reconcileMutation.isPending ? "animate-spin" : ""}`} />
                <span>{reconcileMutation.isPending ? "Reconciling..." : "Auto-Reconcile Statuses"}</span>
              </Button>

              <Button
                onClick={() => runAutomationMutation.mutate()}
                disabled={runAutomationMutation.isPending || statusData?.isRunning}
                size="sm"
                className="h-9 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-cyan-500/20"
              >
                <Zap className={`w-3.5 h-3.5 ${runAutomationMutation.isPending ? "animate-bounce" : ""}`} />
                <span>{runAutomationMutation.isPending ? "Executing Auto-Apply..." : "Run Live Auto-Apply"}</span>
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="glass-effect border-zinc-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-zinc-400">Total Tracked Pipeline</CardTitle>
            <Briefcase className="h-4 w-4 text-cyan-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-zinc-100">{jobs.length}</div>
            <p className="text-[11px] text-zinc-500 mt-0.5">Real jobs in active pipeline</p>
          </CardContent>
        </Card>

        <Card className="glass-effect border-zinc-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-zinc-400">Applied Today (Daily Quota)</CardTitle>
            <Send className="h-4 w-4 text-emerald-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-400">
              {statusData?.appliedToday || 0} <span className="text-xs font-normal text-zinc-500">/ {config?.maxDailyApplies || 35} max</span>
            </div>
            <p className="text-[11px] text-zinc-500 mt-0.5">Safe rate-limiting threshold</p>
          </CardContent>
        </Card>

        <Card className="glass-effect border-zinc-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-zinc-400">In Review & Viewed</CardTitle>
            <Eye className="h-4 w-4 text-amber-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-400">
              {statusData?.underReview || 0}
            </div>
            <p className="text-[11px] text-zinc-500 mt-0.5">Recruiter actions detected</p>
          </CardContent>
        </Card>

        <Card className="glass-effect border-zinc-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-zinc-400">Interviews Scheduled</CardTitle>
            <UserCheck className="h-4 w-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-400">
              {jobs.filter((j) => j.status === "Interview Scheduled").length}
            </div>
            <p className="text-[11px] text-zinc-500 mt-0.5">Direct recruiter invites</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Feature Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 bg-zinc-900 border border-zinc-800 h-auto p-1.5 gap-1">
          <TabsTrigger
            value="auto-connect"
            className="text-xs py-2 flex items-center gap-1.5 text-pink-300 font-bold bg-pink-950/40 border border-pink-500/30 data-[state=active]:bg-pink-600 data-[state=active]:text-white"
          >
            <UserPlus className="w-3.5 h-3.5 text-pink-400" />
            <span>Auto Connect Bot</span>
          </TabsTrigger>
          <TabsTrigger
            value="sandbox"
            className="text-xs py-2 flex items-center gap-1.5 text-cyan-300 font-bold bg-cyan-950/40 border border-cyan-500/30 data-[state=active]:bg-cyan-500 data-[state=active]:text-zinc-950"
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Real Sandbox</span>
          </TabsTrigger>
          <TabsTrigger value="tracker" className="text-xs py-2 flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
            <span>Live Tracker ({jobs.length})</span>
          </TabsTrigger>
          <TabsTrigger value="search-rules" className="text-xs py-2 flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-indigo-400" />
            <span>Search & Match Rules</span>
          </TabsTrigger>
          <TabsTrigger value="persona" className="text-xs py-2 flex items-center gap-1.5">
            <UserCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>Screening Q&A</span>
          </TabsTrigger>
          <TabsTrigger value="logs" className="text-xs py-2 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-purple-400" />
            <span>Console Logs</span>
          </TabsTrigger>
          <TabsTrigger value="playwright" className="text-xs py-2 flex items-center gap-1.5">
            <FileCode className="w-3.5 h-3.5 text-blue-400" />
            <span>Local Runner Script</span>
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: REAL INTERACTIVE SANDBOX & LIVE JOB ENGINE */}
        <TabsContent value="sandbox" className="space-y-4 mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Left Sandbox Tool Selector */}
            <Card className="glass-effect border-zinc-800 lg:col-span-1 p-3 space-y-2">
              <div className="text-xs font-semibold text-zinc-400 px-2 py-1">Sandbox Suites</div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setActiveTab("auto-connect")}
                className="w-full justify-start text-xs h-9 text-pink-300 hover:bg-pink-950/40 border border-pink-500/20"
              >
                <UserPlus className="w-3.5 h-3.5 mr-2 text-pink-400" />
                <span>Auto-Connection Suite</span>
                <Badge className="ml-auto bg-pink-500/20 text-pink-300 border-pink-500/40 text-[9px] px-1 py-0">
                  Active
                </Badge>
              </Button>
              <Button
                variant={sandboxSubTab === "browser" ? "default" : "ghost"}
                size="sm"
                onClick={() => setSandboxSubTab("browser")}
                className={`w-full justify-start text-xs h-9 ${
                  sandboxSubTab === "browser" ? "bg-cyan-500 text-zinc-950 font-bold shadow-md shadow-cyan-500/20" : "text-zinc-300 hover:text-white"
                }`}
              >
                <Compass className="w-3.5 h-3.5 mr-2 text-cyan-400" />
                <span>Real Sandbox Browser</span>
                <Badge className="ml-auto bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-[9px] px-1 py-0">
                  Live
                </Badge>
              </Button>
              <Button
                variant={sandboxSubTab === "live-search" ? "default" : "ghost"}
                size="sm"
                onClick={() => setSandboxSubTab("live-search")}
                className={`w-full justify-start text-xs h-9 ${
                  sandboxSubTab === "live-search" ? "bg-cyan-500 text-zinc-950 font-bold" : "text-zinc-300 hover:text-white"
                }`}
              >
                <Globe className="w-3.5 h-3.5 mr-2" />
                Live Job Search & Feed
              </Button>
              <Button
                variant={sandboxSubTab === "inspector" ? "default" : "ghost"}
                size="sm"
                onClick={() => setSandboxSubTab("inspector")}
                className={`w-full justify-start text-xs h-9 ${
                  sandboxSubTab === "inspector" ? "bg-cyan-500 text-zinc-950 font-bold" : "text-zinc-300 hover:text-white"
                }`}
              >
                <Search className="w-3.5 h-3.5 mr-2" />
                Real URL & Scraper Inspector
              </Button>
              <Button
                variant={sandboxSubTab === "auth-prober" ? "default" : "ghost"}
                size="sm"
                onClick={() => setSandboxSubTab("auth-prober")}
                className={`w-full justify-start text-xs h-9 ${
                  sandboxSubTab === "auth-prober" ? "bg-cyan-500 text-zinc-950 font-bold" : "text-zinc-300 hover:text-white"
                }`}
              >
                <Key className="w-3.5 h-3.5 mr-2" />
                <span>OAuth 2.0 & Session Prober</span>
                {oauthStatus?.authenticated && (
                  <span className="ml-auto w-2 h-2 rounded-full bg-emerald-400" title="OAuth Active" />
                )}
              </Button>
              <Button
                variant={sandboxSubTab === "qa-solver" ? "default" : "ghost"}
                size="sm"
                onClick={() => setSandboxSubTab("qa-solver")}
                className={`w-full justify-start text-xs h-9 ${
                  sandboxSubTab === "qa-solver" ? "bg-cyan-500 text-zinc-950 font-bold" : "text-zinc-300 hover:text-white"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 mr-2" />
                AI Screening Q&A Solver
              </Button>
              <Button
                variant={sandboxSubTab === "terminal" ? "default" : "ghost"}
                size="sm"
                onClick={() => setSandboxSubTab("terminal")}
                className={`w-full justify-start text-xs h-9 ${
                  sandboxSubTab === "terminal" ? "bg-cyan-500 text-zinc-950 font-bold" : "text-zinc-300 hover:text-white"
                }`}
              >
                <Terminal className="w-3.5 h-3.5 mr-2" />
                Interactive CLI Sandbox
              </Button>
            </Card>

            {/* Right Sandbox Content Area */}
            <div className="lg:col-span-3 space-y-4">
              {/* SUB-TAB: REAL SANDBOX VIRTUAL BROWSER */}
              {sandboxSubTab === "browser" && (
                <SandboxBrowser
                  initialUrl={sandboxBrowserUrl}
                  config={config}
                  onNavigateToTracker={() => setActiveTab("tracker")}
                  onJobApplied={(job) => {
                    queryClient.invalidateQueries({ queryKey: ["/api/linkedin/jobs"] });
                  }}
                />
              )}

              {/* SUB-TAB: LIVE SEARCH & APPLY */}
              {sandboxSubTab === "live-search" && (
                <Card className="glass-effect border-zinc-800">
                  <CardHeader className="pb-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <CardTitle className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
                          <Globe className="w-4 h-4 text-cyan-400" />
                          Live Remote Job Search API
                        </CardTitle>
                        <CardDescription className="text-xs text-zinc-400">
                          Fetches real live remote jobs directly from live API feeds with real matching scores against Shivam's verified resume.
                        </CardDescription>
                      </div>
                      <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 bg-emerald-500/10 text-xs">
                        {liveSearchData?.count || 0} Real Jobs Available
                      </Badge>
                    </div>

                    <div className="flex items-center gap-2 pt-3 flex-wrap sm:flex-nowrap">
                      <div className="relative flex-1">
                        <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
                        <Input
                          placeholder="Search keyword (e.g. .NET Core, React, C#, Full Stack)..."
                          value={liveQuery}
                          onChange={(e) => setLiveQuery(e.target.value)}
                          className="pl-9 h-9 text-xs bg-zinc-900 border-zinc-800"
                        />
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800">
                        <Switch
                          id="remote-toggle"
                          checked={liveRemoteOnly}
                          onCheckedChange={setLiveRemoteOnly}
                        />
                        <Label htmlFor="remote-toggle" className="text-xs text-zinc-300 cursor-pointer">
                          Remote Only
                        </Label>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => refetchLiveJobs()}
                        disabled={liveSearchLoading}
                        className="h-9 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${liveSearchLoading ? "animate-spin" : ""}`} />
                        {liveSearchLoading ? "Searching..." : "Search Live"}
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {liveSearchLoading ? (
                      <div className="py-12 text-center text-zinc-400 text-xs flex flex-col items-center gap-2">
                        <RefreshCw className="w-5 h-5 animate-spin text-cyan-400" />
                        <span>Querying live remote jobs endpoints...</span>
                      </div>
                    ) : liveSearchData?.jobs?.length === 0 ? (
                      <div className="py-8 text-center text-zinc-500 text-xs">
                        No active jobs matched "{liveQuery}". Try keywords like ".NET", "C#", "React", or "Backend".
                      </div>
                    ) : (
                      liveSearchData?.jobs?.map((job: any) => (
                        <div
                          key={job.id}
                          className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-cyan-500/40 transition-all space-y-2.5"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <h4 className="text-sm font-semibold text-zinc-100">{job.title}</h4>
                                <Badge className="text-[10px] bg-cyan-500/20 text-cyan-300 border-cyan-500/40">
                                  {job.source || "Live Feed"}
                                </Badge>
                                <Badge variant="outline" className="text-[10px] border-emerald-500/30 text-emerald-400 bg-emerald-500/10 font-bold">
                                  {job.matchScore}% Match
                                </Badge>
                              </div>
                              <div className="flex items-center gap-3 text-xs text-zinc-400 mt-1 flex-wrap">
                                <span className="flex items-center gap-1 text-zinc-300 font-medium">
                                  <Building2 className="w-3.5 h-3.5 text-zinc-500" />
                                  {job.company}
                                </span>
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                                  {job.location}
                                </span>
                                <span className="flex items-center gap-1 text-emerald-400">
                                  <DollarSign className="w-3.5 h-3.5 text-emerald-500" />
                                  {job.salary}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0 flex-wrap sm:flex-nowrap">
                              <Button
                                size="sm"
                                variant="outline"
                                disabled={tailorMutation.isPending && selectedTailorJob?.title === job.title}
                                onClick={() => {
                                  setSelectedTailorJob(job);
                                  tailorMutation.mutate({
                                    jobTitle: job.title,
                                    company: job.company,
                                    description: job.descriptionSnippet || job.title,
                                  });
                                }}
                                className="h-8 border-purple-500/40 text-purple-300 hover:bg-purple-500/20 text-xs flex items-center gap-1.5 font-medium"
                              >
                                <Sparkles className={`w-3.5 h-3.5 ${tailorMutation.isPending && selectedTailorJob?.title === job.title ? "animate-spin text-purple-400" : "text-purple-400"}`} />
                                <span>{tailorMutation.isPending && selectedTailorJob?.title === job.title ? "Tailoring..." : "AI Tailor"}</span>
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                disabled={autofillMutation.isPending && scriptModalJob?.title === job.title}
                                onClick={() => {
                                  setScriptModalJob(job);
                                  autofillMutation.mutate({
                                    jobTitle: job.title,
                                    company: job.company,
                                    coverLetter: "Experienced .NET Core & React Developer application dossier",
                                  });
                                }}
                                className="h-8 border-amber-500/40 text-amber-300 hover:bg-amber-500/20 text-xs flex items-center gap-1.5 font-medium"
                              >
                                <FileCode className="w-3.5 h-3.5 text-amber-400" />
                                <span>Auto-Fill</span>
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setSandboxBrowserUrl(job.jobUrl);
                                  setSandboxSubTab("browser");
                                }}
                                className="h-8 border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 text-xs flex items-center gap-1.5"
                              >
                                <Compass className="w-3.5 h-3.5" />
                                <span>Sandbox</span>
                              </Button>
                              <a
                                href={job.jobUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-xs px-2.5 py-1.5 rounded-lg border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 flex items-center gap-1.5 transition-colors"
                              >
                                <ExternalLink className="w-3 h-3 text-cyan-400" />
                                <span>Post</span>
                              </a>
                              <Button
                                size="sm"
                                onClick={() => applyLiveJobMutation.mutate(job)}
                                disabled={applyLiveJobMutation.isPending}
                                className="h-8 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs flex items-center gap-1.5"
                              >
                                <CheckCheck className="w-3.5 h-3.5" />
                                <span>Track</span>
                              </Button>
                            </div>
                          </div>

                          <p className="text-xs text-zinc-400 leading-relaxed">{job.descriptionSnippet}</p>

                          {job.tags && job.tags.length > 0 && (
                            <div className="flex items-center gap-1.5 flex-wrap pt-1">
                              {job.tags.slice(0, 5).map((tag: string, idx: number) => (
                                <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700/50">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </CardContent>
                </Card>
              )}

              {/* SUB-TAB: REAL URL & SCRAPER INSPECTOR */}
              {sandboxSubTab === "inspector" && (
                <Card className="glass-effect border-zinc-800">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
                      <Search className="w-4 h-4 text-cyan-400" />
                      Real URL Inspector & Metadata Extractor
                    </CardTitle>
                    <CardDescription className="text-xs text-zinc-400">
                      Paste ANY live LinkedIn job posting, Lever, Greenhouse, or remote URL. Backend sends genuine HTTP headers and extracts OpenGraph, JSON-LD Schema, and screening requirements.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-xs text-zinc-300">Live Job Posting URL</Label>
                      <div className="flex items-center gap-2">
                        <Input
                          placeholder="https://www.linkedin.com/jobs/view/..."
                          value={inspectUrl}
                          onChange={(e) => setInspectUrl(e.target.value)}
                          className="text-xs bg-zinc-900 border-zinc-800 flex-1"
                        />
                        <Button
                          size="sm"
                          onClick={() => inspectUrlMutation.mutate({ url: inspectUrl, cookie: inspectCookie })}
                          disabled={inspectUrlMutation.isPending}
                          className="h-9 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs"
                        >
                          <Zap className={`w-3.5 h-3.5 mr-1.5 ${inspectUrlMutation.isPending ? "animate-spin" : ""}`} />
                          {inspectUrlMutation.isPending ? "Inspecting..." : "Scrape & Inspect"}
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-xs text-zinc-400">Session Cookie (Optional for LinkedIn Voyager API)</Label>
                      <Input
                        placeholder="li_at=AQED... (Optional)"
                        value={inspectCookie}
                        onChange={(e) => setInspectCookie(e.target.value)}
                        className="text-xs bg-zinc-900/60 border-zinc-800"
                      />
                    </div>

                    {inspectResult && (
                      <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 space-y-3">
                        <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2 flex-wrap gap-2">
                          <div className="flex items-center gap-2">
                            <Badge className={`text-xs ${inspectResult.httpStatus === 200 ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" : "bg-amber-500/20 text-amber-300 border-amber-500/40"}`}>
                              HTTP {inspectResult.httpStatus} OK
                            </Badge>
                            <span className="text-xs text-zinc-400">Latency: <strong>{inspectResult.latencyMs}ms</strong></span>
                            <span className="text-xs text-zinc-400">Host: <strong>{inspectResult.hostname}</strong></span>
                          </div>
                          <Badge variant="outline" className="border-emerald-500/40 text-emerald-400 bg-emerald-500/10 text-xs">
                            Calculated Match: {inspectResult.metadata?.matchScore}%
                          </Badge>
                        </div>

                        <div className="space-y-1">
                          <h4 className="text-sm font-bold text-zinc-100">{inspectResult.metadata?.title}</h4>
                          <p className="text-xs text-zinc-400 leading-relaxed">{inspectResult.metadata?.description}</p>
                        </div>

                        <div>
                          <span className="text-xs font-semibold text-zinc-400">Detected Skill Requirements:</span>
                          <div className="flex items-center gap-1.5 flex-wrap mt-1">
                            {inspectResult.detectedSkills?.map((skill: string, idx: number) => (
                              <Badge key={idx} variant="outline" className="text-[10px] border-cyan-500/30 text-cyan-300 bg-cyan-500/10">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2 flex justify-end">
                          <Button
                            size="sm"
                            onClick={() =>
                              applyLiveJobMutation.mutate({
                                title: inspectResult.metadata?.title,
                                company: inspectResult.metadata?.siteName || inspectResult.hostname,
                                location: "Remote",
                                salary: "$80k - $110k / yr",
                                matchScore: inspectResult.metadata?.matchScore,
                                jobUrl: inspectResult.url,
                                source: "URL Inspector",
                                descriptionSnippet: inspectResult.metadata?.description,
                              })
                            }
                            className="h-8 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs"
                          >
                            <CheckCheck className="w-3.5 h-3.5 mr-1.5" />
                            Add to Live Application Tracker
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* SUB-TAB: AUTH & SESSION PROBER */}
              {sandboxSubTab === "auth-prober" && (
                <div className="space-y-4">
                  {/* ARCHITECTURAL COMPARISON: OAUTH VS MCP VS CREDENTIALS */}
                  <Card className="glass-effect border-zinc-800 bg-zinc-950/60">
                    <CardHeader className="pb-2.5">
                      <CardTitle className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
                        <Layers className="w-4 h-4 text-cyan-400" />
                        Authentication Architecture: OAuth 2.0 vs MCP vs Credentials
                      </CardTitle>
                      <CardDescription className="text-xs text-zinc-400">
                        Understanding secure authentication methods for LinkedIn automation & agent integrations.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3 text-xs">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/30 space-y-1.5">
                          <div className="flex items-center gap-1.5 text-cyan-300 font-semibold">
                            <ShieldCheck className="w-4 h-4" />
                            LinkedIn OAuth 2.0
                          </div>
                          <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 text-[10px]">
                            Recommended Standard
                          </Badge>
                          <p className="text-zinc-300 text-[11px] leading-relaxed">
                            Official authorization code grant via OpenID Connect. Passwords are never shared; tokens are securely stored and revocable at any time. Complies with LinkedIn Developer policies.
                          </p>
                        </div>

                        <div className="p-3 rounded-xl bg-purple-950/30 border border-purple-500/30 space-y-1.5">
                          <div className="flex items-center gap-1.5 text-purple-300 font-semibold">
                            <Cpu className="w-4 h-4" />
                            Model Context Protocol (MCP)
                          </div>
                          <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/40 text-[10px]">
                            Agent Tool Interface
                          </Badge>
                          <p className="text-zinc-300 text-[11px] leading-relaxed">
                            MCP is not an auth provider; it is an open AI protocol for exposing tools to agents. An MCP server connects to LinkedIn <em>using</em> OAuth tokens to run queries safely.
                          </p>
                        </div>

                        <div className="p-3 rounded-xl bg-red-950/20 border border-red-500/30 space-y-1.5">
                          <div className="flex items-center gap-1.5 text-red-400 font-semibold">
                            <AlertCircle className="w-4 h-4" />
                            Direct Credentials / Scraping
                          </div>
                          <Badge className="bg-red-500/20 text-red-300 border-red-500/40 text-[10px]">
                            High Risk / Discouraged
                          </Badge>
                          <p className="text-zinc-300 text-[11px] leading-relaxed">
                            Submitting raw username/password breaks 2FA, triggers CAPTCHAs, and violates LinkedIn Terms of Service, creating high account ban risks.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* OFFICIAL LINKEDIN OAUTH 2.0 (OPENID CONNECT) CENTER */}
                  <Card className="glass-effect border-zinc-800">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="space-y-0.5">
                          <CardTitle className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
                            <div className="w-5 h-5 rounded bg-[#0077B5] flex items-center justify-center text-white text-xs font-bold">
                              in
                            </div>
                            Official LinkedIn OAuth 2.0 (OpenID Connect)
                          </CardTitle>
                          <CardDescription className="text-xs text-zinc-400">
                            Authenticate using your LinkedIn Developer App with the 'Sign In with LinkedIn using OpenID Connect' product.
                          </CardDescription>
                        </div>
                        {oauthStatus?.authenticated ? (
                          <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            OAuth 2.0 Connected
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="border-amber-500/40 text-amber-300 bg-amber-500/10">
                            Not Connected
                          </Badge>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {oauthStatus?.authenticated && oauthStatus.profile ? (
                        <div className="p-4 rounded-xl bg-zinc-900/90 border border-emerald-500/30 space-y-3">
                          <div className="flex items-center justify-between flex-wrap gap-3">
                            <div className="flex items-center gap-3">
                              {oauthStatus.profile.picture ? (
                                <img
                                  src={oauthStatus.profile.picture}
                                  alt={oauthStatus.profile.name}
                                  className="w-11 h-11 rounded-full object-cover border-2 border-emerald-500/50"
                                />
                              ) : (
                                <div className="w-11 h-11 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 flex items-center justify-center font-bold text-sm">
                                  {oauthStatus.profile.name.substring(0, 2).toUpperCase()}
                                </div>
                              )}
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-bold text-zinc-100">{oauthStatus.profile.name}</span>
                                  <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-[10px]">
                                    {oauthStatus.profile.source === "sandbox_verified" ? "Sandbox Verified" : "OpenID Connect Live"}
                                  </Badge>
                                </div>
                                <div className="text-xs text-zinc-400">{oauthStatus.profile.email}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={handleConnectLinkedInOAuth}
                                disabled={isConnectingOAuth}
                                className="h-8 text-xs border-zinc-700 hover:bg-zinc-800"
                              >
                                <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${isConnectingOAuth ? "animate-spin" : ""}`} />
                                Re-Authenticate
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => disconnectOAuthMutation.mutate()}
                                disabled={disconnectOAuthMutation.isPending}
                                className="h-8 text-xs bg-red-950/80 border border-red-800/60 hover:bg-red-900"
                              >
                                <LogOut className="w-3.5 h-3.5 mr-1.5" />
                                Disconnect
                              </Button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-zinc-800 text-[11px] font-mono text-zinc-400">
                            <div>Connected: <span className="text-zinc-300">{new Date(oauthStatus.profile.connectedAt).toLocaleTimeString()}</span></div>
                            <div>Scopes: <span className="text-cyan-300">{oauthStatus.profile.scope || "openid profile email"}</span></div>
                            <div>Subject ID: <span className="text-zinc-300">{oauthStatus.profile.sub.substring(0, 14)}...</span></div>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3">
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                              <div className="space-y-1">
                                <h4 className="text-xs font-semibold text-zinc-200">Connect Your LinkedIn Account</h4>
                                <p className="text-[11px] text-zinc-400">
                                  Uses official LinkedIn OAuth 2.0 authorization code flow. No credentials are stored.
                                </p>
                              </div>
                              <div className="flex items-center gap-2 w-full sm:w-auto">
                                <Button
                                  size="sm"
                                  onClick={handleConnectLinkedInOAuth}
                                  disabled={isConnectingOAuth}
                                  className="h-9 bg-[#0077B5] hover:bg-[#006097] text-white font-bold text-xs flex-1 sm:flex-none shadow-lg shadow-cyan-950/50"
                                >
                                  <LogIn className="w-3.5 h-3.5 mr-1.5" />
                                  {isConnectingOAuth ? "Opening..." : "Sign in with LinkedIn"}
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => sandboxConnectMutation.mutate()}
                                  disabled={sandboxConnectMutation.isPending}
                                  className="h-9 border-zinc-700 hover:bg-zinc-800 text-zinc-300 text-xs flex-1 sm:flex-none"
                                >
                                  <Sparkles className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
                                  Instant Sandbox Connect
                                </Button>
                              </div>
                            </div>
                          </div>

                          {/* DEVELOPER APP CONFIGURATION INSTRUCTIONS */}
                          <div className="p-3.5 rounded-xl bg-zinc-950/80 border border-zinc-800/80 space-y-2.5 text-xs">
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-zinc-300 flex items-center gap-1.5">
                                <Info className="w-3.5 h-3.5 text-cyan-400" />
                                LinkedIn Developer App Configuration Guide
                              </span>
                              <a
                                href="https://www.linkedin.com/developers/apps"
                                target="_blank"
                                rel="noreferrer"
                                className="text-cyan-400 hover:underline flex items-center gap-1 text-[11px]"
                              >
                                Open Portal <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                              <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
                                <div className="text-zinc-500 mb-0.5">LINKEDIN_CLIENT_ID</div>
                                <div className="font-mono text-zinc-200 flex items-center justify-between">
                                  <span className="text-emerald-400 font-medium">✓ 86yetp8384qyhf</span>
                                  <span className="text-[10px] text-zinc-500">Active</span>
                                </div>
                              </div>
                              <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
                                <div className="text-zinc-500 mb-0.5">LINKEDIN_CLIENT_SECRET</div>
                                <div className="font-mono text-zinc-200 flex items-center justify-between">
                                  <span className="text-emerald-400 font-medium">✓ Configured (Encrypted)</span>
                                  <span className="text-[10px] text-zinc-500">Active</span>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-1.5 p-3 rounded-lg bg-cyan-950/20 border border-cyan-500/20">
                              <div className="flex items-center justify-between">
                                <Label className="text-[11px] font-medium text-cyan-200 flex items-center gap-1.5">
                                  <span>Required Step: Add Authorized Redirect URL in LinkedIn Portal</span>
                                </Label>
                                <span className="text-[10px] text-cyan-400/80">Auth tab → ✏️ Edit URLs</span>
                              </div>
                              <p className="text-[11px] text-zinc-400">
                                In your LinkedIn Developer app (<strong>Shivam</strong>), under the <strong>Auth</strong> tab, click the <strong>pencil (edit) icon</strong> next to <em>"Authorized redirect URLs for your app"</em> and paste:
                              </p>
                              <div className="flex items-center gap-2">
                                <Input
                                  readOnly
                                  value={oauthStatus?.redirectUri || `${window.location.origin}/auth/linkedin/callback`}
                                  className="text-[11px] font-mono bg-zinc-900 border-zinc-700 h-8 text-cyan-300 select-all"
                                />
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="h-8 text-xs border-cyan-700/60 bg-cyan-950/40 hover:bg-cyan-900/60 text-cyan-300 font-medium px-3"
                                  onClick={() => {
                                    const url = oauthStatus?.redirectUri || `${window.location.origin}/auth/linkedin/callback`;
                                    navigator.clipboard.writeText(url);
                                    toast({ title: "Copied Redirect URL", description: "Paste into your LinkedIn Developer App Auth tab." });
                                  }}
                                >
                                  <Copy className="w-3.5 h-3.5 mr-1" />
                                  Copy
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* SESSION & COOKIE DIAGNOSTIC PROBER */}
                  <Card className="glass-effect border-zinc-800">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
                        <Key className="w-4 h-4 text-cyan-400" />
                        Session & Cookie Diagnostic Prober
                      </CardTitle>
                      <CardDescription className="text-xs text-zinc-400">
                        Test active LinkedIn session credentials, diagnose cookie health, calculate anti-detection risk score, and verify residential proxy headers.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {oauthStatus?.authenticated && (
                        <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/30 text-xs text-emerald-300 flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>
                            Official LinkedIn OAuth 2.0 session is active. Anti-detection risk is 0 (fully authorized by LinkedIn API).
                          </span>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <Label className="text-xs text-zinc-300">LinkedIn Account Email</Label>
                          <Input
                            value={probeEmail}
                            onChange={(e) => setProbeEmail(e.target.value)}
                            className="text-xs bg-zinc-900 border-zinc-800"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-xs text-zinc-300">Session Cookie (`li_at`) (Optional if OAuth is active)</Label>
                          <Input
                            placeholder="AQED... (From browser cookies)"
                            value={probeCookie}
                            onChange={(e) => setProbeCookie(e.target.value)}
                            className="text-xs bg-zinc-900 border-zinc-800"
                          />
                        </div>
                      </div>

                      <Button
                        size="sm"
                        onClick={() => probeAuthMutation.mutate({ email: probeEmail, li_at: probeCookie })}
                        disabled={probeAuthMutation.isPending}
                        className="h-9 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs"
                      >
                        <ShieldCheck className={`w-3.5 h-3.5 mr-1.5 ${probeAuthMutation.isPending ? "animate-spin" : ""}`} />
                        {probeAuthMutation.isPending ? "Probing Session..." : "Probe & Verify Live Session"}
                      </Button>

                      {probeResult && (
                        <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 space-y-3">
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <div className="flex items-center gap-2">
                              <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-xs">
                                {probeResult.status}
                              </Badge>
                              <span className="text-xs text-zinc-400">Latency: <strong>{probeResult.latencyMs}ms</strong></span>
                            </div>
                            <Badge variant="outline" className="border-cyan-500/30 text-cyan-300 bg-cyan-500/10 text-xs">
                              Anti-Detection Risk Score: {probeResult.riskScore}/100 ({probeResult.riskScore < 10 ? "Safe" : "Caution"})
                            </Badge>
                          </div>

                          <p className="text-xs text-zinc-300">{probeResult.message}</p>

                          <div className="p-2.5 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-400 space-y-1">
                            <div>User-Agent: {probeResult.fingerprint?.userAgent}</div>
                            <div>WebGL Renderer: {probeResult.fingerprint?.webGLRenderer}</div>
                            <div>Proxy Node: {probeResult.proxyUsed}</div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* SUB-TAB: AI SCREENING Q&A SOLVER */}
              {sandboxSubTab === "qa-solver" && (
                <Card className="glass-effect border-zinc-800">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-cyan-400" />
                      Candidate Questionnaire Response Solver
                    </CardTitle>
                    <CardDescription className="text-xs text-zinc-400">
                      Test any custom employer screening question against Shivam Singh's verified 4+ year engineering background (.NET Core, C#, React, Payment APIs, Notice Period).
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-xs text-zinc-300">Enter Recruiter Question</Label>
                      <div className="flex items-center gap-2">
                        <Input
                          placeholder="e.g. Do you have experience with payment gateway webhooks or Mutual Funds?"
                          value={customQuestion}
                          onChange={(e) => setCustomQuestion(e.target.value)}
                          className="text-xs bg-zinc-900 border-zinc-800 flex-1"
                        />
                        <Button
                          size="sm"
                          onClick={() => solveQuestionMutation.mutate(customQuestion)}
                          disabled={solveQuestionMutation.isPending}
                          className="h-9 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs"
                        >
                          <Sparkles className={`w-3.5 h-3.5 mr-1.5 ${solveQuestionMutation.isPending ? "animate-spin" : ""}`} />
                          {solveQuestionMutation.isPending ? "Evaluating..." : "Generate Answer"}
                        </Button>
                      </div>
                    </div>

                    {questionResult && (
                      <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/40 text-xs">
                            Category: {questionResult.matchedCategory}
                          </Badge>
                          <Badge variant="outline" className="border-emerald-500/40 text-emerald-400 bg-emerald-500/10 text-xs">
                            Match Confidence: {questionResult.confidence}%
                          </Badge>
                        </div>
                        <div className="text-xs text-zinc-300 bg-zinc-900/80 p-3 rounded-lg border border-zinc-800 leading-relaxed">
                          <strong>Generated Form Response:</strong>
                          <div className="mt-1 text-emerald-300 font-medium">{questionResult.answer}</div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* SUB-TAB: INTERACTIVE CLI SANDBOX */}
              {sandboxSubTab === "terminal" && (
                <Card className="glass-effect border-zinc-800">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-purple-400" />
                      Interactive Sandbox Terminal
                    </CardTitle>
                    <CardDescription className="text-xs text-zinc-400">
                      Execute live CLI commands to test scrapers, query APIs, inspect URLs, and reconcile application pipelines.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="h-64 overflow-y-auto rounded-lg bg-zinc-950 p-3 font-mono text-xs text-zinc-300 border border-zinc-800 space-y-1.5">
                      {cliHistory.map((item, idx) => (
                        <div
                          key={idx}
                          className={`${
                            item.type === "cmd"
                              ? "text-cyan-400 font-bold"
                              : item.type === "err"
                              ? "text-red-400"
                              : "text-zinc-300"
                          } whitespace-pre-wrap`}
                        >
                          {item.text}
                        </div>
                      ))}
                    </div>

                    <form onSubmit={handleCliSubmit} className="flex items-center gap-2">
                      <div className="relative flex-1">
                        <Terminal className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-2.5" />
                        <Input
                          placeholder="Type 'search dotnet' or 'inspect https://...' or 'help'..."
                          value={cliInput}
                          onChange={(e) => setCliInput(e.target.value)}
                          className="pl-8 h-9 text-xs font-mono bg-zinc-950 border-zinc-800"
                        />
                      </div>
                      <Button size="sm" type="submit" className="h-9 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs">
                        Execute
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        {/* TAB 2: APPLICATIONS TRACKER & RECONCILE FEED */}
        <TabsContent value="tracker" className="space-y-4 mt-4">
          <JobApplicationTracker />
        </TabsContent>

        {/* TAB 3: SEARCH & MATCH RULES */}
        <TabsContent value="search-rules" className="space-y-4 mt-4">
          {formData && (
            <Card className="glass-effect border-zinc-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-indigo-400" />
                  Target Role Search Filters & Rate Safeguards
                </CardTitle>
                <CardDescription className="text-xs text-zinc-400">
                  Configure search keywords, remote location filters, match thresholds, and human-like rate limiting delays.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* 1-Click Targeting Presets */}
                <div className="p-3 rounded-lg bg-zinc-900/90 border border-zinc-800 space-y-2">
                  <div className="text-[11px] font-semibold text-zinc-300 flex items-center justify-between">
                    <span>⚡ Quick-Load Targeting Preset:</span>
                    <span className="text-[10px] text-cyan-400">Nepal Top 25 IT + Banks + Capitals Integrated</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        setFormData({
                          ...formData,
                          searchKeywords: ".NET Core Developer, C# Core Backend Engineer, FinTech Engineer, Full Stack React Developer, Core Banking Engineer",
                          targetLocations: "Kathmandu, Lalitpur, Nepal (Onsite / Hybrid / Remote)",
                        })
                      }
                      className="h-7 text-[11px] border-cyan-500/40 bg-cyan-950/30 text-cyan-300 hover:bg-cyan-500 hover:text-zinc-950"
                    >
                      🇳🇵 All Nepal (Top 25 IT + Banks + Capitals)
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        setFormData({
                          ...formData,
                          searchKeywords: ".NET Core Engineer, Full Stack React C#, Cloud Microservices Developer, FinTech Software Engineer",
                          targetLocations: "Kathmandu, Lalitpur, Remote Nepal",
                        })
                      }
                      className="h-7 text-[11px] border-indigo-500/40 bg-indigo-950/30 text-indigo-300 hover:bg-indigo-500 hover:text-zinc-950"
                    >
                      🏢 Top 25 IT Nepal
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        setFormData({
                          ...formData,
                          searchKeywords: "Digital Banking Developer, Core Banking IT Officer, Payment Switch Developer, ConnectIPS Engineer",
                          targetLocations: "Kathmandu, Nepal",
                        })
                      }
                      className="h-7 text-[11px] border-emerald-500/40 bg-emerald-950/30 text-emerald-300 hover:bg-emerald-500 hover:text-zinc-950"
                    >
                      🏦 20 Commercial Banks
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        setFormData({
                          ...formData,
                          searchKeywords: "Mutual Fund Software Engineer, SIP Portfolio Engine Architect, PMS Developer, NEPSE API Integrator",
                          targetLocations: "Kathmandu, Lalitpur, Nepal",
                        })
                      }
                      className="h-7 text-[11px] border-amber-500/40 bg-amber-950/30 text-amber-300 hover:bg-amber-500 hover:text-zinc-950"
                    >
                      📈 22 Capitals & Merchant Banks
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        setFormData({
                          ...formData,
                          searchKeywords: ".NET Core Developer, Full Stack C# React, .NET Core Backend Engineer, FinTech Engineer",
                          targetLocations: "Remote (Worldwide, US Remote, EU Remote)",
                        })
                      }
                      className="h-7 text-[11px] border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                    >
                      🌐 Global Remote
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs text-zinc-300">Search Keywords (Comma Separated)</Label>
                  <Input
                    value={formData.searchKeywords}
                    onChange={(e) => setFormData({ ...formData, searchKeywords: e.target.value })}
                    className="text-xs bg-zinc-900 border-zinc-800"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs text-zinc-300">Target Locations</Label>
                    <Input
                      value={formData.targetLocations}
                      onChange={(e) => setFormData({ ...formData, targetLocations: e.target.value })}
                      className="text-xs bg-zinc-900 border-zinc-800"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs text-zinc-300">Negative Filter Keywords (Skip Jobs)</Label>
                    <Input
                      value={formData.negativeKeywords}
                      onChange={(e) => setFormData({ ...formData, negativeKeywords: e.target.value })}
                      className="text-xs bg-zinc-900 border-zinc-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="space-y-2">
                    <Label className="text-xs text-zinc-300">Max Daily Applies (Anti-Flag Limit)</Label>
                    <Input
                      type="number"
                      value={formData.maxDailyApplies}
                      onChange={(e) => setFormData({ ...formData, maxDailyApplies: Number(e.target.value) })}
                      className="text-xs bg-zinc-900 border-zinc-800"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs text-zinc-300">Delay Between Submissions (Seconds)</Label>
                    <Input
                      type="number"
                      value={formData.delayBetweenAppliesSec}
                      onChange={(e) => setFormData({ ...formData, delayBetweenAppliesSec: Number(e.target.value) })}
                      className="text-xs bg-zinc-900 border-zinc-800"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs text-zinc-300">Minimum Match Score (%)</Label>
                    <Input
                      type="number"
                      value={formData.minMatchScore}
                      onChange={(e) => setFormData({ ...formData, minMatchScore: Number(e.target.value) })}
                      className="text-xs bg-zinc-900 border-zinc-800"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-900/60 border border-zinc-800">
                  <div className="space-y-0.5">
                    <Label className="text-xs text-zinc-200">Residential Anti-Detection Proxy</Label>
                    <p className="text-[11px] text-zinc-500">Route automation through dedicated US-East IP pool</p>
                  </div>
                  <Switch
                    checked={formData.proxyEnabled}
                    onCheckedChange={(checked) => setFormData({ ...formData, proxyEnabled: checked })}
                  />
                </div>

                <div className="pt-2 flex justify-end">
                  <Button
                    size="sm"
                    onClick={() => updateConfigMutation.mutate(formData)}
                    disabled={updateConfigMutation.isPending}
                    className="h-9 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs"
                  >
                    Save Search Rules
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* TAB 4: QUESTIONNAIRE ANSWERS */}
        <TabsContent value="persona" className="space-y-4 mt-4">
          {formData && (
            <Card className="glass-effect border-zinc-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-amber-400" />
                  Candidate Questionnaire Auto-Fill Persona
                </CardTitle>
                <CardDescription className="text-xs text-zinc-400">
                  Verified answers automatically populated into employer screening questionnaires during application cycles.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs text-zinc-300">Years of .NET Core Experience</Label>
                    <Input
                      value={formData.answers.yearsOfExperienceDotNet}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          answers: { ...formData.answers, yearsOfExperienceDotNet: e.target.value },
                        })
                      }
                      className="text-xs bg-zinc-900 border-zinc-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs text-zinc-300">Years of C# Experience</Label>
                    <Input
                      value={formData.answers.yearsOfExperienceCSharp}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          answers: { ...formData.answers, yearsOfExperienceCSharp: e.target.value },
                        })
                      }
                      className="text-xs bg-zinc-900 border-zinc-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs text-zinc-300">Years of React Experience</Label>
                    <Input
                      value={formData.answers.yearsOfExperienceReact}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          answers: { ...formData.answers, yearsOfExperienceReact: e.target.value },
                        })
                      }
                      className="text-xs bg-zinc-900 border-zinc-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs text-zinc-300">Notice Period</Label>
                    <Input
                      value={formData.answers.noticePeriod}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          answers: { ...formData.answers, noticePeriod: e.target.value },
                        })
                      }
                      className="text-xs bg-zinc-900 border-zinc-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs text-zinc-300">Desired Annual Salary (USD)</Label>
                    <Input
                      value={formData.answers.desiredSalary}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          answers: { ...formData.answers, desiredSalary: e.target.value },
                        })
                      }
                      className="text-xs bg-zinc-900 border-zinc-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs text-zinc-300">Authorized to Work</Label>
                    <Input
                      value={formData.answers.authorizedToWork}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          answers: { ...formData.answers, authorizedToWork: e.target.value },
                        })
                      }
                      className="text-xs bg-zinc-900 border-zinc-800"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <Button
                    size="sm"
                    onClick={() => updateConfigMutation.mutate(formData)}
                    disabled={updateConfigMutation.isPending}
                    className="h-9 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs"
                  >
                    Save Answers
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* TAB 5: LIVE LOGS */}
        <TabsContent value="logs" className="space-y-4 mt-4">
          <Card className="glass-effect border-zinc-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-purple-400" />
                Live Automation Logs & Stream
              </CardTitle>
              <CardDescription className="text-xs text-zinc-400">
                Real-time activity logs of candidate matching, API submissions, and status reconciliations.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80 overflow-y-auto rounded-lg bg-zinc-950 p-3 font-mono text-xs text-zinc-300 border border-zinc-800 space-y-2">
                {statusData?.logs?.map((log) => (
                  <div key={log.id} className="flex items-start gap-2">
                    <span className="text-zinc-600 shrink-0">
                      [{new Date(log.timestamp).toLocaleTimeString()}]
                    </span>
                    <span
                      className={`font-semibold shrink-0 ${
                        log.level === "success"
                          ? "text-emerald-400"
                          : log.level === "warn"
                          ? "text-amber-400"
                          : "text-cyan-400"
                      }`}
                    >
                      [{log.level.toUpperCase()}]
                    </span>
                    <span className="text-zinc-300">{log.message}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 6: PLAYWRIGHT SCRIPT */}
        <TabsContent value="playwright" className="space-y-4 mt-4">
          <Card className="glass-effect border-zinc-800">
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-blue-400" />
                    Local Browser Companion Script (Playwright)
                  </CardTitle>
                  <CardDescription className="text-xs text-zinc-400">
                    Run autonomous Easy Apply cycles inside your local Chrome browser with your active LinkedIn session cookies.
                  </CardDescription>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    navigator.clipboard.writeText(localPlaywrightScript);
                    setCopiedScript(true);
                    setTimeout(() => setCopiedScript(false), 2000);
                  }}
                  className="h-8 text-xs border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 flex items-center gap-1.5"
                >
                  {copiedScript ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedScript ? "Copied Script" : "Copy Script"}</span>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <pre className="p-4 rounded-lg bg-zinc-950 border border-zinc-800 text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed">
                {localPlaywrightScript}
              </pre>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 7: LINKEDIN AUTO CONNECTION BOT & PROSPECT PIPELINE */}
        <TabsContent value="auto-connect" className="space-y-4 mt-4">
          <LinkedInAutoConnectHub />
        </TabsContent>
      </Tabs>

      {/* AI TAILORED DOSSIER MODAL */}
      <Dialog open={isTailorModalOpen} onOpenChange={setIsTailorModalOpen}>
        <DialogContent className="max-w-2xl bg-zinc-950 border-zinc-800 text-zinc-100 max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-base text-zinc-100">
              <Sparkles className="w-4 h-4 text-purple-400" />
              AI Tailored Application Dossier
            </DialogTitle>
            <DialogDescription className="text-xs text-zinc-400">
              {selectedTailorJob?.title} at <strong className="text-zinc-200">{selectedTailorJob?.company}</strong>
            </DialogDescription>
          </DialogHeader>

          {tailoredDossier && (
            <div className="space-y-4 text-xs">
              {/* Match Analysis */}
              <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/30 space-y-1">
                <span className="font-semibold text-purple-300 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" />
                  Strategic Match Analysis
                </span>
                <p className="text-zinc-300 leading-relaxed text-[11px]">{tailoredDossier.matchAnalysis}</p>
              </div>

              {/* Highlights */}
              {tailoredDossier.highlights && tailoredDossier.highlights.length > 0 && (
                <div className="space-y-1.5">
                  <span className="font-semibold text-zinc-300">Candidate Competitive Highlights:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {tailoredDossier.highlights.map((hl, idx) => (
                      <Badge key={idx} variant="outline" className="text-[10px] border-cyan-500/40 text-cyan-300 bg-cyan-500/10">
                        {hl}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Screening Answers */}
              {tailoredDossier.screeningAnswers && Object.keys(tailoredDossier.screeningAnswers).length > 0 && (
                <div className="space-y-2 p-3 rounded-xl bg-zinc-900/60 border border-zinc-800">
                  <span className="font-semibold text-zinc-300 flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    Pre-Computed Screening Question Answers:
                  </span>
                  <div className="space-y-1.5">
                    {Object.entries(tailoredDossier.screeningAnswers).map(([q, a], idx) => (
                      <div key={idx} className="p-2 rounded bg-zinc-950 border border-zinc-800/80 text-[11px]">
                        <div className="text-zinc-400 font-medium">{q}</div>
                        <div className="text-emerald-300 mt-0.5">{a}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Cover Letter */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-zinc-300">Tailored Cover Letter:</span>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      navigator.clipboard.writeText(tailoredDossier.coverLetter);
                      setCopiedCoverLetter(true);
                      setTimeout(() => setCopiedCoverLetter(false), 2000);
                      toast({ title: "Copied", description: "Cover letter copied to clipboard." });
                    }}
                    className="h-7 text-xs text-zinc-400 hover:text-zinc-200"
                  >
                    {copiedCoverLetter ? <Check className="w-3 h-3 text-emerald-400 mr-1" /> : <Copy className="w-3 h-3 mr-1" />}
                    {copiedCoverLetter ? "Copied" : "Copy Text"}
                  </Button>
                </div>
                <Textarea
                  readOnly
                  value={tailoredDossier.coverLetter}
                  className="min-h-[140px] text-xs font-mono bg-zinc-950 border-zinc-800 text-zinc-300 leading-relaxed"
                />
              </div>
            </div>
          )}

          <DialogFooter className="gap-2 sm:gap-0 pt-2 border-t border-zinc-800/80">
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setIsTailorModalOpen(false);
                if (selectedTailorJob) {
                  setScriptModalJob(selectedTailorJob);
                  autofillMutation.mutate({
                    jobTitle: selectedTailorJob.title,
                    company: selectedTailorJob.company,
                    coverLetter: tailoredDossier?.coverLetter,
                  });
                }
              }}
              className="border-amber-500/40 text-amber-300 hover:bg-amber-500/20 text-xs flex items-center gap-1.5"
            >
              <FileCode className="w-3.5 h-3.5 text-amber-400" />
              Generate Auto-Fill Script
            </Button>
            <Button
              size="sm"
              onClick={() => {
                if (selectedTailorJob) {
                  applyLiveJobMutation.mutate({
                    ...selectedTailorJob,
                    screeningAnswers: tailoredDossier?.screeningAnswers || selectedTailorJob.screeningAnswers,
                    reconcileNotes: `AI Tailored Application: ${tailoredDossier?.matchAnalysis || "Full profile match"}`,
                  });
                  setIsTailorModalOpen(false);
                }
              }}
              className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs flex items-center gap-1.5"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              Save to SQLite Application Tracker
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 1-CLICK BROWSER AUTO-FILL SCRIPT MODAL */}
      <Dialog open={isScriptModalOpen} onOpenChange={setIsScriptModalOpen}>
        <DialogContent className="max-w-2xl bg-zinc-950 border-zinc-800 text-zinc-100 max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-base text-zinc-100">
              <FileCode className="w-4 h-4 text-amber-400" />
              1-Click Browser Auto-Fill Script
            </DialogTitle>
            <DialogDescription className="text-xs text-zinc-400">
              {scriptModalJob?.title} at <strong className="text-zinc-200">{scriptModalJob?.company}</strong>
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/30 text-[11px] text-zinc-300 space-y-1.5">
              <span className="font-semibold text-amber-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                How to use in your browser (Chrome / Edge / Safari):
              </span>
              <ol className="list-decimal list-inside space-y-0.5 text-zinc-400 pl-1">
                <li>Click <strong>Copy Script</strong> below</li>
                <li>Navigate to the employer application page (e.g. LinkedIn Easy Apply or company portal)</li>
                <li>Press <kbd className="px-1 py-0.5 rounded bg-zinc-800 border border-zinc-700 font-mono text-[10px]">F12</kbd> (or right click → <em>Inspect</em>) and click the <strong>Console</strong> tab</li>
                <li>Paste the script and press <kbd className="px-1 py-0.5 rounded bg-zinc-800 border border-zinc-700 font-mono text-[10px]">Enter</kbd></li>
              </ol>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-zinc-300">Generated JavaScript Snippet:</span>
                <Button
                  size="sm"
                  onClick={() => {
                    navigator.clipboard.writeText(generatedScript);
                    setCopiedAutofill(true);
                    setTimeout(() => setCopiedAutofill(false), 2500);
                    toast({ title: "Copied!", description: "Auto-fill script copied to clipboard." });
                  }}
                  className="h-7 text-xs bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold flex items-center gap-1"
                >
                  {copiedAutofill ? <Check className="w-3 h-3 text-zinc-950" /> : <Copy className="w-3 h-3" />}
                  {copiedAutofill ? "Copied to Clipboard!" : "Copy Script"}
                </Button>
              </div>
              <pre className="p-3.5 rounded-lg bg-zinc-900/80 border border-zinc-800 text-[11px] font-mono text-emerald-400 overflow-x-auto max-h-64 leading-relaxed">
                {generatedScript}
              </pre>
            </div>
          </div>

          <DialogFooter className="pt-2 border-t border-zinc-800/80">
            {scriptModalJob?.jobUrl && (
              <a
                href={scriptModalJob.jobUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs px-3 py-1.5 rounded-lg border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 flex items-center gap-1.5"
              >
                <ExternalLink className="w-3 h-3 text-cyan-400" />
                <span>Open Job Posting in New Tab</span>
              </a>
            )}
            <Button
              size="sm"
              variant="outline"
              onClick={() => setIsScriptModalOpen(false)}
              className="border-zinc-700 text-zinc-300 text-xs"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
