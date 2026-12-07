import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  Landmark,
  Layers,
  Search,
  Zap,
  ExternalLink,
  CheckCircle2,
  Filter,
  Sparkles,
  MapPin,
  Flame,
  Globe,
  Sliders,
  Send,
  ArrowRight,
  ShieldCheck,
  Award,
  DollarSign,
  ChevronRight,
  RefreshCw,
  Info
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

export interface NepalTarget {
  id: string;
  name: string;
  category: "it_company" | "commercial_bank" | "merchant_bank";
  categoryLabel: string;
  rankOrClass?: string;
  hqLocation: string;
  website: string;
  careersUrl: string;
  techStack: string[];
  focusArea: string;
  fitSummary: string;
  featuredRoles?: string[];
  priority: "Critical" | "High" | "Medium";
}

interface NepalTargetsResponse {
  success: boolean;
  totalInstitutions: number;
  counts: {
    all: number;
    topITCompanies: number;
    commercialBanks: number;
    merchantBanksCapitals: number;
  };
  filteredCount: number;
  category: string;
  targets: NepalTarget[];
}

interface NepalPresetsResponse {
  presets: Array<{
    id: string;
    name: string;
    targetCount: number;
    keywords: string;
    locations: string;
    companies: string;
  }>;
}

interface Props {
  onNavigateToTracker?: () => void;
  onNavigateToLinkedIn?: () => void;
  onNavigateToCvStudio?: (companyName?: string) => void;
}

export default function NepalCompanyTargetingManager({
  onNavigateToTracker,
  onNavigateToLinkedIn,
  onNavigateToCvStudio,
}: Props) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedTech, setSelectedTech] = useState<string>("all");
  const [selectedPriority, setSelectedPriority] = useState<string>("all");
  const [selectedCompanyForModal, setSelectedCompanyForModal] = useState<NepalTarget | null>(null);
  const [batchLimit, setBatchLimit] = useState<number>(5);

  // Fetch Nepal Targets
  const { data: targetsData, isLoading, refetch } = useQuery<NepalTargetsResponse>({
    queryKey: ["/api/targets/nepal", categoryFilter, searchQuery],
    queryFn: async () => {
      const res = await fetch(`/api/targets/nepal?category=${categoryFilter}&search=${encodeURIComponent(searchQuery)}`);
      return res.json();
    },
  });

  // Fetch Presets
  const { data: presetsData } = useQuery<NepalPresetsResponse>({
    queryKey: ["/api/targets/nepal/presets"],
    queryFn: async () => {
      const res = await fetch("/api/targets/nepal/presets");
      return res.json();
    },
  });

  // Batch Apply Mutation
  const batchApplyMutation = useMutation({
    mutationFn: async ({ category, limit }: { category: string; limit: number }) => {
      const res = await fetch("/api/targets/nepal/apply-batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, limit }),
      });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/status"] });
      toast({
        title: "Target Applications Dispatched",
        description: data.message || `Submitted ${data.appliedCount} applications to Nepal targets.`,
      });
      if (onNavigateToTracker) {
        onNavigateToTracker();
      }
    },
  });

  // 1-Click Single Target Apply Mutation
  const applySingleTargetMutation = useMutation({
    mutationFn: async (target: NepalTarget) => {
      const res = await fetch("/api/targets/nepal/apply-batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetIds: [target.id], limit: 1 }),
      });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/status"] });
      setSelectedCompanyForModal(null);
      toast({
        title: "Application Tracked",
        description: data.message || "Application successfully added to pipeline.",
      });
    },
  });

  // Load Preset into Search Rules
  const loadPresetMutation = useMutation({
    mutationFn: async (preset: any) => {
      const res = await fetch("/api/linkedin/config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          searchKeywords: preset.keywords,
          targetLocations: preset.locations,
        }),
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/linkedin/config"] });
      toast({
        title: "Search Rules Updated",
        description: "Target keywords and locations updated for automated discovery.",
      });
    },
  });

  const targets = targetsData?.targets || [];

  // Filter by tech and priority locally
  const filteredTargets = targets.filter((target) => {
    const matchesTech =
      selectedTech === "all" ||
      target.techStack.some((t) => t.toLowerCase().includes(selectedTech.toLowerCase()));
    const matchesPriority =
      selectedPriority === "all" || target.priority === selectedPriority;
    return matchesTech && matchesPriority;
  });

  const techBadges = [
    { id: "all", label: "All Tech" },
    { id: ".net", label: ".NET Core / C#" },
    { id: "react", label: "React" },
    { id: "sql", label: "SQL Server" },
    { id: "fintech", label: "FinTech / Payment" },
    { id: "mutual fund", label: "Mutual Fund / SIP" },
    { id: "core banking", label: "Banking Core" },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <Card className="border-cyan-500/30 bg-gradient-to-r from-zinc-950 via-cyan-950/20 to-zinc-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <CardHeader className="pb-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                <Landmark className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <CardTitle className="text-lg font-bold text-zinc-100">
                    Nepal Tech & Banking Targeting Hub
                  </CardTitle>
                  <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    67+ Active Institutions
                  </Badge>
                  <Badge variant="outline" className="border-cyan-500/30 text-cyan-300 bg-cyan-500/10 text-xs">
                    Top 25 IT + 20 Banks + 22 Capitals
                  </Badge>
                </div>
                <CardDescription className="text-zinc-400 text-xs mt-1">
                  Target Nepal's leading IT software houses, Class 'A' Commercial Banks, and Merchant Banks/Capitals tailored to Shivam's .NET, C#, React, and FinTech calculation engine profile.
                </CardDescription>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2.5 flex-wrap">
              <Button
                onClick={() => refetch()}
                variant="outline"
                size="sm"
                className="h-9 border-zinc-700 bg-zinc-800 text-zinc-200 text-xs flex items-center gap-2"
              >
                <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
                <span>Refresh Matrix</span>
              </Button>

              <Button
                onClick={() => batchApplyMutation.mutate({ category: categoryFilter, limit: 5 })}
                disabled={batchApplyMutation.isPending}
                size="sm"
                className="h-9 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-cyan-500/20"
              >
                <Zap className={`w-3.5 h-3.5 ${batchApplyMutation.isPending ? "animate-bounce" : ""}`} />
                <span>
                  {batchApplyMutation.isPending
                    ? "Dispatching..."
                    : `Batch Auto-Apply (${categoryFilter === "all" ? "Top 5 All" : categoryFilter})`}
                </span>
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Target Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card
          onClick={() => setCategoryFilter("all")}
          className={`cursor-pointer transition-all border ${
            categoryFilter === "all" ? "border-cyan-500 bg-cyan-950/20 shadow-md shadow-cyan-500/10" : "border-zinc-800 bg-zinc-900/60 hover:border-zinc-700"
          }`}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-zinc-400">Total Institutions</CardTitle>
            <Layers className="h-4 w-4 text-cyan-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-zinc-100">{targetsData?.counts.all || 67}</div>
            <p className="text-[11px] text-zinc-500 mt-0.5">Complete Nepal Ecosystem</p>
          </CardContent>
        </Card>

        <Card
          onClick={() => setCategoryFilter("it_company")}
          className={`cursor-pointer transition-all border ${
            categoryFilter === "it_company" ? "border-indigo-500 bg-indigo-950/20 shadow-md shadow-indigo-500/10" : "border-zinc-800 bg-zinc-900/60 hover:border-zinc-700"
          }`}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-indigo-300">Top 25 IT Companies</CardTitle>
            <Building2 className="h-4 w-4 text-indigo-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-indigo-400">{targetsData?.counts.topITCompanies || 25}</div>
            <p className="text-[11px] text-zinc-500 mt-0.5">PCS, Cotiviti, F1Soft, Leapfrog...</p>
          </CardContent>
        </Card>

        <Card
          onClick={() => setCategoryFilter("commercial_bank")}
          className={`cursor-pointer transition-all border ${
            categoryFilter === "commercial_bank" ? "border-emerald-500 bg-emerald-950/20 shadow-md shadow-emerald-500/10" : "border-zinc-800 bg-zinc-900/60 hover:border-zinc-700"
          }`}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-emerald-300">Commercial Banks (Class A)</CardTitle>
            <Landmark className="h-4 w-4 text-emerald-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-400">{targetsData?.counts.commercialBanks || 20}</div>
            <p className="text-[11px] text-zinc-500 mt-0.5">All 20 Banks (Nabil, Global IME...)</p>
          </CardContent>
        </Card>

        <Card
          onClick={() => setCategoryFilter("merchant_bank")}
          className={`cursor-pointer transition-all border ${
            categoryFilter === "merchant_bank" ? "border-amber-500 bg-amber-950/20 shadow-md shadow-amber-500/10" : "border-zinc-800 bg-zinc-900/60 hover:border-zinc-700"
          }`}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-amber-300">Capitals & Merchant Banks</CardTitle>
            <DollarSign className="h-4 w-4 text-amber-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-400">{targetsData?.counts.merchantBanksCapitals || 22}</div>
            <p className="text-[11px] text-zinc-500 mt-0.5">Mutual Funds, SIP & PMS Systems</p>
          </CardContent>
        </Card>
      </div>

      {/* Target Search Presets */}
      {presetsData?.presets && (
        <Card className="glass-effect border-zinc-800">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  Targeting Presets for Automation Engine
                </CardTitle>
                <CardDescription className="text-xs text-zinc-400">
                  Quick-load pre-configured keyword search matrices into LinkedIn Easy-Apply & discovery engine.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {presetsData.presets.map((preset) => (
                <div
                  key={preset.id}
                  className="p-3 rounded-lg bg-zinc-900/80 border border-zinc-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-zinc-200">{preset.name}</span>
                      <Badge className="bg-cyan-500/10 text-cyan-300 border-cyan-500/30 text-[10px]">
                        {preset.targetCount} Orgs
                      </Badge>
                    </div>
                    <p className="text-[11px] text-zinc-400 line-clamp-2">
                      {preset.keywords}
                    </p>
                    <p className="text-[10px] text-zinc-500">
                      📍 {preset.locations}
                    </p>
                  </div>
                  <div className="pt-3 flex gap-2">
                    <Button
                      onClick={() => loadPresetMutation.mutate(preset)}
                      size="sm"
                      variant="outline"
                      className="w-full h-7 text-[11px] border-zinc-700 bg-zinc-800 hover:bg-cyan-500 hover:text-zinc-950 font-medium"
                    >
                      Apply to Search Rules
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filter & Search Bar */}
      <Card className="glass-effect border-zinc-800">
        <CardContent className="p-4 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
            {/* Search input */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <Input
                placeholder="Search by company, tech stack, or financial keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9 text-xs bg-zinc-900 border-zinc-800 text-zinc-100 placeholder:text-zinc-500"
              />
            </div>

            {/* Quick Priority & Tech Filters */}
            <div className="flex items-center gap-2 flex-wrap w-full md:w-auto justify-start md:justify-end">
              <div className="flex items-center gap-1 overflow-x-auto py-1">
                {techBadges.map((badge) => (
                  <Button
                    key={badge.id}
                    onClick={() => setSelectedTech(badge.id)}
                    variant={selectedTech === badge.id ? "default" : "ghost"}
                    size="sm"
                    className={`h-7 text-[11px] px-2.5 rounded-md ${
                      selectedTech === badge.id
                        ? "bg-cyan-500 text-zinc-950 font-bold"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {badge.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Target Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="glass-effect border-zinc-800 animate-pulse h-64 p-4" />
          ))
        ) : filteredTargets.length === 0 ? (
          <div className="col-span-full text-center py-12 bg-zinc-900/40 rounded-xl border border-zinc-800">
            <Building2 className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
            <h3 className="text-sm font-semibold text-zinc-300">No institutions match your search</h3>
            <p className="text-xs text-zinc-500 mt-1">Try clearing tech filters or searching for general terms like '.NET' or 'Bank'.</p>
          </div>
        ) : (
          filteredTargets.map((target) => (
            <motion.div
              key={target.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="glass-effect border-zinc-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between h-full group">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <Badge
                          variant="outline"
                          className={`text-[10px] px-2 py-0.5 ${
                            target.category === "it_company"
                              ? "border-indigo-500/40 text-indigo-300 bg-indigo-500/10"
                              : target.category === "commercial_bank"
                              ? "border-emerald-500/40 text-emerald-300 bg-emerald-500/10"
                              : "border-amber-500/40 text-amber-300 bg-amber-500/10"
                          }`}
                        >
                          {target.categoryLabel}
                        </Badge>
                        {target.rankOrClass && (
                          <span className="text-[10px] text-zinc-400 font-mono">
                            {target.rankOrClass}
                          </span>
                        )}
                      </div>
                      <CardTitle className="text-sm font-bold text-zinc-100 group-hover:text-cyan-300 transition-colors">
                        {target.name}
                      </CardTitle>
                      <div className="flex items-center text-[11px] text-zinc-400 gap-1">
                        <MapPin className="w-3 h-3 text-zinc-500" />
                        <span>{target.hqLocation}</span>
                      </div>
                    </div>

                    <Badge
                      className={`text-[10px] font-bold shrink-0 ${
                        target.priority === "Critical"
                          ? "bg-rose-500/20 text-rose-300 border-rose-500/40"
                          : target.priority === "High"
                          ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                          : "bg-blue-500/20 text-blue-300 border-blue-500/40"
                      }`}
                    >
                      {target.priority === "Critical" ? "99% Fit" : target.priority === "High" ? "96% Fit" : "92% Fit"}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-3 pb-3">
                  {/* Focus & Domain Summary */}
                  <div className="p-2.5 rounded-lg bg-zinc-900/80 border border-zinc-800/80 space-y-1">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                      Core Operations
                    </div>
                    <p className="text-[11px] text-zinc-300 line-clamp-2">
                      {target.focusArea}
                    </p>
                  </div>

                  {/* Fit Note */}
                  <div className="text-[11px] text-cyan-300/90 italic bg-cyan-950/20 border border-cyan-500/20 p-2 rounded">
                    ⚡ {target.fitSummary}
                  </div>

                  {/* Tech Stack Chips */}
                  <div className="space-y-1">
                    <div className="text-[10px] text-zinc-500">Tech Stack:</div>
                    <div className="flex flex-wrap gap-1">
                      {target.techStack.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 text-[10px] font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>

                {/* Card Action Footer */}
                <div className="p-4 pt-0 border-t border-zinc-800/60 mt-auto flex items-center justify-between gap-2">
                  <a
                    href={target.careersUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-zinc-400 hover:text-cyan-400 flex items-center gap-1 transition-colors"
                  >
                    <span>Careers</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  <div className="flex items-center gap-1.5">
                    {onNavigateToCvStudio && (
                      <Button
                        onClick={() => onNavigateToCvStudio(target.name)}
                        size="sm"
                        variant="outline"
                        className="h-7 text-[11px] border-cyan-500/40 bg-cyan-950/40 hover:bg-cyan-500 hover:text-zinc-950 text-cyan-300 font-semibold"
                        title={`Tailor CV specifically for ${target.name}`}
                      >
                        <Sliders className="w-3 h-3 mr-1" />
                        Tailor CV
                      </Button>
                    )}
                    <Button
                      onClick={() => setSelectedCompanyForModal(target)}
                      size="sm"
                      variant="outline"
                      className="h-7 text-xs border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
                    >
                      Inspect Match
                    </Button>
                    <Button
                      onClick={() => applySingleTargetMutation.mutate(target)}
                      disabled={applySingleTargetMutation.isPending}
                      size="sm"
                      className="h-7 text-xs bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold flex items-center gap-1"
                    >
                      <Send className="w-3 h-3" />
                      <span>Target Apply</span>
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))
        )}
      </div>

      {/* INSPECT & CUSTOM APPLY DIALOG */}
      <Dialog
        open={!!selectedCompanyForModal}
        onOpenChange={(open) => !open && setSelectedCompanyForModal(null)}
      >
        <DialogContent className="max-w-xl bg-zinc-950 border-zinc-800 text-zinc-100">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 text-xs">
                {selectedCompanyForModal?.categoryLabel}
              </Badge>
              <Badge variant="outline" className="border-zinc-700 text-zinc-400 text-xs">
                {selectedCompanyForModal?.rankOrClass}
              </Badge>
            </div>
            <DialogTitle className="text-base font-bold text-zinc-100 mt-2">
              {selectedCompanyForModal?.name}
            </DialogTitle>
            <DialogDescription className="text-xs text-zinc-400">
              📍 {selectedCompanyForModal?.hqLocation} • Official Website:{" "}
              <a
                href={selectedCompanyForModal?.website}
                target="_blank"
                rel="noreferrer"
                className="text-cyan-400 underline"
              >
                {selectedCompanyForModal?.website}
              </a>
            </DialogDescription>
          </DialogHeader>

          {selectedCompanyForModal && (
            <div className="space-y-4 py-2 text-xs">
              <div className="space-y-1.5 p-3 rounded-lg bg-zinc-900 border border-zinc-800">
                <div className="font-semibold text-zinc-300">Core Systems & Focus:</div>
                <p className="text-zinc-400">{selectedCompanyForModal.focusArea}</p>
              </div>

              <div className="space-y-1.5 p-3 rounded-lg bg-cyan-950/30 border border-cyan-500/30">
                <div className="font-semibold text-cyan-300">Shivam Singh Candidate Domain Match:</div>
                <p className="text-zinc-300 leading-relaxed">{selectedCompanyForModal.fitSummary}</p>
              </div>

              <div className="space-y-1.5">
                <div className="font-semibold text-zinc-300">Target Tech Stack:</div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCompanyForModal.techStack.map((tech, i) => (
                    <Badge key={i} variant="secondary" className="bg-zinc-800 text-zinc-200 text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {selectedCompanyForModal.featuredRoles && (
                <div className="space-y-1.5">
                  <div className="font-semibold text-zinc-300">Matching Open / Targeted Positions:</div>
                  <ul className="list-disc pl-5 space-y-1 text-zinc-400">
                    {selectedCompanyForModal.featuredRoles.map((role, idx) => (
                      <li key={idx}>{role}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedCompanyForModal(null)}
              className="border-zinc-700 bg-zinc-800 text-zinc-300 text-xs"
            >
              Close
            </Button>
            <Button
              size="sm"
              onClick={() =>
                selectedCompanyForModal && applySingleTargetMutation.mutate(selectedCompanyForModal)
              }
              disabled={applySingleTargetMutation.isPending}
              className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit & Log to Live Tracker</span>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
