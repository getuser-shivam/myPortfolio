/**
 * @file footer.tsx
 * @description Standard application footer displaying copyright, ISO 9001 accreditation note,
 * verified engineering references, and direct navigation links.
 */

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Globe, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="pt-12 pb-24 md:py-12 border-t border-zinc-800/60 bg-background mt-12 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Navigation & Utilities */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-zinc-900 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white tracking-tight">Shivam Singh</span>
            <span aria-hidden="true" className="text-zinc-700">·</span>
            <span className="text-zinc-400">Full-Stack &amp; FinTech .NET Engineer (PCS Capital)</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-2 text-zinc-400">
            <Link
              to="/google-suite"
              className="hover:text-cyan-300 transition-colors flex items-center gap-1.5 font-medium text-cyan-400 px-2.5 py-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Google Suite (GSC·GA4·Optimize)</span>
            </Link>
            <span aria-hidden="true" className="text-zinc-700 hidden sm:inline">·</span>
            <Link
              to="/google-sites"
              className="hover:text-zinc-200 transition-colors flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span>Google Sites UX Audit</span>
            </Link>
            <span aria-hidden="true" className="text-zinc-700 hidden sm:inline">·</span>
            <a
              href="#projects"
              className="hover:text-zinc-200 transition-colors px-2.5 py-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              Flagship Systems
            </a>
            <span aria-hidden="true" className="text-zinc-700 hidden sm:inline">·</span>
            <a
              href="#recruiter-match"
              className="hover:text-zinc-200 transition-colors px-2.5 py-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              Recruiter Dossier
            </a>
            <span aria-hidden="true" className="text-zinc-700 hidden sm:inline">·</span>
            <a
              href="#resume"
              className="hover:text-zinc-200 transition-colors px-2.5 py-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              Official ATS CV
            </a>
            <span aria-hidden="true" className="text-zinc-700 hidden sm:inline">·</span>
            <a
              href="#cover-letter"
              onClick={() => {
                window.dispatchEvent(new CustomEvent("switch-resume-view", { detail: { view: "cover-letter" } }));
              }}
              className="hover:text-cyan-300 transition-colors px-2.5 py-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              Cover Letter Studio
            </a>
            <span aria-hidden="true" className="text-zinc-700 hidden sm:inline">·</span>
            <a
              href="#company-info"
              onClick={() => {
                window.dispatchEvent(new CustomEvent("switch-resume-view", { detail: { view: "company-info" } }));
              }}
              className="hover:text-emerald-300 transition-colors px-2.5 py-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              Company Info &amp; PCS Dossier
            </a>
            <span aria-hidden="true" className="text-zinc-700 hidden sm:inline">·</span>
            <a
              href="#contact"
              className="hover:text-zinc-200 transition-colors px-2.5 py-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              Contact
            </a>
          </div>
        </div>

        {/* Legal & Accreditation */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500/80" />
            <span>Nepal Engineering Council Licensed · ISO 9001:2015 Compliant Systems</span>
          </div>

          <div className="flex items-center gap-3">
            <span>&copy; 2026 Shivam Singh. All rights reserved.</span>
            <span aria-hidden="true" className="text-zinc-700">·</span>
            <a href="mailto:getuser.shivam@gmail.com" className="hover:text-cyan-400 transition-colors">
              getuser.shivam@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
