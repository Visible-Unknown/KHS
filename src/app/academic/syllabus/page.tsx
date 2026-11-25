"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { BookOpen, Download, FileText, CheckCircle2 } from "lucide-react";

export default function SyllabusPage() {
  const { isBangla } = useLanguage();
  const [selectedClass, setSelectedClass] = useState("10");

  const syllabusList = [
    { code: "101", subject_bn: "বাংলা ১ম ও ২য় পত্র", subject_en: "Bangla 1st & 2nd Paper", class: "10", size: "2.4 MB" },
    { code: "107", subject_bn: "ইংরেজি ১ম ও ২য় পত্র", subject_en: "English 1st & 2nd Paper", class: "10", size: "1.8 MB" },
    { code: "109", subject_bn: "সাধারণ গণিত", subject_en: "General Mathematics", class: "10", size: "3.1 MB" },
    { code: "136", subject_bn: "পদার্থবিজ্ঞান", subject_en: "Physics", class: "10", size: "2.9 MB" },
    { code: "137", subject_bn: "রসায়ন", subject_en: "Chemistry", class: "10", size: "2.7 MB" },
    { code: "138", subject_bn: "জীববিজ্ঞান", subject_en: "Biology", class: "10", size: "3.0 MB" },
    { code: "126", subject_bn: "উচ্চতর গণিত", subject_en: "Higher Mathematics", class: "10", size: "2.5 MB" },
    { code: "154", subject_bn: "তথ্য ও যোগাযোগ প্রযুক্তি", subject_en: "ICT", class: "10", size: "1.5 MB" },
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-20">
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-950 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-amber-400/10 border border-amber-400/30 px-3 py-1 rounded-full">
              {isBangla ? "পাঠ্যক্রম ও সিলেবাস" : "Curriculum & Syllabus"}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 font-bangla tracking-tight">
              {isBangla ? "শ্রেণিভিত্তিক পাঠ্যসূচি ও সিলেবাস" : "Classwise Academic Syllabus"}
            </h1>
            <p className="text-emerald-200/90 text-sm sm:text-base mt-2">
              {isBangla
                ? "জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (এনসিটিবি) নির্দেশিত নতুন পাঠ্যসূচির পিডিএফ ডাউনলোড করুন"
                : "Official NCTB aligned academic curriculum and lesson plan downloads"}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 space-y-8">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center gap-2 overflow-x-auto">
          {["6", "7", "8", "9", "10"].map((c) => (
            <button
              key={c}
              onClick={() => setSelectedClass(c)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
                selectedClass === c
                  ? "bg-emerald-800 text-white shadow"
                  : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
              }`}
            >
              Class {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {syllabusList.map((item, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between hover:shadow-md transition"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 flex items-center justify-center mb-3">
                  <FileText className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white font-bangla mb-1">
                  {isBangla ? item.subject_bn : item.subject_en}
                </h3>
                <p className="text-xs text-slate-500">
                  Code: {item.code} • Class {item.class} • {item.size}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-700 mt-4">
                <button
                  onClick={() => alert(isBangla ? `${item.subject_bn} সিলেবাস ডাউনলোড হচ্ছে...` : `Downloading ${item.subject_en} syllabus...`)}
                  className="w-full py-2 rounded-xl bg-slate-50 hover:bg-emerald-700 hover:text-white text-emerald-800 font-bold text-xs border border-slate-200 transition flex items-center justify-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{isBangla ? "পিডিএফ ডাউনলোড" : "Download PDF"}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
