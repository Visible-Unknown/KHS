import { NextRequest, NextResponse } from "next/server";
import { uploadToCloudinary } from "@/lib/cloudinary";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const folder = (formData.get("folder") as string) || "khs_portal";

    if (!file) {
      return NextResponse.json({ success: false, error: "No file provided" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploadResult = await uploadToCloudinary(buffer, folder);

    return NextResponse.json({
      success: true,
      url: uploadResult.url,
      publicId: uploadResult.public_id,
    });
  } catch (error) {
    console.error("Cloudinary upload route error:", error);
    return NextResponse.json(
      { success: false, error: "Media upload to Cloudinary failed" },
      { status: 500 }
    );
  }
}
