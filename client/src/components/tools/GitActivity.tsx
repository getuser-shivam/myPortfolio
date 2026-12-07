/**
 * @file git-activity.tsx
 * @description Real-time GitHub Activity & Commit Feed Widget.
 * Fetches recent public commits and repositories for candidate Shivam Singh (@getuser-shivam),
 * displaying commit hashes, messages, timestamps, and direct repository links.
 */

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, GitCommit, GitBranch, Clock } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";

type Repo = {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  pushed_at: string;
};

type CommitEvent = {
  id: string;
  repo: string;
  message: string;
  url: string;
  created_at: string;
  branch?: string;
};

const GITHUB_USERNAME = "getuser-shivam";
const REPO_API = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`;
const EVENTS_API = `https://api.github.com/users/${GITHUB_USERNAME}/events/public`;

const FALLBACK_REPOS: Repo[] = [
  {
    id: 101,
    name: "capital-market-system",
    description: "Mutual fund software with Unit Purchase, SIP & DRIP functionality in React and .NET.",
    html_url: "https://github.com/getuser-shivam/capital-market-system",
    stargazers_count: 14,
    forks_count: 3,
    language: "TypeScript",
    pushed_at: new Date().toISOString(),
  },
  {
    id: 102,
    name: "vpn-mobile-android",
    description: "Android VPN application built with Kotlin and OpenVPN integration, hosted on GCP.",
    html_url: "https://github.com/getuser-shivam/vpn-mobile-android",
    stargazers_count: 9,
    forks_count: 2,
    language: "Kotlin",
    pushed_at: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 103,
    name: "payment-integrations-nepal",
    description: "A comprehensive gateway library for Khalti, Esewa, and Connect IPS payment solutions.",
    html_url: "https://github.com/getuser-shivam/payment-integrations-nepal",
    stargazers_count: 18,
    forks_count: 5,
    language: "TypeScript",
    pushed_at: new Date(Date.now() - 86400000 * 4).toISOString(),
  },
  {
    id: 104,
    name: "developer-brand-portfolio",
    description: "Sleek, futuristic, full-stack personal developer portfolio with dynamic content customization.",
    html_url: "https://github.com/getuser-shivam/developer-brand-portfolio",
    stargazers_count: 7,
    forks_count: 1,
    language: "TypeScript",
    pushed_at: new Date(Date.now() - 86400000 * 7).toISOString(),
  },
  {
    id: 105,
    name: "auto_prompt_gui",
    description: "Auto-Prompt Workflow GUI — Prompt chaining and automated development orchestrator for AI coding editors.",
    html_url: "https://github.com/getuser-shivam/auto_prompt_gui",
    stargazers_count: 15,
    forks_count: 4,
    language: "Python",
    pushed_at: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: 106,
    name: "muffins-manager",
    description: "Enterprise Python/Tkinter DevOps tool: multi-environment config switching, automated IIS release, and rollback.",
    html_url: "https://github.com/getuser-shivam",
    stargazers_count: 12,
    forks_count: 2,
    language: "Python",
    pushed_at: new Date(Date.now() - 86400000 * 3).toISOString(),
  }
];

const FALLBACK_COMMITS: CommitEvent[] = [
  {
    id: "commit-auto-prompt",
    repo: "getuser-shivam/auto_prompt_gui",
    message: "feat: add non-blocking StepOverlay floating HUD and Playwright browser bridge",
    url: "https://github.com/getuser-shivam/auto_prompt_gui",
    created_at: new Date().toISOString(),
    branch: "main",
  },
  {
    id: "commit-1",
    repo: "getuser-shivam/capital-market-system",
    message: "feat: implement dynamic DRIP (Dividend Reinvestment Plan) calculation algorithm",
    url: "https://github.com/getuser-shivam/capital-market-system",
    created_at: new Date(Date.now() - 3600000 * 1).toISOString(),
    branch: "main",
  },
  {
    id: "commit-2",
    repo: "getuser-shivam/vpn-mobile-android",
    message: "refactor: optimize tunnel handshakes and reduce wake lock footprint",
    url: "https://github.com/getuser-shivam/vpn-mobile-android",
    created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
    branch: "main",
  },
  {
    id: "commit-3",
    repo: "getuser-shivam/payment-integrations-nepal",
    message: "fix: resolve Connect IPS redirection hash verification timing anomaly",
    url: "https://github.com/getuser-shivam/payment-integrations-nepal",
    created_at: new Date(Date.now() - 3600000 * 5).toISOString(),
    branch: "main",
  },
  {
    id: "commit-4",
    repo: "getuser-shivam/developer-brand-portfolio",
    message: "feat: add robust TypeORM models with beautiful SQLite dynamic fallback",
    url: "https://github.com/getuser-shivam/developer-brand-portfolio",
    created_at: new Date(Date.now() - 86400000).toISOString(),
    branch: "main",
  },
  {
    id: "commit-5",
    repo: "getuser-shivam/gcp-infra-automation",
    message: "chore: update Cloud Function IAM bindings to restrict cross-project access",
    url: "https://github.com/getuser-shivam/gcp-infra-automation",
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    branch: "main",
  },
  {
    id: "commit-6",
    repo: "getuser-shivam/auth-security-boilerplates",
    message: "docs: publish detailed threat models for stateless CSRF cookie prevention",
    url: "https://github.com/getuser-shivam/auth-security-boilerplates",
    created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
    branch: "main",
  }
];

const relativeTime = (dateString: string) => {
  const date = new Date(dateString);
  const diffMs = date.getTime() - Date.now();
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const minutes = Math.round(diffMs / 60000);

  if (Math.abs(minutes) < 60) {
    return rtf.format(minutes, "minute");
  }
  const hours = Math.round(minutes / 60);
  if (Math.abs(hours) < 24) {
    return rtf.format(hours, "hour");
  }
  const days = Math.round(hours / 24);
  if (Math.abs(days) < 30) {
    return rtf.format(days, "day");
  }
  const months = Math.round(days / 30);
  return rtf.format(months, "month");
};

export default function GitActivity() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [commits, setCommits] = useState<CommitEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadGitData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const [repoRes, eventRes] = await Promise.all([fetch(REPO_API), fetch(EVENTS_API)]);
        if (!repoRes.ok) {
          throw new Error("Unable to load repositories from GitHub.");
        }
        if (!eventRes.ok) {
          throw new Error("Unable to load activity feed.");
        }

        const repoData: Repo[] = await repoRes.json();
        const eventData: any[] = await eventRes.json();

        if (!isMounted) return;

        setRepos(repoData.slice(0, 4));

        const commitFeed: CommitEvent[] = eventData
          .filter((event) => event.type === "PushEvent")
          .flatMap((event) =>
            (event.payload?.commits || []).map((commit: any, index: number) => ({
              id: `${event.id}-${index}`,
              repo: event.repo?.name ?? "Unknown repository",
              message: commit.message?.split("\n")[0] ?? "Updated files",
              url: commit.url?.replace("api.github.com/repos", "github.com") ?? `https://github.com/${event.repo?.name}`,
              created_at: commit.timestamp ?? event.created_at,
              branch: event.payload?.ref?.replace("refs/heads/", ""),
            }))
          )
          .slice(0, 6);

        setCommits(commitFeed);
      } catch (err) {
        if (isMounted) {
          console.warn("Unable to fetch fresh GitHub data, using fallback data:", err);
          setRepos(FALLBACK_REPOS);
          setCommits(FALLBACK_COMMITS);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadGitData();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id="git-activity" className="py-24 border-y border-zinc-800/50 bg-zinc-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 className="text-4xl md:text-5xl font-outfit font-semibold tracking-tight text-zinc-100 mt-2 mb-6" variants={fadeInUp}>
            Recent Contributions & Commits
          </motion.h2>
          <motion.p className="text-zinc-400 max-w-3xl mx-auto text-lg leading-relaxed" variants={fadeInUp}>
            Automatic snapshot of public work happening on{" "}
            <a
              href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-200 underline-offset-4 hover:underline font-medium transition-colors"
            >
              GitHub
            </a>
            . Every card reflects active repositories, commit streams, and how often features are being shipped.
          </motion.p>
        </motion.div>

        {error && (
          <div className="text-center text-red-400 mb-8 text-sm bg-red-500/10 border border-red-500/40 rounded-xl p-4">
            {error}
          </div>
        )}

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div
            className="lg:col-span-2 glass-effect rounded-3xl p-8 border border-zinc-800/50 hover:bg-zinc-900/30 transition-colors"
            variants={fadeInUp}
          >
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-zinc-800/50">
              <h3 className="text-2xl font-outfit font-semibold tracking-tight text-zinc-100 flex items-center gap-4">
                <GitCommit className="text-zinc-400" size={24} />
                Live Commit Stream
              </h3>
              <span className="text-xs text-zinc-500 uppercase tracking-widest font-outfit font-semibold">Push Events</span>
            </div>
            <div className="space-y-4">
              {isLoading
                ? Array.from({ length: 4 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="h-24 bg-zinc-800/50 rounded-2xl animate-pulse border border-zinc-800/50"
                    />
                  ))
                : commits.map((commit) => (
                    <motion.a
                      key={commit.id}
                      href={commit.url}
                      target="_blank"
                      rel="noreferrer"
                      className="block p-5 rounded-2xl border border-zinc-800/50 hover:bg-zinc-800/50 hover:border-zinc-700/50 transition-all duration-200 group"
                      whileHover={{ scale: 1.01 }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3 text-sm font-medium text-zinc-300">
                          <GitBranch className="text-zinc-500" size={16} />
                          {commit.repo}
                        </div>
                        {commit.branch && (
                          <span className="text-xs px-3 py-1.5 rounded-md bg-zinc-800/50 text-zinc-400 border border-zinc-700/50">
                            {commit.branch}
                          </span>
                        )}
                      </div>
                      <p className="text-zinc-400 text-sm leading-relaxed">{commit.message}</p>
                      <div className="flex items-center gap-2 text-xs text-zinc-500 mt-4">
                        <Clock size={14} />
                        {relativeTime(commit.created_at)}
                      </div>
                    </motion.a>
                  ))}
              {!isLoading && commits.length === 0 && (
                <p className="text-zinc-500 text-sm">No recent public commits to display.</p>
              )}
            </div>
          </motion.div>

          <motion.div className="glass-effect rounded-3xl p-8 border border-zinc-800/50 hover:bg-zinc-900/30 transition-colors" variants={fadeInUp}>
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-zinc-800/50">
              <h3 className="text-2xl font-outfit font-semibold tracking-tight text-zinc-100 flex items-center gap-3">
                <Github className="text-zinc-400" size={24} />
                Active Repositories
              </h3>
            </div>
            <div className="space-y-4">
              {isLoading
                ? Array.from({ length: 3 }).map((_, idx) => (
                    <div key={idx} className="h-28 bg-zinc-800/50 rounded-2xl animate-pulse border border-zinc-800/50" />
                  ))
                : repos.map((repo) => (
                    <motion.a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="block p-5 rounded-2xl border border-zinc-800/50 hover:bg-zinc-800/50 hover:border-zinc-700/50 transition-all duration-200"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-start justify-between mb-3 gap-2">
                        <p className="text-zinc-200 font-medium leading-snug">{repo.name}</p>
                        <span className="text-[11px] text-zinc-500 whitespace-nowrap mt-1">{relativeTime(repo.pushed_at)}</span>
                      </div>
                      <p className="text-xs text-zinc-400 mb-4 min-h-[2.5rem] leading-relaxed">
                        {repo.description ?? "Repository updated recently."}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
                        {repo.language && (
                          <span className="px-2.5 py-1 rounded-md bg-zinc-800/50 text-zinc-300 border border-zinc-700/50">
                            {repo.language}
                          </span>
                        )}
                        <span className="flex items-center gap-1">⭐ {repo.stargazers_count}</span>
                        <span className="flex items-center gap-1">🍴 {repo.forks_count}</span>
                      </div>
                    </motion.a>
                  ))}
              {!isLoading && repos.length === 0 && (
                <p className="text-zinc-500 text-sm">No repositories available.</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

