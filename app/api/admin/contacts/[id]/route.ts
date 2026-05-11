import { NextRequest, NextResponse } from "next/server";
import { deleteContactRecord } from "@/lib/services/storage";
import type { ApiResponse } from "@/types/api";

/**
 * DELETE /api/admin/contacts/[id] — حذف یک پیام
 */
export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
): Promise<NextResponse<ApiResponse>> {
  try {
    const { id } = params;

    if (!id || id.length < 5) {
      return NextResponse.json(
        { success: false, message: "شناسه پیام معتبر نیست." },
        { status: 400 }
      );
    }

    const deleted = deleteContactRecord(id);

    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "پیام مورد نظر یافت نشد." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "پیام با موفقیت حذف شد.",
    });
  } catch (error) {
    console.error("❌ Admin Contact Delete Error:", error);
    return NextResponse.json(
      { success: false, message: "خطا در حذف پیام" },
      { status: 500 }
    );
  }
}
