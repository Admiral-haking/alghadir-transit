/**
 * فروشگاه جهانی محتوا — داده‌های داینامیک رو از API می‌گیره
 * و با داده‌های استاتیک ادغام می‌کنه
 */
"use client";

import type { MasterContent } from "@/types/api";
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

// ===== Static fallbacks =====
const STATIC_DATA: Record<string, any> = {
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

// ===== Dynamic store =====
let dynamicContent: Record<string, any> = {};
let isLoaded = false;
let loadPromise: Promise<void> | null = null;

async function loadFromAPI() {
  try {
    const res = await fetch("/api/admin/content");
    const json = await res.json();
    if (json.success && json.data) {
      dynamicContent = json.data;
    }
  } catch {
    // Silent fail - use static data
  }
  isLoaded = true;
}

/**
 * دریافت یک بخش از محتوا — ابتدا از API می‌خونه،
 * اگه نبود از داده‌های استاتیک استفاده می‌کنه
 */
export function getContent<K extends keyof MasterContent>(key: K): MasterContent[K] {
  return (dynamicContent[key] ?? STATIC_DATA[key] ?? []) as MasterContent[K];
}

/**
 * شروع بارگیری محتوا از API — باید یکبار در ابتدای برنامه صدا زده بشه
 */
export function initContent(): Promise<void> {
  if (!loadPromise) {
    loadPromise = loadFromAPI();
  }
  return loadPromise;
}

/**
 * تازه‌سازی و دریافت دوباره محتوا
 */
export async function refreshContent(): Promise<void> {
  isLoaded = false;
  loadPromise = null;
  await loadFromAPI();
}

/**
 * آیا محتوا بارگیری شده؟
 */
export function isContentLoaded(): boolean {
  return isLoaded;
}
