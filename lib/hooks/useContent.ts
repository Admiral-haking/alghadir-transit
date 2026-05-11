"use client";
import { useState, useEffect } from "react";
import type { MasterContent, ApiResponse } from "@/types/api";

// Static fallback data
import {
  siteConfig as staticConfig,
  navLinks as staticNavLinks,
  services as staticServices,
  fleetItems as staticFleet,
  processSteps as staticProcess,
  stats as staticStats,
  testimonials as staticTestimonials,
  coverageCities as staticCoverage,
  faqItems as staticFAQ,
  aboutFeatures as staticAbout,
} from "@/data/content";

let cachedContent: MasterContent | null = null;
let fetchPromise: Promise<MasterContent> | null = null;

async function fetchContent(): Promise<MasterContent> {
  try {
    const res = await fetch("/api/admin/content");
    const json: ApiResponse<MasterContent> = await res.json();
    if (json.success && json.data) return json.data;
  } catch (e) {
    console.warn("⚠️ Content API unavailable, using static data:", e);
  }
  return {};
}

export function useContent() {
  const [content, setContent] = useState<MasterContent>(cachedContent || {});
  const [loading, setLoading] = useState(!cachedContent);

  useEffect(() => {
    if (cachedContent) {
      setContent(cachedContent);
      setLoading(false);
      return;
    }
    if (!fetchPromise) fetchPromise = fetchContent();
    fetchPromise.then((apiContent) => {
      const merged: MasterContent = { ...apiContent };
      cachedContent = merged;
      setContent(merged);
      setLoading(false);
    });
  }, []);

  return { content, loading };
}

const staticMap: Record<string, any> = {
  siteConfig: staticConfig,
  navLinks: staticNavLinks,
  services: staticServices,
  fleetItems: staticFleet,
  processSteps: staticProcess,
  stats: staticStats,
  testimonials: staticTestimonials,
  coverageCities: staticCoverage,
  faqItems: staticFAQ,
  aboutFeatures: staticAbout,
};

export function getContentValue<K extends keyof MasterContent>(
  content: MasterContent,
  key: K
): MasterContent[K] {
  return content[key] ?? staticMap[key] ?? ([] as any);
}
