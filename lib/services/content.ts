/**
 * سرویس جامع مدیریت محتوا
 * تمام داده‌های سایت از اینجا مدیریت می‌شوند (JSON File-based)
 */
import fs from "fs";
import path from "path";
import { env } from "@/lib/config/env";
import type {
  MasterContent, SiteConfig, NavLink, Service, FleetItem,
  ProcessStep, Stat, Testimonial, CoverageCity, IranCity,
  FAQItem, AboutFeature,
} from "@/types/api";

const DB_FILE = path.resolve(env.db.path, "master-content.json");

// ===== مقادیر پیش‌فرض (در صورت نبود فایل) =====
const defaultContent: MasterContent = {
  siteConfig: {
    companyName: "الغدیر",
    fullName: "شرکت حمل‌ونقل بین‌المللی الغدیر",
    slogan: "حمل مطمئن، سریع و مقرون‌به‌صرفه از ایران به عراق",
    description: "با بیش از ۲۰ سال تجربه درخشان، بار شما را از تمامی گمرکات ایران به سراسر عراق جابه‌جا می‌کنیم.",
    phone: "+98 21 1234 5678",
    mobile: "+98 912 345 6789",
    email: "info@alghadirtransit.com",
    address: "ایران، تهران، خیابان انقلاب، پلاک ۱۰۰",
    yearEstablished: "۱۳۸۰",
    whatsappNumber: "+989123456789",
    workingHours: "شنبه تا پنجشنبه — ۸ صبح تا ۱۸ عصر",
    socialLinks: [
      { name: "اینستاگرام", url: "https://instagram.com/alghadirtransit", icon: "FaInstagram" },
      { name: "تلگرام", url: "https://t.me/alghadirtransit", icon: "FaTelegram" },
      { name: "لینکدین", url: "https://linkedin.com/company/alghadirtransit", icon: "FaLinkedin" },
      { name: "واتساپ", url: "https://wa.me/989123456789", icon: "FaWhatsapp" },
    ],
  },
  aboutFeatures: [
    { text: "مجوز رسمی از سازمان راهداری و پایانه‌ها", order: 1, active: true },
    { text: "بیمه کامل مسئولیت کالا تحت قوانین CMR", order: 2, active: true },
    { text: "ردیابی آنلاین و لحظه‌ای محموله", order: 3, active: true },
    { text: "تیم پشتیبانی ۲۴/۷ فارسی، عربی و انگلیسی", order: 4, active: true },
    { text: "تضمین سلامت کالا تا درب مقصد", order: 5, active: true },
    { text: "امکان حمل اختصاصی و گروهی", order: 6, active: true },
    { text: "قراردادهای شفاف و بدون هزینه پنهان", order: 7, active: true },
    { text: "همکاری با معتبرترین شرکت‌های عراقی", order: 8, active: true },
  ],
  navLinks: [
    { id: "hero", label: "خانه", order: 1, active: true },
    { id: "about", label: "درباره ما", order: 2, active: true },
    { id: "services", label: "خدمات", order: 3, active: true },
    { id: "fleet", label: "ناوگان", order: 4, active: true },
    { id: "process", label: "مراحل حمل", order: 5, active: true },
    { id: "coverage", label: "نقشه تحت پوشش", order: 6, active: true },
    { id: "testimonials", label: "نظرات", order: 7, active: true },
    { id: "contact", label: "تماس با ما", order: 8, active: true },
  ],
};

function ensureDbDir(): void {
  const dir = path.resolve(env.db.path);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

/**
 * خواندن تمام محتوای سایت از فایل JSON
 */
export function readAllContent(): MasterContent {
  try {
    ensureDbDir();
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, "utf-8");
      const data = JSON.parse(raw);
      // ادغام با مقادیر پیش‌فرض برای فیلدهای جدید
      return { ...defaultContent, ...data };
    }
  } catch (error) {
    console.error("❌ Error reading master content:", error);
  }
  return { ...defaultContent };
}

/**
 * ذخیره تمام محتوای سایت
 */
export function saveAllContent(data: MasterContent): boolean {
  try {
    ensureDbDir();
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("❌ Error saving master content:", error);
    return false;
  }
}

/**
 * دریافت یک بخش خاص از محتوا
 */
export function getContentSection<K extends keyof MasterContent>(section: K): MasterContent[K] {
  const all = readAllContent();
  return all[section] || ([] as any);
}

/**
 * به‌روزرسانی یک بخش خاص از محتوا
 */
export function updateContentSection<K extends keyof MasterContent>(
  section: K,
  data: MasterContent[K]
): boolean {
  const all = readAllContent();
  (all as any)[section] = data;
  return saveAllContent(all);
}

/**
 * دریافت یک آیتم خاص از یک بخش
 */
export function getContentItem<K extends keyof MasterContent>(
  section: K,
  id: string
): any {
  const items = getContentSection(section) as any[];
  return items.find((item: any) => item._id === id || item.id === id) || null;
}

/**
 * افزودن آیتم جدید به یک بخش
 */
export function addContentItem<K extends keyof MasterContent>(
  section: K,
  item: any
): any | null {
  const items = getContentSection(section) as any[];
  const newItem = { ...item, _id: generateId() };
  items.push(newItem);
  if (updateContentSection(section, items as any)) {
    return newItem;
  }
  return null;
}

/**
 * به‌روزرسانی یک آیتم در یک بخش
 */
export function updateContentItem<K extends keyof MasterContent>(
  section: K,
  id: string,
  updates: any
): boolean {
  const items = getContentSection(section) as any[];
  const idx = items.findIndex((item: any) => item._id === id || item.id === id);
  if (idx === -1) return false;
  items[idx] = { ...items[idx], ...updates };
  return updateContentSection(section, items as any);
}

/**
 * حذف یک آیتم از یک بخش
 */
export function deleteContentItem<K extends keyof MasterContent>(
  section: K,
  id: string
): boolean {
  const items = getContentSection(section) as any[];
  const filtered = items.filter((item: any) => item._id !== id && item.id !== id);
  if (filtered.length === items.length) return false;
  return updateContentSection(section, filtered as any);
}

function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 8)}`;
}
