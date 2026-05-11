import { NextRequest, NextResponse } from "next/server";
import { validateContactInput } from "@/lib/validations/contact";
import { sendEmail, buildContactEmailHtml } from "@/lib/services/email";
import { saveContactRecord } from "@/lib/services/storage";
import { env } from "@/lib/config/env";
import { API } from "@/lib/constants";
import type { ApiResponse } from "@/types/api";

// ============================================================
// Rate Limiting ساده (در حافظه)
// ============================================================
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): { allowed: boolean; retryAfter?: number } {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, {
      count: 1,
      resetAt: now + API.rateLimit.windowMs,
    });
    return { allowed: true };
  }

  if (entry.count >= API.rateLimit.maxRequests) {
    const retryAfter = Math.ceil((entry.resetAt - now) / 1000);
    return { allowed: false, retryAfter };
  }

  entry.count++;
  return { allowed: true };
}

// ============================================================
// CORS Headers
// ============================================================
function corsHeaders(): Record<string, string> {
  return {
    "Access-Control-Allow-Origin": env.siteUrl,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

// ============================================================
// OPTIONS — Preflight CORS
// ============================================================
export async function OPTIONS() {
  return NextResponse.json(
    {},
    { status: 200, headers: corsHeaders() }
  );
}

// ============================================================
// POST — دریافت فرم تماس
// ============================================================
export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse>> {
  try {
    // ─── Rate Limiting ───
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    const rateCheck = checkRateLimit(ip);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: `تعداد درخواست‌ها بیش از حد مجاز است. لطفاً ${rateCheck.retryAfter} ثانیه دیگر تلاش کنید.`,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateCheck.retryAfter),
            ...corsHeaders(),
          },
        }
      );
    }

    // ─── اعتبارسنجی ───
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "فرمت JSON نامعتبر است." },
        { status: 400, headers: corsHeaders() }
      );
    }

    const validation = validateContactInput(body);
    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: "لطفاً اطلاعات را به درستی وارد کنید.",
          errors: validation.errors,
        },
        { status: 400, headers: corsHeaders() }
      );
    }

    const data = validation.data;

    // ─── ذخیره در دیتابیس ───
    const userAgent = request.headers.get("user-agent") || undefined;
    saveContactRecord({
      name: data.name,
      email: data.email,
      phone: data.phone,
      subject: data.subject,
      message: data.message,
      ip,
      userAgent,
    });

    // ─── ارسال ایمیل ───
    const emailHtml = buildContactEmailHtml({
      name: data.name,
      email: data.email,
      phone: data.phone,
      subject: data.subject,
      message: data.message,
      ip,
    });

    const emailSent = await sendEmail({
      to: env.email.to,
      subject: `📬 پیام جدید از ${data.name}${data.subject ? ` — ${data.subject}` : ""}`,
      html: emailHtml,
      replyTo: data.email || undefined,
    });

    if (!emailSent && !env.isDev) {
      console.warn("⚠️ ایمیل ارسال نشد، اما درخواست ذخیره شد.");
    }

    // ─── پاسخ موفق ───
    return NextResponse.json(
      {
        success: true,
        message:
          "پیام شما با موفقیت دریافت شد. در اسرع وقت (حداکثر ۲۴ ساعت) با شما تماس خواهیم گرفت.",
      },
      {
        status: 200,
        headers: corsHeaders(),
      }
    );
  } catch (error) {
    // ─── خطای سرور ───
    console.error("❌ Contact API Error:", error);

    const message =
      env.isDev
        ? `خطای سرور: ${error instanceof Error ? error.message : "خطای ناشناخته"}`
        : "متأسفانه خطایی رخ داد. لطفاً دوباره تلاش کنید یا از طریق واتساپ با ما تماس بگیرید.";

    return NextResponse.json(
      { success: false, message },
      { status: 500, headers: corsHeaders() }
    );
  }
}
