"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { MOCK_ROUTINES, RoutineItem } from "@/data/mockData";
import {
  User,
  Clock,
  BookOpen,
  Award,
  CheckCircle2,
  Calendar,
  LogOut,
  Upload
} from "lucide-react";

export default function TeacherPortal() {
  const { user, logout } = useAuth();
  const { isBangla } = useLanguage();
  const router = useRouter();

  // Mark entry state
  const [selectedClass, setSelectedClass] = useState("10");
  const [studentRoll, setStudentRoll] = useState("101");
  const [subject, setSubject] = useState("Physics");
  const [mcq, setMcq] = useState("24");
  const [cq, setCq] = useState("45");
  const [practical, setPractical] = useState("24");
  const [savedSuccess, setSavedSuccess] = useState(false);

  const calculateTotal = Number(mcq || 0) + Number(cq || 0) + Number(practical || 0);

  const handleSaveMarks = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-emerald-950 text-white border-b border-emerald-900 py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg text-white font-bangla">
                শিক্ষক পোর্টাল • কেওয়াটখালী উচ্চ বিদ্যালয়
              </h1>
              <p className="text-xs text-emerald-300">
                স্বাগতম, {user?.name_bn || "সম্মানিত শিক্ষক"} ({user?.assignedSubject || "পদার্থবিজ্ঞান ও গণিত"})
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white font-bangla">
              শিক্ষক প্রোফাইল
            </h3>
            <div className="space-y-2 text-xs">
              <p><span className="font-bold text-slate-500">নাম:</span> <span className="font-bold text-slate-900 dark:text-white font-bangla">{user?.name_bn || "এ. কে. এম. রফিকুল ইসলাম"}</span></p>
              <p><span className="font-bold text-slate-500">পদবি:</span> <span>প্রধান শিক্ষক (সিনিয়র বিষয় শিক্ষক)</span></p>
              <p><span className="font-bold text-slate-500">বরাদ্দকৃত বিষয়:</span> <span className="font-bold text-emerald-700">পদার্থবিজ্ঞান ও গণিত</span></p>
              <p><span className="font-bold text-slate-500">শাখা:</span> <span>দিবা শাখা (১০ম শ্রেণি)</span></p>
            </div>
          </div>

          {/* Marks Entry Tool */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
            <div>
              <h3 className="font-extrabold text-lg text-slate-900 dark:text-white font-bangla flex items-center gap-2">
                <Upload className="w-5 h-5 text-emerald-600" />
                <span>পরীক্ষার নম্বর এন্ট্রি ও মূল্যায়ন ফরম</span>
              </h3>
              <p className="text-xs text-slate-500">
                শ্রেণি ও রোল নম্বর অনুযায়ী লিখিত ও ব্যবহারিক নম্বর এন্ট্রি করুন
              </p>
            </div>

            <form onSubmit={handleSaveMarks} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">শ্রেণি</label>
                  <select
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="w-full p-2.5 rounded-xl border bg-slate-50 dark:bg-slate-900 text-xs font-bold"
                  >
                    <option value="10">Class 10 (বিজ্ঞান)</option>
                    <option value="9">Class 9 (বিজ্ঞান)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">রোল নম্বর</label>
                  <input
                    type="text"
                    required
                    value={studentRoll}
                    onChange={(e) => setStudentRoll(e.target.value)}
                    className="w-full p-2.5 rounded-xl border bg-slate-50 dark:bg-slate-900 text-xs font-bold font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">বিষয়</label>
                  <input
                    type="text"
                    readOnly
                    value="Physics (136)"
                    className="w-full p-2.5 rounded-xl border bg-slate-100 text-xs font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">MCQ (২৫ এ)</label>
                  <input
                    type="number"
                    max="25"
                    value={mcq}
                    onChange={(e) => setMcq(e.target.value)}
                    className="w-full p-2.5 rounded-xl border bg-slate-50 dark:bg-slate-900 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">CQ (৫০ এ)</label>
                  <input
                    type="number"
                    max="50"
                    value={cq}
                    onChange={(e) => setCq(e.target.value)}
                    className="w-full p-2.5 rounded-xl border bg-slate-50 dark:bg-slate-900 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">ব্যবহারিক (২৫ এ)</label>
                  <input
                    type="number"
                    max="25"
                    value={practical}
                    onChange={(e) => setPractical(e.target.value)}
                    className="w-full p-2.5 rounded-xl border bg-slate-50 dark:bg-slate-900 text-sm font-bold"
                  />
                </div>
              </div>

              {/* Total calculation preview */}
              <div className="bg-emerald-50 dark:bg-emerald-950 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-slate-500">মোট নম্বর:</span>
                  <span className="text-xl font-black text-emerald-900 dark:text-emerald-300 ml-2">{calculateTotal} / ১০০</span>
                </div>
                <div>
                  <span className="text-xs font-black bg-emerald-800 text-white px-3 py-1 rounded-md">
                    {calculateTotal >= 80 ? "A+ (GPA 5.0)" : calculateTotal >= 70 ? "A (GPA 4.0)" : "Passed"}
                  </span>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow"
                >
                  নম্বর সংরক্ষণ করুন
                </button>
              </div>

              {savedSuccess && (
                <div className="text-xs font-bold text-green-700 bg-green-50 p-3 rounded-xl border border-green-200">
                  নম্বর সফলভাবে সংরক্ষিত ও জিপিএ হিসাব সম্পন্ন হয়েছে!
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
