"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { MOCK_NOTICES, SCHOOL_INFO } from "@/data/mockData";
import { formatBanglaNumber } from "@/lib/utils";
import {
  ArrowLeft,
  Calendar,
  Printer,
  Download,
  Share2,
  FileText,
  AlertCircle,
  GraduationCap
} from "lucide-react";

export default function NoticeDetailPage() {
  const { isBangla } = useLanguage();
  const params = useParams();
  const router = useRouter();

  const notice = MOCK_NOTICES.find((n) => n.id === params.id) || MOCK_NOTICES[0];

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Navigation & Actions */}
        <div className="flex items-center justify-between no-print">
          <Link
            href="/notices"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-emerald-700"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isBangla ? "সকল নোটিশে ফিরে যান" : "Back to Notices"}</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="bg-emerald-800 text-white font-bold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 shadow"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{isBangla ? "প্রিন্ট" : "Print Notice"}</span>
            </button>
            <button
              onClick={() => alert(isBangla ? "লিংক কপি করা হয়েছে!" : "Notice link copied!")}
              className="bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{isBangla ? "শেয়ার" : "Share"}</span>
            </button>
          </div>
        </div>

        {/* Notice Sheet */}
        <div className="printable-area bg-white text-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-8">
          {/* Institutional Header */}
          <div className="text-center border-b-2 border-emerald-900 pb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-900 text-amber-400 mb-2">
              <GraduationCap className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black font-bangla text-emerald-950">
              {SCHOOL_INFO.name_bn}
            </h2>
            <p className="text-xs text-slate-600">
              {SCHOOL_INFO.address_en} • EIIN: {SCHOOL_INFO.eiin} • {SCHOOL_INFO.phone}
            </p>
            <span className="inline-block mt-2 font-bold text-xs bg-slate-100 text-slate-800 px-3 py-0.5 rounded border">
              {isBangla ? "অফিস আদেশ ও বিজ্ঞপ্তি" : "OFFICIAL ORDER & NOTICE"}
            </span>
          </div>

          {/* Date & Memo */}
          <div className="flex justify-between items-center text-xs text-slate-600 font-semibold border-b pb-3">
            <span>স্মারক নং: কেউবি/ময়ম/{notice.id}/২০২৬</span>
            <span>তারিখ: {isBangla ? formatBanglaNumber(notice.date) : notice.date}</span>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <h1 className="text-xl sm:text-2xl font-extrabold font-bangla text-slate-900 leading-snug">
              {isBangla ? notice.title_bn : notice.title_en}
            </h1>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 uppercase">
                Category: {notice.category}
              </span>
              {notice.isUrgent && (
                <span className="text-xs font-bold text-rose-800 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                  {isBangla ? "জরুরি বিজ্ঞপ্তি" : "Urgent Notice"}
                </span>
              )}
            </div>
          </div>

          {/* Real Full Notice Text (No image-only text, high accessibility NFR-13) */}
          <div className="text-sm sm:text-base text-slate-700 leading-relaxed font-bangla space-y-4 pt-2">
            <p>{isBangla ? notice.content_bn : notice.content_en}</p>
            <p className="text-xs text-slate-500 italic">
              {isBangla
                ? "বিজ্ঞপ্তিটি সংশ্লিষ্ট শিক্ষক, শিক্ষার্থী ও অভিভাবকদের সদয় অবগতি ও প্রয়োজনীয় ব্যবস্থা গ্রহণের জন্য জারি করা হলো।"
                : "This notification is issued for the kind information and necessary action of all concerned."}
            </p>
          </div>

          {/* Official Signature */}
          <div className="pt-12 flex justify-end text-xs text-slate-700 font-bold">
            <div className="text-center">
              <div className="w-36 border-b border-slate-400 mb-1"></div>
              <p className="text-emerald-950 font-black">এ. কে. এম. রফিকুল ইসলাম</p>
              <p className="text-slate-500 font-semibold">প্রধান শিক্ষক</p>
              <p className="text-slate-500">কেওয়াটখালী উচ্চ বিদ্যালয়, ময়মনসিংহ</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
