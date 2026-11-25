"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { MOCK_MARKSHEETS, Marksheet, SCHOOL_INFO } from "@/data/mockData";
import {
  GraduationCap,
  Award,
  Clock,
  Printer,
  FileCheck2,
  Calendar,
  LogOut,
  User
} from "lucide-react";

export default function StudentPortal() {
  const { user, logout } = useAuth();
  const { isBangla } = useLanguage();
  const router = useRouter();

  const marksheet: Marksheet = MOCK_MARKSHEETS["10-101"];

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-emerald-950 text-white border-b border-emerald-900 py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg text-white font-bangla">
                শিক্ষার্থী ও অভিভাবক ড্যাশবোর্ড
              </h1>
              <p className="text-xs text-emerald-300">
                {user?.name_bn || "সাদিয়া আফরোজ তুলি"} • রোল: {user?.roll || "১০১"} • শ্রেণি: ১০ম (শাখা ক)
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              logout();
              router.push("/login");
            }}
            className="inline-flex items-center gap-1.5 bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition border border-emerald-700"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>লগআউট</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 space-y-8">
        {/* Profile and Performance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-3">
            <span className="text-xs font-bold text-slate-500">শিক্ষার্থী পরিচিতি</span>
            <h3 className="text-lg font-black text-slate-900 dark:text-white font-bangla">
              {user?.name_bn || "সাদিয়া আফরোজ তুলি"}
            </h3>
            <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
              <p>শিক্ষার্থী আইডি: <span className="font-mono font-bold">KHS-2026-10101</span></p>
              <p>পিতার নাম: মোঃ রফিকুল হাসান</p>
              <p>মাতার নাম: নাজনীন সুলতানা</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-500">সর্বশেষ বার্ষিক ফলাফল</span>
              <h3 className="text-3xl font-black text-emerald-700 font-mono mt-1">
                GPA {marksheet.gpa.toFixed(2)}
              </h3>
              <span className="text-xs font-bold text-amber-600">Grade: {marksheet.grade}</span>
            </div>
            <Link
              href="/results"
              className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs px-3.5 py-2 rounded-xl border border-emerald-200"
            >
              মার্কশিট দেখুন
            </Link>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-500">ক্লাস রুটিন</span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white font-bangla mt-1">
                ১০ম শ্রেণি (দিবা শাখা)
              </h3>
              <span className="text-xs text-slate-400">প্রতিদিন সকাল ১০:০০ - বিকাল ৪:০০</span>
            </div>
            <Link
              href="/academic/routine"
              className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs px-3.5 py-2 rounded-xl border border-emerald-200"
            >
              রুটিন দেখুন
            </Link>
          </div>
        </div>

        {/* Marksheet Preview */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-bangla">
                বার্ষিক পরীক্ষা ২০২৬ এর নম্বরপত্র
              </h3>
              <p className="text-xs text-slate-500">
                সকল বিষয়ে লেটার গ্রেড ও গ্রেড পয়েন্ট বিবরণী
              </p>
            </div>
            <button
              onClick={() => window.print()}
              className="bg-emerald-800 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4" />
              <span>প্রিন্ট মার্কশিট</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 dark:bg-slate-900 font-bold uppercase text-slate-900 dark:text-white">
                <tr>
                  <th className="p-3 rounded-l-xl">Code</th>
                  <th className="p-3">Subject</th>
                  <th className="p-3 text-center">Marks</th>
                  <th className="p-3 text-center">Grade Point</th>
                  <th className="p-3 rounded-r-xl text-center">Letter Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {marksheet.subjects.map((sub) => (
                  <tr key={sub.code} className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                    <td className="p-3 font-mono">{sub.code}</td>
                    <td className="p-3 font-bold font-bangla">{sub.name_bn}</td>
                    <td className="p-3 text-center font-bold text-emerald-800">{sub.total}</td>
                    <td className="p-3 text-center font-mono">{sub.gradePoint.toFixed(1)}</td>
                    <td className="p-3 text-center font-bold text-emerald-700">{sub.letterGrade}</td>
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
