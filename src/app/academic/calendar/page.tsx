"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { MOCK_CALENDAR } from "@/data/mockData";
import { Calendar, Clock, AlertCircle } from "lucide-react";

export default function CalendarPage() {
  const { isBangla } = useLanguage();

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-20">
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-950 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-amber-400/10 border border-amber-400/30 px-3 py-1 rounded-full">
              {isBangla ? "একাডেমিক দিনপঞ্জি" : "Academic Calendar"}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 font-bangla tracking-tight">
              {isBangla ? "শিক্ষাবর্ষ ২০২৬ এর ক্যালেন্ডার ও ছুটির তালিকা" : "Academic Calendar & Holiday Schedule 2026"}
            </h1>
            <p className="text-emerald-200/90 text-sm sm:text-base mt-2">
              {isBangla
                ? "পরীক্ষা, সরকারি ছুটি ও বিদ্যালয়ের বিশেষ অনুষ্ঠানসমূহের বাৎসরিক তালিকা"
                : "Comprehensive timeline of term exams, national holidays and campus events"}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {MOCK_CALENDAR.map((evt, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-start gap-3"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold ${
                    evt.type === "holiday"
                      ? "bg-rose-100 text-rose-800"
                      : evt.type === "exam"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-emerald-100 text-emerald-800"
                  }`}
                >
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-bold text-slate-500 block">
                    {evt.date}
                  </span>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white font-bangla mt-0.5">
                    {isBangla ? evt.title_bn : evt.title_en}
                  </h4>
                  <span
                    className={`inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded capitalize ${
                      evt.type === "holiday"
                        ? "bg-rose-50 text-rose-700 border border-rose-200"
                        : evt.type === "exam"
                        ? "bg-amber-50 text-amber-700 border border-amber-200"
                        : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    }`}
                  >
                    {evt.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
