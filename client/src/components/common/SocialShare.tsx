/**
 * @file social-share.tsx
 * @description Social Media Sharing & Syndication Action Toolbar.
 * Provides accessible 1-click sharing buttons for LinkedIn, X (Twitter),
 * WhatsApp, Facebook, Reddit, and clipboard URL copying with visual feedback.
 */

import { motion } from "framer-motion";
import { Twitter, Linkedin, Link2, Share2, Facebook, MessageSquare, MessageCircle, Check } from "lucide-react";
import { useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { trackSocialShare } from "@/lib/gtag";

export default function SocialShare({
  title,
  url,
  category = "FinTech Engineering",
}: {
  title: string;
  url: string;
  category?: string;
}) {
  const [copied, setCopied] = useState(false);

  const shareText = `Check out: "${title}" by Shivam Singh (#DotNet8 #FinTech #FullStack)`;
  const encodedTitle = encodeURIComponent(shareText);
  const encodedUrl = encodeURIComponent(url);

  const shareLinks = {
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + "\n" + url)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    reddit: `https://www.reddit.com/submit?url=${encodedUrl}&title=${encodeURIComponent(title)}`,
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-zinc-800/80">
      <span className="text-[11px] text-zinc-400 font-medium uppercase tracking-wider mr-1 flex items-center gap-1.5 shrink-0">
        <Share2 size={12} className="text-cyan-400" /> Share
      </span>
      <TooltipProvider delayDuration={200}>
        {/* LinkedIn */}
        <Tooltip>
          <TooltipTrigger asChild>
            <motion.a
              href={shareLinks.linkedin}
              onClick={() => trackSocialShare("linkedin", url)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share ${title} on LinkedIn`}
              className="w-9 h-9 min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] flex items-center justify-center rounded-xl bg-zinc-900/90 text-zinc-400 hover:text-sky-400 hover:bg-sky-500/10 transition-colors border border-zinc-800 hover:border-sky-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              <Linkedin size={14} />
            </motion.a>
          </TooltipTrigger>
          <TooltipContent className="bg-zinc-900 border-zinc-800 text-zinc-100 text-xs">
            <p>Share on LinkedIn</p>
          </TooltipContent>
        </Tooltip>

        {/* X / Twitter */}
        <Tooltip>
          <TooltipTrigger asChild>
            <motion.a
              href={shareLinks.twitter}
              onClick={() => trackSocialShare("twitter", url)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Post ${title} on X (Twitter)`}
              className="w-9 h-9 min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] flex items-center justify-center rounded-xl bg-zinc-900/90 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors border border-zinc-800 hover:border-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              <Twitter size={14} />
            </motion.a>
          </TooltipTrigger>
          <TooltipContent className="bg-zinc-900 border-zinc-800 text-zinc-100 text-xs">
            <p>Share on X</p>
          </TooltipContent>
        </Tooltip>

        {/* WhatsApp */}
        <Tooltip>
          <TooltipTrigger asChild>
            <motion.a
              href={shareLinks.whatsapp}
              onClick={() => trackSocialShare("whatsapp", url)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Send ${title} via WhatsApp`}
              className="w-9 h-9 min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] flex items-center justify-center rounded-xl bg-zinc-900/90 text-zinc-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-colors border border-zinc-800 hover:border-emerald-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageCircle size={14} />
            </motion.a>
          </TooltipTrigger>
          <TooltipContent className="bg-zinc-900 border-zinc-800 text-zinc-100 text-xs">
            <p>Share via WhatsApp</p>
          </TooltipContent>
        </Tooltip>

        {/* Reddit */}
        <Tooltip>
          <TooltipTrigger asChild>
            <motion.a
              href={shareLinks.reddit}
              onClick={() => trackSocialShare("reddit", url)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share ${title} on Reddit`}
              className="w-9 h-9 min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] flex items-center justify-center rounded-xl bg-zinc-900/90 text-zinc-400 hover:text-orange-400 hover:bg-orange-500/10 transition-colors border border-zinc-800 hover:border-orange-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageSquare size={14} />
            </motion.a>
          </TooltipTrigger>
          <TooltipContent className="bg-zinc-900 border-zinc-800 text-zinc-100 text-xs">
            <p>Share on Reddit</p>
          </TooltipContent>
        </Tooltip>

        {/* Facebook */}
        <Tooltip>
          <TooltipTrigger asChild>
            <motion.a
              href={shareLinks.facebook}
              onClick={() => trackSocialShare("facebook", url)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share ${title} on Facebook`}
              className="w-9 h-9 min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] flex items-center justify-center rounded-xl bg-zinc-900/90 text-zinc-400 hover:text-blue-400 hover:bg-blue-500/10 transition-colors border border-zinc-800 hover:border-blue-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              <Facebook size={14} />
            </motion.a>
          </TooltipTrigger>
          <TooltipContent className="bg-zinc-900 border-zinc-800 text-zinc-100 text-xs">
            <p>Share on Facebook</p>
          </TooltipContent>
        </Tooltip>

        {/* Copy Link */}
        <Tooltip>
          <TooltipTrigger asChild>
            <motion.button
              onClick={handleCopyLink}
              aria-label="Copy canonical URL"
              className="w-9 h-9 min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] flex items-center justify-center rounded-xl bg-zinc-900/90 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors border border-zinc-800 hover:border-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              {copied ? (
                <Check size={14} className="text-emerald-400" />
              ) : (
                <Link2 size={14} />
              )}
            </motion.button>
          </TooltipTrigger>
          <TooltipContent className="bg-zinc-900 border-zinc-800 text-zinc-100 text-xs">
            <p>{copied ? "Copied!" : "Copy Link"}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
}
