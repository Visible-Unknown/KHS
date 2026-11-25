"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { MOCK_BOARD_RESULTS, SCHOOL_INFO } from "@/data/mockData";
import { formatBanglaNumber } from "@/lib/utils";
import { Award, BarChart3, TrendingUp, CheckCircle2, ChevronLeft } from "lucide-react";

export default function BoardResultsPage() {
  const { isBangla } = useLanguage();

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-20">
      {/* Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-950 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-amber-400/10 border border-amber-400/30 px-3 py-1 rounded-full">
              {isBangla ? "বোর্ড পরীক্ষার ইতিহাস" : "Board Examination Archive"}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 font-bangla tracking-tight">
              {isBangla ? "এসএসসি পরীক্ষার সাফল্য ও পরিসংখ্যান" : "SSC Board Examination Performance"}
            </h1>
            <p className="text-emerald-200/90 text-sm sm:text-base mt-2">
              {isBangla
                ? "ময়মনসিংহ শিক্ষা বোর্ডে বিগত বছরগুলোতে কেওয়াটখালী উচ্চ বিদ্যালয়ের অবিস্মরণীয় অর্জন"
                : "Consistent high passing rates and GPA-5 accomplishments under BISE Mymensingh"}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 space-y-10">
        {/* Top Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 flex items-center justify-center">
              <TrendingUp className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs text-slate-500 font-semibold block">{isBangla ? "গড় পাসের হার" : "Average Pass Rate"}</span>
              <span className="text-2xl font-black text-slate-900 dark:text-white font-bangla">৯৮.৪%</span>
              <span className="text-[11px] text-emerald-600 font-bold block">{isBangla ? "বিগত ৬ বছরের গড়" : "Last 6 Years Avg"}</span>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 flex items-center justify-center">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs text-slate-500 font-semibold block">{isBangla ? "সর্বমোট জিপিএ-৫" : "Total GPA-5 Scored"}</span>
              <span className="text-2xl font-black text-slate-900 dark:text-white font-bangla">৩৮৬+</span>
              <span className="text-[11px] text-amber-600 font-bold block">{isBangla ? "বিজ্ঞান ও ব্যবসায় শিক্ষা" : "Science & Commerce"}</span>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs text-slate-500 font-semibold block">{isBangla ? "শতভাগ পাসের বছর" : "100% Pass Record"}</span>
              <span className="text-2xl font-black text-slate-900 dark:text-white font-bangla">২০২১ সাল</span>
              <span className="text-[11px] text-blue-600 font-bold block">{isBangla ? "১৯৫ জন উত্তীর্ণ" : "195 Candidates Passed"}</span>
            </div>
          </div>
        </div>

        {/* Historical Table & Bar Representation */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white font-bangla">
                {isBangla ? "বছরভিত্তিক এসএসসি ফলাফল বিবরণী (২০২০ - ২০২৫)" : "Year-by-Year SSC Statistics (2020 - 2025)"}
              </h2>
              <p className="text-xs text-slate-500">
                ময়মনসিংহ শিক্ষা বোর্ড কর্তৃক প্রকাশিত সরকারি গেজেট অনুযায়ী
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-700 dark:text-slate-300">
              <thead className="bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white uppercase text-xs font-bold">
                <tr>
                  <th className="p-3.5 rounded-l-xl">Year</th>
                  <th className="p-3.5">Examinees</th>
                  <th className="p-3.5">Passed</th>
                  <th className="p-3.5">GPA-5</th>
                  <th className="p-3.5">Passing Rate</th>
                  <th className="p-3.5 rounded-r-xl">Visual Performance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {MOCK_BOARD_RESULTS.map((row) => (
                  <tr key={row.year} className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                    <td className="p-3.5 font-bold font-mono text-emerald-800 dark:text-emerald-400">{row.year}</td>
                    <td className="p-3.5">{row.appeared}</td>
                    <td className="p-3.5 font-semibold text-slate-900 dark:text-white">{row.passed}</td>
                    <td className="p-3.5 font-bold text-amber-600">{row.gpa5}</td>
                    <td className="p-3.5 font-bold">{row.passRate}%</td>
                    <td className="p-3.5 w-48">
                      <div className="w-full bg-slate-100 dark:bg-slate-700 h-3 rounded-full overflow-hidden">
                        <div
                          className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                          style={{ width: `${row.passRate}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
