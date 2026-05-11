/**
 * ثابت‌های عمومی پروژه
 */

export const SITE = {
  name: "الغدیر ترانزیت",
  fullName: "شرکت حمل‌ونقل بین‌المللی الغدیر",
  slogan: "حمل مطمئن، سریع و مقرون‌به‌صرفه از ایران به عراق",
  whatsappNumber: "+989123456789",
} as const;

export const API = {
  rateLimit: {
    windowMs: 60 * 1000, // 1 دقیقه
    maxRequests: 5, // حداکثر ۵ درخواست
  },
  contact: {
    maxMessageLength: 5000,
    minMessageLength: 10,
  },
} as const;

export const COLORS = {
  brand: {
    50: "#eef2ff",
    100: "#e0e7ff",
    200: "#c7d2fe",
    300: "#a5b4fc",
    400: "#818cf8",
    500: "#6366f1",
    600: "#4f46e5",
    700: "#4338ca",
    800: "#3730a3",
    900: "#312e81",
  },
} as const;
