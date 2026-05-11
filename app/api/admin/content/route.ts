import { NextRequest, NextResponse } from "next/server";
import {
  readAllContent, saveAllContent, getContentSection, updateContentSection,
  addContentItem, updateContentItem, deleteContentItem,
} from "@/lib/services/content";
import type { ApiResponse, MasterContent } from "@/types/api";

/**
 * GET /api/admin/content — دریافت همه محتوا
 * GET /api/admin/content?section=services — دریافت یک بخش
 */
export async function GET(request: NextRequest): Promise<NextResponse<ApiResponse>> {
  try {
    const { searchParams } = new URL(request.url);
    
    // پشتیبانی از تازه‌سازی کش فرانت‌اند
    if (searchParams.get("refresh") === "1") {
      return NextResponse.json({ success: true, message: "کش تازه‌سازی شد." });
    }
    
    const section = searchParams.get("section");

    if (section) {
      const data = getContentSection(section as keyof MasterContent);
      return NextResponse.json({
        success: true,
        message: `بخش ${section} دریافت شد.`,
        data: { [section]: data },
      });
    }

    const all = readAllContent();
    return NextResponse.json({
      success: true,
      message: "همه محتوا دریافت شد.",
      data: all,
    });
  } catch (error) {
    console.error("❌ Content GET Error:", error);
    return NextResponse.json(
      { success: false, message: "خطا در دریافت محتوا" },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/admin/content — ذخیره کل محتوا
 * PUT /api/admin/content?section=services — ذخیره یک بخش
 */
export async function PUT(request: NextRequest): Promise<NextResponse<ApiResponse>> {
  try {
    const { searchParams } = new URL(request.url);
    const section = searchParams.get("section");

    const body = await request.json();

    if (section) {
      const saved = updateContentSection(section as keyof MasterContent, body);
      if (!saved) {
        return NextResponse.json(
          { success: false, message: "خطا در ذخیره بخش." },
          { status: 500 }
        );
      }
      return NextResponse.json({
        success: true,
        message: `بخش ${section} با موفقیت ذخیره شد.`,
      });
    }

    const saved = saveAllContent(body as MasterContent);
    if (!saved) {
      return NextResponse.json(
        { success: false, message: "خطا در ذخیره محتوا." },
        { status: 500 }
      );
    }
    return NextResponse.json({
      success: true,
      message: "همه محتوا با موفقیت ذخیره شد.",
    });
  } catch (error) {
    console.error("❌ Content PUT Error:", error);
    return NextResponse.json(
      { success: false, message: "خطا در ذخیره محتوا" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/admin/content — افزودن آیتم جدید
 * POST /api/admin/content?section=services
 */
export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse>> {
  try {
    const { searchParams } = new URL(request.url);
    const section = searchParams.get("section");

    if (!section) {
      return NextResponse.json(
        { success: false, message: "بخش مورد نظر را مشخص کنید (?section=...)" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const newItem = addContentItem(section as keyof MasterContent, body);

    if (!newItem) {
      return NextResponse.json(
        { success: false, message: "خطا در افزودن آیتم." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "آیتم با موفقیت افزوده شد.",
      data: newItem,
    });
  } catch (error) {
    console.error("❌ Content POST Error:", error);
    return NextResponse.json(
      { success: false, message: "خطا در افزودن آیتم" },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/admin/content?id=xxx&section=services — حذف یک آیتم
 */
export async function DELETE(request: NextRequest): Promise<NextResponse<ApiResponse>> {
  try {
    const { searchParams } = new URL(request.url);
    const section = searchParams.get("section");
    const id = searchParams.get("id");

    if (!section || !id) {
      return NextResponse.json(
        { success: false, message: "بخش و شناسه آیتم را مشخص کنید." },
        { status: 400 }
      );
    }

    const deleted = deleteContentItem(section as keyof MasterContent, id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "آیتم یافت نشد." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "آیتم با موفقیت حذف شد.",
    });
  } catch (error) {
    console.error("❌ Content DELETE Error:", error);
    return NextResponse.json(
      { success: false, message: "خطا در حذف آیتم" },
      { status: 500 }
    );
  }
}
