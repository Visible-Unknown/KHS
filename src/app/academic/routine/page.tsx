"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { MOCK_ROUTINES, RoutineItem } from "@/data/mockData";
import { Clock, Download, Calendar, Filter, BookOpen, User } from "lucide-react";

export default function RoutinePage() {
  const { isBangla } = useLanguage();
  const [selectedClass, setSelectedClass] = useState("10");
  const [selectedSection, setSelectedSection] = useState("A");
  const [tab, setTab] = useState<"class" | "exam">("class");

  const filtered = MOCK_ROUTINES.filter(
    (r) => r.class === selectedClass
  );

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-20">
      {/* Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-950 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-amber-400/10 border border-amber-400/30 px-3 py-1 rounded-full">
              {isBangla ? "একাডেমিক সময়সূচী" : "Academic Timetable"}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 font-bangla tracking-tight">
              {isBangla ? "ক্লাস ও পরীক্ষা রুটিন" : "Class & Examination Routine"}
            </h1>
            <p className="text-emerald-200/90 text-sm sm:text-base mt-2">
              {isBangla
                ? "শ্রেণিভিত্তিক নিয়মিত পাঠদান সময়সূচী ও পরীক্ষার রুটিন ডাউনলোড করুন"
                : "Search and download daily classroom schedule and examination timetables"}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 space-y-8">
        {/* Tab switch */}
        <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <button
            onClick={() => setTab("class")}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition flex items-center gap-2 ${
              tab === "class"
                ? "bg-emerald-800 text-white shadow-md"
                : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{isBangla ? "দৈনিক ক্লাস রুটিন" : "Class Schedule"}</span>
          </button>

          <button
            onClick={() => setTab("exam")}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition flex items-center gap-2 ${
              tab === "exam"
                ? "bg-emerald-800 text-white shadow-md"
                : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>{isBangla ? "বার্ষিক পরীক্ষার সময়সূচী" : "Exam Schedule"}</span>
          </button>
        </div>

        {tab === "class" ? (
          <div className="space-y-6">
            {/* Filter */}
            <div className="bg-white dark:bg-slate-800 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{isBangla ? "শ্রেণি নির্বাচন করুন:" : "Select Class:"}</span>
                {["6", "7", "8", "9", "10"].map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedClass(c)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                      selectedClass === c
                        ? "bg-emerald-800 text-white"
                        : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    Class {c}
                  </button>
                ))}
              </div>

              <button
                onClick={() => alert(isBangla ? "রুটিন পিডিএফ ডাউনলোড শুরু হয়েছে।" : "Routine PDF downloaded.")}
                className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 border border-emerald-200"
              >
                <Download className="w-4 h-4" />
                <span>{isBangla ? "রুটিন পিডিএফ ডাউনলোড" : "Download PDF"}</span>
              </button>
            </div>

            {/* Timetable Table */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <thead className="bg-slate-50 dark:bg-slate-900 uppercase font-bold text-slate-900 dark:text-white">
                  <tr>
                    <th className="p-3.5 rounded-l-xl">Day</th>
                    <th className="p-3.5">Period & Time</th>
                    <th className="p-3.5">Subject</th>
                    <th className="p-3.5">Educator</th>
                    <th className="p-3.5 rounded-r-xl">Room</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                  {filtered.length > 0 ? (
                    filtered.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                        <td className="p-3.5 font-bold font-bangla text-emerald-900 dark:text-emerald-300">{item.day}</td>
                        <td className="p-3.5 font-semibold text-slate-900 dark:text-white">
                          Period {item.period} ({item.time})
                        </td>
                        <td className="p-3.5 font-bold text-slate-800 dark:text-slate-100 font-bangla">
                          {isBangla ? item.subject_bn : item.subject_en}
                        </td>
                        <td className="p-3.5 font-bangla">{isBangla ? item.teacher_bn : item.teacher_en}</td>
                        <td className="p-3.5 font-medium text-slate-500">{item.room}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-slate-500">
                        Class {selectedClass} routine uploaded. View sample in Class 10.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Exam routine */
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-bangla">
                  {isBangla ? "বার্ষিক পরীক্ষা ২০২৬ এর সময়সূচী" : "Annual Examination 2026 Timetable"}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  পরীক্ষা শুরুর সময়: সকাল ১০:০০ টা | পরীক্ষা কক্ষ: ১০০ - ২০৫
                </p>
              </div>

              <button
                onClick={() => alert(isBangla ? "পরীক্ষার রুটিন ডাউনলোড হচ্ছে..." : "Exam routine downloaded.")}
                className="bg-emerald-800 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 shadow"
              >
                <Download className="w-4 h-4" />
                <span>{isBangla ? "রুটিন ডাউনলোড" : "Download PDF"}</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 dark:bg-slate-900 font-bold uppercase">
                  <tr>
                    <th className="p-3 rounded-l-xl">Date & Day</th>
                    <th className="p-3">Time</th>
                    <th className="p-3">Subject</th>
                    <th className="p-3 rounded-r-xl">Applicable Classes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                  {[
                    { date: "01 Dec 2026 (Tuesday)", time: "10:00 AM - 01:00 PM", subject: "Bangla 1st Paper", classes: "Classes 6 to 10" },
                    { date: "03 Dec 2026 (Thursday)", time: "10:00 AM - 01:00 PM", subject: "Bangla 2nd Paper", classes: "Classes 6 to 10" },
                    { date: "06 Dec 2026 (Sunday)", time: "10:00 AM - 01:00 PM", subject: "English 1st Paper", classes: "Classes 6 to 10" },
                    { date: "08 Dec 2026 (Tuesday)", time: "10:00 AM - 01:00 PM", subject: "English 2nd Paper", classes: "Classes 6 to 10" },
                    { date: "10 Dec 2026 (Thursday)", time: "10:00 AM - 01:00 PM", subject: "General Mathematics", classes: "Classes 6 to 10" },
                    { date: "13 Dec 2026 (Sunday)", time: "10:00 AM - 01:00 PM", subject: "General Science / Physics", classes: "Classes 6 to 10" },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                      <td className="p-3 font-bold text-emerald-800 dark:text-emerald-400">{row.date}</td>
                      <td className="p-3">{row.time}</td>
                      <td className="p-3 font-bold text-slate-800 dark:text-white">{row.subject}</td>
                      <td className="p-3 font-semibold text-slate-500">{row.classes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
