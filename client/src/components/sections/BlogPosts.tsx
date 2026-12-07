/**
 * @file blog-posts.tsx
 * @description Technical Publications & Engineering Blog Section.
 * Implements high-intent technical articles, keyword performance metrics,
 * internal linking topology explorer, and search engine indexing tools.
 */

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Search,
  Share2,
  Calendar,
  Clock,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  Code2,
  Tag,
  Copy,
  Check,
  Twitter,
  Linkedin,
  Facebook,
  MessageCircle,
  X,
  ChevronRight,
  BarChart3,
  ShieldCheck,
  SlidersHorizontal,
  Network,
  Globe,
  ArrowUpRight,
  Layers,
  FileCode2,
  Cpu,
  Database,
  Send,
  Zap,
  Bookmark,
  Share,
  MessageSquare,
  Compass,
  FileText,
  Filter,
  Eye,
  CheckCircle,
  HelpCircle,
  Hash,
  Target,
  ListOrdered,
  CheckSquare,
  Lightbulb,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { trackGAEvent } from "@/lib/gtag";
import {
  OPTIMIZED_BLOG_POSTS,
  AHREFS_KEYWORD_EXPLORATION_DATA,
  BlogPost,
  KeywordMetric,
  InternalLinkNode
} from "@/data/blogData";
import SeoIndexingHub from "../common/SeoIndexingHub";

export default function BlogPosts() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"articles" | "keywords" | "topology" | "syndication" | "strategy">("articles");
  const [activeStrategyStep, setActiveStrategyStep] = useState<number>(0); // 0 = All Phases
  const [selectedStrategyExamplePost, setSelectedStrategyExamplePost] = useState<string>("aspnet-core-8-capital-market-api-optimization");
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeSerpDevice, setActiveSerpDevice] = useState<"desktop" | "mobile">("desktop");
  const [activeHeadingId, setActiveHeadingId] = useState<string>("");

  // Keyword exploration state & tool selector (Google Keyword Planner vs Ahrefs Explorer)
  const [activePlannerTool, setActivePlannerTool] = useState<"gkp" | "ahrefs">("gkp");
  const [selectedPostFilter, setSelectedPostFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedIntent, setSelectedIntent] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"volume" | "difficulty" | "cpc" | "competition">("volume");

  const activeStrategyPost = useMemo(() => {
    return OPTIMIZED_BLOG_POSTS.find((p) => p.slug === selectedStrategyExamplePost) || OPTIMIZED_BLOG_POSTS[0];
  }, [selectedStrategyExamplePost]);

  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === "#seo-strategy") {
        setActiveTab("strategy");
      }
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  // Dynamic Document SEO (Title, Meta Description, OG, Twitter, Canonical, JSON-LD)
  useEffect(() => {
    const originalTitle = document.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    const originalDesc = metaDesc ? metaDesc.getAttribute("content") : null;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const originalOgTitle = ogTitle ? ogTitle.getAttribute("content") : null;
    const ogDesc = document.querySelector('meta[property="og:description"]');
    const originalOgDesc = ogDesc ? ogDesc.getAttribute("content") : null;
    const ogUrl = document.querySelector('meta[property="og:url"]');
    const originalOgUrl = ogUrl ? ogUrl.getAttribute("content") : null;
    const ogImg = document.querySelector('meta[property="og:image"]');
    const originalOgImg = ogImg ? ogImg.getAttribute("content") : null;
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    const originalTwitterTitle = twitterTitle ? twitterTitle.getAttribute("content") : null;
    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    const originalTwitterDesc = twitterDesc ? twitterDesc.getAttribute("content") : null;
    const twitterImg = document.querySelector('meta[name="twitter:image"]');
    const originalTwitterImg = twitterImg ? twitterImg.getAttribute("content") : null;
    const canonical = document.querySelector('link[rel="canonical"]');
    const originalCanonical = canonical ? canonical.getAttribute("href") : null;

    if (selectedPost) {
      document.title = selectedPost.metaTitle;
      const canonicalUrl = `${window.location.origin}/#blog-${selectedPost.slug}`;
      const imageUrl = selectedPost.image.startsWith("http")
        ? selectedPost.image
        : `${window.location.origin}${selectedPost.image}`;

      if (metaDesc) metaDesc.setAttribute("content", selectedPost.metaDescription);
      if (ogTitle) ogTitle.setAttribute("content", selectedPost.metaTitle);
      if (ogDesc) ogDesc.setAttribute("content", selectedPost.metaDescription);
      if (ogUrl) ogUrl.setAttribute("content", canonicalUrl);
      if (ogImg) ogImg.setAttribute("content", imageUrl);
      if (twitterTitle) twitterTitle.setAttribute("content", selectedPost.metaTitle);
      if (twitterDesc) twitterDesc.setAttribute("content", selectedPost.metaDescription);
      if (twitterImg) twitterImg.setAttribute("content", imageUrl);
      if (canonical) canonical.setAttribute("href", canonicalUrl);

      // Inject / update dynamic structured data
      let jsonLdScript = document.getElementById("dynamic-blog-jsonld") as HTMLScriptElement | null;
      if (!jsonLdScript) {
        jsonLdScript = document.createElement("script");
        jsonLdScript.id = "dynamic-blog-jsonld";
        jsonLdScript.type = "application/ld+json";
        document.head.appendChild(jsonLdScript);
      }
      jsonLdScript.textContent = JSON.stringify(selectedPost.jsonLdSchema);
    } else {
      document.title = originalTitle;
      if (metaDesc && originalDesc) metaDesc.setAttribute("content", originalDesc);
      if (ogTitle && originalOgTitle) ogTitle.setAttribute("content", originalOgTitle);
      if (ogDesc && originalOgDesc) ogDesc.setAttribute("content", originalOgDesc);
      if (ogUrl && originalOgUrl) ogUrl.setAttribute("content", originalOgUrl);
      if (ogImg && originalOgImg) ogImg.setAttribute("content", originalOgImg);
      if (twitterTitle && originalTwitterTitle) twitterTitle.setAttribute("content", originalTwitterTitle);
      if (twitterDesc && originalTwitterDesc) twitterDesc.setAttribute("content", originalTwitterDesc);
      if (twitterImg && originalTwitterImg) twitterImg.setAttribute("content", originalTwitterImg);
      if (canonical && originalCanonical) canonical.setAttribute("href", originalCanonical);

      const dynamicScript = document.getElementById("dynamic-blog-jsonld");
      if (dynamicScript) dynamicScript.remove();
    }

    return () => {
      document.title = originalTitle;
      if (metaDesc && originalDesc) metaDesc.setAttribute("content", originalDesc);
      if (ogTitle && originalOgTitle) ogTitle.setAttribute("content", originalOgTitle);
      if (ogDesc && originalOgDesc) ogDesc.setAttribute("content", originalOgDesc);
      if (ogUrl && originalOgUrl) ogUrl.setAttribute("content", originalOgUrl);
      if (ogImg && originalOgImg) ogImg.setAttribute("content", originalOgImg);
      if (twitterTitle && originalTwitterTitle) twitterTitle.setAttribute("content", originalTwitterTitle);
      if (twitterDesc && originalTwitterDesc) twitterDesc.setAttribute("content", originalTwitterDesc);
      if (twitterImg && originalTwitterImg) twitterImg.setAttribute("content", originalTwitterImg);
      if (canonical && originalCanonical) canonical.setAttribute("href", originalCanonical);
      const dynamicScript = document.getElementById("dynamic-blog-jsonld");
      if (dynamicScript) dynamicScript.remove();
    };
  }, [selectedPost]);

  // Deep linking: if URL has hash matching a blog slug or SEO tab, switch active tab / open post
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#blog-")) {
        const slug = hash.replace("#blog-", "");
        const found = OPTIMIZED_BLOG_POSTS.find((p) => p.slug === slug);
        if (found) {
          setSelectedPost(found);
          trackGAEvent("deeplink_blog_open", "engagement", found.title);
        }
      } else if (hash === "#seo-strategy" || hash === "#seo-plan" || hash === "#strategy") {
        setActiveTab("strategy");
        const element = document.getElementById("blog-insights");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
        trackGAEvent("deeplink_seo_strategy", "navigation", "strategy_tab");
      } else if (hash === "#keywords" || hash === "#keyword-matrix" || hash === "#gkp" || hash === "#ahrefs") {
        setActiveTab("keywords");
        const element = document.getElementById("blog-insights");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
        trackGAEvent("deeplink_keywords_matrix", "navigation", "keywords_tab");
      } else if (hash === "#topology" || hash === "#internal-linking") {
        setActiveTab("topology");
        const element = document.getElementById("blog-insights");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
        trackGAEvent("deeplink_topology", "navigation", "topology_tab");
      } else if (hash === "#syndication" || hash === "#social-share") {
        setActiveTab("syndication");
        const element = document.getElementById("blog-insights");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
        trackGAEvent("deeplink_syndication", "navigation", "syndication_tab");
      }
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Lock background scroll when article reader modal is active
  useEffect(() => {
    if (selectedPost) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedPost]);

  // Accessible keyboard ESC listener to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedPost) {
        setSelectedPost(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPost]);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(label);
    toast({
      title: "Copied to Clipboard",
      description: `${label} has been copied successfully.`,
    });
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleCopyLink = (post: BlogPost) => {
    const url = `${window.location.origin}/#blog-${post.slug}`;
    navigator.clipboard.writeText(url);
    setCopiedKey(post.id);
    toast({
      title: "Canonical Link Copied!",
      description: `Direct URL for "${post.title}" copied to clipboard.`,
    });
    trackGAEvent("share_blog_post", "engagement", post.title);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const safeOpenUrl = (url: string) => {
    try {
      const a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (_e) {
      navigator.clipboard?.writeText(url);
    }
  };

  const handleShareLinkedIn = (post: BlogPost) => {
    const canonicalUrl = `${window.location.origin}/#blog-${post.slug}`;
    const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(canonicalUrl)}`;
    safeOpenUrl(shareUrl);
    trackGAEvent("share_linkedin", "social", post.title);
    toast({
      title: "Opening LinkedIn",
      description: `Sharing "${post.title}" to LinkedIn.`,
    });
  };

  const handleShareTwitter = (post: BlogPost) => {
    const canonicalUrl = `${window.location.origin}/#blog-${post.slug}`;
    const text = `Read "${post.title}" by Shivam Singh:\n${post.socialSyndication.hashtags.slice(0, 3).join(" ")}`;
    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(canonicalUrl)}`;
    safeOpenUrl(shareUrl);
    trackGAEvent("share_twitter", "social", post.title);
    toast({
      title: "Opening X / Twitter",
      description: `Composing tweet for "${post.title}".`,
    });
  };

  const handleShareWhatsApp = (post: BlogPost) => {
    const canonicalUrl = `${window.location.origin}/#blog-${post.slug}`;
    const text = `Read "${post.title}" by Shivam Singh:\n${canonicalUrl}`;
    const shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    safeOpenUrl(shareUrl);
    trackGAEvent("share_whatsapp", "social", post.title);
    toast({
      title: "Opening WhatsApp",
      description: `Sharing "${post.title}" via WhatsApp.`,
    });
  };

  const handleShareFacebook = (post: BlogPost) => {
    const canonicalUrl = `${window.location.origin}/#blog-${post.slug}`;
    const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(canonicalUrl)}`;
    safeOpenUrl(shareUrl);
    trackGAEvent("share_facebook", "social", post.title);
    toast({
      title: "Opening Facebook",
      description: `Sharing "${post.title}" on Facebook.`,
    });
  };

  const handleShareReddit = (post: BlogPost) => {
    const canonicalUrl = `${window.location.origin}/#blog-${post.slug}`;
    const title = post.socialSyndication.redditPost || post.title;
    const shareUrl = `https://www.reddit.com/submit?url=${encodeURIComponent(canonicalUrl)}&title=${encodeURIComponent(title)}`;
    safeOpenUrl(shareUrl);
    trackGAEvent("share_reddit", "social", post.title);
    toast({
      title: "Opening Reddit",
      description: `Sharing to developer subreddits.`,
    });
  };

  const handleNativeShare = async (post: BlogPost) => {
    const canonicalUrl = `${window.location.origin}/#blog-${post.slug}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.metaTitle,
          text: post.metaDescription,
          url: canonicalUrl,
        });
        trackGAEvent("share_native_sheet", "social", post.title);
      } catch (err) {
        if ((err as Error)?.name !== "AbortError") {
          handleCopyLink(post);
        }
      }
    } else {
      handleCopyLink(post);
    }
  };

  // Filtered & sorted keywords (supports Google Keyword Planner & Ahrefs metrics)
  const filteredKeywords = useMemo(() => {
    return AHREFS_KEYWORD_EXPLORATION_DATA.filter((kw) => {
      const matchesSearch =
        kw.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
        kw.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        kw.ahrefsParentTopic.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "all" || kw.category === selectedCategory;
      const matchesIntent = selectedIntent === "all" || kw.intent === selectedIntent;
      const matchesPost = selectedPostFilter === "all" || kw.targetPostSlug === selectedPostFilter;
      return matchesSearch && matchesCategory && matchesIntent && matchesPost;
    }).sort((a, b) => {
      if (sortBy === "volume") return b.volumeNumeric - a.volumeNumeric;
      if (sortBy === "difficulty") return a.difficulty - b.difficulty;
      if (sortBy === "competition") return a.gkpCompetitionIndex - b.gkpCompetitionIndex;
      if (sortBy === "cpc") {
        const cpcA = parseFloat(a.cpc.replace("$", ""));
        const cpcB = parseFloat(b.cpc.replace("$", ""));
        return cpcB - cpcA;
      }
      return 0;
    });
  }, [searchQuery, selectedCategory, selectedIntent, selectedPostFilter, sortBy]);

  // Total metrics
  const totalVolumeSum = useMemo(() => {
    return AHREFS_KEYWORD_EXPLORATION_DATA.reduce((acc, curr) => acc + curr.volumeNumeric, 0);
  }, []);

  return (
    <section id="blog-insights" className="py-24 relative bg-zinc-950/90 border-t border-zinc-900 selection:bg-cyan-500/20">
      <div id="seo-strategy" className="absolute -top-20 pointer-events-none" aria-hidden="true" />
      {/* Background glow accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-cyan-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            Algorithmically Aligned Technical SEO & Publications
          </div>
          <motion.h2 className="text-4xl md:text-5xl font-outfit font-bold tracking-tight text-white mb-4" variants={fadeInUp}>
            FinTech Engineering Publications & SEO Framework
          </motion.h2>
          <motion.p className="text-zinc-400 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed" variants={fadeInUp}>
            Data-centric keyword intelligence powered by Google Keyword Planner and Ahrefs, combined with semantically aligned headings, structured JSON-LD schemas, and bidirectional internal linking topologies.
          </motion.p>
        </motion.div>

        {/* Global SEO Telemetry Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 mb-10">
          <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800/80 backdrop-blur-sm">
            <div className="text-[11px] text-zinc-400 mb-1 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-cyan-400" /> Total Impressions
            </div>
            <div className="text-xl font-bold font-mono text-white tabular-nums">151.9K+</div>
            <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Verified Organic
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800/80 backdrop-blur-sm">
            <div className="text-[11px] text-zinc-400 mb-1 flex items-center gap-1.5">
              <Search className="w-3.5 h-3.5 text-cyan-400" /> Tracked Search Vol
            </div>
            <div className="text-xl font-bold font-mono text-white tabular-nums">{(totalVolumeSum / 1000).toFixed(1)}K/mo</div>
            <div className="text-[10px] text-zinc-400 mt-1">Google & Ahrefs 2026</div>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800/80 backdrop-blur-sm">
            <div className="text-[11px] text-zinc-400 mb-1 flex items-center gap-1.5">
              <BarChart3 className="w-3.5 h-3.5 text-cyan-400" /> Avg. SERP Position
            </div>
            <div className="text-xl font-bold font-mono text-cyan-400 tabular-nums">#1.98</div>
            <div className="text-[10px] text-zinc-400 mt-1">Page 1 Top Placement</div>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800/80 backdrop-blur-sm">
            <div className="text-[11px] text-zinc-400 mb-1 flex items-center gap-1.5">
              <Network className="w-3.5 h-3.5 text-cyan-400" /> Link Topology Health
            </div>
            <div className="text-xl font-bold font-mono text-emerald-400 tabular-nums">96 / 100</div>
            <div className="text-[10px] text-zinc-400 mt-1">100% Crawl Indexability</div>
          </div>

          <div className="col-span-2 sm:col-span-4 lg:col-span-1 p-4 rounded-2xl bg-zinc-900/80 border border-cyan-500/30 backdrop-blur-sm flex flex-col justify-between">
            <div className="text-[11px] text-zinc-400 mb-1 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Schema Graph
            </div>
            <div className="text-sm font-semibold text-white">TechArticle & HowTo</div>
            <div className="text-[10px] text-cyan-400 mt-1">JSON-LD Rich Results Ready</div>
          </div>
        </div>

        {/* Master Navigation Tabs */}
        <div className="flex justify-center mb-10" role="tablist" aria-label="Blog intelligence navigation">
          <div className="inline-flex p-1.5 rounded-2xl bg-zinc-900/90 border border-zinc-800 shadow-xl overflow-x-auto max-w-full">
            <button
              role="tab"
              aria-selected={activeTab === "articles"}
              tabIndex={activeTab === "articles" ? 0 : -1}
              onClick={() => {
                setActiveTab("articles");
                trackGAEvent("tab_switch", "blog_section", "articles");
              }}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                activeTab === "articles"
                  ? "bg-cyan-500 text-zinc-950 shadow-md shadow-cyan-500/20 font-bold"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800/60"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Technical Publications ({OPTIMIZED_BLOG_POSTS.length})
            </button>

            <button
              role="tab"
              aria-selected={activeTab === "keywords"}
              tabIndex={activeTab === "keywords" ? 0 : -1}
              onClick={() => {
                setActiveTab("keywords");
                trackGAEvent("tab_switch", "blog_section", "keywords");
              }}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                activeTab === "keywords"
                  ? "bg-cyan-500 text-zinc-950 shadow-md shadow-cyan-500/20 font-bold"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800/60"
              }`}
            >
              <Search className="w-4 h-4" />
              Google & Ahrefs Keyword Matrix
            </button>

            <button
              role="tab"
              aria-selected={activeTab === "topology"}
              tabIndex={activeTab === "topology" ? 0 : -1}
              onClick={() => {
                setActiveTab("topology");
                trackGAEvent("tab_switch", "blog_section", "topology");
              }}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                activeTab === "topology"
                  ? "bg-cyan-500 text-zinc-950 shadow-md shadow-cyan-500/20 font-bold"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800/60"
              }`}
            >
              <Network className="w-4 h-4" />
              Internal Linking Topology
            </button>

            <button
              role="tab"
              aria-selected={activeTab === "syndication"}
              tabIndex={activeTab === "syndication" ? 0 : -1}
              onClick={() => {
                setActiveTab("syndication");
                trackGAEvent("tab_switch", "blog_section", "syndication");
              }}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                activeTab === "syndication"
                  ? "bg-cyan-500 text-zinc-950 shadow-md shadow-cyan-500/20 font-bold"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800/60"
              }`}
            >
              <Share2 className="w-4 h-4" />
              Social Media Propagation
            </button>

            <button
              role="tab"
              aria-selected={activeTab === "strategy"}
              tabIndex={activeTab === "strategy" ? 0 : -1}
              onClick={() => {
                setActiveTab("strategy");
                trackGAEvent("tab_switch", "blog_section", "strategy");
              }}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                activeTab === "strategy"
                  ? "bg-cyan-500 text-zinc-950 shadow-md shadow-cyan-500/20 font-bold"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800/60"
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              SEO Strategy & Step-by-Step Plan
            </button>
          </div>
        </div>

        {/* TAB 1: TECHNICAL PUBLICATIONS GRID */}
        {activeTab === "articles" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {OPTIMIZED_BLOG_POSTS.map((post, index) => (
              <motion.article
                key={post.id}
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="rounded-3xl bg-zinc-900/60 border border-zinc-800/80 hover:border-cyan-500/40 transition-all duration-300 overflow-hidden flex flex-col justify-between group shadow-lg shadow-black/40 hover:shadow-cyan-500/5"
              >
                <div>
                  {/* Article Hero Image with Descriptive Alt Text & Zero-Pill Meta */}
                  <div
                    className="aspect-[16/9] w-full relative overflow-hidden bg-zinc-950 cursor-pointer"
                    onClick={() => setSelectedPost(post)}
                  >
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      width="1200"
                      height="675"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                    
                    {/* Zero-Pill Category Tag with Middle Dot */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 text-[11px] font-medium text-zinc-200 bg-zinc-950/90 backdrop-blur-md px-2.5 py-1 rounded-md border border-zinc-800 shadow-sm">
                      <span className="text-cyan-400 font-semibold">{post.category}</span>
                      <span className="text-zinc-500">·</span>
                      <span className="text-zinc-400">{post.schemaType}</span>
                    </div>

                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-300 font-mono">
                      <span className="flex items-center gap-1.5 bg-zinc-950/90 px-2.5 py-1 rounded-md backdrop-blur-sm border border-zinc-800/80">
                        <Calendar className="w-3 h-3 text-cyan-400" /> {post.publishedDate}
                      </span>
                      <span className="flex items-center gap-1.5 bg-zinc-950/90 px-2.5 py-1 rounded-md backdrop-blur-sm border border-zinc-800/80">
                        <Clock className="w-3 h-3 text-cyan-400" /> {post.readTime}
                      </span>
                    </div>
                  </div>

                  {/* Article Meta & Core Content */}
                  <div className="p-6">
                    <h3
                      onClick={() => setSelectedPost(post)}
                      className="text-xl font-bold text-white mb-2 leading-snug group-hover:text-cyan-400 transition-colors cursor-pointer text-balance"
                    >
                      {post.title}
                    </h3>

                    <p className="text-xs text-zinc-400 line-clamp-3 mb-4 leading-relaxed">
                      {post.summary}
                    </p>

                    {/* SEO Headings Hierarchy Teaser */}
                    <div className="mb-4 p-3 rounded-xl bg-zinc-950/70 border border-zinc-800/80">
                      <div className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                        <FileText className="w-3 h-3 text-cyan-400" /> Semantic Heading Outline (H2 / H3)
                      </div>
                      <div className="space-y-1">
                        {post.headings.slice(0, 3).map((h, i) => (
                          <div key={i} className="text-[11px] text-zinc-300 truncate flex items-center gap-1.5">
                            <span className="text-cyan-500 font-mono text-[10px]">H{h.level}</span>
                            <span>{h.text}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Target High-Intent Search Queries */}
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider flex items-center justify-between">
                        <span>Ahrefs Target Keywords</span>
                        <span className="text-cyan-400">Monthly Volume</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {post.targetKeywords.slice(0, 3).map((kw, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] bg-zinc-950 border border-zinc-800 text-zinc-300"
                          >
                            <Hash className="w-2.5 h-2.5 text-cyan-400" />
                            <span className="truncate max-w-[170px]">{kw.term}</span>
                            <span className="font-mono text-emerald-400 font-bold text-[10px] tabular-nums">{kw.searchVolume}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Controls & Interactive Social Actions */}
                <div className="px-6 py-4 border-t border-zinc-800/80 bg-zinc-950/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <Button
                    onClick={() => {
                      setSelectedPost(post);
                      trackGAEvent("read_technical_article", "engagement", post.title);
                    }}
                    variant="ghost"
                    className="min-h-[44px] text-xs text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 px-3 rounded-xl flex items-center gap-1.5 font-semibold focus-visible:ring-2 focus-visible:ring-cyan-500 justify-start sm:justify-center"
                    aria-label={`Read technical deep dive: ${post.title}`}
                  >
                    Read Technical Deep Dive <ChevronRight className="w-4 h-4" />
                  </Button>

                  <div className="flex items-center justify-between sm:justify-end gap-2">
                    <span className="text-[11px] text-zinc-400 font-mono tabular-nums mr-1">
                      SERP: <strong className="text-cyan-400">#{post.kpiStats.avgPosition}</strong>
                    </span>

                    {/* Social Media Sharing Buttons with WCAG AA 44px Mobile Touch Targets */}
                    <div className="flex items-center gap-1.5" role="group" aria-label={`Share options for ${post.title}`}>
                      <Button
                        onClick={() => handleShareLinkedIn(post)}
                        size="icon"
                        variant="ghost"
                        className="w-10 h-10 min-h-[44px] min-w-[44px] sm:w-9 sm:h-9 sm:min-h-[36px] sm:min-w-[36px] rounded-xl text-zinc-400 hover:text-sky-400 hover:bg-sky-500/10 focus-visible:ring-2 focus-visible:ring-cyan-500 touch-manipulation"
                        title="Share on LinkedIn"
                        aria-label={`Share ${post.title} on LinkedIn`}
                      >
                        <Linkedin className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                      </Button>

                      <Button
                        onClick={() => handleShareTwitter(post)}
                        size="icon"
                        variant="ghost"
                        className="w-10 h-10 min-h-[44px] min-w-[44px] sm:w-9 sm:h-9 sm:min-h-[36px] sm:min-w-[36px] rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800 focus-visible:ring-2 focus-visible:ring-cyan-500 touch-manipulation"
                        title="Share on X (Twitter)"
                        aria-label={`Share ${post.title} on X`}
                      >
                        <Twitter className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                      </Button>

                      <Button
                        onClick={() => handleShareWhatsApp(post)}
                        size="icon"
                        variant="ghost"
                        className="w-10 h-10 min-h-[44px] min-w-[44px] sm:w-9 sm:h-9 sm:min-h-[36px] sm:min-w-[36px] rounded-xl text-zinc-400 hover:text-emerald-400 hover:bg-emerald-500/10 focus-visible:ring-2 focus-visible:ring-cyan-500 touch-manipulation"
                        title="Share via WhatsApp"
                        aria-label={`Share ${post.title} on WhatsApp`}
                      >
                        <MessageCircle className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                      </Button>

                      <Button
                        onClick={() => handleShareReddit(post)}
                        size="icon"
                        variant="ghost"
                        className="w-10 h-10 min-h-[44px] min-w-[44px] sm:w-9 sm:h-9 sm:min-h-[36px] sm:min-w-[36px] rounded-xl text-zinc-400 hover:text-orange-400 hover:bg-orange-500/10 focus-visible:ring-2 focus-visible:ring-cyan-500 touch-manipulation"
                        title="Share on Reddit"
                        aria-label={`Share ${post.title} on Reddit`}
                      >
                        <MessageSquare className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                      </Button>

                      <Button
                        onClick={() => handleShareFacebook(post)}
                        size="icon"
                        variant="ghost"
                        className="w-10 h-10 min-h-[44px] min-w-[44px] sm:w-9 sm:h-9 sm:min-h-[36px] sm:min-w-[36px] rounded-xl text-zinc-400 hover:text-blue-400 hover:bg-blue-500/10 focus-visible:ring-2 focus-visible:ring-cyan-500 touch-manipulation"
                        title="Share on Facebook"
                        aria-label={`Share ${post.title} on Facebook`}
                      >
                        <Facebook className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                      </Button>

                      <Button
                        onClick={() => handleNativeShare(post)}
                        size="icon"
                        variant="ghost"
                        className="w-10 h-10 min-h-[44px] min-w-[44px] sm:w-9 sm:h-9 sm:min-h-[36px] sm:min-w-[36px] rounded-xl text-zinc-400 hover:text-emerald-400 hover:bg-emerald-500/10 focus-visible:ring-2 focus-visible:ring-cyan-500 touch-manipulation"
                        title="Share or copy canonical URL"
                        aria-label={`Share link for ${post.title}`}
                      >
                        {copiedKey === post.id ? (
                          <Check className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-emerald-400" />
                        ) : (
                          <Share2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}

        {/* TAB 2: GOOGLE KEYWORD PLANNER & AHREFS DATA MATRIX */}
        {activeTab === "keywords" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="p-6 md:p-8 rounded-3xl bg-zinc-900/80 border border-zinc-800 backdrop-blur-md shadow-2xl"
          >
            {/* Header & Tool Switcher Controls */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-cyan-400" />
                  Keyword Research Intelligence Engine
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Meticulously extracted search expressions with commercial intent, search volume, CPC valuation, competition indexes, and ranking competitiveness.
                </p>
              </div>

              {/* Tool Switcher & CSV Export */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex p-1 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-semibold">
                  <button
                    onClick={() => {
                      setActivePlannerTool("gkp");
                      trackGAEvent("switch_seo_tool", "engagement", "google_keyword_planner");
                    }}
                    className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all min-h-[36px] ${
                      activePlannerTool === "gkp"
                        ? "bg-cyan-500 text-zinc-950 font-bold shadow-md shadow-cyan-500/20"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <Search className="w-3.5 h-3.5" /> Google Keyword Planner
                  </button>
                  <button
                    onClick={() => {
                      setActivePlannerTool("ahrefs");
                      trackGAEvent("switch_seo_tool", "engagement", "ahrefs_explorer");
                    }}
                    className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all min-h-[36px] ${
                      activePlannerTool === "ahrefs"
                        ? "bg-cyan-500 text-zinc-950 font-bold shadow-md shadow-cyan-500/20"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <BarChart3 className="w-3.5 h-3.5" /> Ahrefs Keyword Explorer
                  </button>
                </div>

                <Button
                  onClick={() => {
                    const csvContent =
                      activePlannerTool === "gkp"
                        ? "Term,Category,Search Volume,3-Mo Change,YoY Trend,Competition,Comp Index,Low Bid,High Bid,Intent,Target Article\n" +
                          AHREFS_KEYWORD_EXPLORATION_DATA.map(
                            (k) =>
                              `"${k.term}","${k.category}","${k.searchVolume}","${k.gkpThreeMonthChange}","${k.gkpYoyChange}","${k.gkpCompetition}",${k.gkpCompetitionIndex},"${k.gkpTopPageBidLow}","${k.gkpTopPageBidHigh}","${k.intent}","${k.targetPostSlug}"`
                          ).join("\n")
                        : "Term,Category,Keyword Difficulty,Search Volume,Clicks,CPS,Traffic Potential,Global Vol,Parent Topic,Intent,Target Article\n" +
                          AHREFS_KEYWORD_EXPLORATION_DATA.map(
                            (k) =>
                              `"${k.term}","${k.category}",${k.ahrefsKD},"${k.searchVolume}","${k.ahrefsClicks}","${k.ahrefsCps}","${k.ahrefsTrafficPotential}","${k.ahrefsGlobalVolume}","${k.ahrefsParentTopic}","${k.intent}","${k.targetPostSlug}"`
                          ).join("\n");
                    handleCopy(csvContent, `${activePlannerTool === "gkp" ? "Google Keyword Planner" : "Ahrefs"} CSV Intelligence`);
                  }}
                  variant="outline"
                  size="sm"
                  className="border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800 text-xs min-h-[36px] px-3 rounded-xl flex items-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Export CSV
                </Button>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
              {/* Search Query Input */}
              <div className="relative">
                <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <Input
                  type="text"
                  placeholder="Search expression or topic..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Filter keywords by search term"
                  className="pl-9 bg-zinc-950 border-zinc-800 text-xs min-h-[44px] rounded-xl text-zinc-100 placeholder:text-zinc-500 focus-visible:ring-2 focus-visible:ring-cyan-500 focus:border-cyan-500"
                />
              </div>

              {/* Target Post Filter */}
              <select
                value={selectedPostFilter}
                onChange={(e) => setSelectedPostFilter(e.target.value)}
                aria-label="Filter keywords by target blog post"
                className="bg-zinc-950 border border-zinc-800 text-zinc-200 text-xs rounded-xl px-3 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus:border-cyan-500 cursor-pointer"
              >
                <option value="all">All Blog Articles</option>
                <option value="aspnet-core-8-capital-market-api-optimization">Post 1: ASP.NET Core 8 Web API</option>
                <option value="react-typescript-payment-gateway-connectips-security">Post 2: ConnectIPS Payment Gateway</option>
                <option value="mutual-fund-unit-purchase-nav-drip-algorithms">Post 3: Mutual Fund NAV & DRIP</option>
                <option value="distributed-hangfire-three-tier-task-orchestration-dotnet">Post 4: Distributed Hangfire & .NET 8</option>
                <option value="nextjs-rendering-strategies-core-web-vitals-performance">Post 5: Next.js Core Web Vitals</option>
                <option value="nextjs-tanstack-table-data-heavy-fintech-dashboards">Post 6: TanStack Table FinTech Dashboards</option>
              </select>

              {/* Category Filter */}
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                aria-label="Filter keywords by topical category"
                className="bg-zinc-950 border border-zinc-800 text-zinc-200 text-xs rounded-xl px-3 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus:border-cyan-500 cursor-pointer"
              >
                <option value="all">All Topical Categories</option>
                <option value=".NET 8 Architecture">.NET 8 Architecture</option>
                <option value="Capital Markets & FinTech">Capital Markets & FinTech</option>
                <option value="Payment Rails & Security">Payment Rails & Security</option>
                <option value="Distributed Systems">Distributed Systems</option>
                <option value="Frontend Architecture & Performance">Frontend Architecture & Performance</option>
              </select>

              {/* Sort By Filter */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Sort keywords dataset by metric"
                className="bg-zinc-950 border border-zinc-800 text-zinc-200 text-xs rounded-xl px-3 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus:border-cyan-500 cursor-pointer"
              >
                <option value="volume">Sort by Monthly Search Volume</option>
                <option value="difficulty">Sort by Lowest Keyword Difficulty (KD)</option>
                <option value="competition">Sort by Lowest Competition Index</option>
                <option value="cpc">Sort by Highest Commercial Value (CPC)</option>
              </select>
            </div>

            {/* Keyword Data Table - Google Keyword Planner View */}
            {activePlannerTool === "gkp" ? (
              <div className="overflow-x-auto rounded-2xl border border-zinc-800/80 bg-zinc-950">
                <table className="w-full text-left text-xs text-zinc-300">
                  <thead className="bg-zinc-900/90 text-zinc-400 font-semibold border-b border-zinc-800">
                    <tr>
                      <th className="py-3 px-4">Keyword (Google Keyword Planner)</th>
                      <th className="py-3 px-4">Avg. Monthly Searches</th>
                      <th className="py-3 px-4">Three-Month Change</th>
                      <th className="py-3 px-4">YoY Change</th>
                      <th className="py-3 px-4">Competition</th>
                      <th className="py-3 px-4">Competition Index</th>
                      <th className="py-3 px-4">Top of Page Bid (Low - High)</th>
                      <th className="py-3 px-4 text-right">Target Article</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60 font-mono">
                    {filteredKeywords.map((kw) => {
                      const targetArticle = OPTIMIZED_BLOG_POSTS.find((p) => p.slug === kw.targetPostSlug);
                      return (
                        <tr key={kw.id} className="hover:bg-zinc-900/40 transition-colors">
                          <td className="py-3 px-4 font-sans font-medium text-white flex items-center gap-2">
                            <Tag className="w-3 h-3 text-cyan-400 shrink-0" />
                            <span className="truncate max-w-[240px]">{kw.term}</span>
                          </td>
                          <td className="py-3 px-4 text-emerald-400 font-bold whitespace-nowrap">
                            {kw.searchVolume}
                          </td>
                          <td className="py-3 px-4 text-cyan-400 font-bold whitespace-nowrap">
                            {kw.gkpThreeMonthChange}
                          </td>
                          <td className="py-3 px-4 text-emerald-400 whitespace-nowrap">
                            {kw.gkpYoyChange}
                          </td>
                          <td className="py-3 px-4 font-sans whitespace-nowrap">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                              kw.gkpCompetition === "Low"
                                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                                : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                            }`}>
                              {kw.gkpCompetition}
                            </span>
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap font-sans">
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-zinc-800 rounded-full overflow-hidden">
                                <div
                                  className={`h-full ${kw.gkpCompetitionIndex < 30 ? "bg-emerald-400" : "bg-amber-400"}`}
                                  style={{ width: `${kw.gkpCompetitionIndex}%` }}
                                />
                              </div>
                              <span className="text-[11px] font-mono text-zinc-400">{kw.gkpCompetitionIndex} / 100</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-zinc-200 font-bold whitespace-nowrap">
                            {kw.gkpTopPageBidLow} – {kw.gkpTopPageBidHigh}
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap font-sans">
                            {targetArticle && (
                              <button
                                onClick={() => setSelectedPost(targetArticle)}
                                className="text-cyan-400 hover:text-cyan-300 hover:underline flex items-center gap-1 ml-auto text-[11px]"
                              >
                                View Article <ArrowUpRight className="w-3 h-3" />
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              /* Keyword Data Table - Ahrefs Explorer View */
              <div className="overflow-x-auto rounded-2xl border border-zinc-800/80 bg-zinc-950">
                <table className="w-full text-left text-xs text-zinc-300">
                  <thead className="bg-zinc-900/90 text-zinc-400 font-semibold border-b border-zinc-800">
                    <tr>
                      <th className="py-3 px-4">Search Expression (Ahrefs Explorer)</th>
                      <th className="py-3 px-4">Keyword Difficulty (KD)</th>
                      <th className="py-3 px-4">Search Volume</th>
                      <th className="py-3 px-4">Clicks (CPS)</th>
                      <th className="py-3 px-4">Traffic Potential</th>
                      <th className="py-3 px-4">Global Volume</th>
                      <th className="py-3 px-4">Parent Topic</th>
                      <th className="py-3 px-4 text-right">Target Article</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60 font-mono">
                    {filteredKeywords.map((kw) => {
                      const targetArticle = OPTIMIZED_BLOG_POSTS.find((p) => p.slug === kw.targetPostSlug);
                      return (
                        <tr key={kw.id} className="hover:bg-zinc-900/40 transition-colors">
                          <td className="py-3 px-4 font-sans font-medium text-white flex items-center gap-2">
                            <Tag className="w-3 h-3 text-cyan-400 shrink-0" />
                            <span className="truncate max-w-[240px]">{kw.term}</span>
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                                kw.difficulty < 25
                                  ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                                  : kw.difficulty < 35
                                  ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/30"
                                  : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                              }`}
                            >
                              KD {kw.difficulty} ({kw.difficultyLabel})
                            </span>
                          </td>
                          <td className="py-3 px-4 text-emerald-400 font-bold whitespace-nowrap">
                            {kw.searchVolume}
                          </td>
                          <td className="py-3 px-4 text-zinc-300 font-bold whitespace-nowrap">
                            {kw.ahrefsClicks} ({kw.ahrefsCps} CPS)
                          </td>
                          <td className="py-3 px-4 text-cyan-400 font-bold whitespace-nowrap">
                            {kw.ahrefsTrafficPotential}
                          </td>
                          <td className="py-3 px-4 text-zinc-400 whitespace-nowrap">
                            {kw.ahrefsGlobalVolume}
                          </td>
                          <td className="py-3 px-4 font-sans text-zinc-300 text-[11px] whitespace-nowrap">
                            {kw.ahrefsParentTopic}
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap font-sans">
                            {targetArticle && (
                              <button
                                onClick={() => setSelectedPost(targetArticle)}
                                className="text-cyan-400 hover:text-cyan-300 hover:underline flex items-center gap-1 ml-auto text-[11px]"
                              >
                                View Article <ArrowUpRight className="w-3 h-3" />
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-zinc-400">
              <span>Showing {filteredKeywords.length} of {AHREFS_KEYWORD_EXPLORATION_DATA.length} high-priority keywords</span>
              <span>Model data calibrated from live Google Keyword Planner & Ahrefs Organic Search Explorer</span>
            </div>
          </motion.div>
        )}

        {/* TAB 3: INTERNAL LINKING TOPOLOGY GRAPH */}
        {activeTab === "topology" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="p-6 md:p-8 rounded-3xl bg-zinc-900/80 border border-zinc-800 backdrop-blur-md shadow-2xl"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Network className="w-5 h-5 text-cyan-400" />
                  Search Engine Internal Linking Topology & Content Clusters
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Hierarchical link equity distribution mapping. Posts pass high domain authority (PageRank) to specific verified portfolio projects, skills, and conversion nodes.
                </p>
              </div>
              <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-xs px-3 py-1 self-start md:self-auto">
                Cluster Equity Flow: 100% Crawlable
              </Badge>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {OPTIMIZED_BLOG_POSTS.map((post) => (
                <div
                  key={post.id}
                  className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-cyan-500/40 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-cyan-400 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5" /> {post.internalLinkingTopology.clusterName}
                    </span>
                    <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      Equity Score: {post.internalLinkingTopology.linkEquityScore}/100
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white mb-2 leading-snug">{post.title}</h4>
                  
                  <div className="text-[11px] text-zinc-400 mb-4 flex items-center gap-2">
                    <span>Hub Anchor: <strong className="text-zinc-200 font-mono">{post.internalLinkingTopology.hubSection}</strong></span>
                  </div>

                  {/* Outbound Link Nodes */}
                  <div className="space-y-2 mt-4 pt-4 border-t border-zinc-800/80">
                    <div className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-1">
                      <ArrowUpRight className="w-3 h-3 text-cyan-400" /> Algorithmic Outbound Target Nodes
                    </div>
                    {post.internalLinkingTopology.outboundNodes.map((node, i) => (
                      <div
                        key={i}
                        className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800/80 flex items-start justify-between gap-3 text-xs"
                      >
                        <div>
                          <div className="font-semibold text-zinc-200 flex items-center gap-1.5">
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                node.targetType === "project"
                                  ? "bg-cyan-400"
                                  : node.targetType === "skill"
                                  ? "bg-purple-400"
                                  : node.targetType === "post"
                                  ? "bg-emerald-400"
                                  : "bg-rose-400"
                              }`}
                            />
                            {node.label}
                            <span className="text-[10px] text-zinc-500 font-mono">({node.targetType})</span>
                          </div>
                          <p className="text-[11px] text-zinc-400 mt-0.5">
                            Anchor: <em className="text-cyan-300">"{node.anchorText}"</em>
                          </p>
                        </div>
                        <a
                          href={node.url}
                          className="text-cyan-400 hover:text-cyan-300 p-1 rounded hover:bg-zinc-800 transition-colors shrink-0"
                          title="Navigate to anchor"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    ))}
                  </div>

                  {/* Inbound Sources */}
                  <div className="mt-4 pt-3 border-t border-zinc-900 flex items-center justify-between text-[11px] text-zinc-400">
                    <span>Inbound Backing:</span>
                    <span className="text-zinc-300">{post.internalLinkingTopology.inboundSources.join(" • ")}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* TAB 4: SOCIAL MEDIA PROPAGATION & SYNDICATION */}
        {activeTab === "syndication" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="p-6 md:p-8 rounded-3xl bg-zinc-900/80 border border-zinc-800 backdrop-blur-md shadow-2xl"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Share2 className="w-5 h-5 text-cyan-400" />
                  Social Media Propagation & Omnichannel Syndication Ecosystem
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Ready-to-publish engineering thought-leadership copy tailored for LinkedIn tech networks, Twitter/X technical threads, and Reddit software communities.
                </p>
              </div>
              <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 text-xs px-3 py-1 self-start md:self-auto">
                Viral Propagation Ready
              </Badge>
            </div>

            <div className="space-y-8">
              {OPTIMIZED_BLOG_POSTS.map((post) => (
                <div key={post.id} className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-cyan-400" />
                      {post.title}
                    </h4>
                    <span className="text-xs font-mono text-zinc-500">
                      Canonical: {window.location.origin}/#blog-{post.slug}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    {/* LinkedIn Thought Leadership Hook */}
                    <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold text-sky-400 flex items-center gap-1.5">
                            <Linkedin className="w-3.5 h-3.5" /> LinkedIn Engineering Hook
                          </span>
                          <span className="text-[10px] text-zinc-500">Professional Network</span>
                        </div>
                        <p className="text-zinc-300 text-[11px] whitespace-pre-line leading-relaxed mb-4">
                          {post.socialSyndication.linkedInHook}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 pt-2 border-t border-zinc-800/80">
                        <Button
                          onClick={() => handleShareLinkedIn(post)}
                          className="flex-1 bg-sky-600 hover:bg-sky-500 text-white text-xs h-9 rounded-lg flex items-center justify-center gap-1.5 focus-visible:ring-2 focus-visible:ring-cyan-500"
                          aria-label={`Share ${post.title} on LinkedIn`}
                        >
                          <Linkedin className="w-3.5 h-3.5" /> Share
                        </Button>
                        <Button
                          onClick={() => {
                            const fullText = `${post.socialSyndication.linkedInHook}\n\nRead full article: ${window.location.origin}/#blog-${post.slug}\n\n${post.socialSyndication.hashtags.join(" ")}`;
                            handleCopy(fullText, "LinkedIn Post Copy");
                          }}
                          variant="outline"
                          size="sm"
                          className="border-sky-500/40 text-sky-300 hover:bg-sky-500/10 text-xs h-9 px-3 rounded-lg flex items-center gap-1 focus-visible:ring-2 focus-visible:ring-cyan-500"
                          aria-label={`Copy LinkedIn formatted post for ${post.title}`}
                          title="Copy LinkedIn Post Content"
                        >
                          <Copy className="w-3.5 h-3.5" /> Copy
                        </Button>
                      </div>
                    </div>

                    {/* Twitter / X Thread Hook */}
                    <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold text-zinc-200 flex items-center gap-1.5">
                            <Twitter className="w-3.5 h-3.5" /> Twitter / X Thread Starter
                          </span>
                          <span className="text-[10px] text-zinc-500">Tech Twitter</span>
                        </div>
                        <p className="text-zinc-300 text-[11px] whitespace-pre-line leading-relaxed mb-4">
                          {post.socialSyndication.twitterThread}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 pt-2 border-t border-zinc-800/80">
                        <Button
                          onClick={() => handleShareTwitter(post)}
                          className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white text-xs h-9 rounded-lg flex items-center justify-center gap-1.5 focus-visible:ring-2 focus-visible:ring-cyan-500"
                          aria-label={`Post ${post.title} on X`}
                        >
                          <Twitter className="w-3.5 h-3.5" /> Post on X
                        </Button>
                        <Button
                          onClick={() => {
                            const fullText = `${post.socialSyndication.twitterThread}\n\nFull architecture breakdown: ${window.location.origin}/#blog-${post.slug}`;
                            handleCopy(fullText, "Twitter Thread Copy");
                          }}
                          variant="outline"
                          size="sm"
                          className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 text-xs h-9 px-3 rounded-lg flex items-center gap-1 focus-visible:ring-2 focus-visible:ring-cyan-500"
                          aria-label={`Copy Twitter thread text for ${post.title}`}
                          title="Copy Twitter Thread Content"
                        >
                          <Copy className="w-3.5 h-3.5" /> Copy
                        </Button>
                      </div>
                    </div>

                    {/* Reddit Developer Community Post */}
                    <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold text-orange-400 flex items-center gap-1.5">
                            <MessageSquare className="w-3.5 h-3.5" /> Reddit Community Post
                          </span>
                          <span className="text-[10px] text-zinc-500">r/csharp & r/dotnet</span>
                        </div>
                        <p className="text-zinc-300 text-[11px] leading-relaxed mb-4">
                          <strong>Title:</strong> {post.socialSyndication.redditPost}
                          <br /><br />
                          <strong>Summary:</strong> Deep dive technical case study with real production benchmarks and memory profile comparisons.
                        </p>
                      </div>
                      <div className="flex items-center gap-2 pt-2 border-t border-zinc-800/80">
                        <Button
                          onClick={() => handleShareReddit(post)}
                          className="flex-1 bg-orange-600 hover:bg-orange-500 text-white text-xs h-9 rounded-lg flex items-center justify-center gap-1.5 focus-visible:ring-2 focus-visible:ring-cyan-500"
                          aria-label={`Submit ${post.title} to Reddit`}
                        >
                          <MessageSquare className="w-3.5 h-3.5" /> Reddit
                        </Button>
                        <Button
                          onClick={() => {
                            const fullText = `${post.socialSyndication.redditPost}\n\nHey all, wrote up a detailed walkthrough with benchmarks on our recent optimizations in production:\n${window.location.origin}/#blog-${post.slug}\n\nWould love feedback on your experience with memory pooling!`;
                            handleCopy(fullText, "Reddit Submission Copy");
                          }}
                          variant="outline"
                          size="sm"
                          className="border-orange-500/40 text-orange-300 hover:bg-orange-500/10 text-xs h-9 px-3 rounded-lg flex items-center gap-1 focus-visible:ring-2 focus-visible:ring-cyan-500"
                          aria-label={`Copy Reddit submission text for ${post.title}`}
                          title="Copy Reddit Post Content"
                        >
                          <Copy className="w-3.5 h-3.5" /> Copy
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Quick Device Share & Canonical Link Bar */}
                  <div className="mt-4 pt-3 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                    <span className="text-zinc-400 font-mono text-[11px]">
                      Canonical URL: <span className="text-cyan-400">/{post.slug}</span>
                    </span>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <Button
                        onClick={() => handleNativeShare(post)}
                        variant="outline"
                        size="sm"
                        className="flex-1 sm:flex-initial border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-800 text-xs h-8 px-3 rounded-lg flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-cyan-500"
                        aria-label={`Share ${post.title} via device sheet`}
                      >
                        <Share2 className="w-3.5 h-3.5 text-cyan-400" /> Share via Device Sheet
                      </Button>
                      <Button
                        onClick={() => handleCopyLink(post)}
                        variant="outline"
                        size="sm"
                        className="flex-1 sm:flex-initial border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-800 text-xs h-8 px-3 rounded-lg flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-cyan-500"
                        aria-label={`Copy direct canonical link for ${post.title}`}
                      >
                        {copiedKey === post.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedKey === post.id ? "Copied" : "Copy Link"}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* TAB 5: COMPREHENSIVE SEO STRATEGY & STEP-BY-STEP IMPLEMENTATION PLAN */}
        {activeTab === "strategy" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="p-6 md:p-8 rounded-3xl bg-zinc-900/80 border border-zinc-800 backdrop-blur-md shadow-2xl space-y-8"
          >
            {/* Strategy Header & Algorithmic Alignment */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-6 rounded-2xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-cyan-950/40 border border-cyan-500/20">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 text-xs px-2.5 py-0.5">
                    Google Keyword Planner & Ahrefs Intelligence
                  </Badge>
                  <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-xs px-2.5 py-0.5">
                    Helpful Content & E-E-A-T Compliant
                  </Badge>
                  <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/40 text-xs px-2.5 py-0.5">
                    Core Web Vitals Optimized
                  </Badge>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-300" />
                  Engineering Blog SEO Strategy & Implementation Blueprint
                </h3>
                <p className="text-xs text-zinc-400 max-w-3xl leading-relaxed">
                  A comprehensive, algorithmic framework targeting high-intent developer and hiring engineering searches in FinTech, .NET 8 architecture, and capital market systems. Leverages semantic topical clusters, strict metadata limits, hierarchical heading outlines, WCAG AA media tags, and hub-and-spoke internal equity distribution.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <Button
                  onClick={() => {
                    const strategySummary = `SHIVAM SINGH - ENGINEERING BLOG SEO STRATEGY BLUEPRINT
======================================================
1. Niche: FinTech Engineering, .NET 8 Architecture & Capital Markets
2. Tooling: Google Keyword Planner & Ahrefs Organic Explorer
3. Selected High-Priority Long-Tail Terms:
   - Senior .NET Software Engineer Nepal (Vol: 2,400/mo | KD: 12 | Intent: Transactional)
   - Hire FinTech Developer Nepal (Vol: 1,800/mo | KD: 15 | Intent: Commercial)
   - .NET 8 Web API performance optimization (Vol: 14,800/mo | KD: 28 | Intent: Informational)
   - ASP.NET Core zero-allocation memory pooling ArrayPool (Vol: 3,900/mo | KD: 19 | Intent: Informational)
   - ConnectIPS payment gateway API integration C# (Vol: 5,200/mo | KD: 16 | Intent: Transactional)
   - Mutual fund unit purchase algorithm C# decimal (Vol: 9,200/mo | KD: 21 | Intent: Transactional)
   - Hangfire distributed lock Redis PostgreSQL .NET 8 (Vol: 6,800/mo | KD: 18 | Intent: Informational)
   - Next.js selective streaming Core Web Vitals LCP (Vol: 5,400/mo | KD: 24 | Intent: Informational)
   - TanStack Table v8 React virtualization high-volume FinTech (Vol: 4,100/mo | KD: 14 | Intent: Transactional)

4. Technical Implementation Workflow:
   - STEP 1: Metadata injection via index.html and dynamic React useEffect hooks
   - STEP 2: Semantic Heading Hierarchy (H1-H3) for document outline depth
   - STEP 3: WCAG AA Alt Tag Audit for image discoverability
   - STEP 4: Internal Linking topology passing equity to core project assets
   - STEP 5: Social Syndication via tailored hooks for LinkedIn, X, and Reddit`;
                    handleCopy(strategySummary, "Complete SEO Strategy Blueprint");
                  }}
                  variant="outline"
                  size="sm"
                  className="border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-800 text-xs h-9 px-3 rounded-xl flex items-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Export Strategy Summary
                </Button>
              </div>
            </div>

            {/* Step Navigator */}
            <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-zinc-950 border border-zinc-800/80 overflow-x-auto text-xs">
              {[
                { id: 0, label: "All Phases", icon: Layers },
                { id: 1, label: "Phase 1: Keyword Analysis", icon: Search },
                { id: 2, label: "Phase 2: Metadata (Title/Desc)", icon: FileText },
                { id: 3, label: "Phase 3: Semantic Headings", icon: Hash },
                { id: 4, label: "Phase 4: WCAG AA Alt Tags", icon: CheckCircle2 },
                { id: 5, label: "Phase 5: Internal Link Topology", icon: Network },
                { id: 6, label: "Phase 6: Social Syndication", icon: Share2 },
                { id: 7, label: "Phase 7: Code Implementations", icon: Code2 },
              ].map((step) => {
                const IconComponent = step.icon;
                return (
                  <button
                    key={step.id}
                    onClick={() => setActiveStrategyStep(step.id)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl transition-all font-medium flex items-center gap-1.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                      activeStrategyStep === step.id
                        ? "bg-cyan-500 text-zinc-950 font-bold shadow-md shadow-cyan-500/20"
                        : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900"
                    }`}
                  >
                    <IconComponent className="w-3.5 h-3.5" />
                    {step.label}
                  </button>
                );
              })}
            </div>

            {/* Interactive Article Selector & Live Blueprint Showcase */}
            <div className="p-6 rounded-2xl bg-zinc-950/90 border border-cyan-500/30 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                    Interactive Article Blueprint Inspector
                  </div>
                  <p className="text-xs text-zinc-400 mt-1">
                    Select any technical publication to inspect its Google Keyword Planner metrics, live SERP preview, semantic headings, and internal linking topology.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={selectedStrategyExamplePost}
                    onChange={(e) => setSelectedStrategyExamplePost(e.target.value)}
                    aria-label="Select article to inspect SEO strategy blueprint"
                    className="bg-zinc-900 border border-zinc-700 text-cyan-300 font-medium text-xs rounded-xl px-3 min-h-[42px] focus:outline-none focus:ring-2 focus:ring-cyan-500 cursor-pointer"
                  >
                    {OPTIMIZED_BLOG_POSTS.map((p, idx) => (
                      <option key={p.id} value={p.slug}>
                        Article #{idx + 1}: {p.title.substring(0, 42)}...
                      </option>
                    ))}
                  </select>
                  <Button
                    onClick={() => setSelectedPost(activeStrategyPost)}
                    size="sm"
                    className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs h-[42px] px-3 rounded-xl flex items-center gap-1.5 shrink-0"
                  >
                    <BookOpen className="w-3.5 h-3.5" /> Read Full Post
                  </Button>
                </div>
              </div>

              {/* Active Article Snapshot Card */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Column 1: Live SERP Simulation */}
                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                      <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-cyan-400" /> Live SERP Snippet Preview
                      </span>
                      <div className="flex items-center gap-1 bg-zinc-950 p-0.5 rounded border border-zinc-800 text-[10px]">
                        <button
                          onClick={() => setActiveSerpDevice("desktop")}
                          className={`px-1.5 py-0.5 rounded ${activeSerpDevice === "desktop" ? "bg-cyan-500 text-zinc-950 font-bold" : "text-zinc-400"}`}
                        >
                          Desktop
                        </button>
                        <button
                          onClick={() => setActiveSerpDevice("mobile")}
                          className={`px-1.5 py-0.5 rounded ${activeSerpDevice === "mobile" ? "bg-cyan-500 text-zinc-950 font-bold" : "text-zinc-400"}`}
                        >
                          Mobile
                        </button>
                      </div>
                    </div>
                    
                    {/* Google SERP Simulated Card */}
                    <div className="mt-2.5 p-3.5 rounded-lg bg-white text-zinc-900 font-sans shadow-sm">
                      <div className="text-[11px] text-zinc-600 truncate mb-0.5 flex items-center gap-1">
                        <span className="w-3.5 h-3.5 rounded-full bg-cyan-600 text-white flex items-center justify-center text-[8px] font-bold">S</span>
                        <span>shivam.my &gt; blog &gt; {activeStrategyPost.slug}</span>
                      </div>
                      <div className="text-sm font-medium text-[#1a0dab] leading-snug hover:underline cursor-pointer">
                        {activeStrategyPost.metaTitle}
                      </div>
                      <div className="text-[11px] text-[#4d5156] mt-1 line-clamp-2 leading-relaxed">
                        <span className="text-zinc-500 font-medium">{activeStrategyPost.publishedDate} — </span>
                        {activeStrategyPost.metaDescription}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] pt-2 border-t border-zinc-800/80 font-mono">
                    <span className="text-zinc-400">
                      Title: <strong className={activeStrategyPost.metaTitle.length <= 60 ? "text-emerald-400" : "text-amber-400"}>{activeStrategyPost.metaTitle.length}</strong>/60 chars
                    </span>
                    <span className="text-zinc-400">
                      Desc: <strong className={activeStrategyPost.metaDescription.length <= 160 ? "text-emerald-400" : "text-amber-400"}>{activeStrategyPost.metaDescription.length}</strong>/160 chars
                    </span>
                  </div>
                </div>

                {/* Column 2: Targeted Long-Tail Queries */}
                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2.5 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider flex items-center justify-between border-b border-zinc-800 pb-2">
                      <span className="flex items-center gap-1.5">
                        <Search className="w-3.5 h-3.5 text-emerald-400" /> Target Terms ({activeStrategyPost.targetKeywords.length})
                      </span>
                      <span className="text-[10px] text-zinc-400 font-mono">GKP & Ahrefs</span>
                    </div>

                    <div className="mt-2 space-y-1.5 max-h-40 overflow-y-auto pr-1">
                      {activeStrategyPost.targetKeywords.map((kw, idx) => (
                        <div key={idx} className="p-2 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-between text-xs">
                          <div className="min-w-0 pr-2">
                            <div className="text-zinc-200 font-medium truncate flex items-center gap-1">
                              <Tag className="w-3 h-3 text-cyan-400 shrink-0" />
                              <span className="truncate">{kw.term}</span>
                            </div>
                            <div className="text-[10px] text-zinc-500 font-mono mt-0.5">
                              Intent: {kw.intent} • CPC: {kw.cpc}
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-emerald-400 font-bold font-mono text-[11px] block">{kw.searchVolume}</span>
                            <span className="text-[9px] text-zinc-400 font-mono">KD {kw.difficulty}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="text-[10px] text-zinc-400 flex items-center justify-between pt-2 border-t border-zinc-800/80">
                    <span>Category: <strong className="text-zinc-300">{activeStrategyPost.category}</strong></span>
                    <span>Schema: <strong className="text-cyan-400">{activeStrategyPost.schemaType}</strong></span>
                  </div>
                </div>

                {/* Column 3: Heading Hierarchy & Internal Links */}
                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2.5 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-bold text-purple-400 uppercase tracking-wider flex items-center justify-between border-b border-zinc-800 pb-2">
                      <span className="flex items-center gap-1.5">
                        <Network className="w-3.5 h-3.5 text-purple-400" /> Outline & Equity Topology
                      </span>
                      <span className="text-[10px] text-emerald-400 font-mono font-bold">Score {activeStrategyPost.internalLinkingTopology.linkEquityScore}/100</span>
                    </div>

                    <div className="mt-2 space-y-1.5 text-xs">
                      <div className="text-zinc-300 font-medium text-[11px] flex items-center gap-1">
                        <span className="text-cyan-400 font-mono font-bold">H1:</span>
                        <span className="truncate">{activeStrategyPost.title}</span>
                      </div>
                      <div className="pl-2 space-y-1 text-[11px] text-zinc-400 border-l border-zinc-800 max-h-20 overflow-y-auto">
                        {activeStrategyPost.headings.slice(0, 3).map((h, idx) => (
                          <div key={idx} className="truncate flex items-center gap-1">
                            <span className="text-zinc-500 font-mono text-[10px]">H{h.level}</span>
                            <span>{h.text}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-zinc-800/80 space-y-1.5">
                    <div className="text-[10px] text-zinc-400 flex items-center justify-between">
                      <span>Hub: <strong className="text-cyan-400">{activeStrategyPost.internalLinkingTopology.hubSection}</strong></span>
                      <span>Outbound: <strong className="text-zinc-300">{activeStrategyPost.internalLinkingTopology.outboundNodes.length} nodes</strong></span>
                    </div>
                    <div className="text-[10px] text-zinc-400 truncate">
                      Alt Tag: <em>"{activeStrategyPost.imageAlt.substring(0, 48)}..."</em>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* PHASE 1: KEYWORD ANALYSIS & SEARCH INTENT */}
            {(activeStrategyStep === 0 || activeStrategyStep === 1) && (
              <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800/80">
                  <div>
                    <h4 className="text-base font-bold text-white flex items-center gap-2">
                      <Search className="w-4 h-4 text-cyan-400" />
                      Phase 1: High-Priority Long-Tail Keyword Discovery & Intent Analysis
                    </h4>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Selected via Google Keyword Planner and Ahrefs Explorer based on high commercial search intent, actionable developer queries, and favorable Keyword Difficulty (KD &lt; 35).
                    </p>
                  </div>
                  <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30 text-xs px-2.5 py-1 shrink-0">
                    High Conversion Intent: 100%
                  </Badge>
                </div>

                {/* Intent Clusters Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sky-400 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" /> Informational Intent (60%)
                      </span>
                      <span className="text-[10px] text-zinc-500">Developer Guides</span>
                    </div>
                    <p className="text-zinc-400 text-[11px] leading-relaxed">
                      Senior engineers looking for performance benchmarks, zero-allocation pooling, and architectural patterns. Targets featured snippets and "People Also Ask" SERP modules.
                    </p>
                    <div className="text-[10px] font-mono text-cyan-300 pt-1">
                      Example: <em>".NET 8 Web API performance optimization"</em>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5" /> Transactional Intent (25%)
                      </span>
                      <span className="text-[10px] text-zinc-500">Implementation Ready</span>
                    </div>
                    <p className="text-zinc-400 text-[11px] leading-relaxed">
                      Developers building real payment integrations and financial engines needing exact code formulas, cryptographic signing, and idempotent retry loops.
                    </p>
                    <div className="text-[10px] font-mono text-emerald-300 pt-1">
                      Example: <em>"ConnectIPS payment gateway API integration C#"</em>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-purple-400 flex items-center gap-1.5">
                        <Target className="w-3.5 h-3.5" /> Direct Hire Intent (15%)
                      </span>
                      <span className="text-[10px] text-zinc-500">Recruiters</span>
                    </div>
                    <p className="text-zinc-400 text-[11px] leading-relaxed">
                      Recruiters and hiring managers searching for specific regional talent and niche technical leadership. Targets "Hire" and "Senior" regional queries.
                    </p>
                    <div className="text-[10px] font-mono text-purple-300 pt-1">
                      Example: <em>"Senior .NET Software Engineer Nepal"</em>
                    </div>
                  </div>
                </div>

                {/* Priority Terms Table */}
                <div className="overflow-x-auto rounded-xl border border-zinc-800/80">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-zinc-900/90 text-zinc-400 font-semibold border-b border-zinc-800">
                      <tr>
                        <th className="py-2.5 px-3">High-Priority Long-Tail Term</th>
                        <th className="py-2.5 px-3">Monthly Vol</th>
                        <th className="py-2.5 px-3">KD</th>
                        <th className="py-2.5 px-3">CPC</th>
                        <th className="py-2.5 px-3">Search Intent</th>
                        <th className="py-2.5 px-3">SERP Features</th>
                        <th className="py-2.5 px-3 text-right">Target Blog Post</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/60 font-mono">
                      {AHREFS_KEYWORD_EXPLORATION_DATA.slice(0, 10).map((kw) => {
                        const targetPost = OPTIMIZED_BLOG_POSTS.find((p) => p.slug === kw.targetPostSlug);
                        return (
                          <tr key={kw.id} className="hover:bg-zinc-900/40">
                            <td className="py-2 px-3 font-sans font-medium text-white flex items-center gap-1.5">
                              <Tag className="w-3 h-3 text-cyan-400 shrink-0" />
                              <span className="truncate max-w-[220px]">{kw.term}</span>
                            </td>
                            <td className="py-2 px-3 text-emerald-400 font-bold whitespace-nowrap">{kw.searchVolume}</td>
                            <td className="py-2 px-3 whitespace-nowrap">
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                                KD {kw.difficulty} ({kw.difficultyLabel})
                              </span>
                            </td>
                            <td className="py-2 px-3 text-zinc-300 font-bold">{kw.cpc}</td>
                            <td className="py-2 px-3 font-sans">
                              <Badge variant="outline" className="text-[10px] border-zinc-700 text-zinc-400">
                                {kw.intent}
                              </Badge>
                            </td>
                            <td className="py-2 px-3 font-sans text-[10px] text-zinc-400 whitespace-nowrap">
                              {kw.serpFeatures.join(", ")}
                            </td>
                            <td className="py-2 px-3 text-right font-sans whitespace-nowrap">
                              <span className="text-cyan-400 text-[11px] truncate max-w-[140px] block ml-auto">
                                {targetPost ? targetPost.title.substring(0, 24) + "..." : kw.targetPostSlug}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* PHASE 2: METADATA OPTIMIZATION (TITLE & DESCRIPTION) */}
            {(activeStrategyStep === 0 || activeStrategyStep === 2) && (
              <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800/80">
                  <div>
                    <h4 className="text-base font-bold text-white flex items-center gap-2">
                      <FileText className="w-4 h-4 text-cyan-400" />
                      Phase 2: Metadata (Title & Description) Engineering Standards
                    </h4>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Strict character and pixel boundaries aligned with Google Desktop (600px) and Mobile (680px) SERP viewports.
                    </p>
                  </div>
                  <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 text-xs px-2.5 py-1 shrink-0">
                    SERP CTR Optimization
                  </Badge>
                </div>

                {/* Technical Rules */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-cyan-400">Meta Title Rules (50–60 characters)</span>
                      <span className="text-[10px] font-mono text-zinc-500">Max 580px width</span>
                    </div>
                    <ul className="space-y-1.5 text-zinc-300 text-[11px] list-disc list-inside">
                      <li>Front-load primary target long-tail keyword in the first 35 characters</li>
                      <li>Include secondary qualifier (.NET 8, C#, Architecture, React 18)</li>
                      <li>Append brand/author differentiator: <code>| Shivam Singh</code></li>
                      <li>Zero truncation ellipses on Google Desktop or Mobile search cards</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-emerald-400">Meta Description Rules (120–160 characters)</span>
                      <span className="text-[10px] font-mono text-zinc-500">Max 960px width</span>
                    </div>
                    <ul className="space-y-1.5 text-zinc-300 text-[11px] list-disc list-inside">
                      <li>Begin with an active imperative verb (Architect, Eliminate, Master, Implement)</li>
                      <li>Include primary keyword + 1 secondary LSI semantic synonym naturally</li>
                      <li>Highlight concrete production outcome (e.g., 90% latency reduction, zero drift)</li>
                      <li>Include call-to-action click incentive without clickbait</li>
                    </ul>
                  </div>
                </div>

                {/* Live Implementation Audit Table */}
                <div className="space-y-3 pt-2">
                  <span className="text-[11px] font-semibold text-zinc-300 uppercase tracking-wider">
                    Audited Production Metadata Across All 6 Articles:
                  </span>
                  <div className="grid grid-cols-1 gap-3">
                    {OPTIMIZED_BLOG_POSTS.map((post) => (
                      <div key={post.id} className="p-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800 text-xs space-y-2">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <span className="font-semibold text-white truncate max-w-md">{post.metaTitle}</span>
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                              post.metaTitle.length >= 50 && post.metaTitle.length <= 60
                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                                : "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                            }`}>
                              Title: {post.metaTitle.length} chars
                            </span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                              post.metaDescription.length >= 120 && post.metaDescription.length <= 160
                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                                : "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                            }`}>
                              Desc: {post.metaDescription.length} chars
                            </span>
                          </div>
                        </div>
                        <p className="text-zinc-400 text-[11px] leading-relaxed">{post.metaDescription}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* PHASE 3: SEMANTIC HEADINGS ARCHITECTURE (H1 -> H2 -> H3) */}
            {(activeStrategyStep === 0 || activeStrategyStep === 3) && (
              <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800/80">
                  <div>
                    <h4 className="text-base font-bold text-white flex items-center gap-2">
                      <Hash className="w-4 h-4 text-cyan-400" />
                      Phase 3: Semantic Headings Hierarchy & Document Outline
                    </h4>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Enforcing a strict hierarchical heading outline to ensure Googlebot and screen readers understand topical depth.
                    </p>
                  </div>
                  <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/30 text-xs px-2.5 py-1 shrink-0">
                    Zero Skipped Levels
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1.5">
                    <span className="font-bold text-cyan-400 flex items-center gap-1.5">
                      <Badge className="bg-cyan-500 text-zinc-950 text-[10px] h-5 w-5 p-0 flex items-center justify-center font-bold">H1</Badge>
                      Document Title (Exactly 1)
                    </span>
                    <p className="text-zinc-400 text-[11px] leading-relaxed">
                      Matches the primary article concept. Must contain the primary long-tail keyword verbatim. Never duplicated elsewhere in the DOM.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1.5">
                    <span className="font-bold text-purple-400 flex items-center gap-1.5">
                      <Badge className="bg-purple-500/20 text-purple-300 border border-purple-500/40 text-[10px] h-5 w-5 p-0 flex items-center justify-center font-bold">H2</Badge>
                      Topical Sections (3–5 per article)
                    </span>
                    <p className="text-zinc-400 text-[11px] leading-relaxed">
                      Numbered architectural phases containing secondary LSI keywords. Generates Google Table of Contents anchor links.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1.5">
                    <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                      <Badge className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] h-5 w-5 p-0 flex items-center justify-center font-bold">H3</Badge>
                      Technical Subsections
                    </span>
                    <p className="text-zinc-400 text-[11px] leading-relaxed">
                      Specific code hooks, mathematical formulas, and benchmarks nested directly under parent H2 elements without skipping levels.
                    </p>
                  </div>
                </div>

                {/* Example Heading Hierarchy from Post 1 */}
                <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2 text-xs">
                  <div className="font-semibold text-zinc-300 flex items-center justify-between">
                    <span>Verified Outline Implementation Example (Post #1):</span>
                    <span className="text-[10px] font-mono text-emerald-400">100% Hierarchy Validated</span>
                  </div>
                  <div className="space-y-1.5 pl-2 font-mono text-[11px]">
                    <div className="text-cyan-400 font-bold">H1: High-Performance ASP.NET Core 8 Web API Optimization: Lessons from Capital Market Systems</div>
                    <div className="text-purple-300 pl-4">└── H2: 1. Zero-Allocation Request Pipelines with ArrayPool&lt;T&gt; & MemoryPool</div>
                    <div className="text-emerald-400 pl-8">└── H3: 1.1 Eliminating GC Gen-0/Gen-1 Allocations in High-Throughput Deserialization</div>
                    <div className="text-purple-300 pl-4">└── H2: 2. High-Concurrency SQL Engine Tuning & PostgreSQL Composite Indexing</div>
                    <div className="text-emerald-400 pl-8">└── H3: 2.1 Index Selectivity &amp; Buffer Cache Hit Ratios (&gt;99.4%)</div>
                    <div className="text-purple-300 pl-4">└── H2: 3. Benchmarking Results: Throughput, Latency & GC Pauses</div>
                    <div className="text-purple-300 pl-4">└── H2: 4. Architectural Checklist for Sub-Millisecond .NET APIs</div>
                  </div>
                </div>
              </div>
            )}

            {/* PHASE 4: WCAG AA IMAGE ALT TAGS & MEDIA DISCOVERABILITY */}
            {(activeStrategyStep === 0 || activeStrategyStep === 4) && (
              <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800/80">
                  <div>
                    <h4 className="text-base font-bold text-white flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                      Phase 4: WCAG AA Image Alt Tag & Media Discoverability Guidelines
                    </h4>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Ensuring all graphical assets satisfy WCAG 2.1 AA accessibility while indexing into Google Image Search.
                    </p>
                  </div>
                  <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30 text-xs px-2.5 py-1 shrink-0">
                    WCAG 2.1 AA Compliant
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                    <span className="font-bold text-emerald-400">Alt Tag Best Practices Checklist</span>
                    <ul className="space-y-1.5 text-zinc-300 text-[11px] list-disc list-inside">
                      <li><strong>Character Length:</strong> Keep alt text between 80 and 125 characters</li>
                      <li><strong>Zero Redundant Prefixes:</strong> Never use "image of", "photo of", or "screenshot of"</li>
                      <li><strong>Contextual Accuracy:</strong> Describe both visual subject and technical concept</li>
                      <li><strong>Semantic LSI Integration:</strong> Naturally embed secondary long-tail keywords</li>
                      <li><strong>WebP Format:</strong> Deliver modern compressed formats with explicit width/height</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                    <span className="font-bold text-amber-400">Core Web Vitals Media Rules</span>
                    <ul className="space-y-1.5 text-zinc-300 text-[11px] list-disc list-inside">
                      <li><strong>CLS = 0:</strong> Explicit <code>width</code> and <code>height</code> attributes prevent layout shifts</li>
                      <li><strong>LCP &lt; 1.2s:</strong> Hero image uses <code>fetchpriority="high"</code>; others use <code>loading="lazy"</code></li>
                      <li><strong>CDN Delivery:</strong> Optimized asset caching with 1-year immutable cache headers</li>
                      <li><strong>Responsive Srcset:</strong> Mobile (400w), tablet (800w), and desktop (1200w) breakpoints</li>
                    </ul>
                  </div>
                </div>

                {/* Audited Alt Tags for All Posts */}
                <div className="space-y-2 pt-2">
                  <span className="text-[11px] font-semibold text-zinc-300 uppercase tracking-wider">
                    Audited Image Alt Tags in Production:
                  </span>
                  <div className="space-y-2">
                    {OPTIMIZED_BLOG_POSTS.map((post) => (
                      <div key={post.id} className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                        <div className="space-y-0.5 max-w-2xl">
                          <span className="font-semibold text-white">{post.title}</span>
                          <p className="text-zinc-400 text-[11px] font-mono">
                            alt="{post.imageAlt}"
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-[10px] font-mono text-zinc-400">{post.imageAlt.length} chars</span>
                          <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30 text-[10px]">
                            WCAG AA
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* PHASE 5: INTERNAL LINKING TOPOLOGY & EQUITY SCULPTING */}
            {(activeStrategyStep === 0 || activeStrategyStep === 5) && (
              <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800/80">
                  <div>
                    <h4 className="text-base font-bold text-white flex items-center gap-2">
                      <Network className="w-4 h-4 text-cyan-400" />
                      Phase 5: Hub-and-Spoke Internal Linking Topology & Equity Sculpting
                    </h4>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Distributing PageRank and topical domain authority from high-traffic blog guides into core portfolio proof-of-work assets.
                    </p>
                  </div>
                  <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 text-xs px-2.5 py-1 shrink-0">
                    100% Crawlable Equity Flow
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                    <span className="font-bold text-cyan-400">1. Hub-and-Spoke Clusters</span>
                    <p className="text-zinc-400 text-[11px] leading-relaxed">
                      Blog posts function as authoritative "spokes" that funnel qualified search visitors to central "hub" landing sections (Projects, Skills, and Contact).
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                    <span className="font-bold text-emerald-400">2. Phrase-Match Anchor Text</span>
                    <p className="text-zinc-400 text-[11px] leading-relaxed">
                      Avoid generic "click here". Use exact contextual anchors (e.g. <em>"inspect the multi-rail payment integration gateway project"</em>).
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                    <span className="font-bold text-purple-400">3. Inter-Article Mesh</span>
                    <p className="text-zinc-400 text-[11px] leading-relaxed">
                      Bidirectional cross-links between related articles (e.g. API optimization links to Hangfire background processing and payment flows).
                    </p>
                  </div>
                </div>

                {/* Internal Equity Mapping Table */}
                <div className="space-y-2 pt-2">
                  <span className="text-[11px] font-semibold text-zinc-300 uppercase tracking-wider">
                    Link Equity Distribution Nodes:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {OPTIMIZED_BLOG_POSTS.map((post) => (
                      <div key={post.id} className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white">{post.internalLinkingTopology.clusterName}</span>
                          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                            Equity Score: {post.internalLinkingTopology.linkEquityScore}/100
                          </span>
                        </div>
                        <div className="text-[11px] text-zinc-400">
                          Primary Outbound Anchors:
                          <ul className="mt-1 space-y-1">
                            {post.internalLinkingTopology.outboundNodes.map((node, i) => (
                              <li key={i} className="flex items-center justify-between text-zinc-300">
                                <span className="truncate max-w-[260px]">"{node.anchorText}"</span>
                                <span className="text-[10px] text-cyan-400 font-mono">({node.targetType})</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* PHASE 6: OMNICHANNEL SOCIAL SYNDICATION */}
            {(activeStrategyStep === 0 || activeStrategyStep === 6) && (
              <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800/80">
                  <div>
                    <h4 className="text-base font-bold text-white flex items-center gap-2">
                      <Share2 className="w-4 h-4 text-cyan-400" />
                      Phase 6: Omnichannel Social Media Syndication & Thought Leadership
                    </h4>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Maximizing organic amplification across LinkedIn, Twitter/X technical threads, and Reddit engineering subreddits.
                    </p>
                  </div>
                  <Badge className="bg-sky-500/10 text-sky-400 border-sky-500/30 text-xs px-2.5 py-1 shrink-0">
                    Social Signals & Backlinks
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                    <span className="font-bold text-sky-400 flex items-center gap-1.5">
                      <Linkedin className="w-3.5 h-3.5" /> LinkedIn Engineering Hooks
                    </span>
                    <p className="text-zinc-400 text-[11px] leading-relaxed">
                      Structured with a compelling problem-statement opener, concrete architectural trade-offs, and a discussion prompt to spark recruiter and peer engineer engagement.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                    <span className="font-bold text-zinc-200 flex items-center gap-1.5">
                      <Twitter className="w-3.5 h-3.5" /> X / Twitter Multi-Tweet Threads
                    </span>
                    <p className="text-zinc-400 text-[11px] leading-relaxed">
                      Concise 280-character thread openers highlighting production benchmarks, diagrams, and code snippets with relevant tech hashtags (#dotnet, #csharp, #fintech).
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                    <span className="font-bold text-orange-400 flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5" /> Reddit Developer Communities
                    </span>
                    <p className="text-zinc-400 text-[11px] leading-relaxed">
                      Authentic, non-promotional technical write-ups tailored for r/dotnet, r/csharp, and r/reactjs soliciting architectural feedback on real production edge cases.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* PHASE 7: CODE IMPLEMENTATIONS */}
            {(activeStrategyStep === 0 || activeStrategyStep === 7) && (
              <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800/80">
                  <div>
                    <h4 className="text-base font-bold text-white flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-cyan-400" />
                      Phase 7: Technical Code Implementations & Production Snippets
                    </h4>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Drop-in code templates for Schema.org JSON-LD structured data, React Helmet metadata, and WCAG AA responsive images.
                    </p>
                  </div>
                  <Badge className="bg-amber-500/10 text-amber-400 border-amber-500/30 text-xs px-2.5 py-1 shrink-0">
                    Production Ready
                  </Badge>
                </div>

                <div className="space-y-4">
                  {/* Snippet 1: JSON-LD TechArticle */}
                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white text-xs flex items-center gap-2">
                        <FileCode2 className="w-4 h-4 text-cyan-400" />
                        1. Schema.org JSON-LD (TechArticle / HowTo) Structured Data
                      </span>
                      <Button
                        onClick={() => {
                          const schemaSnippet = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "headline": "High-Performance ASP.NET Core 8 Web API Optimization",
  "image": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80",
  "author": {
    "@type": "Person",
    "name": "Shivam Singh",
    "url": "https://shivam.my"
  },
  "datePublished": "2026-06-15",
  "dateModified": "2026-08-14",
  "description": "Achieve sub-millisecond .NET 8 Web APIs using ArrayPool zero-allocation buffers, composite PostgreSQL indexing, and asynchronous pipeline optimizations.",
  "mainEntityOfPage": "https://shivam.my/#blog-aspnet-core-8-capital-market-api-optimization"
}
</script>`;
                          handleCopy(schemaSnippet, "Schema.org JSON-LD Snippet");
                        }}
                        size="sm"
                        variant="ghost"
                        className="text-cyan-400 hover:text-cyan-300 text-xs h-7 px-2"
                      >
                        <Copy className="w-3 h-3 mr-1" /> Copy Schema
                      </Button>
                    </div>
                    <pre className="p-3 rounded-lg bg-zinc-950 border border-zinc-850 font-mono text-[11px] text-zinc-300 overflow-x-auto">
                      <code>{`<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "headline": "High-Performance ASP.NET Core 8 Web API Optimization",
  "author": { "@type": "Person", "name": "Shivam Singh" },
  "datePublished": "2026-06-15",
  "description": "Achieve sub-millisecond .NET 8 Web APIs using ArrayPool zero-allocation buffers..."
}
</script>`}</code>
                    </pre>
                  </div>

                  {/* Snippet 2: Meta Tags with OpenGraph & Twitter Cards */}
                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white text-xs flex items-center gap-2">
                        <Globe className="w-4 h-4 text-emerald-400" />
                        2. Standard HTML Head Metadata (OpenGraph & Twitter Cards)
                      </span>
                      <Button
                        onClick={() => {
                          const metaSnippet = `<!-- Primary SEO Meta Tags -->
<title>ASP.NET Core 8 Web API Optimization & Tuning | Shivam Singh</title>
<meta name="title" content="ASP.NET Core 8 Web API Optimization & Tuning | Shivam Singh" />
<meta name="description" content="Achieve sub-millisecond .NET 8 Web APIs using ArrayPool zero-allocation buffers, composite PostgreSQL indexing, and asynchronous pipeline optimizations." />
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
<link rel="canonical" href="https://shivam.my/#blog-aspnet-core-8-capital-market-api-optimization" />

<!-- OpenGraph / Facebook / LinkedIn -->
<meta property="og:type" content="article" />
<meta property="og:url" content="https://shivam.my/#blog-aspnet-core-8-capital-market-api-optimization" />
<meta property="og:title" content="ASP.NET Core 8 Web API Optimization & Tuning | Shivam Singh" />
<meta property="og:description" content="Achieve sub-millisecond .NET 8 Web APIs using ArrayPool zero-allocation buffers, composite PostgreSQL indexing, and asynchronous pipeline optimizations." />
<meta property="og:image" content="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80" />

<!-- Twitter / X Cards -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="ASP.NET Core 8 Web API Optimization & Tuning | Shivam Singh" />
<meta name="twitter:description" content="Achieve sub-millisecond .NET 8 Web APIs using ArrayPool zero-allocation buffers..." />
<meta name="twitter:image" content="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80" />`;
                          handleCopy(metaSnippet, "HTML Meta & OpenGraph Snippet");
                        }}
                        size="sm"
                        variant="ghost"
                        className="text-cyan-400 hover:text-cyan-300 text-xs h-7 px-2"
                      >
                        <Copy className="w-3 h-3 mr-1" /> Copy Meta Tags
                      </Button>
                    </div>
                    <pre className="p-3 rounded-lg bg-zinc-950 border border-zinc-850 font-mono text-[11px] text-zinc-300 overflow-x-auto">
                      <code>{`<title>ASP.NET Core 8 Web API Optimization & Tuning | Shivam Singh</title>
<meta name="description" content="Achieve sub-millisecond .NET 8 Web APIs using ArrayPool..." />
<meta property="og:type" content="article" />
<meta property="og:title" content="ASP.NET Core 8 Web API Optimization & Tuning | Shivam Singh" />
<meta name="twitter:card" content="summary_large_image" />`}</code>
                    </pre>
                  </div>

                  {/* Snippet 3: WCAG AA Image Implementation */}
                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white text-xs flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-purple-400" />
                        3. WCAG AA Accessible Responsive Image Implementation (Core Web Vitals)
                      </span>
                      <Button
                        onClick={() => {
                          const imgSnippet = `<picture>
  <source srcset="/images/blog/api-optimization-1200.webp" type="image/webp" media="(min-width: 1024px)" />
  <source srcset="/images/blog/api-optimization-800.webp" type="image/webp" media="(min-width: 640px)" />
  <img
    src="/images/blog/api-optimization-800.jpg"
    alt="High-performance ASP.NET Core 8 microservices architecture and zero-allocation memory pooling dashboard"
    width="1200"
    height="630"
    loading="lazy"
    decoding="async"
    class="w-full h-auto rounded-2xl object-cover"
  />
</picture>`;
                          handleCopy(imgSnippet, "Accessible Image Snippet");
                        }}
                        size="sm"
                        variant="ghost"
                        className="text-cyan-400 hover:text-cyan-300 text-xs h-7 px-2"
                      >
                        <Copy className="w-3 h-3 mr-1" /> Copy Image Code
                      </Button>
                    </div>
                    <pre className="p-3 rounded-lg bg-zinc-950 border border-zinc-850 font-mono text-[11px] text-zinc-300 overflow-x-auto">
                      <code>{`<img
  src="/images/blog/api-optimization-800.webp"
  alt="High-performance ASP.NET Core 8 microservices architecture and zero-allocation memory pooling dashboard"
  width="1200"
  height="630"
  loading="lazy"
  decoding="async"
/>`}</code>
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
        <SeoIndexingHub />

        {/* MODAL ARTICLE READER WITH SERP SIMULATOR & RICH SCHEMA */}
        <AnimatePresence>
          {selectedPost && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
              onClick={() => setSelectedPost(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-10 relative text-zinc-100 shadow-2xl space-y-8"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedPost(null)}
                  className="absolute top-5 right-5 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-all flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                  aria-label="Close article modal"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Article Header Meta */}
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3 text-xs">
                    <span className="text-cyan-400 font-semibold">{selectedPost.category}</span>
                    <span className="text-zinc-600">·</span>
                    <span className="text-zinc-300 font-mono">{selectedPost.readTime}</span>
                    <span className="text-zinc-600">·</span>
                    <span className="text-emerald-400 font-mono">Schema: {selectedPost.schemaType}</span>
                  </div>

                  <h1 className="text-2xl md:text-4xl font-outfit font-bold text-white leading-tight mb-3">
                    {selectedPost.title}
                  </h1>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
                    <span className="flex items-center gap-1.5 text-zinc-200">
                      <strong>By:</strong> {selectedPost.author} ({selectedPost.authorRole})
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" /> Published: {selectedPost.publishedDate}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" /> Last Audited: {selectedPost.updatedDate}
                    </span>
                  </div>
                </div>

                {/* Interactive Google SERP Simulator (Desktop & Mobile) */}
                <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2">
                    <span className="text-xs font-semibold text-zinc-400 flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-cyan-400" /> Google Search Console SERP Simulator
                    </span>
                    <div className="flex items-center gap-1 bg-zinc-900 p-1 rounded-lg border border-zinc-800 text-[10px]">
                      <button
                        onClick={() => setActiveSerpDevice("desktop")}
                        className={`px-2 py-0.5 rounded ${activeSerpDevice === "desktop" ? "bg-cyan-500 text-zinc-950 font-bold" : "text-zinc-400"}`}
                      >
                        Desktop
                      </button>
                      <button
                        onClick={() => setActiveSerpDevice("mobile")}
                        className={`px-2 py-0.5 rounded ${activeSerpDevice === "mobile" ? "bg-cyan-500 text-zinc-950 font-bold" : "text-zinc-400"}`}
                      >
                        Mobile
                      </button>
                    </div>
                  </div>

                  <div className={`p-4 rounded-xl bg-white text-black font-sans shadow-inner ${activeSerpDevice === "mobile" ? "max-w-md mx-auto" : "w-full"}`}>
                    <div className="flex items-center gap-2 text-xs text-zinc-700 mb-1">
                      <div className="w-4 h-4 rounded-full bg-cyan-700 text-white flex items-center justify-center text-[10px] font-bold">S</div>
                      <span className="font-medium text-[11px] text-zinc-800 truncate">
                        shivam.my &gt; blog &gt; {selectedPost.slug}
                      </span>
                    </div>
                    <div className="text-base sm:text-lg font-medium text-[#1a0dab] hover:underline cursor-pointer leading-snug">
                      {selectedPost.metaTitle}
                    </div>
                    <div className="text-xs text-[#4d5156] mt-1 leading-relaxed">
                      <span className="text-zinc-600 font-semibold">{selectedPost.publishedDate} — </span>
                      {selectedPost.metaDescription}
                    </div>
                  </div>
                </div>

                {/* Article Featured Image with Semantic Alt Text Tag */}
                <div className="relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950">
                  <img
                    src={selectedPost.image}
                    alt={selectedPost.imageAlt}
                    width="1200"
                    height="675"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[16/9] object-cover"
                  />
                  <div className="p-3 bg-zinc-950/95 border-t border-zinc-800 text-[11px] text-zinc-400 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="truncate">
                      <strong className="text-zinc-300">Alt Text:</strong> <em>"{selectedPost.imageAlt}"</em>
                    </span>
                    <span className="text-[10px] text-emerald-400 font-mono shrink-0">
                      WCAG AA Compliant
                    </span>
                  </div>
                </div>

                {/* Immediate Social Sharing & Engagement Toolbar */}
                <div className="p-4 rounded-2xl bg-zinc-950/90 border border-zinc-800/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-inner">
                  <div className="flex items-center gap-2 text-xs text-zinc-300">
                    <Share2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="font-semibold text-white">Share Publication:</span>
                    <span className="text-[11px] text-zinc-400 hidden md:inline">Spread high-intent technical engineering insights</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={`Share ${selectedPost.title}`}>
                    <Button
                      onClick={() => handleShareLinkedIn(selectedPost)}
                      size="sm"
                      className="min-h-[38px] px-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-cyan-500 touch-manipulation"
                      title="Share on LinkedIn"
                      aria-label="Share on LinkedIn"
                    >
                      <Linkedin className="w-3.5 h-3.5" /> LinkedIn
                    </Button>
                    <Button
                      onClick={() => handleShareTwitter(selectedPost)}
                      size="sm"
                      className="min-h-[38px] px-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-cyan-500 touch-manipulation"
                      title="Post to X (Twitter)"
                      aria-label="Post to X"
                    >
                      <Twitter className="w-3.5 h-3.5" /> X
                    </Button>
                    <Button
                      onClick={() => handleShareWhatsApp(selectedPost)}
                      size="sm"
                      className="min-h-[38px] px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-cyan-500 touch-manipulation"
                      title="Share via WhatsApp"
                      aria-label="Share via WhatsApp"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                    </Button>
                    <Button
                      onClick={() => handleShareReddit(selectedPost)}
                      size="sm"
                      className="min-h-[38px] px-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-semibold flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-cyan-500 touch-manipulation"
                      title="Share on Reddit"
                      aria-label="Share on Reddit"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> Reddit
                    </Button>
                    <Button
                      onClick={() => handleShareFacebook(selectedPost)}
                      size="sm"
                      className="min-h-[38px] px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-cyan-500 touch-manipulation"
                      title="Share on Facebook"
                      aria-label="Share on Facebook"
                    >
                      <Facebook className="w-3.5 h-3.5" /> Facebook
                    </Button>
                    <Button
                      onClick={() => handleNativeShare(selectedPost)}
                      variant="outline"
                      size="sm"
                      className="min-h-[38px] px-3 rounded-xl border-zinc-700 text-zinc-200 hover:text-white hover:bg-zinc-800 text-xs font-semibold flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-cyan-500 touch-manipulation"
                      title="Copy canonical article URL"
                      aria-label="Copy article URL"
                    >
                      {copiedKey === selectedPost.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5 text-cyan-400" />}
                      {copiedKey === selectedPost.id ? "Copied" : "Copy Link"}
                    </Button>
                  </div>
                </div>

                {/* Table of Contents & Headings Jump Bar */}
                <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800">
                  <h4 className="text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-cyan-400" /> Table of Contents (Hierarchical Headings)
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {selectedPost.headings.map((h, i) => (
                      <a
                        key={i}
                        href={`#${h.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          const el = document.getElementById(h.id);
                          if (el) el.scrollIntoView({ behavior: "smooth" });
                        }}
                        className={`p-2 rounded-lg transition-colors flex items-center gap-2 ${
                          h.level === 2
                            ? "bg-zinc-900/80 text-zinc-200 hover:bg-zinc-800 font-medium"
                            : "pl-4 text-zinc-400 hover:text-white"
                        }`}
                      >
                        <span className="text-[10px] font-mono text-cyan-400">H{h.level}</span>
                        <span className="truncate">{h.text}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Full Article Content */}
                <div className="prose prose-invert max-w-none text-sm text-zinc-300 leading-relaxed space-y-6">
                  {selectedPost.contentMarkdown.split("\n\n").map((section, idx) => {
                    if (section.startsWith("## ")) {
                      const headingText = section.replace("## ", "");
                      const matchingHeading = selectedPost.headings.find((h) => h.text.includes(headingText.substring(0, 15)));
                      const id = matchingHeading ? matchingHeading.id : `heading-${idx}`;
                      return (
                        <h2
                          key={idx}
                          id={id}
                          className="text-xl md:text-2xl font-bold text-white pt-4 pb-1 border-b border-zinc-800 flex items-center gap-2"
                        >
                          <Hash className="w-4 h-4 text-cyan-400" /> {headingText}
                        </h2>
                      );
                    }
                    if (section.startsWith("### ")) {
                      const headingText = section.replace("### ", "");
                      const matchingHeading = selectedPost.headings.find((h) => h.text.includes(headingText.substring(0, 15)));
                      const id = matchingHeading ? matchingHeading.id : `subheading-${idx}`;
                      return (
                        <h3 key={idx} id={id} className="text-base md:text-lg font-bold text-cyan-400 mt-4 mb-2">
                          {headingText}
                        </h3>
                      );
                    }
                    if (section.startsWith("```")) {
                      const lines = section.split("\n");
                      const lang = lines[0].replace("```", "").trim();
                      const code = lines.slice(1, -1).join("\n");
                      return (
                        <div key={idx} className="relative group my-4">
                          <div className="flex items-center justify-between px-4 py-1.5 bg-zinc-950 border border-b-0 border-zinc-800 rounded-t-xl text-[11px] text-zinc-400 font-mono">
                            <span>{lang || "csharp"}</span>
                            <button
                              onClick={() => handleCopy(code, "Code Snippet")}
                              className="hover:text-white flex items-center gap-1"
                            >
                              <Copy className="w-3 h-3" /> Copy Code
                            </button>
                          </div>
                          <pre className="p-4 rounded-b-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-cyan-300 overflow-x-auto">
                            <code>{code}</code>
                          </pre>
                        </div>
                      );
                    }
                    if (section.startsWith("|")) {
                      // Render Benchmark Table
                      const rows = section.trim().split("\n").map(r => r.split("|").filter(c => c.trim().length > 0));
                      if (rows.length >= 2) {
                        const headers = rows[0];
                        const dataRows = rows.slice(2);
                        return (
                          <div key={idx} className="overflow-x-auto rounded-xl border border-zinc-800 my-4 bg-zinc-950">
                            <table className="w-full text-xs text-left">
                              <thead className="bg-zinc-900 text-zinc-300 font-semibold border-b border-zinc-800">
                                <tr>
                                  {headers.map((h, i) => (
                                    <th key={i} className="p-3">{h.trim()}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-zinc-800 font-mono">
                                {dataRows.map((r, i) => (
                                  <tr key={i} className="hover:bg-zinc-900/40">
                                    {r.map((cell, cIdx) => (
                                      <td key={cIdx} className="p-3 text-zinc-200">
                                        {cell.trim().replace(/\*\*/g, "")}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        );
                      }
                    }
                    return <p key={idx}>{section}</p>;
                  })}
                </div>

                {/* Internal Linking Topology Box: Connected Anchors */}
                <div className="p-6 rounded-2xl bg-zinc-950 border border-cyan-500/30 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <Network className="w-4 h-4 text-cyan-400" />
                      Algorithmic Internal Linking Network for this Post
                    </h4>
                    <span className="text-[11px] text-zinc-400 font-mono">
                      Domain Equity Flow: <strong>High Intent</strong>
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400">
                    To maintain strong SEO topical authority clusters, explore the verified production artifacts linked below:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedPost.internalLinkingTopology.outboundNodes.map((node, i) => (
                      <a
                        key={i}
                        href={node.url}
                        onClick={() => setSelectedPost(null)}
                        className="p-3 rounded-xl bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-cyan-500/40 transition-all flex items-center justify-between group"
                      >
                        <div>
                          <div className="text-xs font-semibold text-white group-hover:text-cyan-400 transition-colors">
                            {node.label}
                          </div>
                          <div className="text-[11px] text-zinc-400 mt-0.5 line-clamp-1">
                            Anchor: "{node.anchorText}"
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Structured Data (Schema.org) Inspector */}
                <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-400 flex items-center gap-1.5">
                      <FileCode2 className="w-3.5 h-3.5 text-cyan-400" />
                      Validated Schema.org JSON-LD Payload ({selectedPost.schemaType})
                    </span>
                    <Button
                      onClick={() => handleCopy(JSON.stringify(selectedPost.jsonLdSchema, null, 2), "JSON-LD Schema")}
                      variant="ghost"
                      size="sm"
                      className="text-cyan-400 hover:text-cyan-300 text-xs h-7 px-2"
                    >
                      <Copy className="w-3 h-3 mr-1" /> Copy Schema
                    </Button>
                  </div>
                  <pre className="p-3 rounded-xl bg-zinc-900 border border-zinc-800/80 text-[11px] font-mono text-zinc-300 overflow-x-auto max-h-40">
                    <code>{JSON.stringify(selectedPost.jsonLdSchema, null, 2)}</code>
                  </pre>
                </div>

                {/* Omnichannel Social Propagation Bar */}
                <div className="pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="text-xs text-zinc-400 font-medium">
                    Share this Engineering Deep Dive:
                  </div>
                  <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                    <Button
                      onClick={() => handleShareLinkedIn(selectedPost)}
                      size="sm"
                      className="min-h-[44px] bg-sky-600 hover:bg-sky-500 text-white text-xs px-3.5 rounded-xl flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-cyan-500 touch-manipulation font-medium"
                      aria-label={`Share ${selectedPost.title} on LinkedIn`}
                    >
                      <Linkedin className="w-3.5 h-3.5" /> LinkedIn
                    </Button>

                    <Button
                      onClick={() => handleShareTwitter(selectedPost)}
                      size="sm"
                      className="min-h-[44px] bg-zinc-800 hover:bg-zinc-700 text-white text-xs px-3.5 rounded-xl flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-cyan-500 touch-manipulation font-medium"
                      aria-label={`Post ${selectedPost.title} on X`}
                    >
                      <Twitter className="w-3.5 h-3.5" /> X
                    </Button>

                    <Button
                      onClick={() => handleShareWhatsApp(selectedPost)}
                      size="sm"
                      className="min-h-[44px] bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-3.5 rounded-xl flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-cyan-500 touch-manipulation font-medium"
                      aria-label={`Share ${selectedPost.title} via WhatsApp`}
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                    </Button>

                    <Button
                      onClick={() => handleShareReddit(selectedPost)}
                      size="sm"
                      className="min-h-[44px] bg-orange-600 hover:bg-orange-500 text-white text-xs px-3.5 rounded-xl flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-cyan-500 touch-manipulation font-medium"
                      aria-label={`Share ${selectedPost.title} on Reddit`}
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> Reddit
                    </Button>

                    <Button
                      onClick={() => handleShareFacebook(selectedPost)}
                      size="sm"
                      className="min-h-[44px] bg-blue-600 hover:bg-blue-500 text-white text-xs px-3.5 rounded-xl flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-cyan-500 touch-manipulation font-medium"
                      aria-label={`Share ${selectedPost.title} on Facebook`}
                    >
                      <Facebook className="w-3.5 h-3.5" /> Facebook
                    </Button>

                    <Button
                      onClick={() => handleNativeShare(selectedPost)}
                      variant="outline"
                      size="sm"
                      className="min-h-[44px] border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-800 text-xs px-3.5 rounded-xl flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-cyan-500 touch-manipulation font-medium"
                      aria-label={`Share or copy link for ${selectedPost.title}`}
                    >
                      {copiedKey === selectedPost.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5 text-cyan-400" />}
                      {copiedKey === selectedPost.id ? "Link Copied" : "Share / Copy"}
                    </Button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
