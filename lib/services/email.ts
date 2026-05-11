import nodemailer from "nodemailer";
import { env } from "@/lib/config/env";
import type { EmailOptions } from "@/types/api";

/**
 * سرویس ارسال ایمیل — با پشتیبانی از fallback و خطایابی
 */
let transporter: nodemailer.Transporter | null = null;

function getTransporter(): nodemailer.Transporter | null {
  if (transporter) return transporter;

  // در حالت توسعه یا بدون تنظیمات ایمیل، از mock استفاده کن
  if (env.isDev || !env.email.user || !env.email.pass) {
    console.log("📧 [Email Mock] ایمیل در حالت شبیه‌سازی اجرا می‌شود.");
    return null;
  }

  transporter = nodemailer.createTransport({
    host: env.email.host,
    port: env.email.port,
    secure: env.email.port === 465,
    auth: {
      user: env.email.user,
      pass: env.email.pass,
    },
  });

  return transporter;
}

/**
 * ارسال ایمیل
 * در حالت توسعه فقط در کنسول لاگ می‌کند
 * در حالت تولید واقعی ارسال می‌کند
 */
export async function sendEmail(options: EmailOptions): Promise<boolean> {
  const transport = getTransporter();

  if (!transport) {
    // Mock mode
    console.log("📧 [Email Mock] ====== EMAIL ======");
    console.log(`  To: ${options.to}`);
    console.log(`  Subject: ${options.subject}`);
    console.log(`  Reply-To: ${options.replyTo || "N/A"}`);
    console.log(`  Body: ${options.html.substring(0, 200)}...`);
    console.log("📧 [Email Mock] ====================");
    return true;
  }

  try {
    await transport.sendMail({
      from: env.email.from,
      to: options.to,
      subject: options.subject,
      html: options.html,
      replyTo: options.replyTo,
    });

    console.log(`📧 Email sent successfully to ${options.to}`);
    return true;
  } catch (error) {
    console.error("📧 Email send failed:", error);
    return false;
  }
}

/**
 * قالب HTML ایمیل برای فرم تماس
 */
export function buildContactEmailHtml(data: {
  name: string;
  email?: string;
  phone?: string;
  subject?: string;
  message: string;
  ip?: string;
}): string {
  return `
<!DOCTYPE html>
<html dir="rtl" lang="fa">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Tahoma, Vazirmatn, sans-serif; background: #f9fafb; padding: 20px; }
    .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
    .header { background: linear-gradient(135deg, #1e3a5f, #1a4a7a); padding: 24px; text-align: center; }
    .header h1 { color: white; margin: 0; font-size: 20px; }
    .content { padding: 24px; }
    .field { margin-bottom: 16px; }
    .label { font-size: 12px; color: #6b7280; margin-bottom: 4px; }
    .value { font-size: 14px; color: #111827; background: #f3f4f6; padding: 8px 12px; border-radius: 8px; }
    .message-box { background: #f3f4f6; padding: 16px; border-radius: 8px; line-height: 1.8; white-space: pre-wrap; }
    .footer { padding: 16px 24px; background: #f3f4f6; font-size: 12px; color: #6b7280; text-align: center; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>📬 پیام جدید از سایت الغدیر ترانزیت</h1>
    </div>
    <div class="content">
      <div class="field">
        <div class="label">نام و نام خانوادگی</div>
        <div class="value">${escapeHtml(data.name)}</div>
      </div>
      ${data.email ? `<div class="field"><div class="label">ایمیل</div><div class="value">${escapeHtml(data.email)}</div></div>` : ""}
      ${data.phone ? `<div class="field"><div class="label">شماره تماس</div><div class="value" dir="ltr">${escapeHtml(data.phone)}</div></div>` : ""}
      ${data.subject ? `<div class="field"><div class="label">موضوع</div><div class="value">${escapeHtml(data.subject)}</div></div>` : ""}
      <div class="field">
        <div class="label">متن پیام</div>
        <div class="message-box">${escapeHtml(data.message)}</div>
      </div>
      ${data.ip ? `<div class="field"><div class="label">IP</div><div class="value" dir="ltr">${escapeHtml(data.ip)}</div></div>` : ""}
    </div>
    <div class="footer">
      این پیام به صورت خودکار از وبسایت الغدیر ترانزیت ارسال شده است.
    </div>
  </div>
</body>
</html>`;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
