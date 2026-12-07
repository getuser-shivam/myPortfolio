/**
 * @file useGoogleOptimize.ts
 * @description React hook for dynamic Google Optimize A/B testing, variant assignment, and conversion tracking.
 */

import { useState, useEffect } from "react";
import { trackOptimizeConversion, trackGAEvent } from "@/lib/gtag";

export interface OptimizeVariant {
  id: string;
  name: string;
  weight: number;
  conversions: number;
  impressions: number;
}

export interface OptimizeExperiment {
  id: string;
  name: string;
  status: "active" | "draft" | "ended";
  hypothesis: string;
  variants: OptimizeVariant[];
  winningVariant: string;
  conversionLiftPercent: string;
}

export function useGoogleOptimize(experimentId: string, defaultVariantId = "control") {
  const [variantId, setVariantId] = useState<string>(() => {
    try {
      const stored = localStorage.getItem(`google_optimize_${experimentId}`);
      return stored || defaultVariantId;
    } catch {
      return defaultVariantId;
    }
  });

  const [experiment, setExperiment] = useState<OptimizeExperiment | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadExperiment() {
      try {
        const res = await fetch("/api/optimize/experiments");
        if (res.ok) {
          const list: OptimizeExperiment[] = await res.json();
          const match = list.find((e) => e.id === experimentId);
          if (match && isMounted) {
            setExperiment(match);
            
            // Check if user already has an assigned variant or use winning variant
            const existing = localStorage.getItem(`google_optimize_${experimentId}`);
            if (!existing) {
              const assigned = match.winningVariant || match.variants[0]?.id || defaultVariantId;
              setVariantId(assigned);
              try {
                localStorage.setItem(`google_optimize_${experimentId}`, assigned);
              } catch {}
            } else {
              setVariantId(existing);
            }
          }
        }
      } catch {
        // Fallback to default
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadExperiment();

    return () => {
      isMounted = false;
    };
  }, [experimentId, defaultVariantId]);

  const selectVariant = (newVariantId: string) => {
    setVariantId(newVariantId);
    try {
      localStorage.setItem(`google_optimize_${experimentId}`, newVariantId);
    } catch {}
    trackGAEvent("optimize_variant_selected", experimentId, newVariantId);
  };

  const triggerConversion = (conversionAction = "conversion") => {
    trackOptimizeConversion(experimentId, variantId);
    trackGAEvent("optimize_conversion_logged", experimentId, `${variantId}:${conversionAction}`);
  };

  return {
    variantId,
    experiment,
    isLoading,
    selectVariant,
    triggerConversion,
  };
}
