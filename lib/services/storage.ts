import fs from "fs";
import path from "path";
import { env } from "@/lib/config/env";
import type { ContactRecord, StorageCollection } from "@/types/api";

/**
 * سرویس ذخیره‌سازی مبتنی بر فایل JSON
 * جایگزین سبک برای دیتابیس در پروژه‌های کوچک
 */

let dbDir: string;

function ensureDbDir(): void {
  dbDir = path.resolve(env.db.path);
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }
}

function getFilePath(collection: keyof StorageCollection): string {
  ensureDbDir();
  return path.join(dbDir, `${collection}.json`);
}

function readCollection<K extends keyof StorageCollection>(
  collection: K
): StorageCollection[K] {
  const filePath = getFilePath(collection);
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, "utf-8");
      return JSON.parse(raw);
    }
  } catch (error) {
    console.error(`❌ Error reading ${collection}:`, error);
  }
  return [] as unknown as StorageCollection[K];
}

function writeCollection<K extends keyof StorageCollection>(
  collection: K,
  data: StorageCollection[K]
): boolean {
  const filePath = getFilePath(collection);
  try {
    ensureDbDir();
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error(`❌ Error writing ${collection}:`, error);
    return false;
  }
}

/**
 * ذخیره یک رکورد تماس جدید
 */
export function saveContactRecord(
  input: Omit<ContactRecord, "id" | "createdAt">
): ContactRecord | null {
  const records = readCollection("contacts");

  const newRecord: ContactRecord = {
    ...input,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };

  records.push(newRecord);

  // فقط ۱۰۰ رکورد آخر رو نگه دار
  const trimmed = records.slice(-100);

  if (writeCollection("contacts", trimmed)) {
    console.log(`💾 Contact record saved: ${newRecord.id}`);
    return newRecord;
  }

  return null;
}

/**
 * دریافت تمام رکوردهای تماس
 */
export function getAllContactRecords(): ContactRecord[] {
  return readCollection("contacts") as ContactRecord[];
}

/**
 * حذف یک رکورد تماس با ID
 */
export function deleteContactRecord(id: string): boolean {
  const records = readCollection("contacts") as ContactRecord[];
  const filtered = records.filter((r) => r.id !== id);
  if (filtered.length === records.length) return false; // not found
  return writeCollection("contacts", filtered);
}

/**
 * خواندن محتوای داینامیک (قابل ویرایش توسط ادمین)
 */
export function readDynamicContent(): Record<string, unknown> {
  const filePath = path.join(dbDir, "content.json");
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, "utf-8"));
    }
  } catch (error) {
    console.error("❌ Error reading dynamic content:", error);
  }
  return {};
}

/**
 * ذخیره محتوای داینامیک
 */
export function saveDynamicContent(
  data: Record<string, unknown>
): boolean {
  const filePath = path.join(dbDir, "content.json");
  try {
    ensureDbDir();
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("❌ Error writing dynamic content:", error);
    return false;
  }
}

/**
 * تولید ID یکتا
 */
export function generateId(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `${timestamp}-${random}`;
}
