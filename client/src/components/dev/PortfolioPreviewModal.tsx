import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Smartphone,
  Tablet,
  Monitor,
  ExternalLink,
  RefreshCw,
  Eye,
  Maximize2
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface PortfolioPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PortfolioPreviewModal({ isOpen, onClose }: PortfolioPreviewModalProps) {
  const [deviceMode, setDeviceMode] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [iframeKey, setIframeKey] = useState(0);

  if (!isOpen) return null;

  const getFrameDimensions = () => {
    switch (deviceMode) {
      case "mobile":
        return "w-[375px] h-[667px] rounded-[36px] border-[8px] border-zinc-700 shadow-2xl";
      case "tablet":
        return "w-[768px] h-[680px] rounded-[24px] border-[6px] border-zinc-700 shadow-2xl";
      case "desktop":
      default:
        return "w-full h-[720px] rounded-xl border border-zinc-800 shadow-2xl";
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          className="relative z-10 w-full max-w-6xl max-h-[95vh] bg-zinc-950 border border-zinc-800 rounded-2xl flex flex-col overflow-hidden shadow-2xl"
        >
          {/* Top Control Bar */}
          <div className="flex items-center justify-between p-3 sm:p-4 border-b border-zinc-800 bg-zinc-900/90">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-bold text-white">Live Portfolio Simulator</h3>
              <span className="hidden sm:inline-block text-[11px] text-zinc-400">
                • Real-time responsive visual tester
              </span>
            </div>

            {/* Device Switcher */}
            <div className="flex items-center gap-1 bg-zinc-950 p-1 rounded-lg border border-zinc-800">
              <button
                onClick={() => setDeviceMode("desktop")}
                className={`p-1.5 rounded text-xs transition-colors flex items-center gap-1 ${
                  deviceMode === "desktop" ? "bg-zinc-800 text-cyan-300 font-semibold" : "text-zinc-400 hover:text-white"
                }`}
                title="Desktop View"
              >
                <Monitor className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Desktop</span>
              </button>
              <button
                onClick={() => setDeviceMode("tablet")}
                className={`p-1.5 rounded text-xs transition-colors flex items-center gap-1 ${
                  deviceMode === "tablet" ? "bg-zinc-800 text-cyan-300 font-semibold" : "text-zinc-400 hover:text-white"
                }`}
                title="Tablet View"
              >
                <Tablet className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Tablet</span>
              </button>
              <button
                onClick={() => setDeviceMode("mobile")}
                className={`p-1.5 rounded text-xs transition-colors flex items-center gap-1 ${
                  deviceMode === "mobile" ? "bg-zinc-800 text-cyan-300 font-semibold" : "text-zinc-400 hover:text-white"
                }`}
                title="Mobile View"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Mobile</span>
              </button>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIframeKey((prev) => prev + 1)}
                className="h-8 text-xs text-zinc-400 hover:text-white"
                title="Reload Preview"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </Button>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="h-8 text-xs bg-zinc-900 border-zinc-700 text-cyan-300 hover:text-white"
              >
                <a href="/" target="_blank" rel="noreferrer">
                  <ExternalLink className="w-3.5 h-3.5 mr-1" />
                  <span className="hidden sm:inline">Open in New Tab</span>
                </a>
              </Button>
              <button
                onClick={onClose}
                className="p-1 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Iframe Viewport Container */}
          <div className="flex-1 bg-zinc-900/50 p-4 flex items-center justify-center overflow-auto">
            <div className={`transition-all duration-300 overflow-hidden bg-black ${getFrameDimensions()}`}>
              <iframe
                key={iframeKey}
                src="/"
                title="Portfolio Live Preview"
                className="w-full h-full border-0 bg-zinc-950"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
