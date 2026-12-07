import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Briefcase,
  Building2,
  Landmark,
  MapPin,
  DollarSign,
  Search,
  Plus,
  RefreshCw,
  Zap,
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  UserCheck,
  Award,
  Trash2,
  SlidersHorizontal,
  Download,
  Calendar,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Filter,
  Check,
  AlertCircle,
  FileText,
  Mail,
  User,
  ChevronRight,
  ChevronLeft,
  LayoutGrid,
  List,
  Flame,
  Globe,
  Tag,
  Share2,
  HelpCircle,
  Info,
  Copy,
  Sliders,
  Bookmark
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

export interface JobApplication {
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
  screeningAnswers?: any;
  coverLetter?: string;
  contactPerson?: string;
  contactEmail?: string;
  interviewDate?: string;
  priority?: string;
  notes?: string;
}

interface AnalyticsData {
  total: number;
  applied: number;
  viewed: number;
  underReview: number;
  interviews: number;
  offers: number;
  rejected: number;
  activeInPipeline: number;
  responseRate: number;
  interviewRate: number;
  avgMatchScore: number;
  lastReconciledTime: string;
}

const PIPELINE_COLUMNS = [
  { id: "Saved", label: "Saved / Target Pipeline", icon: Bookmark, color: "text-blue-400", border: "border-blue-500/30", bg: "bg-blue-950/20" },
  { id: "Applied", label: "Applied", icon: Briefcase, color: "text-emerald-400", border: "border-emerald-500/30", bg: "bg-emerald-950/20" },
  { id: "Viewed by Recruiter", label: "Viewed by Recruiter", icon: Eye, color: "text-cyan-400", border: "border-cyan-500/30", bg: "bg-cyan-950/20" },
  { id: "Under Review", label: "Under Review", icon: Clock, color: "text-amber-400", border: "border-amber-500/30", bg: "bg-amber-950/20" },
  { id: "Interview Scheduled", label: "Interviewing", icon: UserCheck, color: "text-purple-400", border: "border-purple-500/30", bg: "bg-purple-950/20" },
  { id: "Offer Received", label: "Offer Received", icon: Award, color: "text-green-400", border: "border-green-500/30", bg: "bg-green-950/20" },
  { id: "Rejected", label: "Archived / Closed", icon: AlertCircle, color: "text-zinc-400", border: "border-zinc-700/40", bg: "bg-zinc-900/30" },
];

export default function JobApplicationTracker({
  onNavigateToLinkedIn,
  onNavigateToNepalTargets,
  onNavigateToCvStudio,
}: {
  onNavigateToLinkedIn?: () => void;
  onNavigateToNepalTargets?: () => void;
  onNavigateToCvStudio?: (company?: string) => void;
}) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // View & Filter States
  const [viewMode, setViewMode] = useState<"kanban" | "table">("kanban");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sourceFilter, setSourceFilter] = useState("all");
  const [selectedJobIds, setSelectedJobIds] = useState<string[]>([]);

  // Dialog States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<JobApplication | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [dossierTab, setDossierTab] = useState<"dossier" | "cover-letter" | "tracking">("dossier");
  const [copiedCoverLetter, setCopiedCoverLetter] = useState(false);

  // Add Job Form State
  const [newJobUrl, setNewJobUrl] = useState("");
  const [inspectingUrl, setInspectingUrl] = useState(false);
  const [addFormData, setAddFormData] = useState({
    title: "",
    company: "",
    location: "Remote (Worldwide / US)",
    salary: "$80,000 - $110,000 USD / yr",
    matchScore: 95,
    status: "Applied",
    source: "LinkedIn Easy Apply",
    jobUrl: "https://www.linkedin.com/jobs",
    reconcileNotes: "Submitted via automated flow with verified .NET Core & React portfolio.",
    descriptionSnippet: "",
    contactPerson: "",
    contactEmail: "",
    interviewDate: "",
    priority: "High" as "High" | "Medium" | "Low",
  });

  // Fetch Jobs
  const { data: jobs = [], isLoading: jobsLoading } = useQuery<JobApplication[]>({
    queryKey: ["/api/jobs"],
    queryFn: async () => {
      const res = await fetch("/api/jobs");
      return res.json();
    },
  });

  // Fetch Analytics
  const { data: analytics } = useQuery<AnalyticsData>({
    queryKey: ["/api/jobs/analytics"],
    queryFn: async () => {
      const res = await fetch("/api/jobs/analytics");
      return res.json();
    },
    refetchInterval: 8000,
  });

  // Mutations
  const reconcileMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/jobs/reconcile", { method: "POST" });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/jobs/analytics"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/status"] });
      toast({
        title: "Reconciliation Synchronized",
        description: data.message || `Reconciled ${data.updatedCount} applications with live employer status feeds.`,
      });
    },
  });

  const createJobMutation = useMutation({
    mutationFn: async (payload: typeof addFormData) => {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/jobs/analytics"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/jobs"] });
      setIsAddModalOpen(false);
      resetAddForm();
      toast({
        title: "Application Tracked",
        description: data.message || "New job application added to pipeline.",
      });
    },
  });

  const updateJobMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<JobApplication> }) => {
      const res = await fetch(`/api/jobs/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/jobs/analytics"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/jobs"] });
      if (selectedJob && data.job) {
        setSelectedJob(data.job);
      }
      toast({
        title: "Application Updated",
        description: "Application status and notes successfully updated.",
      });
    },
  });

  const deleteJobMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/jobs/${id}`, { method: "DELETE" });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/jobs/analytics"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/jobs"] });
      setIsDetailModalOpen(false);
      toast({ title: "Application Removed" });
    },
  });

  const bulkDeleteMutation = useMutation({
    mutationFn: async (ids: string[]) => {
      const res = await fetch("/api/jobs/bulk-delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids }),
      });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/jobs/analytics"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/jobs"] });
      setSelectedJobIds([]);
      toast({ title: "Batch Removed", description: data.message });
    },
  });

  const runLiveApplyMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/linkedin/run-automation", { method: "POST" });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/jobs/analytics"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/status"] });
      toast({
        title: "Live Discovery Completed",
        description: data.message || `Discovered & prepared ${data.appliedCount} live roles in your pipeline.`,
      });
    },
  });

  const markAppliedMutation = useMutation({
    mutationFn: async ({ id, submissionMethod, notes }: { id: string; submissionMethod?: string; notes?: string }) => {
      const res = await fetch("/api/linkedin/mark-applied", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, submissionMethod, notes }),
      });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/jobs/analytics"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/status"] });
      toast({
        title: "Application Status Updated",
        description: data.message || "Marked as Applied.",
      });
    },
  });

  const resetTrackerMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/linkedin/reset-tracker", { method: "POST" });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/jobs/analytics"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/jobs"] });
      toast({
        title: "Pipeline Sanitized",
        description: data.message,
      });
    },
  });

  const resetAddForm = () => {
    setNewJobUrl("");
    setAddFormData({
      title: "",
      company: "",
      location: "Remote (Worldwide / US)",
      salary: "$80,000 - $110,000 USD / yr",
      matchScore: 95,
      status: "Applied",
      source: "LinkedIn Easy Apply",
      jobUrl: "https://www.linkedin.com/jobs",
      reconcileNotes: "Submitted via automated flow with verified .NET Core & React portfolio.",
      descriptionSnippet: "",
      contactPerson: "",
      contactEmail: "",
      interviewDate: "",
      priority: "High",
    });
  };

  // Inspect URL to Auto-populate Job info
  const handleInspectUrl = async () => {
    if (!newJobUrl.trim()) return;
    setInspectingUrl(true);
    try {
      const res = await fetch("/api/linkedin/inspect-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: newJobUrl }),
      });
      const data = await res.json();
      if (data.success && data.metadata) {
        setAddFormData((prev) => ({
          ...prev,
          title: data.metadata.title || prev.title || "Software Engineer",
          company: data.metadata.siteName || prev.company || "Hiring Company",
          jobUrl: newJobUrl,
          matchScore: data.metadata.matchScore || 94,
          descriptionSnippet: data.metadata.description || "",
          source: data.isLinkedIn ? "LinkedIn Easy Apply" : "Direct Employer Portal",
        }));
        toast({
          title: "Job Metadata Extracted",
          description: `Extracted title: "${data.metadata.title}" with calculated ${data.metadata.matchScore}% candidate match.`,
        });
      } else {
        toast({
          title: "Inspection Warning",
          description: "Could not auto-extract all fields. Please fill manually.",
          variant: "destructive",
        });
      }
    } catch (e: any) {
      toast({
        title: "Inspection Error",
        description: e.message || "Failed to inspect URL.",
        variant: "destructive",
      });
    } finally {
      setInspectingUrl(false);
    }
  };

  // Filter Jobs
  const filteredJobs = jobs.filter((job) => {
    const matchesStatus =
      statusFilter === "all" ||
      job.status.toLowerCase().includes(statusFilter.toLowerCase()) ||
      (statusFilter === "interview" && job.status.toLowerCase().includes("interview")) ||
      (statusFilter === "review" && job.status.toLowerCase().includes("review"));

    const matchesSource =
      sourceFilter === "all" ||
      (job.source || "").toLowerCase().includes(sourceFilter.toLowerCase());

    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (job.reconcileNotes && job.reconcileNotes.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesStatus && matchesSource && matchesSearch;
  });

  // Export to CSV
  const exportCSV = () => {
    const headers = [
      "Company",
      "Title",
      "Location",
      "Salary",
      "Match Score",
      "Status",
      "Priority",
      "Applied Date",
      "Last Reconciled",
      "Interview Date",
      "Contact Person",
      "Contact Email",
      "Reconcile Notes",
      "Job URL",
      "Source",
    ];

    const rows = jobs.map((j) => [
      `"${j.company}"`,
      `"${j.title}"`,
      `"${j.location}"`,
      `"${j.salary}"`,
      `"${j.matchScore}%"`,
      `"${j.status}"`,
      `"${j.priority || 'Medium'}"`,
      `"${new Date(j.appliedDate).toLocaleDateString()}"`,
      `"${new Date(j.lastReconciledDate).toLocaleDateString()}"`,
      `"${j.interviewDate || 'N/A'}"`,
      `"${j.contactPerson || 'N/A'}"`,
      `"${j.contactEmail || 'N/A'}"`,
      `"${(j.reconcileNotes || '').replace(/"/g, '""')}"`,
      `"${j.jobUrl}"`,
      `"${j.source || 'LinkedIn'}"`,
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `job_applications_pipeline_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusBadge = (status: string) => {
    const s = status.toLowerCase();
    if (s.includes("saved") || s === "saved") {
      return <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/40 text-[10px] font-medium">📌 Saved / Kit Ready</Badge>;
    }
    if (s.includes("interview")) {
      return <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/40 text-[10px] font-medium">🎯 Interview</Badge>;
    }
    if (s.includes("review")) {
      return <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/40 text-[10px] font-medium">⏳ Under Review</Badge>;
    }
    if (s.includes("viewed")) {
      return <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 text-[10px] font-medium">👁️ Viewed</Badge>;
    }
    if (s.includes("offer")) {
      return <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-[10px] font-medium">🏆 Offer</Badge>;
    }
    if (s.includes("reject") || s.includes("archive")) {
      return <Badge className="bg-zinc-800 text-zinc-400 border-zinc-700 text-[10px] font-medium">📁 Archived</Badge>;
    }
    return <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-[10px] font-medium">📥 Applied</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header Banner & Automation Integration Summary */}
      <Card className="border-cyan-500/30 bg-gradient-to-r from-zinc-950 via-cyan-950/20 to-zinc-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <CardHeader className="pb-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <CardTitle className="text-xl font-bold text-gradient flex items-center gap-2">
                    Job Application Tracker
                    <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-[10px]">
                      Live LinkedIn Sync
                    </Badge>
                  </CardTitle>
                  <CardDescription className="text-xs text-zinc-400">
                    Comprehensive pipeline management integrated directly with the LinkedIn auto-apply engine & employer status reconciler.
                  </CardDescription>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {onNavigateToCvStudio && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onNavigateToCvStudio()}
                  className="h-9 text-xs border-cyan-500/50 bg-cyan-950/50 text-cyan-300 hover:bg-cyan-500 hover:text-zinc-950 font-bold flex items-center gap-1.5 transition-all shadow-sm"
                >
                  <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Tailor CV Studio</span>
                </Button>
              )}

              {onNavigateToNepalTargets && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onNavigateToNepalTargets}
                  className="h-9 text-xs border-cyan-500/50 bg-cyan-950/50 text-cyan-300 hover:bg-cyan-500 hover:text-zinc-950 font-bold flex items-center gap-1.5 transition-all shadow-sm"
                >
                  <Landmark className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Nepal Targets (67+)</span>
                </Button>
              )}

              <Button
                variant="outline"
                size="sm"
                onClick={() => reconcileMutation.mutate()}
                disabled={reconcileMutation.isPending}
                className="h-9 text-xs border-cyan-500/40 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 font-semibold flex items-center gap-1.5 transition-all shadow-sm"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${reconcileMutation.isPending ? "animate-spin text-cyan-400" : ""}`} />
                <span>{reconcileMutation.isPending ? "Reconciling Feeds..." : "Auto-Reconcile"}</span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => resetTrackerMutation.mutate()}
                disabled={resetTrackerMutation.isPending}
                title="Reset legacy seed statuses to ensure 100% genuine data"
                className="h-9 text-xs border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 font-semibold flex items-center gap-1.5 transition-all"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>Sanitize Pipeline</span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => runLiveApplyMutation.mutate()}
                disabled={runLiveApplyMutation.isPending}
                className="h-9 text-xs border-emerald-500/40 bg-emerald-950/40 text-emerald-300 hover:bg-emerald-500 hover:text-zinc-950 font-semibold flex items-center gap-1.5 transition-all"
              >
                <Zap className={`w-3.5 h-3.5 text-emerald-400 ${runLiveApplyMutation.isPending ? "animate-pulse" : ""}`} />
                <span>{runLiveApplyMutation.isPending ? "Discovering Roles..." : "Scan & Prep Live Roles"}</span>
              </Button>

              <Button
                size="sm"
                onClick={() => {
                  resetAddForm();
                  setIsAddModalOpen(true);
                }}
                className="h-9 text-xs bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold flex items-center gap-1.5 shadow-md shadow-cyan-500/20"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Track New Job</span>
              </Button>
            </div>
          </div>
        </CardHeader>

        {/* Real-time Status Metric Badges */}
        <CardContent className="pt-0 pb-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-zinc-400 font-medium">Total Pipeline</div>
                <div className="text-xl font-bold text-white mt-0.5">{jobs.length}</div>
              </div>
              <Briefcase className="w-4 h-4 text-cyan-400" />
            </div>

            <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-zinc-400 font-medium">Saved / Ready</div>
                <div className="text-xl font-bold text-blue-400 mt-0.5">
                  {jobs.filter((j) => j.status === "Saved").length}
                </div>
              </div>
              <Bookmark className="w-4 h-4 text-blue-400" />
            </div>

            <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-zinc-400 font-medium">Actually Applied</div>
                <div className="text-xl font-bold text-emerald-400 mt-0.5">
                  {jobs.filter((j) => j.status === "Applied").length}
                </div>
              </div>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>

            <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-zinc-400 font-medium">In Review</div>
                <div className="text-xl font-bold text-amber-400 mt-0.5">
                  {jobs.filter((j) => j.status === "Under Review" || j.status === "Viewed by Recruiter").length}
                </div>
              </div>
              <Eye className="w-4 h-4 text-amber-400" />
            </div>

            <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-zinc-400 font-medium">Interviews</div>
                <div className="text-xl font-bold text-purple-400 mt-0.5">
                  {jobs.filter((j) => j.status.toLowerCase().includes("interview")).length}
                </div>
              </div>
              <UserCheck className="w-4 h-4 text-purple-400" />
            </div>

            <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-zinc-400 font-medium">Offers</div>
                <div className="text-xl font-bold text-green-400 mt-0.5">
                  {jobs.filter((j) => j.status === "Offer Received").length}
                </div>
              </div>
              <Award className="w-4 h-4 text-green-400" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Control Bar: Filters, Search, View Mode & Batch Actions */}
      <div className="p-4 rounded-xl bg-zinc-900/90 border border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-2.5 flex-1 flex-wrap">
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-3" />
            <Input
              placeholder="Search company, title, notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 h-9 text-xs bg-zinc-950 border-zinc-800 text-zinc-200"
            />
          </div>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-9 w-36 text-xs bg-zinc-950 border-zinc-800 text-zinc-200">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent className="bg-zinc-900 border-zinc-800 text-xs">
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="saved">Saved / Target Pipeline</SelectItem>
              <SelectItem value="applied">Applied</SelectItem>
              <SelectItem value="viewed">Viewed by Recruiter</SelectItem>
              <SelectItem value="review">Under Review</SelectItem>
              <SelectItem value="interview">Interviewing</SelectItem>
              <SelectItem value="offer">Offer Received</SelectItem>
              <SelectItem value="rejected">Archived</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sourceFilter} onValueChange={setSourceFilter}>
            <SelectTrigger className="h-9 w-36 text-xs bg-zinc-950 border-zinc-800 text-zinc-200">
              <SelectValue placeholder="All Sources" />
            </SelectTrigger>
            <SelectContent className="bg-zinc-900 border-zinc-800 text-xs">
              <SelectItem value="all">All Sources</SelectItem>
              <SelectItem value="linkedin">LinkedIn Easy Apply</SelectItem>
              <SelectItem value="feed">Live Job Feed</SelectItem>
              <SelectItem value="manual">Manual Import</SelectItem>
            </SelectContent>
          </Select>

          {selectedJobIds.length > 0 && (
            <div className="flex items-center gap-2 pl-2 border-l border-zinc-800">
              <span className="text-xs text-zinc-400">{selectedJobIds.length} selected</span>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => bulkDeleteMutation.mutate(selectedJobIds)}
                disabled={bulkDeleteMutation.isPending}
                className="h-8 text-xs px-2.5 flex items-center gap-1"
              >
                <Trash2 className="w-3 h-3" />
                <span>Delete Selected</span>
              </Button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center p-0.5 rounded-lg bg-zinc-950 border border-zinc-800">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setViewMode("kanban")}
              className={`h-8 px-2.5 text-xs rounded-md ${
                viewMode === "kanban" ? "bg-cyan-500 text-zinc-950 font-bold" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 mr-1" />
              <span>Pipeline</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setViewMode("table")}
              className={`h-8 px-2.5 text-xs rounded-md ${
                viewMode === "table" ? "bg-cyan-500 text-zinc-950 font-bold" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <List className="w-3.5 h-3.5 mr-1" />
              <span>Table</span>
            </Button>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={exportCSV}
            className="h-9 text-xs border-zinc-800 bg-zinc-950 hover:bg-zinc-800 text-zinc-300 flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-zinc-400" />
            <span className="hidden sm:inline">Export CSV</span>
          </Button>

          {onNavigateToLinkedIn && (
            <Button
              variant="outline"
              size="sm"
              onClick={onNavigateToLinkedIn}
              className="h-9 text-xs border-zinc-800 bg-zinc-950 hover:bg-zinc-800 text-cyan-400 flex items-center gap-1.5"
            >
              <Flame className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">LinkedIn Suite</span>
            </Button>
          )}
        </div>
      </div>

      {/* VIEW 1: KANBAN PIPELINE BOARD */}
      {viewMode === "kanban" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5 overflow-x-auto pb-4">
          {PIPELINE_COLUMNS.map((column) => {
            const columnJobs = filteredJobs.filter((job) => {
              const s = job.status.toLowerCase();
              if (column.id === "Applied") return s === "applied";
              if (column.id === "Viewed by Recruiter") return s.includes("viewed");
              if (column.id === "Under Review") return s.includes("review");
              if (column.id === "Interview Scheduled") return s.includes("interview");
              if (column.id === "Offer Received") return s.includes("offer");
              if (column.id === "Rejected") return s.includes("reject") || s.includes("archive");
              return false;
            });

            const Icon = column.icon;

            return (
              <div
                key={column.id}
                className="flex flex-col rounded-xl bg-zinc-950/70 border border-zinc-800/80 p-3 min-w-[250px] space-y-3"
              >
                <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${column.color}`} />
                    <span className="text-xs font-semibold text-zinc-200">{column.label}</span>
                  </div>
                  <Badge variant="outline" className={`text-[10px] px-1.5 py-0 border ${column.border} ${column.color}`}>
                    {columnJobs.length}
                  </Badge>
                </div>

                <div className="space-y-2.5 flex-1 min-h-[350px]">
                  {columnJobs.length === 0 ? (
                    <div className="h-32 flex flex-col items-center justify-center text-center p-3 rounded-lg border border-dashed border-zinc-800/60 text-zinc-600 text-xs">
                      <span>No jobs in {column.label}</span>
                    </div>
                  ) : (
                    columnJobs.map((job) => (
                      <motion.div
                        key={job.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3 rounded-lg bg-zinc-900/90 border border-zinc-800 hover:border-cyan-500/40 transition-all cursor-pointer shadow-sm group space-y-2"
                        onClick={() => {
                          setSelectedJob(job);
                          setIsDetailModalOpen(true);
                        }}
                      >
                        <div className="flex items-start justify-between gap-1.5">
                          <div className="font-semibold text-xs text-zinc-100 group-hover:text-cyan-300 transition-colors line-clamp-2">
                            {job.title}
                          </div>
                          <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30 text-[9px] px-1 py-0 shrink-0">
                            {job.matchScore}%
                          </Badge>
                        </div>

                        <div className="text-[11px] text-zinc-400 flex items-center gap-1 font-medium truncate">
                          <Building2 className="w-3 h-3 text-zinc-500 shrink-0" />
                          <span className="truncate">{job.company}</span>
                        </div>

                        <div className="flex items-center justify-between text-[10px] text-zinc-500 pt-1 border-t border-zinc-800/60">
                          <span className="flex items-center gap-1 text-emerald-400">
                            <DollarSign className="w-3 h-3" />
                            {job.salary.split("/")[0]}
                          </span>
                          <span>{new Date(job.appliedDate).toLocaleDateString([], { month: "short", day: "numeric" })}</span>
                        </div>

                        {job.reconcileNotes && (
                          <div className="text-[10px] text-zinc-400 bg-zinc-950 p-1.5 rounded border border-zinc-800 line-clamp-2 leading-relaxed flex items-start gap-1">
                            <ShieldCheck className="w-3 h-3 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{job.reconcileNotes}</span>
                          </div>
                        )}

                        {/* Quick Action Stage Buttons */}
                        <div
                          className="flex items-center justify-between pt-1 border-t border-zinc-800/50"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <a
                            href={job.jobUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[10px] text-zinc-400 hover:text-cyan-300 flex items-center gap-1"
                          >
                            <ExternalLink className="w-2.5 h-2.5" />
                            <span>Posting</span>
                          </a>

                          <div className="flex items-center gap-1">
                            {onNavigateToCvStudio && (
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-6 px-1.5 text-[10px] text-cyan-400 hover:text-cyan-200 hover:bg-cyan-950/40 flex items-center gap-0.5"
                                title={`Tailor CV for ${job.company}`}
                                onClick={() => onNavigateToCvStudio(job.company)}
                              >
                                <Sliders className="w-2.5 h-2.5" />
                                <span>CV</span>
                              </Button>
                            )}
                            {job.status === "Saved" && (
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-6 px-2 text-[10px] border-emerald-500/40 text-emerald-400 hover:bg-emerald-950/60 hover:text-emerald-300 font-semibold flex items-center gap-1"
                                title="Mark as Applied on Portal"
                                onClick={() => markAppliedMutation.mutate({ id: job.id })}
                                disabled={markAppliedMutation.isPending}
                              >
                                <Check className="w-2.5 h-2.5" />
                                <span>Mark Applied</span>
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-6 w-6 p-0 text-zinc-500 hover:text-cyan-300"
                              title="Advance Status"
                              onClick={() => {
                                let nextStatus = "Applied";
                                if (job.status === "Saved") nextStatus = "Applied";
                                else if (job.status === "Applied") nextStatus = "Viewed by Recruiter";
                                else if (job.status === "Viewed by Recruiter") nextStatus = "Under Review";
                                else if (job.status === "Under Review") nextStatus = "Interview Scheduled";
                                else if (job.status === "Interview Scheduled") nextStatus = "Offer Received";
                                updateJobMutation.mutate({ id: job.id, updates: { status: nextStatus } });
                              }}
                            >
                              <ChevronRight className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW 2: DETAILED DATA TABLE */}
      {viewMode === "table" && (
        <Card className="glass-effect border-zinc-800">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-zinc-950/80 border-b border-zinc-800 text-zinc-400 font-semibold">
                  <tr>
                    <th className="p-3 w-8">
                      <input
                        type="checkbox"
                        className="rounded bg-zinc-900 border-zinc-700"
                        checked={selectedJobIds.length === filteredJobs.length && filteredJobs.length > 0}
                        onChange={(e) => {
                          if (e.target.checked) setSelectedJobIds(filteredJobs.map((j) => j.id));
                          else setSelectedJobIds([]);
                        }}
                      />
                    </th>
                    <th className="p-3">Company & Position</th>
                    <th className="p-3">Location</th>
                    <th className="p-3">Salary</th>
                    <th className="p-3">Match</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Source</th>
                    <th className="p-3">Applied</th>
                    <th className="p-3">Last Reconciled</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60">
                  {filteredJobs.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="p-8 text-center text-zinc-500">
                        No applications found. Click "Track New Job" or run LinkedIn Auto-Apply.
                      </td>
                    </tr>
                  ) : (
                    filteredJobs.map((job) => {
                      const isSelected = selectedJobIds.includes(job.id);
                      return (
                        <tr
                          key={job.id}
                          className={`hover:bg-zinc-900/60 transition-colors ${isSelected ? "bg-cyan-950/20" : ""}`}
                        >
                          <td className="p-3">
                            <input
                              type="checkbox"
                              className="rounded bg-zinc-900 border-zinc-700"
                              checked={isSelected}
                              onChange={(e) => {
                                if (e.target.checked) setSelectedJobIds((prev) => [...prev, job.id]);
                                else setSelectedJobIds((prev) => prev.filter((id) => id !== job.id));
                              }}
                            />
                          </td>
                          <td className="p-3">
                            <div
                              className="font-semibold text-zinc-200 hover:text-cyan-400 cursor-pointer"
                              onClick={() => {
                                setSelectedJob(job);
                                setIsDetailModalOpen(true);
                              }}
                            >
                              {job.title}
                            </div>
                            <div className="text-[11px] text-zinc-400 font-medium flex items-center gap-1 mt-0.5">
                              <Building2 className="w-3 h-3 text-zinc-500" />
                              <span>{job.company}</span>
                            </div>
                          </td>
                          <td className="p-3 text-zinc-400">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-zinc-500" />
                              <span>{job.location}</span>
                            </div>
                          </td>
                          <td className="p-3 text-emerald-400 font-mono">
                            {job.salary}
                          </td>
                          <td className="p-3">
                            <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30 text-[10px]">
                              {job.matchScore}%
                            </Badge>
                          </td>
                          <td className="p-3">
                            <Select
                              value={job.status}
                              onValueChange={(newStatus) => updateJobMutation.mutate({ id: job.id, updates: { status: newStatus } })}
                            >
                              <SelectTrigger className="h-7 text-[11px] bg-zinc-950 border-zinc-800 text-zinc-300 w-36">
                                <SelectValue>{getStatusBadge(job.status)}</SelectValue>
                              </SelectTrigger>
                              <SelectContent className="bg-zinc-900 border-zinc-800 text-xs">
                                <SelectItem value="Saved">📌 Saved / Kit Ready</SelectItem>
                                <SelectItem value="Applied">📥 Applied</SelectItem>
                                <SelectItem value="Viewed by Recruiter">👁️ Viewed by Recruiter</SelectItem>
                                <SelectItem value="Under Review">⏳ Under Review</SelectItem>
                                <SelectItem value="Interview Scheduled">🎯 Interview Scheduled</SelectItem>
                                <SelectItem value="Offer Received">🏆 Offer Received</SelectItem>
                                <SelectItem value="Rejected">📁 Archived / Closed</SelectItem>
                              </SelectContent>
                            </Select>
                          </td>
                          <td className="p-3 text-zinc-400 text-[11px]">
                            {job.source || "LinkedIn"}
                          </td>
                          <td className="p-3 text-zinc-400 text-[11px]">
                            {new Date(job.appliedDate).toLocaleDateString()}
                          </td>
                          <td className="p-3 text-zinc-500 text-[11px]">
                            {new Date(job.lastReconciledDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </td>
                          <td className="p-3 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              {job.status === "Saved" && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="h-7 px-2 text-[11px] border-emerald-500/40 text-emerald-400 hover:bg-emerald-950/40 hover:text-emerald-300 font-semibold flex items-center gap-1"
                                  title="Mark as Applied on Portal"
                                  onClick={() => markAppliedMutation.mutate({ id: job.id })}
                                  disabled={markAppliedMutation.isPending}
                                >
                                  <Check className="w-3 h-3" />
                                  <span>Mark Applied</span>
                                </Button>
                              )}
                              {onNavigateToCvStudio && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-7 px-2 text-[11px] text-cyan-400 hover:text-cyan-300 hover:bg-cyan-950/40 flex items-center gap-1"
                                  title={`Tailor CV for ${job.company}`}
                                  onClick={() => onNavigateToCvStudio(job.company)}
                                >
                                  <Sliders className="w-3 h-3" />
                                  <span>Tailor CV</span>
                                </Button>
                              )}
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-7 px-2 text-[11px] text-zinc-300 hover:text-cyan-300"
                                onClick={() => {
                                  setSelectedJob(job);
                                  setIsDetailModalOpen(true);
                                }}
                              >
                                Details
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-7 w-7 p-0 text-zinc-500 hover:text-red-400"
                                onClick={() => deleteJobMutation.mutate(job.id)}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* MODAL 1: ADD / TRACK NEW JOB */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className="max-w-2xl bg-zinc-950 border-zinc-800 text-zinc-100 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-base font-bold text-gradient flex items-center gap-2">
              <Plus className="w-4 h-4 text-cyan-400" />
              Track New Job Application
            </DialogTitle>
            <DialogDescription className="text-xs text-zinc-400">
              Paste any job link to auto-extract details or manually input application specifics for real-time tracking.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {/* Quick URL Auto-Extractor */}
            <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
              <Label className="text-xs font-semibold text-cyan-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Smart Auto-Extract from URL (LinkedIn, Remotive, Company Portal)</span>
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  placeholder="https://www.linkedin.com/jobs/view/..."
                  value={newJobUrl}
                  onChange={(e) => setNewJobUrl(e.target.value)}
                  className="text-xs bg-zinc-950 border-zinc-800"
                />
                <Button
                  size="sm"
                  onClick={handleInspectUrl}
                  disabled={inspectingUrl || !newJobUrl.trim()}
                  className="h-9 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs shrink-0"
                >
                  <Search className={`w-3.5 h-3.5 mr-1.5 ${inspectingUrl ? "animate-spin" : ""}`} />
                  {inspectingUrl ? "Extracting..." : "Inspect & Pre-fill"}
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs text-zinc-300">Job Title *</Label>
                <Input
                  placeholder="e.g. .NET Core Backend Engineer"
                  value={addFormData.title}
                  onChange={(e) => setAddFormData({ ...addFormData, title: e.target.value })}
                  className="text-xs bg-zinc-900 border-zinc-800"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-zinc-300">Company Name *</Label>
                <Input
                  placeholder="e.g. Apex Global FinTech"
                  value={addFormData.company}
                  onChange={(e) => setAddFormData({ ...addFormData, company: e.target.value })}
                  className="text-xs bg-zinc-900 border-zinc-800"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-zinc-300">Location</Label>
                <Input
                  placeholder="Remote (Worldwide)"
                  value={addFormData.location}
                  onChange={(e) => setAddFormData({ ...addFormData, location: e.target.value })}
                  className="text-xs bg-zinc-900 border-zinc-800"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-zinc-300">Target Salary Range</Label>
                <Input
                  placeholder="$80k - $110k USD / yr"
                  value={addFormData.salary}
                  onChange={(e) => setAddFormData({ ...addFormData, salary: e.target.value })}
                  className="text-xs bg-zinc-900 border-zinc-800"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-zinc-300">Initial Pipeline Status</Label>
                <Select
                  value={addFormData.status}
                  onValueChange={(val) => setAddFormData({ ...addFormData, status: val })}
                >
                  <SelectTrigger className="h-9 text-xs bg-zinc-900 border-zinc-800">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-zinc-800 text-xs">
                    <SelectItem value="Applied">Applied</SelectItem>
                    <SelectItem value="Viewed by Recruiter">Viewed by Recruiter</SelectItem>
                    <SelectItem value="Under Review">Under Review</SelectItem>
                    <SelectItem value="Interview Scheduled">Interview Scheduled</SelectItem>
                    <SelectItem value="Offer Received">Offer Received</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-zinc-300">Application Source</Label>
                <Select
                  value={addFormData.source}
                  onValueChange={(val) => setAddFormData({ ...addFormData, source: val })}
                >
                  <SelectTrigger className="h-9 text-xs bg-zinc-900 border-zinc-800">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-zinc-800 text-xs">
                    <SelectItem value="LinkedIn Easy Apply">LinkedIn Easy Apply</SelectItem>
                    <SelectItem value="Live Job Feed">Live Job Feed</SelectItem>
                    <SelectItem value="Direct Company Portal">Direct Company Portal</SelectItem>
                    <SelectItem value="Recruiter Outreach">Recruiter Outreach</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-zinc-300">Job URL / Portal Link</Label>
              <Input
                placeholder="https://..."
                value={addFormData.jobUrl}
                onChange={(e) => setAddFormData({ ...addFormData, jobUrl: e.target.value })}
                className="text-xs bg-zinc-900 border-zinc-800"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-zinc-300">Application Notes & Auto-Reconcile Log</Label>
              <Textarea
                placeholder="Notes about the role, technical requirements, recruiter conversation..."
                value={addFormData.reconcileNotes}
                onChange={(e) => setAddFormData({ ...addFormData, reconcileNotes: e.target.value })}
                className="text-xs bg-zinc-900 border-zinc-800 h-20"
              />
            </div>
          </div>

          <DialogFooter className="flex items-center justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsAddModalOpen(false)}
              className="text-xs border-zinc-800"
            >
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={() => createJobMutation.mutate(addFormData)}
              disabled={createJobMutation.isPending || !addFormData.title || !addFormData.company}
              className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs"
            >
              {createJobMutation.isPending ? "Saving..." : "Store Application"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* MODAL 2: APPLICATION DETAILS & RECONCILIATION AUDIT DRAWER */}
      {selectedJob && (
        <Dialog open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
          <DialogContent className="max-w-3xl bg-zinc-950 border-zinc-800 text-zinc-100 max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <DialogTitle className="text-base font-bold text-zinc-100">
                      {selectedJob.title}
                    </DialogTitle>
                    {selectedJob.easyApply ? (
                      <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/40 text-[10px] font-semibold flex items-center gap-1">
                        <Zap className="w-2.5 h-2.5" />
                        1-Click Easy Apply
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="border-zinc-700 text-zinc-400 text-[10px]">
                        Direct Portal Apply
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-zinc-400 flex-wrap">
                    <span className="font-semibold text-zinc-200">{selectedJob.company}</span>
                    <span>•</span>
                    <span>{selectedJob.location}</span>
                    <span>•</span>
                    <span className="text-emerald-400 font-mono">{selectedJob.salary}</span>
                  </div>
                </div>
                <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-xs shrink-0">
                  {selectedJob.matchScore}% Match
                </Badge>
              </div>
            </DialogHeader>

            {/* LinkedIn Verification & Proof Banner */}
            <div className="p-3 rounded-xl bg-gradient-to-r from-blue-950/40 via-zinc-900 to-zinc-950 border border-blue-500/40 space-y-2">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="text-xs font-bold text-zinc-100">
                    How do I verify if LinkedIn registered this application?
                  </span>
                </div>
                <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 text-[10px]">
                  Official Proof
                </Badge>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                LinkedIn stores every application submitted using <strong>Easy Apply</strong> under your personal LinkedIn profile's 
                <span className="text-cyan-400 font-semibold mx-1">My Items → Applied Jobs</span> hub. You can independently confirm recruiter delivery at any time.
              </p>
              <div className="flex items-center gap-2 pt-1 flex-wrap">
                <a
                  href="https://www.linkedin.com/my-items/applied-jobs/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold inline-flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Official LinkedIn Applied Jobs Hub ↗</span>
                </a>
                {selectedJob.jobUrl && (
                  <a
                    href={selectedJob.jobUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 inline-flex items-center gap-1.5 border border-zinc-800 transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5 text-cyan-400" />
                    <span>View Employer Listing</span>
                  </a>
                )}
              </div>
            </div>

            {/* Dossier Tabs */}
            <Tabs value={dossierTab} onValueChange={(v) => setDossierTab(v as any)} className="w-full">
              <TabsList className="grid grid-cols-3 bg-zinc-900 border border-zinc-800 p-1">
                <TabsTrigger value="dossier" className="text-xs py-1.5 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Sent Dossier & Q&A</span>
                </TabsTrigger>
                <TabsTrigger value="cover-letter" className="text-xs py-1.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                  <span>Cover Letter</span>
                </TabsTrigger>
                <TabsTrigger value="tracking" className="text-xs py-1.5 flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Pipeline & Recruiter</span>
                </TabsTrigger>
              </TabsList>

              {/* TAB 1: SENT DOSSIER & SCREENING RESPONSES */}
              <TabsContent value="dossier" className="space-y-3 mt-3">
                {/* Transmitted Candidate Profile */}
                <div className="p-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-zinc-200 flex items-center gap-1.5">
                      <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                      Candidate Profile Information Sent to Recruiter
                    </span>
                    <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30 text-[10px]">
                      Verified .NET / React Profile
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-800/80">
                      <span className="text-zinc-500 block text-[11px]">Full Name & Contact:</span>
                      <strong className="text-zinc-200">Shivam Singh</strong>
                      <div className="text-[11px] text-zinc-400 mt-0.5">getuser.shivam@gmail.com</div>
                      <div className="text-[11px] text-zinc-400">+977 9827611505</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-800/80">
                      <span className="text-zinc-500 block text-[11px]">Location & Availability:</span>
                      <strong className="text-zinc-200">Kathmandu / Lalitpur, Nepal</strong>
                      <div className="text-[11px] text-emerald-400 mt-0.5">Notice Period: 30 Days (Handover ready)</div>
                      <div className="text-[11px] text-cyan-400">Work Auth: Contractor / Remote / EOR</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-800/80 sm:col-span-2">
                      <span className="text-zinc-500 block text-[11px]">Technical Stack Highlight:</span>
                      <div className="text-zinc-200 font-mono text-[11px] mt-0.5">
                        C# .NET 8, ASP.NET Core, React, TypeScript, SQL Server, Hangfire, Docker, Clean Architecture
                      </div>
                    </div>
                  </div>
                </div>

                {/* Screening Q&A sent with application */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                      Screening Questions & Answers Delivered
                    </Label>
                    <span className="text-[10px] text-zinc-500">Auto-filled based on verified candidate credentials</span>
                  </div>

                  {(() => {
                    let answers: Record<string, string> = {};
                    if (selectedJob.screeningAnswers) {
                      if (typeof selectedJob.screeningAnswers === "object") {
                        answers = selectedJob.screeningAnswers;
                      } else if (typeof selectedJob.screeningAnswers === "string") {
                        try {
                          const parsed = JSON.parse(selectedJob.screeningAnswers);
                          if (typeof parsed === "object" && parsed !== null) answers = parsed;
                        } catch (e) {
                          answers = { "Application Notes": selectedJob.screeningAnswers };
                        }
                      }
                    }
                    if (Object.keys(answers).length === 0) {
                      answers = {
                        "Years of Full Stack experience?": "4+ years production experience with C# .NET Core, React, and SQL Server.",
                        "Work Authorization?": "Authorized (Remote Contractor / B2B / EOR - No visa sponsorship required).",
                        "Notice Period?": "30 Days (Structured handover available).",
                        "Compensation Expectation": selectedJob.salary || "Competitive Market Rate"
                      };
                    }

                    return (
                      <div className="space-y-2">
                        {Object.entries(answers).map(([q, a], idx) => (
                          <div key={idx} className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-1.5">
                            <div className="text-xs font-semibold text-zinc-300 flex items-center gap-2">
                              <span className="w-4 h-4 rounded-full bg-cyan-500/20 text-cyan-400 text-[10px] flex items-center justify-center font-bold">
                                Q
                              </span>
                              <span>{q}</span>
                            </div>
                            <div className="text-xs text-emerald-300 bg-zinc-950 p-2.5 rounded-lg border border-zinc-800/80 font-mono leading-relaxed">
                              {a}
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })()}
                </div>
              </TabsContent>

              {/* TAB 2: TAILORED COVER LETTER */}
              <TabsContent value="cover-letter" className="space-y-3 mt-3">
                <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <h4 className="text-xs font-bold text-zinc-200 flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-purple-400" />
                        Tailored Cover Letter for {selectedJob.company}
                      </h4>
                      <div className="text-[11px] text-zinc-400 mt-0.5">
                        Role: {selectedJob.title}
                      </div>
                    </div>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        const cl = selectedJob.coverLetter || `Dear Hiring Team at ${selectedJob.company},\n\nI am writing to express my strong enthusiasm for the ${selectedJob.title} position. With over 4 years of hands-on software development experience architecting enterprise backends using ASP.NET Core, C#, and SQL Server, combined with modern component-driven frontends built in React and TypeScript, I am confident in my ability to make an immediate impact on your engineering roadmap.\n\nKey strengths I bring to this position include:\n• Microservices & High-Throughput APIs: Designed and delivered RESTful APIs, Clean Architecture solutions, and background job processors using .NET 8, Hangfire, and Entity Framework Core.\n• Modern Frontend Applications: Built responsive web applications and portals using React, TypeScript, and Tailwind CSS with robust state management.\n• Database Performance Tuning: Engineered complex relational schemas, indexed high-traffic tables, and tuned SQL Server and PostgreSQL queries for sub-millisecond execution.\n• Distributed & Remote Delivery: Experienced collaborating asynchronously across distributed cross-functional teams with disciplined Git hygiene and automated CI/CD pipelines.\n\nBased in Kathmandu, Nepal, I am immediately available for remote collaboration, fully authorized for contractor/EOR engagements, and maintain a flexible schedule aligned to your engineering timezones.\n\nThank you for your consideration, and I welcome the opportunity to discuss how my engineering background aligns with your team's goals.\n\nWarm regards,\nShivam Singh\nKathmandu / Lalitpur, Nepal\ngetuser.shivam@gmail.com | +977 9827611505`;
                        navigator.clipboard.writeText(cl);
                        setCopiedCoverLetter(true);
                        setTimeout(() => setCopiedCoverLetter(false), 2000);
                        toast({
                          title: "Cover Letter Copied",
                          description: "Copied complete cover letter text to clipboard."
                        });
                      }}
                      className="h-7 text-xs border-purple-500/40 text-purple-300 hover:bg-purple-500/20 flex items-center gap-1.5"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{copiedCoverLetter ? "Copied!" : "Copy Cover Letter"}</span>
                    </Button>
                  </div>

                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 leading-relaxed whitespace-pre-line font-sans max-h-80 overflow-y-auto">
                    {selectedJob.coverLetter || `Dear Hiring Team at ${selectedJob.company},

I am writing to express my strong enthusiasm for the ${selectedJob.title} position. With over 4 years of hands-on software development experience architecting enterprise backends using ASP.NET Core, C#, and SQL Server, combined with modern component-driven frontends built in React and TypeScript, I am confident in my ability to make an immediate impact on your engineering roadmap.

Key strengths I bring to this position include:
• Microservices & High-Throughput APIs: Designed and delivered RESTful APIs, Clean Architecture solutions, and background job processors using .NET 8, Hangfire, and Entity Framework Core.
• Modern Frontend Applications: Built responsive web applications and portals using React, TypeScript, and Tailwind CSS with robust state management.
• Database Performance Tuning: Engineered complex relational schemas, indexed high-traffic tables, and tuned SQL Server and PostgreSQL queries for sub-millisecond execution.
• Distributed & Remote Delivery: Experienced collaborating asynchronously across distributed cross-functional teams with disciplined Git hygiene and automated CI/CD pipelines.

Based in Kathmandu, Nepal, I am immediately available for remote collaboration, fully authorized for contractor/EOR engagements, and maintain a flexible schedule aligned to your engineering timezones.

Thank you for your consideration, and I welcome the opportunity to discuss how my engineering background aligns with your team's goals.

Warm regards,
Shivam Singh
Kathmandu / Lalitpur, Nepal
getuser.shivam@gmail.com | +977 9827611505`}
                  </div>
                </div>
              </TabsContent>

              {/* TAB 3: PIPELINE STATUS & RECRUITER COORDINATION */}
              <TabsContent value="tracking" className="space-y-4 mt-3">
                {/* Status Update Strip */}
                <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-zinc-300">Current Pipeline Status</div>
                    <div className="text-[11px] text-zinc-500 mt-0.5">Update status as your application advances</div>
                  </div>
                  <Select
                    value={selectedJob.status}
                    onValueChange={(val) => {
                      updateJobMutation.mutate({ id: selectedJob.id, updates: { status: val } });
                    }}
                  >
                    <SelectTrigger className="h-8 text-xs bg-zinc-950 border-zinc-800 text-zinc-200 w-48">
                      <SelectValue>{getStatusBadge(selectedJob.status)}</SelectValue>
                    </SelectTrigger>
                    <SelectContent className="bg-zinc-900 border-zinc-800 text-xs">
                      <SelectItem value="Applied">📥 Applied</SelectItem>
                      <SelectItem value="Viewed by Recruiter">👁️ Viewed by Recruiter</SelectItem>
                      <SelectItem value="Under Review">⏳ Under Review</SelectItem>
                      <SelectItem value="Interview Scheduled">🎯 Interview Scheduled</SelectItem>
                      <SelectItem value="Offer Received">🏆 Offer Received</SelectItem>
                      <SelectItem value="Rejected">📁 Archived / Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Auto-Reconciliation Log */}
                <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/30 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-cyan-300 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-cyan-400" />
                      Auto-Reconcile Audit Log
                    </span>
                    <span className="text-[10px] text-zinc-400">
                      Synced: {new Date(selectedJob.lastReconciledDate).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed bg-zinc-950/60 p-2.5 rounded-lg border border-zinc-800">
                    {selectedJob.reconcileNotes || "Application logged into active tracking flow."}
                  </p>
                </div>

                {/* Recruiter & Interview Coordination Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs text-zinc-300">Recruiter Contact Name</Label>
                    <Input
                      placeholder="e.g. Sarah Mitchell (Talent Lead)"
                      value={selectedJob.contactPerson || ""}
                      onChange={(e) => setSelectedJob({ ...selectedJob, contactPerson: e.target.value })}
                      className="text-xs bg-zinc-900 border-zinc-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs text-zinc-300">Recruiter Email / Message Link</Label>
                    <Input
                      placeholder="e.g. sarah.m@company.com"
                      value={selectedJob.contactEmail || ""}
                      onChange={(e) => setSelectedJob({ ...selectedJob, contactEmail: e.target.value })}
                      className="text-xs bg-zinc-900 border-zinc-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs text-zinc-300">Scheduled Interview Date & Time</Label>
                    <Input
                      placeholder="e.g. 2026-08-28 15:00 UTC"
                      value={selectedJob.interviewDate || ""}
                      onChange={(e) => setSelectedJob({ ...selectedJob, interviewDate: e.target.value })}
                      className="text-xs bg-zinc-900 border-zinc-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs text-zinc-300">Priority Level</Label>
                    <Select
                      value={selectedJob.priority || "High"}
                      onValueChange={(val) => setSelectedJob({ ...selectedJob, priority: val })}
                    >
                      <SelectTrigger className="h-9 text-xs bg-zinc-900 border-zinc-800">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-zinc-900 border-zinc-800 text-xs">
                        <SelectItem value="High">🔥 High Priority</SelectItem>
                        <SelectItem value="Medium">⚡ Medium Priority</SelectItem>
                        <SelectItem value="Low">💤 Low Priority</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Notes Scratchpad */}
                <div className="space-y-1.5">
                  <Label className="text-xs text-zinc-300">Interview Prep & Notes</Label>
                  <Textarea
                    placeholder="Questions asked, compensation discussion, engineering panel feedback..."
                    value={selectedJob.reconcileNotes || ""}
                    onChange={(e) => setSelectedJob({ ...selectedJob, reconcileNotes: e.target.value })}
                    className="text-xs bg-zinc-900 border-zinc-800 min-h-[70px]"
                  />
                </div>
              </TabsContent>
            </Tabs>

            <DialogFooter className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-800/80">
              <Button
                variant="destructive"
                size="sm"
                onClick={() => deleteJobMutation.mutate(selectedJob.id)}
                className="text-xs flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove Application</span>
              </Button>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsDetailModalOpen(false)}
                  className="text-xs border-zinc-800"
                >
                  Close
                </Button>
                <Button
                  size="sm"
                  onClick={() => {
                    updateJobMutation.mutate({
                      id: selectedJob.id,
                      updates: {
                        contactPerson: selectedJob.contactPerson,
                        contactEmail: selectedJob.contactEmail,
                        interviewDate: selectedJob.interviewDate,
                        priority: selectedJob.priority,
                        reconcileNotes: selectedJob.reconcileNotes,
                      },
                    });
                    setIsDetailModalOpen(false);
                  }}
                  className="text-xs bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold"
                >
                  Save Updates
                </Button>
              </div>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
