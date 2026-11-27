import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const appId = searchParams.get("applicationId");

    if (appId) {
      const application = await prisma.admissionApplication.findUnique({
        where: { applicationId: appId },
      });
      if (!application) {
        return NextResponse.json({ success: false, error: "Application not found" }, { status: 404 });
      }
      return NextResponse.json({ success: true, data: application });
    }

    const applications = await prisma.admissionApplication.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    return NextResponse.json({ success: true, data: applications });
  } catch (error) {
    console.error("Admission query error:", error);
    return NextResponse.json({ success: false, error: "Database error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const applicationId = `KHS-ADM-2026-${randomNum}`;

    const application = await prisma.admissionApplication.create({
      data: {
        applicationId,
        applicantName_bn: body.applicantName_bn,
        applicantName_en: body.applicantName_en,
        fatherName: body.fatherName,
        motherName: body.motherName,
        gender: body.gender || "male",
        dob: body.dob ? new Date(body.dob) : new Date("2012-01-01"),
        religion: body.religion || "Islam",
        mobile: body.mobile,
        email: body.email || null,
        presentAddress: body.presentAddress,
        permanentAddress: body.permanentAddress,
        applyingClass: body.applyingClass || "6",
        previousSchool: body.previousSchool || null,
        gpa: body.gpa ? parseFloat(body.gpa) : null,
        quota: body.quota || "None",
        transactionId: body.transactionId,
        photoUrl: body.photoUrl || null,
        paymentStatus: "PENDING",
        applicationStatus: "SUBMITTED",
      },
    });

    return NextResponse.json({ success: true, data: application }, { status: 201 });
  } catch (error) {
    console.error("Admission submission error:", error);
    return NextResponse.json({ success: false, error: "Failed to submit admission application" }, { status: 500 });
  }
}
