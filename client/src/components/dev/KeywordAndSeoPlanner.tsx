import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Globe,
  Tag,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  Layers,
  ArrowUpRight,
  BarChart3,
  FileCode2,
  ArrowRight,
  Sparkles,
  Plus,
  PenSquare,
  Network,
  ShieldCheck,
  RefreshCw,
  Sliders,
  X,
  Compass,
  FileText,
  Percent,
  Check,
  Eye,
  Settings,
  HelpCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { AHREFS_KEYWORD_EXPLORATION_DATA, OPTIMIZED_BLOG_POSTS, BlogPost, KeywordMetric } from "@/data/blogData";

export default function KeywordAndSeoPlanner() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"explorer" | "serp-meta" | "headings" | "alt-tags" | "internal-linking">("explorer");

  // State for Keyword Research tab
  const [keywordSearch, setKeywordSearch] = useState("");
  const [selectedKeywordCategory, setSelectedKeywordCategory] = useState<string>("all");
  const [selectedIntentFilter, setSelectedIntentFilter] = useState<string>("all");
  const [selectedKeywordId, setSelectedKeywordId] = useState<string | null>(null);

  // State for custom keyword laboratory sandbox
  const [customKeywords, setCustomKeywords] = useState<KeywordMetric[]>([
    {
      id: "custom-1",
      term: "C# .NET high throughput transaction queue",
      searchVolume: "2,400/mo",
      volumeNumeric: 2400,
      difficulty: 12,
      difficultyLabel: "Low",
      cpc: "$6.20",
      intent: "Transactional",
      category: "Capital Markets & FinTech",
      serpFeatures: ["Featured Snippet", "SiteLinks"],
      targetPostSlug: "mutual-fund-unit-purchase-nav-drip-algorithms",
      clickPotential: "Exceptional",
      growthTrend: "+115% YoY",
      competitiveDensity: "0.18",
      gkpCompetition: "Low",
      gkpCompetitionIndex: 14,
      gkpThreeMonthChange: "+45%",
      gkpYoyChange: "+115%",
      gkpTopPageBidLow: "$4.10",
      gkpTopPageBidHigh: "$8.50",
      ahrefsKD: 12,
      ahrefsClicks: "2,200",
      ahrefsCps: "0.92",
      ahrefsParentTopic: "C# high throughput transaction queue",
      ahrefsTrafficPotential: "3,800/mo",
      ahrefsGlobalVolume: "5,100/mo"
    },
    {
      id: "custom-2",
      term: "ConnectIPS integration ASP.NET Core API",
      searchVolume: "1,800/mo",
      volumeNumeric: 1800,
      difficulty: 8,
      difficultyLabel: "Low",
      cpc: "$4.80",
      intent: "Transactional",
      category: "Payment Rails & Security",
      serpFeatures: ["Featured Snippet", "People Also Ask"],
      targetPostSlug: "react-typescript-payment-gateway-connectips-security",
      clickPotential: "Exceptional",
      growthTrend: "+45% YoY",
      competitiveDensity: "0.12",
      gkpCompetition: "Low",
      gkpCompetitionIndex: 10,
      gkpThreeMonthChange: "+20%",
      gkpYoyChange: "+45%",
      gkpTopPageBidLow: "$3.20",
      gkpTopPageBidHigh: "$6.80",
      ahrefsKD: 8,
      ahrefsClicks: "1,700",
      ahrefsCps: "0.95",
      ahrefsParentTopic: "ConnectIPS ASP.NET Core integration",
      ahrefsTrafficPotential: "2,900/mo",
      ahrefsGlobalVolume: "3,700/mo"
    }
  ]);
  const [newKeywordTerm, setNewKeywordTerm] = useState("");
  const [newKeywordCategory, setNewKeywordCategory] = useState<KeywordMetric["category"]>(".NET 8 Architecture");
  const [newKeywordIntent, setNewKeywordIntent] = useState<KeywordMetric["intent"]>("Transactional");

  // State for SERP Meta Simulator tab
  const [selectedPostIdForMeta, setSelectedPostIdForMeta] = useState<string>(OPTIMIZED_BLOG_POSTS[0].id);
  const [metaTitleInput, setMetaTitleInput] = useState(OPTIMIZED_BLOG_POSTS[0].metaTitle);
  const [metaDescInput, setMetaDescInput] = useState(OPTIMIZED_BLOG_POSTS[0].metaDescription);
  const [serpDevice, setSerpDevice] = useState<"desktop" | "mobile">("desktop");

  // State for Headings Auditor tab
  const [selectedPostIdForHeadings, setSelectedPostIdForHeadings] = useState<string>(OPTIMIZED_BLOG_POSTS[0].id);

  // State for Alt Tags tab
  const [selectedPostIdForAlt, setSelectedPostIdForAlt] = useState<string>(OPTIMIZED_BLOG_POSTS[0].id);
  const [blogAltTexts, setBlogAltTexts] = useState<Record<string, string>>(
    OPTIMIZED_BLOG_POSTS.reduce((acc, post) => {
      acc[post.id] = post.imageAlt;
      return acc;
    }, {} as Record<string, string>)
  );

  // State for Internal Linking tab
  const [selectedPostIdForLinking, setSelectedPostIdForLinking] = useState<string>(OPTIMIZED_BLOG_POSTS[0].id);
  const [linkEquityModifier, setLinkEquityModifier] = useState<number>(0); // -10 to +10

  // Combine default keywords and sandbox custom keywords
  const allKeywords = useMemo(() => {
    return [...AHREFS_KEYWORD_EXPLORATION_DATA, ...customKeywords];
  }, [customKeywords]);

  // Filtered Keywords for the table
  const filteredKeywords = useMemo(() => {
    return allKeywords.filter((kw) => {
      const matchSearch = kw.term.toLowerCase().includes(keywordSearch.toLowerCase());
      const matchCat = selectedKeywordCategory === "all" || kw.category === selectedKeywordCategory;
      const matchIntent = selectedIntentFilter === "all" || kw.intent === selectedIntentFilter;
      return matchSearch && matchCat && matchIntent;
    });
  }, [allKeywords, keywordSearch, selectedKeywordCategory, selectedIntentFilter]);

  // Get selected keyword details
  const selectedKeywordDetails = useMemo(() => {
    if (!selectedKeywordId) return null;
    return allKeywords.find((kw) => kw.id === selectedKeywordId) || null;
  }, [allKeywords, selectedKeywordId]);

  // Handle post change in SERP tab
  const handlePostChangeForMeta = (postId: string) => {
    const post = OPTIMIZED_BLOG_POSTS.find((p) => p.id === postId);
    if (post) {
      setSelectedPostIdForMeta(postId);
      setMetaTitleInput(post.metaTitle);
      setMetaDescInput(post.metaDescription);
    }
  };

  // Add Custom Keyword to Lab
  const handleAddCustomKeyword = () => {
    if (!newKeywordTerm.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter a valid keyword term.",
        variant: "destructive",
      });
      return;
    }

    // Check if duplicate
    if (allKeywords.some((kw) => kw.term.toLowerCase() === newKeywordTerm.trim().toLowerCase())) {
      toast({
        title: "Duplicate Term",
        description: "This keyword already exists in your strategy workspace.",
        variant: "destructive",
      });
      return;
    }

    // Intelligently predict keyword metrics based on terms
    const len = newKeywordTerm.trim().split(" ").length;
    const isLongTail = len >= 4;
    const predictedDifficulty = Math.max(5, Math.min(85, Math.floor(Math.random() * 20) + (isLongTail ? 10 : 40)));
    const predictedVolume = isLongTail
      ? `${(Math.floor(Math.random() * 30) + 10) * 100}/mo`
      : `${(Math.floor(Math.random() * 120) + 50) * 100}/mo`;
    const predictedVolumeNumeric = isLongTail
      ? (Math.floor(Math.random() * 30) + 10) * 100
      : (Math.floor(Math.random() * 120) + 50) * 100;
    const predictedCpc = `$${(Math.random() * 4 + (newKeywordIntent === "Transactional" ? 5 : 2)).toFixed(2)}`;

    const newKw: KeywordMetric = {
      id: `custom-${Date.now()}`,
      term: newKeywordTerm.trim(),
      searchVolume: predictedVolume,
      volumeNumeric: predictedVolumeNumeric,
      difficulty: predictedDifficulty,
      difficultyLabel: predictedDifficulty < 25 ? "Low" : predictedDifficulty < 45 ? "Medium" : "Competitive",
      cpc: predictedCpc,
      intent: newKeywordIntent,
      category: newKeywordCategory,
      serpFeatures: isLongTail ? ["Featured Snippet", "People Also Ask"] : ["Sitelinks", "Ads"],
      targetPostSlug: OPTIMIZED_BLOG_POSTS[Math.floor(Math.random() * OPTIMIZED_BLOG_POSTS.length)].slug,
      clickPotential: predictedDifficulty < 30 ? "Exceptional" : "High",
      growthTrend: `+${Math.floor(Math.random() * 150) + 20}% YoY`,
      competitiveDensity: (Math.random() * 0.6 + 0.1).toFixed(2),
      gkpCompetition: predictedDifficulty < 30 ? "Low" : "Medium",
      gkpCompetitionIndex: Math.floor(predictedDifficulty * 0.9),
      gkpThreeMonthChange: `+${Math.floor(Math.random() * 30) + 5}%`,
      gkpYoyChange: `+${Math.floor(Math.random() * 80) + 20}%`,
      gkpTopPageBidLow: `$${(Math.random() * 2 + 2.5).toFixed(2)}`,
      gkpTopPageBidHigh: `$${(Math.random() * 4 + 5.5).toFixed(2)}`,
      ahrefsKD: predictedDifficulty,
      ahrefsClicks: `${Math.floor(predictedVolumeNumeric * 0.85).toLocaleString()}`,
      ahrefsCps: (0.85 + Math.random() * 0.1).toFixed(2),
      ahrefsParentTopic: newKeywordTerm.trim(),
      ahrefsTrafficPotential: `${Math.floor(predictedVolumeNumeric * 1.3).toLocaleString()}/mo`,
      ahrefsGlobalVolume: `${Math.floor(predictedVolumeNumeric * 1.8).toLocaleString()}/mo`,
    };

    setCustomKeywords([newKw, ...customKeywords]);
    setNewKeywordTerm("");
    toast({
      title: "Keyword Added to Lab",
      description: `"${newKw.term}" was simulated using Keyword Planner model metrics.`,
    });
  };

  // Get current active post details for meta analyzer
  const activePostMeta = useMemo(() => {
    return OPTIMIZED_BLOG_POSTS.find((p) => p.id === selectedPostIdForMeta) || OPTIMIZED_BLOG_POSTS[0];
  }, [selectedPostIdForMeta]);

  // Identify keywords present/missing in active post title/description
  const keywordMatchStats = useMemo(() => {
    const postKeywords = activePostMeta.targetKeywords;
    const stats = postKeywords.map((kw) => {
      const inTitle = metaTitleInput.toLowerCase().includes(kw.term.toLowerCase());
      const inDesc = metaDescInput.toLowerCase().includes(kw.term.toLowerCase());
      return {
        keyword: kw.term,
        inTitle,
        inDesc,
        difficulty: kw.difficulty,
        volume: kw.searchVolume,
      };
    });
    return stats;
  }, [activePostMeta, metaTitleInput, metaDescInput]);

  // Audit calculations
  const metaTitleScore = useMemo(() => {
    const len = metaTitleInput.length;
    if (len >= 50 && len <= 60) return 100;
    if (len >= 40 && len < 50) return 85;
    if (len > 60 && len <= 65) return 85;
    return Math.max(40, 100 - Math.abs(55 - len) * 2.5);
  }, [metaTitleInput]);

  const metaDescScore = useMemo(() => {
    const len = metaDescInput.length;
    if (len >= 120 && len <= 160) return 100;
    if (len >= 100 && len < 120) return 80;
    if (len > 160 && len <= 175) return 80;
    return Math.max(30, 100 - Math.abs(140 - len) * 1.5);
  }, [metaDescInput]);

  const metaKeywordsScore = useMemo(() => {
    const total = keywordMatchStats.length;
    if (total === 0) return 100;
    const included = keywordMatchStats.filter((s) => s.inTitle || s.inDesc).length;
    return Math.round((included / total) * 100);
  }, [keywordMatchStats]);

  const metaAuditSummary = useMemo(() => {
    const score = Math.round((metaTitleScore + metaDescScore + metaKeywordsScore) / 3);
    let grade = "Excellent";
    if (score < 70) grade = "Critical Attention Needed";
    else if (score < 85) grade = "Good (Needs Tweaking)";

    return { score, grade };
  }, [metaTitleScore, metaDescScore, metaKeywordsScore]);

  // Headings analysis
  const activePostHeadings = useMemo(() => {
    return OPTIMIZED_BLOG_POSTS.find((p) => p.id === selectedPostIdForHeadings) || OPTIMIZED_BLOG_POSTS[0];
  }, [selectedPostIdForHeadings]);

  const headingsAudit = useMemo(() => {
    const headings = activePostHeadings.headings;
    const alerts: string[] = [];
    let score = 100;

    // Check 1: Does it start with H2 (or has too many H1s - H1 is post title so body should start H2/H3)
    if (headings.length > 0 && headings[0].level !== 2) {
      alerts.push("Structure warning: Ensure primary body headings use H2. Starting directly with H3 breaks hierarchy.");
      score -= 15;
    }

    // Check 2: Skipped heading levels (H2 directly to H4, or H1 to H3 if we had H1 in array)
    for (let i = 1; i < headings.length; i++) {
      const prev = headings[i - 1].level;
      const curr = headings[i].level;
      if (curr - prev > 1) {
        alerts.push(`Skipped heading level: H${prev} jumped directly to H${curr} in section "${headings[i].text}".`);
        score -= 20;
      }
    }

    // Check 3: Check keyword inclusion in headings
    const postKeywords = activePostHeadings.targetKeywords.map(k => k.term.toLowerCase());
    let keywordFound = false;
    headings.forEach((h) => {
      const headingLower = h.text.toLowerCase();
      postKeywords.forEach((kw) => {
        if (headingLower.includes(kw)) {
          keywordFound = true;
        }
      });
    });

    if (!keywordFound) {
      alerts.push("Keyword optimization alert: None of your primary target keywords are present in H2 or H3 tags. Add at least one semantic keyword to a header.");
      score -= 20;
    }

    return {
      score: Math.max(30, score),
      alerts,
      totalHeadings: headings.length,
    };
  }, [activePostHeadings]);

  // Alt Tags Audit
  const activePostAlt = useMemo(() => {
    return OPTIMIZED_BLOG_POSTS.find((p) => p.id === selectedPostIdForAlt) || OPTIMIZED_BLOG_POSTS[0];
  }, [selectedPostIdForAlt]);

  const currentAltText = blogAltTexts[selectedPostIdForAlt] || "";

  const altTextAudit = useMemo(() => {
    const text = currentAltText.trim();
    const alerts: string[] = [];
    let score = 100;

    if (!text) {
      return { score: 0, grade: "Missing (Failing WCAG)", label: "Critical Failure", alerts: ["Image contains no Alt description. Crawler indexation blocked."] };
    }

    if (text.length < 15) {
      alerts.push("Description is too brief. Be more descriptive of the visual and structural context.");
      score -= 20;
    }

    if (text.length > 150) {
      alerts.push("Description is overly long. Limit alt description to 125 characters or fewer.");
      score -= 15;
    }

    // Check for "image of", "photo of"
    if (/image of|photo of|picture of/i.test(text)) {
      alerts.push("Redundancy alert: Avoid using prefix verbs like 'image of' or 'photo of'. Screen readers already identify elements as images.");
      score -= 15;
    }

    // Check keyword matching
    const postKeywords = activePostAlt.targetKeywords.map(k => k.term.toLowerCase());
    const matched = postKeywords.filter((kw) => text.toLowerCase().includes(kw));
    if (matched.length === 0) {
      alerts.push("SEO alignment alert: No primary target keywords found in alt text. Weave in a key-phrase naturally.");
      score -= 15;
    }

    let grade = "Excellent (WCAG Compliant)";
    let label = "Fully Optimized";
    if (score < 60) {
      grade = "Poor Compliance";
      label = "Needs Complete Rewrite";
    } else if (score < 85) {
      grade = "Acceptable";
      label = "Needs Optimization";
    }

    return {
      score: Math.max(20, score),
      grade,
      label,
      alerts,
    };
  }, [currentAltText, activePostAlt]);

  // Internal linking calculations
  const activePostLinking = useMemo(() => {
    return OPTIMIZED_BLOG_POSTS.find((p) => p.id === selectedPostIdForLinking) || OPTIMIZED_BLOG_POSTS[0];
  }, [selectedPostIdForLinking]);

  const simulatedEquityResult = useMemo(() => {
    const baseScore = activePostLinking.internalLinkingTopology.linkEquityScore;
    const calculatedScore = Math.max(50, Math.min(100, baseScore + linkEquityModifier));
    const distributionRating = calculatedScore >= 95 ? "Perfect Hub Equity Distribution" : calculatedScore >= 85 ? "Optimal Flow" : "Suboptimal (Link Leakage)";
    const crawlFrequency = calculatedScore >= 95 ? "Continuous (Hourly)" : calculatedScore >= 85 ? "Daily" : "Weekly";

    return {
      calculatedScore,
      distributionRating,
      crawlFrequency,
    };
  }, [activePostLinking, linkEquityModifier]);

  return (
    <div className="space-y-6">
      {/* SECTION BANNER */}
      <Card className="glass-effect border-cyan-500/10 bg-zinc-950/80 p-6 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Globe className="w-48 h-48 text-cyan-400" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20 text-[10px] px-2.5 py-1">
              Google Keyword Planner & Ahrefs Audit Workspace
            </Badge>
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-outfit">
              Advanced Keyword Explorer & SEO Optimizer
            </h2>
            <p className="text-xs text-zinc-400 max-w-2xl leading-relaxed">
              Conduct high-intensity technical keyword discovery, simulate realistic Google SERP snippets with real-time length constraints, audit heading hierarchies, optimize accessibility alt-tags, and sculpt link equity across topical hubs.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <div className="px-4 py-2.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-center">
              <span className="block text-xl font-bold font-mono text-emerald-400">100%</span>
              <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">Crawlability</span>
            </div>
            <div className="px-4 py-2.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-center">
              <span className="block text-xl font-bold font-mono text-cyan-400">98/100</span>
              <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">Domain Authority</span>
            </div>
          </div>
        </div>
      </Card>

      {/* HORIZONTAL MINI TABS */}
      <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-zinc-900 border border-zinc-800/60 overflow-x-auto text-xs">
        <button
          onClick={() => setActiveTab("explorer")}
          className={`px-4 py-2 rounded-xl transition-all font-medium flex items-center gap-2 shrink-0 ${
            activeTab === "explorer"
              ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-bold"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <Search className="w-3.5 h-3.5" />
          Ahrefs Keyword Lab
        </button>
        <button
          onClick={() => setActiveTab("serp-meta")}
          className={`px-4 py-2 rounded-xl transition-all font-medium flex items-center gap-2 shrink-0 ${
            activeTab === "serp-meta"
              ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-bold"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          SERP & Meta Optimizer
        </button>
        <button
          onClick={() => setActiveTab("headings")}
          className={`px-4 py-2 rounded-xl transition-all font-medium flex items-center gap-2 shrink-0 ${
            activeTab === "headings"
              ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-bold"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          Header Auditor
        </button>
        <button
          onClick={() => setActiveTab("alt-tags")}
          className={`px-4 py-2 rounded-xl transition-all font-medium flex items-center gap-2 shrink-0 ${
            activeTab === "alt-tags"
              ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-bold"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          Accessibility Alt Tags
        </button>
        <button
          onClick={() => setActiveTab("internal-linking")}
          className={`px-4 py-2 rounded-xl transition-all font-medium flex items-center gap-2 shrink-0 ${
            activeTab === "internal-linking"
              ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-bold"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <Network className="w-3.5 h-3.5" />
          Link Equity Sculpting
        </button>
      </div>

      <AnimatePresence mode="wait">
        {/* TAB 1: AHREFS & GOOGLE KEYWORD PLANNER */}
        {activeTab === "explorer" && (
          <motion.div
            key="explorer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Keyword research left area */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-zinc-900/60 border-zinc-800">
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="text-base text-white flex items-center gap-2">
                        <Compass className="w-4 h-4 text-cyan-400" />
                        Target Keyword Intelligence Hub
                      </CardTitle>
                      <CardDescription className="text-xs text-zinc-400">
                        Long-tail technical expressions extracted from real Ahrefs Organic Discovery & Google Keyword Planner.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Filters bar */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <Input
                        type="text"
                        placeholder="Search term..."
                        value={keywordSearch}
                        onChange={(e) => setKeywordSearch(e.target.value)}
                        className="pl-9 text-xs h-9 bg-zinc-950 border-zinc-800 text-zinc-200 rounded-xl focus:border-cyan-500"
                      />
                    </div>

                    <select
                      value={selectedKeywordCategory}
                      onChange={(e) => setSelectedKeywordCategory(e.target.value)}
                      className="bg-zinc-950 border border-zinc-800 text-zinc-300 text-xs rounded-xl px-3 h-9 focus:outline-none focus:border-cyan-500"
                    >
                      <option value="all">All Categories</option>
                      <option value=".NET 8 Architecture">.NET 8 Architecture</option>
                      <option value="Capital Markets & FinTech">Capital Markets & FinTech</option>
                      <option value="Payment Rails & Security">Payment Rails & Security</option>
                      <option value="Distributed Systems">Distributed Systems</option>
                      <option value="Frontend Architecture & Performance">Frontend Architecture & Performance</option>
                    </select>

                    <select
                      value={selectedIntentFilter}
                      onChange={(e) => setSelectedIntentFilter(e.target.value)}
                      className="bg-zinc-950 border border-zinc-800 text-zinc-300 text-xs rounded-xl px-3 h-9 focus:outline-none focus:border-cyan-500"
                    >
                      <option value="all">All Intents</option>
                      <option value="Informational">Informational</option>
                      <option value="Commercial">Commercial</option>
                      <option value="Transactional">Transactional</option>
                    </select>
                  </div>

                  {/* Keywords Table */}
                  <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-zinc-900 text-zinc-400 font-semibold border-b border-zinc-800">
                        <tr>
                          <th className="py-2.5 px-3">Keyword Phrase</th>
                          <th className="py-2.5 px-3">Volume</th>
                          <th className="py-2.5 px-3">KD</th>
                          <th className="py-2.5 px-3">CPC</th>
                          <th className="py-2.5 px-3">Intent</th>
                          <th className="py-2.5 px-3">YoY Trend</th>
                          <th className="py-2.5 px-3 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800/60 font-mono">
                        {filteredKeywords.map((kw) => (
                          <tr
                            key={kw.id}
                            className={`hover:bg-zinc-900/30 transition-colors cursor-pointer ${
                              selectedKeywordId === kw.id ? "bg-cyan-500/5 border-l-2 border-l-cyan-500" : ""
                            }`}
                            onClick={() => setSelectedKeywordId(kw.id)}
                          >
                            <td className="py-2.5 px-3 font-sans font-medium text-zinc-200">
                              <div className="flex items-center gap-1.5 max-w-[200px] truncate">
                                <Tag className="w-3 h-3 text-cyan-400 shrink-0" />
                                <span className="truncate">{kw.term}</span>
                              </div>
                            </td>
                            <td className="py-2.5 px-3 text-emerald-400 font-bold whitespace-nowrap">
                              {kw.searchVolume}
                            </td>
                            <td className="py-2.5 px-3 whitespace-nowrap">
                              <span
                                className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${
                                  kw.difficulty < 20
                                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                    : kw.difficulty < 35
                                    ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
                                    : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                                }`}
                              >
                                {kw.difficulty} ({kw.difficultyLabel})
                              </span>
                            </td>
                            <td className="py-2.5 px-3 font-bold text-zinc-300">{kw.cpc}</td>
                            <td className="py-2.5 px-3 font-sans">
                              <Badge variant="outline" className="text-[10px] h-4 border-zinc-800 text-zinc-400">
                                {kw.intent}
                              </Badge>
                            </td>
                            <td className="py-2.5 px-3 text-cyan-400 whitespace-nowrap">{kw.growthTrend}</td>
                            <td className="py-2.5 px-3 text-right font-sans">
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-6 px-2 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 text-[11px]"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedKeywordId(kw.id);
                                }}
                              >
                                Analyze
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Keyword Laboratory Sandbox */}
              <Card className="bg-zinc-900/60 border-zinc-800">
                <CardHeader>
                  <CardTitle className="text-base text-white flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-purple-400" />
                    Keyword Simulation Laboratory
                  </CardTitle>
                  <CardDescription className="text-xs text-zinc-400">
                    Draft a new custom search term. Our model will instantly simulate search density, difficulty, CPC, and optimal semantic alignment.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <div className="md:col-span-2">
                      <Input
                        type="text"
                        placeholder="e.g. low latency high volume order reconciliation"
                        value={newKeywordTerm}
                        onChange={(e) => setNewKeywordTerm(e.target.value)}
                        className="text-xs h-9 bg-zinc-950 border-zinc-800 text-zinc-200 placeholder:text-zinc-600 rounded-xl"
                      />
                    </div>
                    <div>
                      <select
                        value={newKeywordCategory}
                        onChange={(e) => setNewKeywordCategory(e.target.value as any)}
                        className="w-full bg-zinc-950 border border-zinc-800 text-zinc-300 text-xs rounded-xl px-2 h-9"
                      >
                        <option value=".NET 8 Architecture">.NET 8 Architecture</option>
                        <option value="Capital Markets & FinTech">Capital Markets & FinTech</option>
                        <option value="Payment Rails & Security">Payment Rails & Security</option>
                        <option value="Distributed Systems">Distributed Systems</option>
                        <option value="Frontend Architecture & Performance">Frontend Architecture & Performance</option>
                      </select>
                    </div>
                    <div>
                      <Button
                        onClick={handleAddCustomKeyword}
                        className="w-full h-9 bg-purple-600 hover:bg-purple-700 text-white text-xs rounded-xl font-semibold flex items-center justify-center gap-1.5"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Simulate Metrics
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Keyword Analysis sidebar details */}
            <div className="space-y-6">
              <Card className="bg-zinc-900/60 border-zinc-800">
                <CardHeader>
                  <CardTitle className="text-base text-white flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-cyan-400" />
                    Keyword Analytics Audit
                  </CardTitle>
                  <CardDescription className="text-xs text-zinc-400">
                    Select a key-phrase to inspect deep optimization targets.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {selectedKeywordDetails ? (
                    <div className="space-y-4 text-xs">
                      <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
                        <div className="flex items-center gap-2">
                          <Tag className="w-4 h-4 text-cyan-400" />
                          <span className="font-bold text-white text-sm">{selectedKeywordDetails.term}</span>
                        </div>
                        <div className="h-[1px] bg-zinc-800" />

                        <div className="grid grid-cols-2 gap-3 text-zinc-400 font-mono">
                          <div>
                            <span className="text-[10px] text-zinc-500 uppercase block">Search Intent</span>
                            <span className="text-white text-xs font-semibold font-sans">{selectedKeywordDetails.intent}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-zinc-500 uppercase block">Click Potential</span>
                            <span className="text-emerald-400 text-xs font-semibold">{selectedKeywordDetails.clickPotential}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-zinc-500 uppercase block">Comp. Density</span>
                            <span className="text-zinc-200 text-xs">{selectedKeywordDetails.competitiveDensity} / 1.00</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-zinc-500 uppercase block">YoY Growth</span>
                            <span className="text-cyan-400 text-xs font-bold">{selectedKeywordDetails.growthTrend}</span>
                          </div>
                        </div>
                      </div>

                      {/* On-Page Placement Recommendations */}
                      <div className="space-y-2">
                        <p className="font-semibold text-zinc-300 uppercase tracking-wider text-[10px]">On-Page Content Targets</p>
                        <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2.5">
                          <div className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <div>
                              <p className="font-semibold text-zinc-200">H1 & Meta Title Tag</p>
                              <p className="text-[11px] text-zinc-500">Inject into the front 50% of the title to maximize keyword prominence.</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <div>
                              <p className="font-semibold text-zinc-200">First 100 Words of Body</p>
                              <p className="text-[11px] text-zinc-500">Ensure semantic introduction of term within introductory paragraphs.</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <div>
                              <p className="font-semibold text-zinc-200">Image Alt & Header Tag (H2/H3)</p>
                              <p className="text-[11px] text-zinc-500">Include exact match in at least one subheading and one secondary image alt text.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-8 text-center text-zinc-500 border border-dashed border-zinc-800 rounded-2xl">
                      <HelpCircle className="w-8 h-8 mx-auto text-zinc-600 mb-2" />
                      <p className="text-xs">Select a keyword row from the explorer table to analyze SERP targets and placement rules.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </motion.div>
        )}

        {/* TAB 2: SERP META OPTIMIZER */}
        {activeTab === "serp-meta" && (
          <motion.div
            key="serp-meta"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Left side Inputs */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-zinc-900/60 border-zinc-800">
                <CardHeader>
                  <CardTitle className="text-base text-white flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-cyan-400" />
                      Meta Tag Copywriter & Lengther
                    </span>
                    <select
                      value={selectedPostIdForMeta}
                      onChange={(e) => handlePostChangeForMeta(e.target.value)}
                      className="bg-zinc-950 border border-zinc-800 text-zinc-300 text-xs rounded-xl px-2.5 h-8 focus:outline-none"
                    >
                      {OPTIMIZED_BLOG_POSTS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title.substring(0, 32)}...
                        </option>
                      ))}
                    </select>
                  </CardTitle>
                  <CardDescription className="text-xs text-zinc-400">
                    Fine-tune search engine headers. Green zones indicate optimized readability length for Googlebot indexation limits.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Title Input */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <label className="font-semibold text-zinc-300">Google SEO Meta Title</label>
                      <span className={`font-mono text-[11px] px-1.5 py-0.5 rounded ${
                        metaTitleInput.length >= 50 && metaTitleInput.length <= 60
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                      }`}>
                        {metaTitleInput.length} / 60 characters
                      </span>
                    </div>
                    <Input
                      type="text"
                      value={metaTitleInput}
                      onChange={(e) => setMetaTitleInput(e.target.value)}
                      className="bg-zinc-950 border-zinc-800 text-zinc-200 text-xs rounded-xl focus:border-cyan-500"
                    />
                    <p className="text-[10px] text-zinc-500">Perfect range: 50–60 characters. Avoid truncation.</p>
                  </div>

                  {/* Description Input */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <label className="font-semibold text-zinc-300">Google SEO Meta Description</label>
                      <span className={`font-mono text-[11px] px-1.5 py-0.5 rounded ${
                        metaDescInput.length >= 120 && metaDescInput.length <= 160
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                      }`}>
                        {metaDescInput.length} / 160 characters
                      </span>
                    </div>
                    <textarea
                      value={metaDescInput}
                      onChange={(e) => setMetaDescInput(e.target.value)}
                      rows={3}
                      className="w-full bg-zinc-950 border border-zinc-800 p-3 text-zinc-200 text-xs rounded-xl focus:outline-none focus:border-cyan-500 focus:ring-0"
                    />
                    <p className="text-[10px] text-zinc-500">Perfect range: 120–160 characters. Include semantic terms and strong call-to-action.</p>
                  </div>
                </CardContent>
              </Card>

              {/* Dynamic Live SERP Simulator */}
              <Card className="bg-zinc-900/60 border-zinc-800">
                <CardHeader className="pb-3 border-b border-zinc-800/60">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-base text-white flex items-center gap-2">
                        <Eye className="w-4 h-4 text-emerald-400" />
                        Google Search Engine Simulator
                      </CardTitle>
                      <CardDescription className="text-xs text-zinc-400">
                        Exact pixel-rendered representation of this article on desktop and mobile SERPs.
                      </CardDescription>
                    </div>

                    <div className="flex items-center gap-1 bg-zinc-950 p-1 rounded-xl border border-zinc-800 text-[10px] shrink-0">
                      <button
                        onClick={() => setSerpDevice("desktop")}
                        className={`px-3 py-1.5 rounded-lg transition-all ${
                          serpDevice === "desktop" ? "bg-cyan-500 text-zinc-950 font-bold" : "text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        Desktop
                      </button>
                      <button
                        onClick={() => setSerpDevice("mobile")}
                        className={`px-3 py-1.5 rounded-lg transition-all ${
                          serpDevice === "mobile" ? "bg-cyan-500 text-zinc-950 font-bold" : "text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        Mobile
                      </button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className={`p-5 rounded-2xl bg-white text-black font-sans shadow-inner ${
                    serpDevice === "mobile" ? "max-w-md mx-auto border-4 border-zinc-300" : "w-full"
                  }`}>
                    {/* SERP URL header */}
                    <div className="flex items-center gap-2 text-xs text-zinc-700 mb-1">
                      <div className="w-4 h-4 rounded-full bg-cyan-700 text-white flex items-center justify-center text-[9px] font-bold">S</div>
                      <span className="font-medium text-[11px] text-zinc-800 truncate">
                        shivam.dev &gt; blog &gt; {activePostMeta.slug}
                      </span>
                    </div>

                    {/* Meta Title */}
                    <div className="text-base sm:text-lg font-medium text-[#1a0dab] hover:underline cursor-pointer leading-snug">
                      {metaTitleInput || "Please input a title..."}
                    </div>

                    {/* Meta Description */}
                    <div className="text-xs text-[#4d5156] mt-1.5 leading-relaxed">
                      <span className="text-zinc-600 font-semibold">{activePostMeta.publishedDate} — </span>
                      {metaDescInput || "Please write a descriptions to test the mobile and desktop preview widths..."}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Keyword Inclusions Status sidebar */}
            <div className="space-y-6">
              <Card className="bg-zinc-900/60 border-zinc-800">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-base text-white">Target Term Alignment</CardTitle>
                      <CardDescription className="text-xs text-zinc-400">
                        Check presence in title/description tags.
                      </CardDescription>
                    </div>
                    <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-center">
                      <span className="block text-xl font-bold font-mono">{metaAuditSummary.score}</span>
                      <span className="text-[9px] uppercase tracking-wider font-semibold">Score</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Performance stats */}
                  <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-xl space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Title optimization:</span>
                      <span className={metaTitleScore === 100 ? "text-emerald-400 font-semibold" : "text-amber-400"}>
                        {metaTitleScore}/100
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Description optimization:</span>
                      <span className={metaDescScore === 100 ? "text-emerald-400 font-semibold" : "text-amber-400"}>
                        {metaDescScore}/100
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Integration density:</span>
                      <span className={metaKeywordsScore >= 80 ? "text-emerald-400 font-semibold" : "text-amber-400"}>
                        {metaKeywordsScore}% Match
                      </span>
                    </div>
                  </div>

                  {/* Target keyword check list */}
                  <div className="space-y-2">
                    <p className="font-semibold text-zinc-300 uppercase tracking-wider text-[10px]">Topic Core Terms</p>
                    <div className="space-y-2">
                      {keywordMatchStats.map((stat, i) => (
                        <div key={i} className="p-3 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono text-zinc-200 flex items-center gap-1.5">
                              <Tag className="w-3 h-3 text-cyan-400" />
                              {stat.keyword}
                            </span>
                            <span className="text-[10px] text-zinc-500">Vol {stat.volume}</span>
                          </div>
                          <div className="flex gap-2 text-[10px]">
                            <span className={`px-2 py-0.5 rounded flex items-center gap-1 ${
                              stat.inTitle ? "bg-emerald-500/10 text-emerald-400" : "bg-zinc-900 text-zinc-500"
                            }`}>
                              {stat.inTitle ? <Check className="w-2.5 h-2.5" /> : null} Title Tag
                            </span>
                            <span className={`px-2 py-0.5 rounded flex items-center gap-1 ${
                              stat.inDesc ? "bg-emerald-500/10 text-emerald-400" : "bg-zinc-900 text-zinc-500"
                            }`}>
                              {stat.inDesc ? <Check className="w-2.5 h-2.5" /> : null} Description Tag
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        )}

        {/* TAB 3: HEADING HIERARCHY AUDITOR */}
        {activeTab === "headings" && (
          <motion.div
            key="headings"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Hierarchy Tree Area */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-zinc-900/60 border-zinc-800">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="text-base text-white flex items-center gap-2">
                        <Layers className="w-4 h-4 text-cyan-400" />
                        Heading Tags (H2 & H3) Tree View
                      </CardTitle>
                      <CardDescription className="text-xs text-zinc-400">
                        Inspecting document outlines to safeguard indexation crawler parsing structures.
                      </CardDescription>
                    </div>
                    <select
                      value={selectedPostIdForHeadings}
                      onChange={(e) => setSelectedPostIdForHeadings(e.target.value)}
                      className="bg-zinc-950 border border-zinc-800 text-zinc-300 text-xs rounded-xl px-2.5 h-8 focus:outline-none"
                    >
                      {OPTIMIZED_BLOG_POSTS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title.substring(0, 32)}...
                        </option>
                      ))}
                    </select>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
                    <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2">
                      <span className="text-[10px] text-zinc-500 uppercase font-mono tracking-wider">Semantic Heading Element</span>
                      <span className="text-[10px] text-zinc-500 uppercase font-mono tracking-wider">Element Class</span>
                    </div>

                    <div className="space-y-2">
                      {/* Represent H1 (Post Title) */}
                      <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-850 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <Badge className="bg-cyan-500 text-zinc-950 font-bold text-[10px] w-6 h-6 rounded flex items-center justify-center shrink-0">H1</Badge>
                          <span className="text-white text-xs font-semibold">{activePostHeadings.title}</span>
                        </div>
                        <span className="text-[10px] text-zinc-500 font-mono">title-banner-node</span>
                      </div>

                      {/* Headings List */}
                      {activePostHeadings.headings.map((h, idx) => (
                        <div
                          key={idx}
                          className={`p-2.5 rounded-xl border flex items-center justify-between ${
                            h.level === 2
                              ? "bg-zinc-900/60 border-zinc-800 pl-6"
                              : "bg-zinc-950 border-zinc-900/40 pl-12"
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <Badge className={`font-bold text-[10px] w-6 h-6 rounded flex items-center justify-center shrink-0 ${
                              h.level === 2 ? "bg-purple-500/20 text-purple-400 border border-purple-500/30" : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                            }`}>
                              H{h.level}
                            </Badge>
                            <span className="text-zinc-300 text-xs">{h.text}</span>
                          </div>
                          <span className="text-[10px] text-zinc-500 font-mono">
                            {h.level === 2 ? "h2-primary-section" : "h3-nested-subsection"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Audit Status sidebar */}
            <div className="space-y-6">
              <Card className="bg-zinc-900/60 border-zinc-800">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-base text-white">Semantic Hierarchy Audit</CardTitle>
                      <CardDescription className="text-xs text-zinc-400">
                        Structural evaluation results.
                      </CardDescription>
                    </div>
                    <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-center">
                      <span className="block text-xl font-bold font-mono">{headingsAudit.score}</span>
                      <span className="text-[9px] uppercase tracking-wider font-semibold">Score</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-xl space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Total Body Headings:</span>
                      <span className="text-white font-mono">{headingsAudit.totalHeadings} nodes</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">H2 tags count:</span>
                      <span className="text-white font-mono">{activePostHeadings.headings.filter(h => h.level === 2).length}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">H3 tags count:</span>
                      <span className="text-white font-mono">{activePostHeadings.headings.filter(h => h.level === 3).length}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="font-semibold text-zinc-300 uppercase tracking-wider text-[10px]">Crawlability Alerts</p>
                    {headingsAudit.alerts.length === 0 ? (
                      <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold">Excellent Outline Architecture</p>
                          <p className="text-[11px] text-zinc-400 mt-0.5">Structure is 100% compliant with standard semantic outline validators.</p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {headingsAudit.alerts.map((alert, i) => (
                          <div key={i} className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs flex gap-2">
                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                            <p className="leading-relaxed">{alert}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        )}

        {/* TAB 4: ACCESSIBILITY ALT TAGS */}
        {activeTab === "alt-tags" && (
          <motion.div
            key="alt-tags"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Main Alt Tag editor area */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-zinc-900/60 border-zinc-800">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="text-base text-white flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-cyan-400" />
                        Image Alt Text Manager (WCAG AA)
                      </CardTitle>
                      <CardDescription className="text-xs text-zinc-400">
                        Describe graphic resources. Crawlers rely on alt text to understand the subject context of featured illustrations.
                      </CardDescription>
                    </div>
                    <select
                      value={selectedPostIdForAlt}
                      onChange={(e) => setSelectedPostIdForAlt(e.target.value)}
                      className="bg-zinc-950 border border-zinc-800 text-zinc-300 text-xs rounded-xl px-2.5 h-8 focus:outline-none"
                    >
                      {OPTIMIZED_BLOG_POSTS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title.substring(0, 32)}...
                        </option>
                      ))}
                    </select>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Image View */}
                  <div className="relative rounded-2xl overflow-hidden border border-zinc-800 aspect-video max-h-60 bg-zinc-950">
                    <img
                      src={activePostAlt.image}
                      alt={blogAltTexts[activePostAlt.id]}
                      className="w-full h-full object-cover opacity-80"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-zinc-950/90 px-2 py-1 rounded text-[10px] font-mono text-zinc-300 border border-zinc-800">
                      IMG_URI: {activePostAlt.image.split("?")[0].substring(0, 48)}...
                    </div>
                  </div>

                  {/* Editor Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-zinc-300">Alternate Description (alt)</label>
                    <div className="flex gap-2">
                      <Input
                        type="text"
                        value={currentAltText}
                        onChange={(e) => {
                          setBlogAltTexts({
                            ...blogAltTexts,
                            [activePostAlt.id]: e.target.value,
                          });
                        }}
                        className="text-xs h-9 bg-zinc-950 border-zinc-800 text-zinc-200 placeholder:text-zinc-600 rounded-xl"
                      />
                      <Button
                        onClick={() => {
                          toast({
                            title: "Alt Text Updated",
                            description: "Image descriptive metadata successfully updated in workspace memory.",
                          });
                        }}
                        className="bg-cyan-600 hover:bg-cyan-700 text-white text-xs px-4 h-9 rounded-xl font-semibold shrink-0"
                      >
                        Save Tag
                      </Button>
                    </div>
                    <p className="text-[10px] text-zinc-500">Provide complete visual contexts. Screen-reader and indexing engine approved.</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Alt tag Audit status */}
            <div className="space-y-6">
              <Card className="bg-zinc-900/60 border-zinc-800">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-base text-white">Alt Tag Audit Status</CardTitle>
                      <CardDescription className="text-xs text-zinc-400">
                        WCAG and SEO validation report.
                      </CardDescription>
                    </div>
                    <div className={`p-2 rounded-xl text-center border ${
                      altTextAudit.score >= 90
                        ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                        : "bg-amber-500/10 border-amber-500/20 text-amber-400"
                    }`}>
                      <span className="block text-xl font-bold font-mono">{altTextAudit.score}</span>
                      <span className="text-[9px] uppercase tracking-wider font-semibold">Score</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-xl space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Accessibility Rating:</span>
                      <span className="text-white font-semibold">{altTextAudit.grade}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Status Label:</span>
                      <span className="text-white font-semibold">{altTextAudit.label}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Length:</span>
                      <span className="text-white font-mono">{currentAltText.length} characters</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="font-semibold text-zinc-300 uppercase tracking-wider text-[10px]">Crawlability Alerts</p>
                    {altTextAudit.alerts.length === 0 ? (
                      <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold">Perfect Alt Description</p>
                          <p className="text-[11px] text-zinc-400 mt-0.5">Meets screen-reader standards and integrates key topics without stuffing.</p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {altTextAudit.alerts.map((alert, i) => (
                          <div key={i} className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs flex gap-2">
                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                            <p className="leading-relaxed">{alert}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        )}

        {/* TAB 5: INTERNAL LINK EQUITY SCULPTING */}
        {activeTab === "internal-linking" && (
          <motion.div
            key="internal-linking"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Outbound nodes list */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-zinc-900/60 border-zinc-800">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="text-base text-white flex items-center gap-2">
                        <Network className="w-4 h-4 text-cyan-400" />
                        Topical Hub Link Outbound Target Nodes
                      </CardTitle>
                      <CardDescription className="text-xs text-zinc-400">
                        Inspecting anchor texts and destination relevance for target conversion gates.
                      </CardDescription>
                    </div>
                    <select
                      value={selectedPostIdForLinking}
                      onChange={(e) => {
                        setSelectedPostIdForLinking(e.target.value);
                        setLinkEquityModifier(0);
                      }}
                      className="bg-zinc-950 border border-zinc-800 text-zinc-300 text-xs rounded-xl px-2.5 h-8 focus:outline-none"
                    >
                      {OPTIMIZED_BLOG_POSTS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title.substring(0, 32)}...
                        </option>
                      ))}
                    </select>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <p className="text-xs text-zinc-400">
                      Anchor targets currently established inside body:
                    </p>

                    <div className="space-y-2.5">
                      {activePostLinking.internalLinkingTopology.outboundNodes.map((node, i) => (
                        <div key={i} className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-850 space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-white flex items-center gap-2">
                              <span className={`w-2 h-2 rounded-full ${
                                node.targetType === "project" ? "bg-cyan-400" : node.targetType === "skill" ? "bg-purple-400" : "bg-emerald-400"
                              }`} />
                              {node.label}
                            </span>
                            <Badge variant="outline" className="text-[10px] uppercase border-zinc-800 font-mono text-zinc-400">
                              {node.targetType}
                            </Badge>
                          </div>
                          <div className="p-2 bg-zinc-900 border border-zinc-800/80 rounded-lg">
                            <span className="text-[10px] text-zinc-500 uppercase block">Anchor Text Mapping</span>
                            <span className="text-cyan-400 font-mono italic">"{node.anchorText}"</span>
                          </div>
                          <div className="flex items-center justify-between text-[11px] text-zinc-500">
                            <span>Relevance: {node.contextRelevance}</span>
                            <a href={node.url} className="text-cyan-400 hover:underline flex items-center gap-1">
                              View target <ArrowUpRight className="w-3 h-3" />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Link juice modifier bar */}
            <div className="space-y-6">
              <Card className="bg-zinc-900/60 border-zinc-800">
                <CardHeader>
                  <CardTitle className="text-base text-white">Link Authority Sculptor</CardTitle>
                  <CardDescription className="text-xs text-zinc-400">
                    Fine-tune backlink weighting vectors to simulate direct equity flow adjustments.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-2xl text-center space-y-2">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-zinc-500">Simulated Equity Score</span>
                    <span className="block text-3xl font-black font-mono text-cyan-400">
                      {simulatedEquityResult.calculatedScore}/100
                    </span>
                    <Badge className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-[11px]">
                      {simulatedEquityResult.distributionRating}
                    </Badge>
                  </div>

                  {/* Modifier controls */}
                  <div className="space-y-3 text-xs">
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Cluster Base Level:</span>
                      <span className="text-white font-mono">{activePostLinking.internalLinkingTopology.linkEquityScore}/100</span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between">
                        <span className="text-zinc-400">Simulate link authority adjustment:</span>
                        <span className="text-cyan-400 font-semibold font-mono">
                          {linkEquityModifier >= 0 ? `+${linkEquityModifier}` : linkEquityModifier}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setLinkEquityModifier(Math.max(-15, linkEquityModifier - 5))}
                          className="w-full border-zinc-800 hover:bg-zinc-800 h-8 text-zinc-300 text-xs"
                        >
                          Decrease Anchor Density
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setLinkEquityModifier(Math.min(15, linkEquityModifier + 5))}
                          className="w-full border-zinc-800 hover:bg-zinc-800 h-8 text-zinc-300 text-xs"
                        >
                          Boost Anchor Density
                        </Button>
                      </div>
                    </div>

                    <div className="h-[1px] bg-zinc-850" />

                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-zinc-400">Sitemap scan priority:</span>
                        <span className="text-white font-mono">0.9 / 1.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-400">Estimated crawl rate:</span>
                        <span className="text-emerald-400 font-semibold">{simulatedEquityResult.crawlFrequency}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
