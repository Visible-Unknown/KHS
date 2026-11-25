"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { SCHOOL_INFO } from "@/data/mockData";
import {
  Award,
  CheckCircle2,
  Calendar,
  FileText,
  UserCheck,
  ArrowRight,
  Download,
  Clock,
  Sparkles,
  Search
} from "lucide-react";

export default function AdmissionPage() {
  const { isBangla } = useLanguage();

  const steps = [
    {
      num: "০১",
      num_en: "01",
      title_bn: "ভর্তি বিজ্ঞপ্তি ও নির্দেশিকা",
      title_en: "Circular & Eligibility",
      desc_bn: "অনলাইনে শ্রেণিভিত্তিক যোগ্যতা ও আসন সংখ্যা যাচাই করুন",
      desc_en: "Review class-wise requirements, seat quota and rules",
      icon: FileText,
    },
    {
      num: "০২",
      num_en: "02",
      title_bn: "অনলাইন ফরম পূরণ",
      title_en: "Online Application",
      desc_bn: "শিক্ষার্থী ও অভিভাবকের তথ্য প্রদান ও ছবি আপলোড",
      desc_en: "Submit student details, guardian info and passport photo",
      icon: Award,
    },
    {
      num: "০৩",
      num_en: "03",
      title_bn: "প্রবেশপত্র সংগ্রহ (Admit Card)",
      title_en: "Print Admit Card",
      desc_bn: "আবেদন সম্পন্নের সাথে সাথে রোল সম্বলিত প্রবেশপত্র প্রিন্ট",
      desc_en: "Instant download of official admit card with roll number",
      icon: UserCheck,
    },
    {
      num: "০৪",
      num_en: "04",
      title_bn: "ভর্তি পরীক্ষা / ডিজিটাল লটারি",
      title_en: "Admission Assessment",
      desc_bn: "নির্ধারিত তারিখে লিখিত পরীক্ষা বা ডিজিটাল লটারিতে অংশগ্রহণ",
      desc_en: "Appear for the written entrance exam or digital selection",
      icon: Calendar,
    },
    {
      num: "০৫",
      num_en: "05",
      title_bn: "ফলাফল ও মেধা তালিকা প্রকাশ",
      title_en: "Merit List Publication",
      desc_bn: "ওয়েবসাইট ও নোটিশ বোর্ডে উত্তীর্ণদের মেধা ও অপেক্ষমাণ তালিকা",
      desc_en: "Selected candidate list published on school portal",
      icon: CheckCircle2,
    },
    {
      num: "০৬",
      num_en: "06",
      title_bn: "চূড়ান্ত ভর্তি ও পাঠ্যবই গ্রহণ",
      title_en: "Final Enrollment",
      desc_bn: "মূল কাগজপত্র যাচাই ও সরকারি নতুন শিক্ষাবর্ষের বিনামূল্যে পাঠ্যবই",
      desc_en: "Document verification and fee payment for confirmed enrollment",
      icon: Sparkles,
    },
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-20">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-950 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-amber-400/10 border border-amber-400/30 px-3 py-1 rounded-full">
              {isBangla ? "শিক্ষাবর্ষ ২০২৬ ভর্তি তথ্য" : "Admissions 2026"}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 font-bangla tracking-tight">
              {isBangla ? "কেওয়াটখালী উচ্চ বিদ্যালয়ে ভর্তি কার্যক্রম" : "Enroll into Kewatlhali High School"}
            </h1>
            <p className="text-emerald-200/90 text-sm sm:text-base mt-2">
              {isBangla
                ? "৬ষ্ঠ থেকে ৯ম শ্রেণিতে অনলাইন আবেদন গ্রহণ চলছে। ঘরে বসেই আবেদন করুন ও প্রবেশপত্র প্রিন্ট করুন।"
                : "Online admission applications are open for classes 6 to 9. Apply online and download admit cards instantly."}
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-6">
              <Link
                href="/admission/apply"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-3 rounded-xl text-sm transition shadow-lg shadow-amber-500/25 flex items-center gap-2"
              >
                <span>{isBangla ? "এখনই আবেদন করুন" : "Apply Online Now"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/admission/status"
                className="bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-3 rounded-xl text-sm border border-white/20 transition flex items-center gap-2"
              >
                <Search className="w-4 h-4 text-emerald-400" />
                <span>{isBangla ? "আবেদন স্থিতি ও প্রবেশপত্র যাচাই" : "Check Application Status"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 space-y-16">
        {/* Visual 6-Step Admission Workflow */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950 px-3 py-1 rounded-full">
              {isBangla ? "সহজ ৬টি ধাপ" : "6-Step Process"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-bangla mt-2">
              {isBangla ? "ভর্তি প্রক্রিয়া ও নির্দেশিকা" : "Step-by-Step Admission Journey"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((st, i) => {
              const Icon = st.icon;
              return (
                <div
                  key={i}
                  className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm relative flex flex-col justify-between hover:shadow-lg transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 flex items-center justify-center font-bold">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-2xl font-black text-slate-300 dark:text-slate-600 font-bangla">
                        {isBangla ? st.num : st.num_en}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-lg text-slate-900 dark:text-white font-bangla mb-2">
                      {isBangla ? st.title_bn : st.title_en}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {isBangla ? st.desc_bn : st.desc_en}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Admission Key Dates & Eligibility Table */}
        <section className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-bangla">
                {isBangla ? "ভর্তি সংক্রান্ত জরুরি তারিখ ও তথ্যাবলী" : "Key Admission Dates & Seat Capacities"}
              </h3>
              <p className="text-xs text-slate-500">
                {isBangla ? "সরকারি নীতিমালা ও ময়মনসিংহ শিক্ষা বোর্ডের আলোকে নির্ধারিত" : "According to official Ministry of Education directives"}
              </p>
            </div>

            <button
              onClick={() => alert(isBangla ? "ভর্তি প্রসপেক্টাস ও নীতিমালা ডাউনলোড হচ্ছে..." : "Admission circular PDF downloaded.")}
              className="inline-flex items-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs px-4 py-2.5 rounded-xl border border-emerald-200 transition"
            >
              <Download className="w-4 h-4" />
              <span>{isBangla ? "পূর্ণাঙ্গ বিজ্ঞপ্তি ডাউনলোড (PDF)" : "Download Prospectus (PDF)"}</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-700 dark:text-slate-300">
              <thead className="bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white uppercase text-xs font-bold">
                <tr>
                  <th className="p-3.5 rounded-l-xl">{isBangla ? "শ্রেণি" : "Class"}</th>
                  <th className="p-3.5">{isBangla ? "আসন সংখ্যা" : "Seats"}</th>
                  <th className="p-3.5">{isBangla ? "আবেদনের শেষ সময়" : "Deadline"}</th>
                  <th className="p-3.5">{isBangla ? "পরীক্ষার তারিখ ও সময়" : "Exam Date"}</th>
                  <th className="p-3.5 rounded-r-xl">{isBangla ? "অবস্থা" : "Status"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {[
                  { class: isBangla ? "৬ষ্ঠ শ্রেণি" : "Class 6", seats: "১২০", deadline: "০৫ ডিসেম্বর ২০২৬", exam: "১০ ডিসেম্বর ২০২৬, সকাল ১০:০০", status: "Open" },
                  { class: isBangla ? "৭ম শ্রেণি" : "Class 7", seats: "৫০", deadline: "০৫ ডিসেম্বর ২০২৬", exam: "১১ ডিসেম্বর ২০২৬, সকাল ১০:০০", status: "Open" },
                  { class: isBangla ? "৮ম শ্রেণি" : "Class 8", seats: "৪০", deadline: "০৫ ডিসেম্বর ২০২৬", exam: "১১ ডিসেম্বর ২০২৬, দুপুর ২:০০", status: "Open" },
                  { class: isBangla ? "৯ম শ্রেণি (বিজ্ঞান/বাণিজ্য/মানবিক)" : "Class 9 (Science/B.Studies/Arts)", seats: "৮০", deadline: "০৫ ডিসেম্বর ২০২৬", exam: "১২ ডিসেম্বর ২০২৬, সকাল ১০:০০", status: "Open" },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-900/40 transition">
                    <td className="p-3.5 font-bold text-slate-900 dark:text-white font-bangla">{row.class}</td>
                    <td className="p-3.5">{row.seats}</td>
                    <td className="p-3.5 text-slate-600 dark:text-slate-400">{row.deadline}</td>
                    <td className="p-3.5 font-semibold text-emerald-700 dark:text-emerald-400">{row.exam}</td>
                    <td className="p-3.5">
                      <span className="px-2.5 py-1 bg-green-100 dark:bg-green-950 text-green-800 dark:text-green-300 rounded-md text-xs font-bold">
                        {isBangla ? "চলমান" : "Active"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
