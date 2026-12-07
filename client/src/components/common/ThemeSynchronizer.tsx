/**
 * @file ThemeSynchronizer.tsx
 * @description Global CSS Variables & Theme Synchronizer.
 * Queries active system themes and applies CSS custom properties (colors, fonts, animations)
 * across the document root dynamically with fallback support.
 */

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

interface ThemeColors {
  background?: string;
  foreground?: string;
  primary?: string;
  secondary?: string;
  accent?: string;
  dark?: string;
  darkBlue?: string;
  darkNavy?: string;
  cyan?: string;
  text?: string;
  [key: string]: string | undefined;
}

interface ThemeFonts {
  heading?: string;
  body?: string;
  code?: string;
  [key: string]: string | undefined;
}

interface ThemeAnimations {
  transition?: string;
  [key: string]: string | undefined;
}

interface Theme {
  id: number;
  name: string;
  displayName: string;
  isActive: boolean;
  colors: ThemeColors;
  fonts?: ThemeFonts | null;
  animations?: ThemeAnimations | null;
}

// Convert common CSS color formats (hex, rgb, hsl, etc.) to raw space-separated HSL values that Tailwind expects: "H S% L%"
function parseToRawHsl(color: string | undefined): string {
  if (!color) return "";
  
  color = color.trim().toLowerCase();
  
  // 1. Raw HSL values already format space-separated (e.g. "188 85% 49%")
  if (/^\d+(\.\d+)?\s+\d+(\.\d+)?%\s+\d+(\.\d+)?%$/.test(color)) {
    return color;
  }
  
  // 2. hsl(...) or hsla(...) format
  const hslMatch = color.match(/hsla?\(\s*(\d+(?:\.\d+)?)(?:deg)?\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)(?:\s*,\s*[\d.]+)?\s*\)/) ||
                   color.match(/hsla?\(\s*(\d+(?:\.\d+)?)(?:deg)?\s+(\d+(?:\.\d+)?%)\s+(\d+(?:\.\d+)?%)(?:\s*\/\s*[\d.%]+)?\s*\)/);
  if (hslMatch) {
    return `${hslMatch[1]} ${hslMatch[2]} ${hslMatch[3]}`;
  }
  
  // 3. Hex code format (e.g. "#00ffff" or "#fff")
  if (color.startsWith("#")) {
    let hex = color.slice(1);
    if (hex.length === 3) {
      hex = hex.split("").map(c => c + c).join("");
    }
    if (hex.length === 6) {
      const r = parseInt(hex.substring(0, 2), 16);
      const g = parseInt(hex.substring(2, 4), 16);
      const b = parseInt(hex.substring(4, 6), 16);
      return rgbToHslStr(r, g, b);
    }
  }
  
  // 4. rgb(...) or rgba(...) format
  const rgbMatch = color.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*[\d.]+)?\s*\)/);
  if (rgbMatch) {
    const r = parseInt(rgbMatch[1], 10);
    const g = parseInt(rgbMatch[2], 10);
    const b = parseInt(rgbMatch[3], 10);
    return rgbToHslStr(r, g, b);
  }
  
  return color;
}

function rgbToHslStr(r: number, g: number, b: number): string {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  const hDeg = Math.round(h * 360);
  const sPct = Math.round(s * 100);
  const lPct = Math.round(l * 100);
  return `${hDeg} ${sPct}% ${lPct}%`;
}

export default function ThemeSynchronizer() {
  const { data: activeTheme } = useQuery<Theme>({
    queryKey: ["/api/themes/active"],
    queryFn: async () => {
      try {
        const res = await fetch("/api/themes/active");
        if (!res.ok) return null;
        return await res.json();
      } catch (err) {
        console.warn("Failed to fetch active theme:", err);
        return null;
      }
    },
  });

  useEffect(() => {
    if (!activeTheme || !activeTheme.colors) return;

    const root = document.documentElement;
    const colors = activeTheme.colors;

    // Apply color variables
    const bg = colors.background || "hsl(0, 0%, 0%)";
    const fg = colors.foreground || colors.text || "hsl(0, 0%, 98%)";
    const primary = colors.primary || colors.cyan || "hsl(0, 0%, 100%)";
    const secondary = colors.secondary || "hsl(240, 5%, 10%)";
    const accent = colors.accent || "hsl(240, 5%, 15%)";

    const colorMappings: Record<string, string | undefined> = {
      "--background": bg,
      "--foreground": fg,
      "--card": colors.card || secondary || bg,
      "--card-foreground": colors.cardForeground || fg,
      "--popover": colors.popover || secondary || bg,
      "--popover-foreground": colors.popoverForeground || fg,
      "--primary": primary,
      "--primary-foreground": colors.primaryForeground || (parseToRawHsl(primary).includes("98%") ? "240 5.9% 10%" : "0 0% 98%"),
      "--secondary": secondary,
      "--secondary-foreground": colors.secondaryForeground || fg,
      "--muted": colors.muted || secondary,
      "--muted-foreground": colors.mutedForeground || "240 5% 64.9%",
      "--accent": accent,
      "--accent-foreground": colors.accentForeground || fg,
      "--border": colors.border || secondary,
      "--input": colors.input || colors.border || secondary,
      "--ring": colors.ring || primary,
      "--dark": colors.dark,
      "--dark-blue": colors.darkBlue,
      "--dark-navy": colors.darkNavy,
      "--cyan": colors.cyan || primary,
      "--text-primary": colors.text || fg,
    };

    Object.entries(colorMappings).forEach(([cssVar, val]) => {
      if (val) {
        try {
          const rawHsl = parseToRawHsl(val);
          if (rawHsl) {
            root.style.setProperty(cssVar, rawHsl);
          }
          root.style.setProperty(`${cssVar}-color`, val);
        } catch (err) {
          console.warn(`Failed to set CSS variable ${cssVar}:`, err);
        }
      }
    });

    // Synchronize dark/light mode class based on background lightness
    const bgHsl = parseToRawHsl(colors.background);
    let isDark = true;
    if (bgHsl) {
      const parts = bgHsl.split(" ");
      if (parts.length === 3) {
        const lightnessVal = parseFloat(parts[2]);
        if (!isNaN(lightnessVal)) {
          isDark = lightnessVal < 50;
        }
      }
    }

    try {
      if (isDark) {
        root.classList.add("dark");
        root.classList.remove("light");
        root.style.colorScheme = "dark";
      } else {
        root.classList.add("light");
        root.classList.remove("dark");
        root.style.colorScheme = "light";
      }
    } catch (err) {
      console.warn("Failed to update classList or colorScheme on root element:", err);
    }

    // Handle fonts via dynamic style injection
    const fonts = activeTheme.fonts;
    const transition = activeTheme.animations?.transition || "0.4s";
    
    const styleId = "theme-injected-styles";
    let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }

    const rawHeading = fonts?.heading || "";
    const rawBody = fonts?.body || "";
    const rawCode = fonts?.code || "";

    const headingFont = rawHeading && !rawHeading.toLowerCase().includes("inter")
      ? rawHeading
      : "'Outfit', sans-serif";
    const bodyFont = rawBody && !rawBody.toLowerCase().includes("inter")
      ? rawBody
      : "'Plus Jakarta Sans', sans-serif";
    const codeFont = rawCode || "JetBrains Mono, monospace";

    styleEl.innerHTML = `
      body, header, footer, section, .card, button, a {
        transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
        transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
        transition-duration: 0.2s;
      }
      body {
        font-family: ${bodyFont} !important;
      }
      h1, h2, h3, h4, h5, h6, .font-heading {
        font-family: ${headingFont} !important;
        letter-spacing: -0.02em;
        text-wrap: balance;
      }
      code, pre, .font-code {
        font-family: ${codeFont} !important;
        font-variant-numeric: tabular-nums;
      }
    `;

    return () => {
      // Keep style on unmount so the site stays formatted
    };
  }, [activeTheme]);

  return null;
}
