/**
 * پیکربندی متمرکز محیط — تمام متغیرهای محیطی از اینجا خوانده می‌شوند
 */

export const env = {
  // سایت
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://alghadirtransit.com",
  siteName: process.env.NEXT_PUBLIC_SITE_NAME || "الغدیر ترانزیت",

  // ایمیل
  email: {
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: parseInt(process.env.EMAIL_PORT || "587", 10),
    user: process.env.EMAIL_USER || "",
    pass: process.env.EMAIL_PASS || "",
    from: process.env.EMAIL_FROM || '"الغدیر ترانزیت" <noreply@alghadirtransit.com>',
    to: process.env.EMAIL_TO || "info@alghadirtransit.com",
  },

  // دیتابیس
  db: {
    path: process.env.DB_PATH || "./data/db",
  },

  // آیا در حالت توسعه هستیم؟
  isDev: process.env.NODE_ENV === "development",
} as const;
