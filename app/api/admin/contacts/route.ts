import { NextResponse } from "next/server";
import { getAllContactRecords } from "@/lib/services/storage";
import type { ApiResponse, ContactRecord } from "@/types/api";

/**
 * GET /api/admin/contacts — دریافت همه پیام‌های تماس
 */
export async function GET(): Promise<NextResponse<ApiResponse<ContactRecord[]>>> {
  try {
    const records = getAllContactRecords();

    // برعکس مرتب کن (آخرین پیام اول بیاد)
    records.reverse();

    return NextResponse.json({
      success: true,
      message: `${records.length} پیام یافت شد.`,
      data: records,
    });
  } catch (error) {
    console.error("❌ Admin Contacts API Error:", error);
    return NextResponse.json(
      { success: false, message: "خطا در دریافت پیام‌ها" },
      { status: 500 }
    );
  }
}
