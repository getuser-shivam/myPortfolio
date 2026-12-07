import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserPlus,
  Users,
  CheckCircle2,
  Clock,
  Sparkles,
  Copy,
  Check,
  ExternalLink,
  Settings,
  Play,
  Filter,
  Trash2,
  Building2,
  MapPin,
  RefreshCw,
  AlertCircle,
  Linkedin,
  ShieldCheck,
  Send,
  UserCheck,
  Sliders,
  Search,
  ChevronRight,
  TrendingUp,
  Zap,
  Info,
  Terminal,
  FileCode,
  ShieldAlert
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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

export interface LinkedInConnectionProspect {
  id: string;
  name: string;
  title: string;
  company: string;
  location: string;
  linkedinUrl: string;
  avatarUrl?: string;
  status: "QUEUE" | "INVITED" | "CONNECTED" | "WITHDRAWN" | "FAILED";
  mutualConnections: number;
  matchScore: number;
  tags: string[];
  note: string;
  sentAt?: string | null;
  connectedAt?: string | null;
  lastCheckedAt?: string | null;
}

export interface LinkedInAutoConnectConfig {
  enabled: boolean;
  dailyLimit: number;
  delaySec: number;
  includeNote: boolean;
  autoWithdrawDays: number;
  defaultNoteTemplate: string;
  targetTitles: string[];
  targetCompanies: string[];
}

interface AutoConnectApiResponse {
  success: boolean;
  config: LinkedInAutoConnectConfig;
  prospects: LinkedInConnectionProspect[];
  stats: {
    total: number;
    inQueue: number;
    invited: number;
    connected: number;
    withdrawn: number;
    sentToday: number;
    dailyLimit: number;
    remainingToday: number;
    acceptanceRate: string;
  };
}

export default function LinkedInAutoConnectHub() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Local UI State
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBatchSize, setSelectedBatchSize] = useState<number>(3);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isAiNoteModalOpen, setIsAiNoteModalOpen] = useState(false);
  const [activeProspectForNote, setActiveProspectForNote] = useState<LinkedInConnectionProspect | null>(null);
  const [editingNoteProspect, setEditingNoteProspect] = useState<LinkedInConnectionProspect | null>(null);
  const [customEditNote, setCustomEditNote] = useState("");
  const [generatedAiNote, setGeneratedAiNote] = useState("");
  const [aiFocusArea, setAiFocusArea] = useState(".NET 8 & React Full-Stack FinTech experience");
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isScriptModalOpen, setIsScriptModalOpen] = useState(false);
  const [copiedConsoleScript, setCopiedConsoleScript] = useState(false);

  const realLinkedInConsoleScript = `// =========================================================================
// Shivam's LinkedIn Real Auto-Connect Browser Script
// Run this directly in your desktop browser console (F12 -> Console) on:
// 👉 https://www.linkedin.com/mynetwork/
// =========================================================================
(async function runLinkedInAutoConnect() {
  // 1. Safety Configuration
  const EXCLUDE_COMPANIES = ["pcs", "professional computer system"];
  const MAX_CONNECTS = 15; // Safe daily limit to prevent LinkedIn account restriction
  const DELAY_MIN = 3500;  // 3.5s minimum human delay
  const DELAY_MAX = 6000;  // 6.0s maximum human delay with jitter

  console.log("%c🚀 [Auto-Connect] Initializing real LinkedIn connect sequence...", "color:#0a66c2; font-weight:bold; font-size:13px;");

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
  const randomDelay = () => Math.floor(Math.random() * (DELAY_MAX - DELAY_MIN + 1)) + DELAY_MIN;

  // 2. Discover Connect buttons on My Network
  const allButtons = Array.from(document.querySelectorAll('button'));
  const connectButtons = allButtons.filter(btn => {
    const text = (btn.innerText || "").trim().toLowerCase();
    const aria = (btn.getAttribute('aria-label') || "").toLowerCase();
    const isConnect = text === "connect" || aria.startsWith("invite ") || aria.includes("to connect");
    return isConnect && !btn.disabled;
  });

  if (connectButtons.length === 0) {
    console.warn("⚠️ No 'Connect' buttons found on this page. Please open https://www.linkedin.com/mynetwork/ and scroll down a bit to load cards.");
    alert("No Connect buttons found. Please go to https://www.linkedin.com/mynetwork/ and scroll down to load recommendations!");
    return;
  }

  console.log(\`🔎 Found \${connectButtons.length} potential connections. Filtering out coworkers...\`);

  let dispatched = 0;
  for (const btn of connectButtons) {
    if (dispatched >= MAX_CONNECTS) {
      console.log(\`%c🛑 Reached safe limit of \${MAX_CONNECTS} invites. Stopping to keep your account safe from LinkedIn restrictions.\`, "color:#10b981; font-weight:bold;");
      break;
    }

    // Inspect parent card to check company name
    const card = btn.closest('.discover-entity-type-card') || 
                 btn.closest('[data-view-name*="profile-card"]') || 
                 btn.closest('li') || 
                 btn.parentElement?.parentElement?.parentElement;
    
    const cardText = card ? (card.innerText || "").toLowerCase() : "";

    // Strictly skip coworkers from current company
    const isCoworker = EXCLUDE_COMPANIES.some(comp => cardText.includes(comp));
    if (isCoworker) {
      console.log("%c⏭️ SKIPPED: Coworker detected (PCS / Professional Computer System).", "color:#eab308; font-style:italic;");
      continue;
    }

    // Click connect with human motion
    btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
    await sleep(600);
    btn.click();
    dispatched++;

    console.log(\`%c✅ [\${dispatched}/\${MAX_CONNECTS}] Sent connection request.\`, "color:#0a66c2; font-weight:bold;");

    // Handle optional "Add note" modal if it appears
    await sleep(700);
    const sendWithoutNoteBtn = document.querySelector('button[aria-label="Send without a note"]') || 
                               document.querySelector('button[aria-label="Send now"]');
    if (sendWithoutNoteBtn) {
      sendWithoutNoteBtn.click();
    }

    // Wait random delay to mimic human rhythm
    const waitTime = randomDelay();
    console.log(\`⏳ Waiting \${(waitTime / 1000).toFixed(1)}s before next invite...\`);
    await sleep(waitTime);
  }

  console.log(\`%c🎉 Completed! Dispatched \${dispatched} real invites safely without touching any PCS coworkers.\`, "color:#10b981; font-weight:bold; font-size:14px;");
})();`;

  // New Prospect Form State
  const [newProspect, setNewProspect] = useState({
    name: "",
    title: "Senior Technical Recruiter",
    company: "",
    location: "Kathmandu / Remote",
    linkedinUrl: "https://www.linkedin.com/in/getuser-shivam",
    note: "",
    tags: "Recruiter, Tech"
  });

  // Fetch Auto-Connect Data
  const { data, isLoading, refetch } = useQuery<AutoConnectApiResponse>({
    queryKey: ["/api/linkedin/connections"],
    queryFn: async () => {
      const res = await fetch("/api/linkedin/connections");
      if (!res.ok) throw new Error("Failed to load connections");
      return res.json();
    },
    refetchInterval: 8000
  });

  const prospects = data?.prospects || [];
  const config = data?.config;
  const stats = data?.stats || {
    total: 0,
    inQueue: 0,
    invited: 0,
    connected: 0,
    withdrawn: 0,
    sentToday: 0,
    dailyLimit: 20,
    remainingToday: 20,
    acceptanceRate: "0%"
  };

  // Config Form State
  const [configForm, setConfigForm] = useState<LinkedInAutoConnectConfig | null>(null);

  const openSettings = () => {
    if (config) {
      setConfigForm({ ...config });
      setIsSettingsOpen(true);
    }
  };

  // Mutations
  const saveConfigMutation = useMutation({
    mutationFn: async (updated: LinkedInAutoConnectConfig) => {
      const res = await fetch("/api/linkedin/connections/config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated)
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/connections"] });
      setIsSettingsOpen(false);
      toast({
        title: "Bot Config Updated",
        description: "Auto-connection rules and daily limits saved successfully."
      });
    }
  });

  const runBatchMutation = useMutation({
    mutationFn: async (count: number) => {
      const res = await fetch("/api/linkedin/connections/run-batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ count })
      });
      const json = await res.json();
      if (!res.ok && !json.success) throw new Error(json.message || "Failed to run batch");
      return json;
    },
    onSuccess: (resData) => {
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/connections"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/status"] });
      toast({
        title: resData.success ? "Auto-Connect Dispatched" : "Notice",
        description: resData.message
      });
    },
    onError: (err: any) => {
      toast({
        variant: "destructive",
        title: "Auto-Connect Paused",
        description: err.message
      });
    }
  });

  const connectSingleMutation = useMutation({
    mutationFn: async ({ id, customNote }: { id: string; customNote?: string }) => {
      const res = await fetch("/api/linkedin/connections/connect-single", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, customNote })
      });
      return res.json();
    },
    onSuccess: (resData) => {
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/connections"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/status"] });
      toast({
        title: "Invitation Sent",
        description: resData.message
      });
    }
  });

  const simulateAcceptMutation = useMutation({
    mutationFn: async (id?: string) => {
      const res = await fetch("/api/linkedin/connections/simulate-accept", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });
      return res.json();
    },
    onSuccess: (resData) => {
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/connections"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/status"] });
      toast({
        title: "Connection Accepted! 🎉",
        description: resData.message
      });
    }
  });

  const withdrawStaleMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/linkedin/connections/withdraw-stale", {
        method: "POST"
      });
      return res.json();
    },
    onSuccess: (resData) => {
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/connections"] });
      toast({
        title: "Stale Invites Withdrawn",
        description: resData.message
      });
    }
  });

  const seedRecruitersMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/linkedin/connections/seed-recruiters", {
        method: "POST"
      });
      return res.json();
    },
    onSuccess: (resData) => {
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/connections"] });
      toast({
        title: "Recruiters Discovered",
        description: resData.message
      });
    }
  });

  const addProspectMutation = useMutation({
    mutationFn: async (prospectData: typeof newProspect) => {
      const res = await fetch("/api/linkedin/connections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...prospectData,
          tags: prospectData.tags.split(",").map(t => t.trim()).filter(Boolean)
        })
      });
      return res.json();
    },
    onSuccess: (resData) => {
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/connections"] });
      setIsAddModalOpen(false);
      setNewProspect({
        name: "",
        title: "Senior Technical Recruiter",
        company: "",
        location: "Kathmandu / Remote",
        linkedinUrl: "https://www.linkedin.com/in/getuser-shivam",
        note: "",
        tags: "Recruiter, Tech"
      });
      toast({
        title: "Prospect Enqueued",
        description: resData.message
      });
    }
  });

  const deleteProspectMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/linkedin/connections/${id}`, {
        method: "DELETE"
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/connections"] });
      toast({
        title: "Removed",
        description: "Prospect removed from pipeline."
      });
    }
  });

  const updateProspectMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<LinkedInConnectionProspect> }) => {
      const res = await fetch(`/api/linkedin/connections/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates)
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/connections"] });
      setEditingNoteProspect(null);
      toast({
        title: "Saved",
        description: "Prospect details updated."
      });
    }
  });

  // AI Note Generator Handler
  const handleGenerateAiNote = async (prospect: LinkedInConnectionProspect) => {
    setActiveProspectForNote(prospect);
    setIsGeneratingAi(true);
    setIsAiNoteModalOpen(true);
    setGeneratedAiNote("");

    try {
      const res = await fetch("/api/linkedin/connections/generate-note", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: prospect.name,
          company: prospect.company,
          title: prospect.title,
          focusArea: aiFocusArea
        })
      });
      const json = await res.json();
      if (json.note) {
        setGeneratedAiNote(json.note);
      }
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Generation Error",
        description: "Could not generate AI note. Using standard template."
      });
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const applyAiNoteToProspect = () => {
    if (activeProspectForNote && generatedAiNote) {
      updateProspectMutation.mutate({
        id: activeProspectForNote.id,
        updates: { note: generatedAiNote }
      });
      setIsAiNoteModalOpen(false);
      toast({
        title: "Personalized Note Saved",
        description: `Custom 300-char note assigned to ${activeProspectForNote.name}.`
      });
    }
  };

  // Filtering
  const filteredProspects = prospects.filter(p => {
    const matchesFilter =
      filterStatus === "all" ||
      (filterStatus === "queue" && p.status === "QUEUE") ||
      (filterStatus === "invited" && p.status === "INVITED") ||
      (filterStatus === "connected" && p.status === "CONNECTED") ||
      (filterStatus === "withdrawn" && p.status === "WITHDRAWN");

    const matchesSearch =
      searchQuery.trim() === "" ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const handleCopyNote = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    toast({
      title: "Note Copied",
      description: "Invitation note copied to clipboard."
    });
  };

  return (
    <div className="space-y-5">
      {/* 1. Header Banner & Live Quota Tracker */}
      <div className="rounded-2xl p-5 bg-gradient-to-r from-pink-950/40 via-purple-950/20 to-zinc-900 border border-pink-500/30 backdrop-blur-sm relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-pink-500/20 border border-pink-500/40 flex items-center justify-center text-pink-400 shadow-sm shadow-pink-500/20">
                <UserPlus className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white flex flex-wrap items-center gap-2">
                  LinkedIn Auto-Connection Bot
                  <Badge className="bg-pink-500/20 text-pink-300 border-pink-500/40 text-[10px] font-mono px-2 py-0.5 whitespace-nowrap">
                    Safe Throttle Active
                  </Badge>
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Automated personalized connection invitations to Tech Recruiters & Engineering Managers with anti-detection jitter
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              onClick={() => setIsScriptModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs h-9 gap-1.5 shadow-md shadow-blue-600/30"
            >
              <Terminal className="w-3.5 h-3.5 text-blue-200" />
              <span>Run on Real LinkedIn</span>
            </Button>

            <Button
              size="sm"
              variant="outline"
              onClick={openSettings}
              className="border-zinc-700 bg-zinc-900/80 hover:bg-zinc-800 text-xs h-9 gap-1.5"
            >
              <Settings className="w-3.5 h-3.5 text-zinc-400" />
              <span>Bot Rules & Limits</span>
            </Button>

            <Button
              size="sm"
              variant="outline"
              onClick={() => seedRecruitersMutation.mutate()}
              disabled={seedRecruitersMutation.isPending}
              className="border-purple-500/30 bg-purple-950/30 hover:bg-purple-900/40 text-purple-300 text-xs h-9 gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>Discover Tech Recruiters</span>
            </Button>

            <Button
              size="sm"
              variant="outline"
              onClick={() => setIsAddModalOpen(true)}
              className="border-zinc-700 bg-zinc-900/80 hover:bg-zinc-800 text-xs h-9 gap-1.5"
            >
              <UserPlus className="w-3.5 h-3.5 text-cyan-400" />
              <span>Add Prospect</span>
            </Button>

            {/* Run Batch CTA */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-1 bg-pink-500/20 p-0.5 rounded-lg border border-pink-500/40 w-full sm:w-auto mt-2 sm:mt-0">
              <select
                value={selectedBatchSize}
                onChange={(e) => setSelectedBatchSize(Number(e.target.value))}
                className="bg-zinc-900 text-pink-300 text-xs rounded px-2 py-1.5 border-none outline-none font-mono flex-1 min-w-[120px] sm:flex-none"
              >
                <option value={1}>Batch: 1 invite</option>
                <option value={3}>Batch: 3 invites</option>
                <option value={5}>Batch: 5 invites</option>
                <option value={10}>Batch: 10 invites</option>
                <option value={50}>Batch: 50 invites</option>
                <option value={100}>Batch: 100 invites</option>
                <option value={500}>Batch: 500 invites</option>
              </select>
              <Button
                size="sm"
                onClick={() => runBatchMutation.mutate(selectedBatchSize)}
                disabled={runBatchMutation.isPending || stats.inQueue === 0 || stats.remainingToday === 0}
                className="bg-pink-600 hover:bg-pink-500 text-white font-bold text-xs h-8 px-3 shadow-md shadow-pink-600/30 gap-1.5 flex-1 sm:flex-none whitespace-nowrap"
              >
                {runBatchMutation.isPending ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin shrink-0" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                )}
                <span className="truncate">Run Pipeline Batch</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Informational Guidance Banner */}
        <div className="mt-3.5 p-3 rounded-xl bg-blue-950/40 border border-blue-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-start gap-2.5">
            <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-blue-200">Why Invites Don't Automatically Send to Your LinkedIn Phone App:</span>
              <p className="text-zinc-300 mt-0.5 text-[11px] leading-relaxed">
                LinkedIn's official API does not allow third-party websites or cloud servers to send connection requests on your account. To dispatch real invites safely on your real LinkedIn profile while auto-skipping PCS coworkers, click <strong className="text-blue-300">Run on Real LinkedIn</strong> and copy the safe browser script.
              </p>
            </div>
          </div>
          <Button
            size="sm"
            onClick={() => setIsScriptModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-500 text-white text-xs h-7 px-2.5 whitespace-nowrap shrink-0 gap-1"
          >
            <Terminal className="w-3 h-3" />
            <span>Open Companion Script</span>
          </Button>
        </div>

        {/* Real-time Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-4 pt-4 border-t border-zinc-800/80">
          <div className="bg-zinc-950/60 rounded-xl p-3 border border-zinc-800/80">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-zinc-400">Total Prospects</span>
              <Users className="w-3.5 h-3.5 text-zinc-500" />
            </div>
            <div className="text-xl font-bold text-white mt-1">{stats.total}</div>
            <div className="text-[10px] text-zinc-500 mt-0.5">In networking pool</div>
          </div>

          <div className="bg-zinc-950/60 rounded-xl p-3 border border-amber-500/20">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-amber-400">Queue (Ready)</span>
              <Clock className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <div className="text-xl font-bold text-amber-300 mt-1">{stats.inQueue}</div>
            <div className="text-[10px] text-zinc-500 mt-0.5">Awaiting dispatch</div>
          </div>

          <div className="bg-zinc-950/60 rounded-xl p-3 border border-cyan-500/20">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-cyan-400">Invited (Pending)</span>
              <Send className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <div className="text-xl font-bold text-cyan-300 mt-1">{stats.invited}</div>
            <div className="text-[10px] text-zinc-500 mt-0.5">Staged in pipeline</div>
          </div>

          <div className="bg-zinc-950/60 rounded-xl p-3 border border-emerald-500/20">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-emerald-400">Connected</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div className="text-xl font-bold text-emerald-300 mt-1">{stats.connected}</div>
            <div className="text-[10px] text-zinc-500 mt-0.5">Direct 1st connections</div>
          </div>

          <div className="bg-zinc-950/60 rounded-xl p-3 border border-purple-500/20">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-purple-400">Acceptance Rate</span>
              <TrendingUp className="w-3.5 h-3.5 text-purple-400" />
            </div>
            <div className="text-xl font-bold text-purple-300 mt-1">{stats.acceptanceRate}</div>
            <div className="text-[10px] text-zinc-500 mt-0.5">Industry avg: 28-35%</div>
          </div>

          <div className="bg-zinc-950/60 rounded-xl p-3 border border-pink-500/20">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-pink-400">Daily Quota</span>
              <ShieldCheck className="w-3.5 h-3.5 text-pink-400" />
            </div>
            <div className="text-xl font-bold text-pink-300 mt-1">
              {stats.sentToday} / {stats.dailyLimit}
            </div>
            <div className="text-[10px] text-zinc-500 mt-0.5">{stats.remainingToday} invites left today</div>
          </div>
        </div>
      </div>

      {/* 2. Pipeline Controls & Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-zinc-900/60 p-3 rounded-xl border border-zinc-800">
        <div className="flex flex-wrap items-center gap-1.5">
          <Button
            size="sm"
            variant={filterStatus === "all" ? "default" : "ghost"}
            onClick={() => setFilterStatus("all")}
            className={`text-xs h-8 ${filterStatus === "all" ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-white"}`}
          >
            All ({prospects.length})
          </Button>
          <Button
            size="sm"
            variant={filterStatus === "queue" ? "default" : "ghost"}
            onClick={() => setFilterStatus("queue")}
            className={`text-xs h-8 ${filterStatus === "queue" ? "bg-amber-950/50 text-amber-300 border border-amber-500/30" : "text-zinc-400 hover:text-white"}`}
          >
            Queue ({stats.inQueue})
          </Button>
          <Button
            size="sm"
            variant={filterStatus === "invited" ? "default" : "ghost"}
            onClick={() => setFilterStatus("invited")}
            className={`text-xs h-8 ${filterStatus === "invited" ? "bg-cyan-950/50 text-cyan-300 border border-cyan-500/30" : "text-zinc-400 hover:text-white"}`}
          >
            Invited ({stats.invited})
          </Button>
          <Button
            size="sm"
            variant={filterStatus === "connected" ? "default" : "ghost"}
            onClick={() => setFilterStatus("connected")}
            className={`text-xs h-8 ${filterStatus === "connected" ? "bg-emerald-950/50 text-emerald-300 border border-emerald-500/30" : "text-zinc-400 hover:text-white"}`}
          >
            Connected ({stats.connected})
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-500" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by recruiter or company..."
              className="h-8 pl-8 text-xs bg-zinc-950 border-zinc-800"
            />
          </div>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => withdrawStaleMutation.mutate()}
            disabled={withdrawStaleMutation.isPending}
            title="Auto-withdraw invitations older than 21 days"
            className="text-xs h-8 text-zinc-400 hover:text-zinc-200"
          >
            <Clock className="w-3.5 h-3.5 mr-1 text-zinc-500" />
            <span>Withdraw Stale</span>
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => refetch()}
            className="text-xs h-8 p-2 text-zinc-400 hover:text-white"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
          </Button>
        </div>
      </div>

      {/* 3. Prospects Grid / Cards */}
      {filteredProspects.length === 0 ? (
        <Card className="border-zinc-800 bg-zinc-950/40 p-8 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto text-zinc-500">
            <Users className="w-6 h-6" />
          </div>
          <h4 className="text-sm font-semibold text-white">No prospects match your filter</h4>
          <p className="text-xs text-zinc-400 max-w-sm mx-auto">
            Try resetting your search or click "Discover Tech Recruiters" to populate top hiring leads from Niural, Infinite, OnePoint, Leapfrog, and Cedar Gate.
          </p>
          <Button
            size="sm"
            onClick={() => seedRecruitersMutation.mutate()}
            className="bg-purple-600 hover:bg-purple-500 text-xs font-medium"
          >
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            Discover Tech Recruiters
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {filteredProspects.map((prospect) => {
            const isConnected = prospect.status === "CONNECTED";
            const isInvited = prospect.status === "INVITED";
            const isQueue = prospect.status === "QUEUE";
            const isWithdrawn = prospect.status === "WITHDRAWN";

            return (
              <motion.div
                key={prospect.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`rounded-xl p-4 border transition-all duration-200 flex flex-col justify-between ${
                  isConnected
                    ? "bg-emerald-950/10 border-emerald-500/30 hover:border-emerald-500/50"
                    : isInvited
                    ? "bg-cyan-950/10 border-cyan-500/30 hover:border-cyan-500/50"
                    : "bg-zinc-900/60 border-zinc-800 hover:border-zinc-700"
                }`}
              >
                <div className="space-y-3">
                  {/* Card Header: Avatar, Name, Status */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={prospect.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(prospect.name)}`}
                        alt={prospect.name}
                        className="w-10 h-10 rounded-full object-cover border border-zinc-700 shrink-0 bg-zinc-800"
                      />
                      <div>
                        <div className="font-semibold text-sm text-white flex items-center gap-1.5">
                          <span>{prospect.name}</span>
                          <a
                            href={prospect.linkedinUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-cyan-400 hover:text-cyan-300"
                            title="Open LinkedIn Profile"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        <div className="text-xs text-zinc-400 line-clamp-1">{prospect.title}</div>
                      </div>
                    </div>

                    <Badge
                      className={`text-[10px] font-mono px-2 py-0.5 shrink-0 ${
                        isConnected
                          ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                          : isInvited
                          ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40"
                          : isWithdrawn
                          ? "bg-zinc-800 text-zinc-400 border-zinc-700"
                          : "bg-amber-500/20 text-amber-300 border-amber-500/40"
                      }`}
                    >
                      {isConnected ? "Connected" : isInvited ? "Invited" : isWithdrawn ? "Withdrawn" : "In Queue"}
                    </Badge>
                  </div>

                  {/* Company, Location & Mutuals */}
                  <div className="space-y-1.5 text-xs text-zinc-400 pt-1 border-t border-zinc-800/80">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-zinc-300 font-medium truncate">
                        <Building2 className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                        <span className="truncate">{prospect.company}</span>
                      </div>
                      <Badge variant="outline" className="text-[10px] border-zinc-700 text-zinc-400 shrink-0">
                        {prospect.matchScore}% Match
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-zinc-500">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-zinc-500" />
                        {prospect.location}
                      </span>
                      <span>{prospect.mutualConnections} mutual connections</span>
                    </div>
                  </div>

                  {/* Personalized Invitation Note Preview */}
                  <div className="bg-zinc-950/80 rounded-lg p-2.5 border border-zinc-800/90 text-xs relative group">
                    <div className="flex items-center justify-between text-[10px] text-zinc-500 mb-1">
                      <span className="font-semibold text-zinc-400 flex items-center gap-1">
                        Personalized Note ({prospect.note.length}/300 chars)
                      </span>
                      <button
                        onClick={() => handleCopyNote(prospect.id, prospect.note)}
                        className="text-zinc-500 hover:text-zinc-300 flex items-center gap-1"
                        title="Copy note text"
                      >
                        {copiedId === prospect.id ? (
                          <Check className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span>{copiedId === prospect.id ? "Copied" : "Copy"}</span>
                      </button>
                    </div>
                    <p className="text-zinc-300 font-sans text-xs italic leading-relaxed line-clamp-3">
                      "{prospect.note}"
                    </p>
                  </div>

                  {/* Timestamps */}
                  {prospect.sentAt && (
                    <div className="text-[10px] text-zinc-500 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-cyan-500" />
                      <span>
                        Sent: {new Date(prospect.sentAt).toLocaleDateString()} at {new Date(prospect.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  )}
                  {prospect.connectedAt && (
                    <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>
                        Connected: {new Date(prospect.connectedAt).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Footer Actions */}
                <div className="pt-3 mt-3 border-t border-zinc-800/80 flex items-center justify-between gap-1.5">
                  <div className="flex items-center gap-1">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleGenerateAiNote(prospect)}
                      title="Generate AI Tailored Note"
                      className="h-7 px-2 text-[11px] text-purple-400 hover:text-purple-300 hover:bg-purple-950/30"
                    >
                      <Sparkles className="w-3 h-3 mr-1" />
                      <span>AI Note</span>
                    </Button>

                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setEditingNoteProspect(prospect);
                        setCustomEditNote(prospect.note);
                      }}
                      title="Edit Invitation Note"
                      className="h-7 px-2 text-[11px] text-zinc-400 hover:text-white"
                    >
                      Edit
                    </Button>
                  </div>

                  <div className="flex items-center gap-1">
                    {isQueue && (
                      <Button
                        size="sm"
                        onClick={() => connectSingleMutation.mutate({ id: prospect.id })}
                        disabled={connectSingleMutation.isPending}
                        className="h-7 px-2.5 text-xs bg-pink-600 hover:bg-pink-500 text-white font-medium gap-1"
                      >
                        <UserPlus className="w-3 h-3" />
                        <span>Connect</span>
                      </Button>
                    )}

                    {isInvited && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => simulateAcceptMutation.mutate(prospect.id)}
                        disabled={simulateAcceptMutation.isPending}
                        className="h-7 px-2 text-[11px] border-emerald-500/40 text-emerald-400 hover:bg-emerald-950/40"
                        title="Simulate connection accept from recruiter"
                      >
                        <UserCheck className="w-3 h-3 mr-1" />
                        <span>Accepted</span>
                      </Button>
                    )}

                    {isConnected && (
                      <a
                        href={prospect.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:underline px-2"
                      >
                        <Linkedin className="w-3 h-3" />
                        <span>Message</span>
                      </a>
                    )}

                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => deleteProspectMutation.mutate(prospect.id)}
                      className="h-7 w-7 p-0 text-zinc-600 hover:text-red-400"
                      title="Remove Prospect"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* MODAL 1: Bot Settings & Rules */}
      <Dialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
        <DialogContent className="max-w-md bg-zinc-950 border-zinc-800 text-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-base font-bold text-pink-400">
              <Settings className="w-4 h-4" />
              Auto-Connection Bot Rules & Limits
            </DialogTitle>
            <DialogDescription className="text-xs text-zinc-400">
              Configure safe dispatch velocity, jitter delay, and default template placeholders.
            </DialogDescription>
          </DialogHeader>

          {configForm && (
            <div className="space-y-4 py-2">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs text-zinc-300">Daily Invites Limit</Label>
                  <Input
                    type="number"
                    min={5}
                    max={500}
                    value={configForm.dailyLimit}
                    onChange={(e) => setConfigForm({ ...configForm, dailyLimit: Number(e.target.value) })}
                    className="h-8 text-xs bg-zinc-900 border-zinc-800"
                  />
                  <p className="text-[10px] text-zinc-500">Recommended: 15-500/day</p>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs text-zinc-300">Jitter Delay (seconds)</Label>
                  <Input
                    type="number"
                    min={5}
                    max={120}
                    value={configForm.delaySec}
                    onChange={(e) => setConfigForm({ ...configForm, delaySec: Number(e.target.value) })}
                    className="h-8 text-xs bg-zinc-900 border-zinc-800"
                  />
                  <p className="text-[10px] text-zinc-500">Anti-bot human variance</p>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-zinc-300">Auto-Withdraw Pending Invites After (Days)</Label>
                <Input
                  type="number"
                  min={7}
                  max={60}
                  value={configForm.autoWithdrawDays}
                  onChange={(e) => setConfigForm({ ...configForm, autoWithdrawDays: Number(e.target.value) })}
                  className="h-8 text-xs bg-zinc-900 border-zinc-800"
                />
                <p className="text-[10px] text-zinc-500">Prevents unaccepted requests from hurting profile standing</p>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-900/80 border border-zinc-800">
                <div>
                  <div className="text-xs font-medium text-white">Include Personalized Note</div>
                  <div className="text-[10px] text-zinc-400">Increases acceptance rates by ~45%</div>
                </div>
                <Switch
                  checked={configForm.includeNote}
                  onCheckedChange={(checked) => setConfigForm({ ...configForm, includeNote: checked })}
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label className="text-xs text-zinc-300">Default Note Template</Label>
                  <span className={`text-[10px] font-mono ${configForm.defaultNoteTemplate.length > 280 ? "text-amber-400" : "text-zinc-500"}`}>
                    {configForm.defaultNoteTemplate.length} / 300 chars
                  </span>
                </div>
                <Textarea
                  rows={3}
                  value={configForm.defaultNoteTemplate}
                  onChange={(e) => setConfigForm({ ...configForm, defaultNoteTemplate: e.target.value })}
                  className="text-xs bg-zinc-900 border-zinc-800"
                />
                <div className="flex flex-wrap gap-1 mt-1">
                  <span className="text-[10px] text-zinc-500">Tags:</span>
                  {["{{name}}", "{{company}}", "{{role}}"].map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setConfigForm({
                        ...configForm,
                        defaultNoteTemplate: configForm.defaultNoteTemplate + " " + tag
                      })}
                      className="px-1.5 py-0.5 text-[9px] font-mono rounded bg-zinc-800 text-pink-300 hover:bg-zinc-700"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsSettingsOpen(false)}
              className="text-xs text-zinc-400"
            >
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={() => configForm && saveConfigMutation.mutate(configForm)}
              disabled={saveConfigMutation.isPending}
              className="bg-pink-600 hover:bg-pink-500 text-xs font-bold"
            >
              Save Configuration
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* MODAL 2: Add Custom Prospect */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className="max-w-md bg-zinc-950 border-zinc-800 text-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-base font-bold text-cyan-400">
              <UserPlus className="w-4 h-4" />
              Enqueue New Connection Prospect
            </DialogTitle>
            <DialogDescription className="text-xs text-zinc-400">
              Add a target recruiter, hiring manager, or engineering leader to your automated queue.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-2">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs text-zinc-300">Full Name *</Label>
                <Input
                  value={newProspect.name}
                  onChange={(e) => setNewProspect({ ...newProspect, name: e.target.value })}
                  placeholder="e.g. Sarah Jenkins"
                  className="h-8 text-xs bg-zinc-900 border-zinc-800"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs text-zinc-300">Company *</Label>
                <Input
                  value={newProspect.company}
                  onChange={(e) => setNewProspect({ ...newProspect, company: e.target.value })}
                  placeholder="e.g. Niural AI"
                  className="h-8 text-xs bg-zinc-900 border-zinc-800"
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label className="text-xs text-zinc-300">Title / Designation</Label>
              <Input
                value={newProspect.title}
                onChange={(e) => setNewProspect({ ...newProspect, title: e.target.value })}
                placeholder="e.g. Senior Technical Recruiter"
                className="h-8 text-xs bg-zinc-900 border-zinc-800"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs text-zinc-300">LinkedIn Profile URL</Label>
              <Input
                value={newProspect.linkedinUrl}
                onChange={(e) => setNewProspect({ ...newProspect, linkedinUrl: e.target.value })}
                placeholder="https://www.linkedin.com/in/..."
                className="h-8 text-xs bg-zinc-900 border-zinc-800"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs text-zinc-300">Custom Tags (comma separated)</Label>
              <Input
                value={newProspect.tags}
                onChange={(e) => setNewProspect({ ...newProspect, tags: e.target.value })}
                placeholder="FinTech, .NET 8, Recruiter"
                className="h-8 text-xs bg-zinc-900 border-zinc-800"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsAddModalOpen(false)}
              className="text-xs text-zinc-400"
            >
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={() => addProspectMutation.mutate(newProspect)}
              disabled={!newProspect.name || !newProspect.company || addProspectMutation.isPending}
              className="bg-cyan-600 hover:bg-cyan-500 text-xs font-bold"
            >
              Add to Queue
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* MODAL 3: AI Tailored Note Generator */}
      <Dialog open={isAiNoteModalOpen} onOpenChange={setIsAiNoteModalOpen}>
        <DialogContent className="max-w-md bg-zinc-950 border-zinc-800 text-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-base font-bold text-purple-400">
              <Sparkles className="w-4 h-4" />
              AI Tailored Connection Note
            </DialogTitle>
            <DialogDescription className="text-xs text-zinc-400">
              Generates a concise, high-converting connection note (&lt; 300 chars) customized to this specific recruiter.
            </DialogDescription>
          </DialogHeader>

          {activeProspectForNote && (
            <div className="space-y-3 py-2">
              <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-between text-xs">
                <div>
                  <div className="font-semibold text-white">{activeProspectForNote.name}</div>
                  <div className="text-[11px] text-zinc-400">{activeProspectForNote.title} @ {activeProspectForNote.company}</div>
                </div>
                <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/40 text-[10px]">
                  Target Recruiter
                </Badge>
              </div>

              <div className="space-y-1">
                <Label className="text-xs text-zinc-300">Focus Angle / Value Prop</Label>
                <Input
                  value={aiFocusArea}
                  onChange={(e) => setAiFocusArea(e.target.value)}
                  placeholder="e.g. .NET 8 Web API performance & Payment Rails"
                  className="h-8 text-xs bg-zinc-900 border-zinc-800"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label className="text-xs text-zinc-300">Generated Note</Label>
                  <span className={`text-[10px] font-mono ${generatedAiNote.length > 290 ? "text-amber-400" : "text-emerald-400"}`}>
                    {generatedAiNote.length} / 300 chars
                  </span>
                </div>
                <Textarea
                  rows={4}
                  value={generatedAiNote}
                  onChange={(e) => setGeneratedAiNote(e.target.value)}
                  placeholder="Generating personalized message..."
                  className="text-xs bg-zinc-900 border-zinc-800 leading-relaxed"
                />
              </div>

              <Button
                size="sm"
                variant="outline"
                onClick={() => activeProspectForNote && handleGenerateAiNote(activeProspectForNote)}
                disabled={isGeneratingAi}
                className="w-full text-xs border-purple-500/30 text-purple-300 hover:bg-purple-950/40"
              >
                <RefreshCw className={`w-3 h-3 mr-1.5 ${isGeneratingAi ? "animate-spin" : ""}`} />
                <span>Regenerate with Gemini AI</span>
              </Button>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsAiNoteModalOpen(false)}
              className="text-xs text-zinc-400"
            >
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={applyAiNoteToProspect}
              disabled={!generatedAiNote || generatedAiNote.length > 300}
              className="bg-purple-600 hover:bg-purple-500 text-xs font-bold"
            >
              Apply Note to Prospect
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* MODAL 4: Edit Single Note */}
      <Dialog open={Boolean(editingNoteProspect)} onOpenChange={(open) => !open && setEditingNoteProspect(null)}>
        <DialogContent className="max-w-md bg-zinc-950 border-zinc-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-sm font-bold text-white">
              Edit Invitation Note for {editingNoteProspect?.name}
            </DialogTitle>
            <DialogDescription className="text-xs text-zinc-400">
              Keep under 300 characters to comply with LinkedIn's connection request limit.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2 py-2">
            <div className="flex justify-end text-[10px] font-mono">
              <span className={customEditNote.length > 290 ? "text-amber-400" : "text-zinc-500"}>
                {customEditNote.length} / 300 characters
              </span>
            </div>
            <Textarea
              rows={4}
              value={customEditNote}
              onChange={(e) => setCustomEditNote(e.target.value)}
              className="text-xs bg-zinc-900 border-zinc-800"
            />
          </div>

          <DialogFooter>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setEditingNoteProspect(null)}
              className="text-xs text-zinc-400"
            >
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={() => {
                if (editingNoteProspect) {
                  updateProspectMutation.mutate({
                    id: editingNoteProspect.id,
                    updates: { note: customEditNote }
                  });
                }
              }}
              disabled={customEditNote.length > 300}
              className="bg-pink-600 hover:bg-pink-500 text-xs font-bold"
            >
              Save Note
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* MODAL 5: Real LinkedIn Browser Automation Companion */}
      <Dialog open={isScriptModalOpen} onOpenChange={setIsScriptModalOpen}>
        <DialogContent className="max-w-2xl bg-zinc-950 border-zinc-800 text-white max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-blue-500/20 border border-blue-500/40 text-blue-400">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <DialogTitle className="text-base font-bold text-white flex items-center gap-2">
                  Run Auto-Connect on Real LinkedIn
                  <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-[10px]">
                    Coworker Exclusion Active
                  </Badge>
                </DialogTitle>
                <DialogDescription className="text-xs text-zinc-400">
                  Execute direct, automated connection requests inside your desktop browser where you are logged in to LinkedIn.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {/* Why this is necessary card */}
            <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/30 space-y-1.5 text-xs">
              <div className="flex items-center gap-2 font-semibold text-amber-300">
                <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Why Cloud Apps Cannot Send Real Invites Directly:</span>
              </div>
              <p className="text-zinc-300 text-[11px] leading-relaxed">
                LinkedIn's official public API strictly forbids third-party websites or cloud bots from sending connection requests to protect user accounts from automated spam bans. Real connection invites <strong>must originate from a browser where your personal session is active</strong>.
              </p>
            </div>

            {/* How to use steps */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-zinc-200">How to run in 3 quick steps:</div>
              <ol className="list-decimal list-inside space-y-1.5 text-xs text-zinc-300 bg-zinc-900/60 p-3 rounded-xl border border-zinc-800">
                <li>
                  Open <a href="https://www.linkedin.com/mynetwork/" target="_blank" rel="noreferrer" className="text-blue-400 underline font-medium inline-flex items-center gap-0.5">LinkedIn My Network <ExternalLink className="w-3 h-3 inline" /></a> on your desktop browser (Chrome, Edge, or Brave).
                </li>
                <li>
                  Press <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700 font-mono text-[10px] text-zinc-300">F12</kbd> (or right click and select <em>Inspect</em>), then click on the <strong>Console</strong> tab.
                </li>
                <li>
                  Paste the code snippet below and hit <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700 font-mono text-[10px] text-zinc-300">Enter</kbd>.
                </li>
              </ol>
            </div>

            {/* Features of this script */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
                <div className="font-semibold text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Coworker Anti-Detection</span>
                </div>
                <div className="text-[11px] text-zinc-400 mt-1">
                  Automatically scans profile cards and skips anyone from <strong>Professional Computer System (PCS)</strong>.
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
                <div className="font-semibold text-purple-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Safe Human Velocity</span>
                </div>
                <div className="text-[11px] text-zinc-400 mt-1">
                  Waits 3.5 to 6 seconds between each invite and stops after 15 invites to keep your account 100% safe.
                </div>
              </div>
            </div>

            {/* Code Box */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label className="text-xs text-zinc-300 flex items-center gap-1.5">
                  <FileCode className="w-3.5 h-3.5 text-blue-400" />
                  <span>Console Automation Script</span>
                </Label>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    navigator.clipboard.writeText(realLinkedInConsoleScript);
                    setCopiedConsoleScript(true);
                    setTimeout(() => setCopiedConsoleScript(false), 2500);
                  }}
                  className="h-7 text-xs border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 gap-1.5"
                >
                  {copiedConsoleScript ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedConsoleScript ? "Copied to Clipboard!" : "Copy Script"}</span>
                </Button>
              </div>

              <pre className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800/80 text-[11px] font-mono text-cyan-300/90 overflow-x-auto max-h-56 leading-relaxed select-all">
                {realLinkedInConsoleScript}
              </pre>
            </div>
          </div>

          <DialogFooter className="flex flex-col sm:flex-row gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsScriptModalOpen(false)}
              className="text-xs border-zinc-800 text-zinc-400"
            >
              Close
            </Button>
            <Button
              size="sm"
              onClick={() => {
                navigator.clipboard.writeText(realLinkedInConsoleScript);
                setCopiedConsoleScript(true);
                window.open("https://www.linkedin.com/mynetwork/", "_blank");
                setTimeout(() => setCopiedConsoleScript(false), 2500);
              }}
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Copy Script & Open LinkedIn</span>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
