/**
 * @file useSeoMetadata.ts
 * @description Dynamic SEO & Social Metadata Synchronization Hook.
 * Manages document title, canonical link, OpenGraph cards, Twitter cards,
 * and Schema.org JSON-LD scripts for publications and dynamic routes.
 */

import { useEffect } from "react";

export interface SeoMetadataProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: string;
  articlePublishedTime?: string;
  articleModifiedTime?: string;
  keywords?: string[];
  schemaJson?: Record<string, any>;
}

export function useSeoMetadata({
  title,
  description,
  canonicalUrl = "https://shivam.my",
  ogImage = "https://shivam.my/shivam-photo.jpg",
  ogType = "article",
  articlePublishedTime,
  articleModifiedTime,
  keywords,
  schemaJson,
}: SeoMetadataProps) {
  useEffect(() => {
    // 1. Synchronize Document Title
    const originalTitle = document.title;
    document.title = title;

    // Helper function to safely update or append meta tags
    const updateMetaTag = (selector: string, attrName: string, attrVal: string, content: string) => {
      let element = document.querySelector(selector) as HTMLMetaElement | null;
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attrName, attrVal);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    // 2. Standard Search Metadata
    updateMetaTag('meta[name="description"]', "name", "description", description);
    if (keywords && keywords.length > 0) {
      updateMetaTag('meta[name="keywords"]', "name", "keywords", keywords.join(", "));
    }

    // 3. OpenGraph Social Sharing Metadata
    updateMetaTag('meta[property="og:title"]', "property", "og:title", title);
    updateMetaTag('meta[property="og:description"]', "property", "og:description", description);
    updateMetaTag('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    updateMetaTag('meta[property="og:image"]', "property", "og:image", ogImage);
    updateMetaTag('meta[property="og:type"]', "property", "og:type", ogType);

    if (articlePublishedTime) {
      updateMetaTag('meta[property="article:published_time"]', "property", "article:published_time", articlePublishedTime);
    }
    if (articleModifiedTime) {
      updateMetaTag('meta[property="article:modified_time"]', "property", "article:modified_time", articleModifiedTime);
    }

    // 4. Twitter / X Cards
    updateMetaTag('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    updateMetaTag('meta[name="twitter:title"]', "name", "twitter:title", title);
    updateMetaTag('meta[name="twitter:description"]', "name", "twitter:description", description);
    updateMetaTag('meta[name="twitter:image"]', "name", "twitter:image", ogImage);

    // 5. Canonical Link Injection
    let canonicalElement = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    const originalCanonicalHref = canonicalElement ? canonicalElement.getAttribute("href") : null;
    if (!canonicalElement) {
      canonicalElement = document.createElement("link");
      canonicalElement.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalElement);
    }
    canonicalElement.setAttribute("href", canonicalUrl);

    // 6. Schema.org JSON-LD Script Injection
    let schemaScript: HTMLScriptElement | null = null;
    if (schemaJson) {
      schemaScript = document.createElement("script");
      schemaScript.setAttribute("type", "application/ld+json");
      schemaScript.setAttribute("data-dynamic-seo", "true");
      schemaScript.textContent = JSON.stringify(schemaJson);
      document.head.appendChild(schemaScript);
    }

    // Cleanup: restore title and clean up dynamic schema on unmount/change
    return () => {
      document.title = originalTitle;
      if (canonicalElement && originalCanonicalHref) {
        canonicalElement.setAttribute("href", originalCanonicalHref);
      }
      if (schemaScript && schemaScript.parentNode) {
        schemaScript.parentNode.removeChild(schemaScript);
      }
    };
  }, [
    title,
    description,
    canonicalUrl,
    ogImage,
    ogType,
    articlePublishedTime,
    articleModifiedTime,
    keywords,
    schemaJson,
  ]);
}
