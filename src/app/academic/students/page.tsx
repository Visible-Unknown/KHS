"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { GraduationCap, Search, Users, Shield } from "lucide-react";

export default function StudentsPage() {
  const { isBangla } = useLanguage();
  const [selectedClass, setSelectedClass] = useState("10");

  const students = [
    { roll: "101", name_bn: "সাদিয়া আফরোজ তুলি", name_en: "Sadia Afroz Tuli", class: "10", section: "A", session: "2026" },
    { roll: "102", name_bn: "তাহমিদ হাসান তামিম", name_en: "Tahmid Hasan Tamim", class: "10", section: "A", session: "2026" },
    { roll: "103", name_bn: "নুসরাত জাহান মীম", name_en: "Nusrat Jahan Meem", class: "10", section: "A", session: "2026" },
    { roll: "104", name_bn: "আসিফ ইকবাল", name_en: "Asif Iqbal", class: "10", section: "A", session: "2026" },
    { roll: "105", name_bn: "ফারিয়া ইসলাম", name_en: "Faria Islam", class: "10", section: "A", session: "2026" },
    { roll: "106", name_bn: "মাহমুদুল হাসান", name_en: "Mahmudul Hasan", class: "10", section: "A", session: "2026" },
    { roll: "107", name_bn: "তানজিলা আক্তার", name_en: "Tanjila Akhter", class: "10", section: "A", session: "2026" },
    { roll: "108", name_bn: "জুবায়ের আহমেদ", name_en: "Zubair Ahmed", class: "10", section: "A", session: "2026" },
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-20">
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-950 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-amber-400/10 border border-amber-400/30 px-3 py-1 rounded-full">
              {isBangla ? "শিক্ষার্থী তালিকা" : "Student Directory"}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 font-bangla tracking-tight">
              {isBangla ? "অধ্যয়নরত শিক্ষার্থীদের তালিকা" : "Enrolled Students Directory"}
            </h1>
            <p className="text-emerald-200/90 text-sm sm:text-base mt-2">
              {isBangla
                ? "শ্রেণি ও শাখাভিত্তিক শিক্ষার্থীদের রোল নম্বর ও নাম (ব্যক্তিগত তথ্যের গোপনীয়তা নিশ্চিতকৃত)"
                : "Classwise student roll list ensuring privacy standards"}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 space-y-6">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-x-auto">
            {["6", "7", "8", "9", "10"].map((c) => (
              <button
                key={c}
                onClick={() => setSelectedClass(c)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                  selectedClass === c
                    ? "bg-emerald-800 text-white shadow"
                    : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                }`}
              >
                Class {c}
              </button>
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500">
            <Shield className="w-4 h-4 text-emerald-600" />
            <span>NFR-11 Privacy compliant</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 dark:bg-slate-900 font-bold uppercase text-slate-900 dark:text-white">
              <tr>
                <th className="p-3 rounded-l-xl">Roll No</th>
                <th className="p-3">Student Name</th>
                <th className="p-3">Class</th>
                <th className="p-3">Section</th>
                <th className="p-3 rounded-r-xl">Session</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {students.map((st) => (
                <tr key={st.roll} className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                  <td className="p-3 font-mono font-bold text-emerald-800 dark:text-emerald-400">{st.roll}</td>
                  <td className="p-3 font-bold text-slate-900 dark:text-white font-bangla">
                    {isBangla ? st.name_bn : st.name_en}
                  </td>
                  <td className="p-3 font-semibold">Class {st.class}</td>
                  <td className="p-3">Section {st.section}</td>
                  <td className="p-3 text-slate-500">{st.session}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
