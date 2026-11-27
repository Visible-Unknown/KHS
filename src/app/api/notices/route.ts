import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const limit = searchParams.get("limit") ? parseInt(searchParams.get("limit")!) : 20;

    const where: Record<string, unknown> = { published: true };
    if (category && category !== "all") {
      where.category = category;
    }

    const notices = await prisma.notice.findMany({
      where,
      orderBy: { date: "desc" },
      take: limit,
    });

    return NextResponse.json({ success: true, data: notices });
  } catch (error) {
    console.error("Failed to fetch notices:", error);
    return NextResponse.json(
      { success: false, error: "Database query failed" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title_bn, title_en, content_bn, content_en, category, isUrgent, pdfUrl } = body;

    if (!title_bn || !title_en) {
      return NextResponse.json(
        { success: false, error: "Title in both Bangla and English are required" },
        { status: 400 }
      );
    }

    const newNotice = await prisma.notice.create({
      data: {
        title_bn,
        title_en,
        content_bn: content_bn || "",
        content_en: content_en || "",
        category: category || "general",
        isUrgent: Boolean(isUrgent),
        pdfUrl: pdfUrl || null,
        published: true,
      },
    });

    return NextResponse.json({ success: true, data: newNotice }, { status: 201 });
  } catch (error) {
    console.error("Failed to create notice:", error);
    return NextResponse.json(
      { success: false, error: "Database creation failed" },
      { status: 500 }
    );
  }
}
