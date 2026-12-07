/**
 * @file DotNetSidebar.tsx
 * @description .NET Learning Library Category Navigator & Metrics Sidebar.
 * Filters architectural topics, toggles between roadmap and bookshelf views,
 * and highlights verified FinTech competencies.
 */

import React from "react";
import {
  Layers,
  Sparkles,
  Server,
  Zap,
  BookOpen,
  Building2,
  Cpu,
  Compass,
  ChevronRight,
  ShieldCheck,
  Search,
  CheckCircle2,
  SlidersHorizontal,
  Bookmark,
  Code2
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export type DotNetCategory = "All" | "Architecture" | "Clean Code" | "FinTech APIs" | "Performance Tuning";
export type DotNetViewMode = "roadmap" | "bookshelf" | "wafttech";

export interface CategoryMeta {
  id: DotNetCategory;
  name: string;
  icon: React.ElementType;
  tagline: string;
  count: number;
  bookCount: number;
  accentColor: string;
  badgeBg: string;
  badgeBorder: string;
  textColor: string;
  description: string;
}

export const DOTNET_CATEGORIES: CategoryMeta[] = [
  {
    id: "All",
    name: "All Disciplines",
    icon: Compass,
    tagline: "Complete Senior .NET Curriculum",
    count: 11,
    bookCount: 20,
    accentColor: "from-indigo-600 to-blue-600",
    badgeBg: "bg-indigo-500/10",
    badgeBorder: "border-indigo-500/30",
    textColor: "text-indigo-400",
    description: "Browse all 11 full-stack progression modules and the complete top 20 engineering classics."
  },
  {
    id: "Architecture",
    name: "Architecture",
    icon: Layers,
    tagline: "Clean Architecture, DDD, CQRS & Microservices",
    count: 4,
    bookCount: 6,
    accentColor: "from-blue-600 to-cyan-600",
    badgeBg: "bg-blue-500/10",
    badgeBorder: "border-blue-500/30",
    textColor: "text-blue-400",
    description: "Domain-centric onion layering, MediatR CQRS, YARP gateways, event-driven choreography & Saga transactions."
  },
  {
    id: "Clean Code",
    name: "Clean Code",
    icon: ShieldCheck,
    tagline: "SOLID Principles, Refactoring & Khorikov Testing",
    count: 3,
    bookCount: 5,
    accentColor: "from-emerald-600 to-teal-600",
    badgeBg: "bg-emerald-500/10",
    badgeBorder: "border-emerald-500/30",
    textColor: "text-emerald-400",
    description: "Writing maintainable, loosely coupled C# with the 5 SOLID rules, composition over inheritance, and reliable tests."
  },
  {
    id: "FinTech APIs",
    name: "FinTech APIs",
    icon: Server,
    tagline: "ASP.NET Core Web API, Polly Resilience & Auth",
    count: 3,
    bookCount: 4,
    accentColor: "from-amber-600 to-orange-600",
    badgeBg: "bg-amber-500/10",
    badgeBorder: "border-amber-500/30",
    textColor: "text-amber-400",
    description: "High-security financial endpoints, Polly circuit breakers, idempotent payment retries, JWT & WaftTech stack."
  },
  {
    id: "Performance Tuning",
    name: "Performance Tuning",
    icon: Zap,
    tagline: "Zero-Allocation Span<T>, EF Core 8 & SQL Indexes",
    count: 4,
    bookCount: 5,
    accentColor: "from-purple-600 to-pink-600",
    badgeBg: "bg-purple-500/10",
    badgeBorder: "border-purple-500/30",
    textColor: "text-purple-400",
    description: "C# 12 memory slicing, GC Gen 0/1/2/LOH tuning, EF Core AsNoTracking & split queries, and SQL Server B-Tree indexes."
  }
];

interface DotNetSidebarProps {
  selectedCategory: DotNetCategory;
  onSelectCategory: (category: DotNetCategory) => void;
  activeView: DotNetViewMode;
  onSelectView: (view: DotNetViewMode) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  matchingCount?: number;
}

export function DotNetSidebar({
  selectedCategory,
  onSelectCategory,
  activeView,
  onSelectView,
  searchQuery,
  onSearchChange,
  matchingCount
}: DotNetSidebarProps) {
  return (
    <aside className="w-full lg:w-72 xl:w-80 shrink-0 space-y-6">
      {/* Sidebar Container */}
      <div className="bg-zinc-900/80 border border-zinc-800/90 rounded-2xl p-5 shadow-2xl backdrop-blur-md sticky top-24">
        {/* Header Branding */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white tracking-tight">.NET Hub Navigator</h3>
              <p className="text-[11px] text-zinc-400">Senior Curriculum & Prep</p>
            </div>
          </div>
          <Badge className="bg-indigo-500/15 text-indigo-300 border-indigo-500/30 text-[10px] px-2 py-0.5">
            .NET 8
          </Badge>
        </div>

        {/* Real-time Search Box */}
        <div className="mt-4 relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search concepts, books, APIs..."
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-zinc-950/70 border border-zinc-800 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-zinc-400 hover:text-zinc-200 bg-zinc-800 rounded px-1.5 py-0.5"
            >
              Clear
            </button>
          )}
        </div>

        {/* Primary Categories (The core user request) */}
        <div className="mt-6 space-y-1.5">
          <div className="flex items-center justify-between px-2 mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
              <SlidersHorizontal className="w-3 h-3 text-indigo-400" />
              Core Categories
            </span>
            {matchingCount !== undefined && (
              <span className="text-[10px] text-zinc-400 font-mono">
                {matchingCount} items
              </span>
            )}
          </div>

          {DOTNET_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => {
                  onSelectCategory(cat.id);
                  if (activeView === "wafttech") {
                    onSelectView("roadmap");
                  }
                }}
                className={`w-full group text-left px-3 py-2.5 min-h-[44px] rounded-xl transition-all flex items-center justify-between border touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 ${
                  isSelected
                    ? "bg-gradient-to-r from-indigo-950/90 to-zinc-900 border-indigo-500/50 shadow-md shadow-indigo-900/20 text-white"
                    : "bg-zinc-950/30 border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40 hover:border-zinc-800"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? "bg-indigo-600 text-white shadow-sm"
                        : "bg-zinc-800/80 text-zinc-400 group-hover:text-indigo-300 group-hover:bg-zinc-800"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-semibold truncate ${isSelected ? "text-white" : "text-zinc-300"}`}>
                        {cat.name}
                      </span>
                      {cat.id === "FinTech APIs" && (
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono">
                          FinTech
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-zinc-400 truncate mt-0.5">
                      {cat.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 ml-2">
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md border ${
                      isSelected
                        ? "bg-indigo-500/20 text-indigo-300 border-indigo-500/40"
                        : "bg-zinc-800/60 text-zinc-400 border-zinc-700/60"
                    }`}
                  >
                    {cat.count}
                  </span>
                  <ChevronRight
                    className={`w-3.5 h-3.5 transition-transform ${
                      isSelected ? "text-indigo-400 translate-x-0.5" : "text-zinc-600 group-hover:text-zinc-400"
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* View Switcher Hubs */}
        <div className="mt-6 pt-5 border-t border-zinc-800/80 space-y-1.5">
          <div className="px-2 mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
              <Compass className="w-3 h-3 text-indigo-400" />
              Specialized Views
            </span>
          </div>

          {/* View 1: Top 20 Bookshelf */}
          <button
            onClick={() => onSelectView("bookshelf")}
            className={`w-full text-left px-3 py-2.5 min-h-[44px] rounded-xl transition-all flex items-center justify-between border touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 ${
              activeView === "bookshelf"
                ? "bg-gradient-to-r from-amber-950/80 to-zinc-900 border-amber-500/50 shadow-md text-white"
                : "bg-zinc-950/30 border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40 hover:border-zinc-800"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                  activeView === "bookshelf" ? "bg-amber-600 text-white" : "bg-zinc-800/80 text-zinc-400"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="text-xs font-semibold block">Top 20 Engineering Books</span>
                <span className="text-[10px] text-amber-400/90 font-medium">5 Physical Stack + 15 Classics</span>
              </div>
            </div>
            <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30 text-[9px] px-1.5 py-0.5">
              Photo
            </Badge>
          </button>

          {/* View 2: Interview Roadmap */}
          <button
            onClick={() => onSelectView("roadmap")}
            className={`w-full text-left px-3 py-2.5 min-h-[44px] rounded-xl transition-all flex items-center justify-between border touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 ${
              activeView === "roadmap"
                ? "bg-gradient-to-r from-indigo-950/80 to-zinc-900 border-indigo-500/50 shadow-md text-white"
                : "bg-zinc-950/30 border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40 hover:border-zinc-800"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                  activeView === "roadmap" ? "bg-indigo-600 text-white" : "bg-zinc-800/80 text-zinc-400"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="text-xs font-semibold block">Interview Roadmap</span>
                <span className="text-[10px] text-zinc-400">Sequential 11-Stage Ladder</span>
              </div>
            </div>
            <span className="text-[10px] font-mono text-zinc-400">11 Steps</span>
          </button>

          {/* View 3: WaftTech Hub & Sandbox */}
          <button
            onClick={() => onSelectView("wafttech")}
            className={`w-full text-left px-3 py-2.5 min-h-[44px] rounded-xl transition-all flex items-center justify-between border touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 ${
              activeView === "wafttech"
                ? "bg-gradient-to-r from-blue-950/80 to-zinc-900 border-blue-500/50 shadow-md text-white"
                : "bg-zinc-950/30 border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40 hover:border-zinc-800"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                  activeView === "wafttech" ? "bg-blue-600 text-white" : "bg-zinc-800/80 text-zinc-400"
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="text-xs font-semibold block">WaftTech Lalitpur Hub</span>
                <span className="text-[10px] text-emerald-400/90 font-medium">Company Prep & C# Sandbox</span>
              </div>
            </div>
            <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30 text-[9px] px-1.5 py-0.5">
              Sandbox
            </Badge>
          </button>
        </div>

        {/* Selected Category Highlights Card */}
        {selectedCategory !== "All" && (
          <div className="mt-6 p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-800 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400">
                Focus Discipline
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              {DOTNET_CATEGORIES.find(c => c.id === selectedCategory)?.description}
            </p>
          </div>
        )}

        {/* Quick Reading Stack Reference */}
        <div className="mt-5 p-3 rounded-xl bg-gradient-to-br from-zinc-900 to-black border border-zinc-800/80 text-[11px] text-zinc-400 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bookmark className="w-3.5 h-3.5 text-amber-400" />
            <span>Photo Stack Literature</span>
          </div>
          <button
            onClick={() => onSelectView("bookshelf")}
            className="text-[10px] text-indigo-400 hover:text-indigo-300 font-semibold underline underline-offset-2"
          >
            Explore 20 Books →
          </button>
        </div>
      </div>
    </aside>
  );
}
