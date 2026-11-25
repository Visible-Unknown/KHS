"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { MOCK_MARKSHEETS, Marksheet, SCHOOL_INFO } from "@/data/mockData";
import { formatBanglaNumber } from "@/lib/utils";
import {
  Search,
  Printer,
  FileCheck2,
  Award,
  GraduationCap,
  AlertCircle,
  BarChart3,
  Calendar,
  CheckCircle2,
  Sparkles
} from "lucide-react";

export default function ResultsPage() {
  const { isBangla } = useLanguage();
  const [exam, setExam] = useState("annual");
  const [selectedClass, setSelectedClass] = useState("10");
  const [roll, setRoll] = useState("101");
  const [year, setYear] = useState("2026");
  const [searched, setSearched] = useState(true);
  const [marksheet, setMarksheet] = useState<Marksheet | null>(MOCK_MARKSHEETS["10-101"]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    const key = `${selectedClass}-${roll.trim()}`;
    const found = MOCK_MARKSHEETS[key];
    setMarksheet(found || null);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-20">
      {/* Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-950 text-white py-14 px-4 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-amber-400/10 border border-amber-400/30 px-3 py-1 rounded-full">
              {isBangla ? "একাডেমিক ফলাফল ও মূল্যায়ন" : "Academic Examinations"}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 font-bangla tracking-tight">
              {isBangla ? "অনলাইন রেজাল্ট ও মার্কশিট অনুসন্ধান" : "Online Academic Results & Marksheet"}
            </h1>
            <p className="text-emerald-200/90 text-sm sm:text-base mt-2">
              {isBangla
                ? "শ্রেণি ও রোল নম্বর প্রদান করে পরীক্ষার পূর্ণাঙ্গ নম্বরপত্র ও জিপিএ তাৎক্ষণিক দেখুন"
                : "Search and download official student marksheet and GPA by class and roll"}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 space-y-10">
        {/* Search Filter Box */}
        <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-md no-print">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isBangla ? "পরীক্ষার নাম *" : "Examination *"}
                </label>
                <select
                  value={exam}
                  onChange={(e) => setExam(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm font-semibold"
                >
                  <option value="annual">{isBangla ? "বার্ষিক পরীক্ষা ২০২৬" : "Annual Examination 2026"}</option>
                  <option value="half">{isBangla ? "অর্ধ-বার্ষিক পরীক্ষা ২০২৬" : "Half-Yearly Examination 2026"}</option>
                  <option value="model">{isBangla ? "প্রাক-নির্বাচনী / মডেল টেস্ট" : "Pre-Test / Model Test"}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isBangla ? "শ্রেণি *" : "Class *"}
                </label>
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm font-semibold"
                >
                  <option value="10">{isBangla ? "১০ম শ্রেণি (Class 10)" : "Class 10"}</option>
                  <option value="9">{isBangla ? "৯ম শ্রেণি (Class 9)" : "Class 9"}</option>
                  <option value="8">{isBangla ? "৮ম শ্রেণি (Class 8)" : "Class 8"}</option>
                  <option value="7">{isBangla ? "৭ম শ্রেণি (Class 7)" : "Class 7"}</option>
                  <option value="6">{isBangla ? "৬ষ্ঠ শ্রেণি (Class 6)" : "Class 6"}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isBangla ? "শিক্ষার্থীর রোল নম্বর *" : "Student Roll Number *"}
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 101"
                  value={roll}
                  onChange={(e) => setRoll(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm font-mono font-bold"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-2.5 rounded-xl text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/20"
                >
                  <Search className="w-4 h-4" />
                  <span>{isBangla ? "ফলাফল দেখুন" : "Search Result"}</span>
                </button>
              </div>
            </div>
          </form>

          {/* Quick Demo Search Buttons */}
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center gap-2 flex-wrap text-xs text-slate-500">
            <span>{isBangla ? "দ্রুত টেস্ট রোল:" : "Sample Test Rolls:"}</span>
            <button
              type="button"
              onClick={() => {
                setSelectedClass("10");
                setRoll("101");
                setMarksheet(MOCK_MARKSHEETS["10-101"]);
              }}
              className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-200 hover:bg-emerald-100"
            >
              Class 10 (Roll 101) - GPA 5.00
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedClass("9");
                setRoll("102");
                setMarksheet(MOCK_MARKSHEETS["9-102"]);
              }}
              className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-200 hover:bg-emerald-100"
            >
              Class 9 (Roll 102) - GPA 4.88
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedClass("8");
                setRoll("103");
                setMarksheet(MOCK_MARKSHEETS["8-103"]);
              }}
              className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-200 hover:bg-emerald-100"
            >
              Class 8 (Roll 103) - GPA 5.00
            </button>
          </div>
        </div>

        {/* Marksheet Display Area */}
        {searched && marksheet ? (
          <div className="space-y-4">
            {/* Top Toolbar */}
            <div className="flex items-center justify-between no-print">
              <span className="text-xs font-semibold text-slate-500">
                {isBangla ? "অফিসিয়াল গ্রেডশিট প্রস্তুত" : "Official Marksheet Ready"}
              </span>
              <button
                onClick={handlePrint}
                className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow"
              >
                <Printer className="w-4 h-4" />
                <span>{isBangla ? "মার্কশিট প্রিন্ট / সেভ করুন (Print PDF)" : "Print Marksheet (PDF)"}</span>
              </button>
            </div>

            {/* Official Academic Marksheet Card */}
            <div className="printable-area bg-white text-slate-900 p-8 sm:p-12 rounded-3xl border-2 border-slate-300 shadow-xl space-y-8">
              {/* Marksheet Header */}
              <div className="text-center border-b-2 border-emerald-900 pb-6 relative">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-800 to-emerald-950 text-amber-400 mb-3 shadow">
                  <GraduationCap className="w-10 h-10" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-black font-bangla text-emerald-950">
                  {SCHOOL_INFO.name_bn}
                </h2>
                <p className="text-xs font-bold text-slate-600 mt-0.5">
                  {SCHOOL_INFO.address_en} • EIIN: {SCHOOL_INFO.eiin} • Board: {SCHOOL_INFO.board}
                </p>
                <div className="mt-3 inline-block bg-emerald-900 text-amber-300 font-black px-4 py-1 rounded-full text-xs uppercase tracking-wider">
                  {isBangla ? marksheet.examName_bn : marksheet.examName_en}
                </div>
              </div>

              {/* Student Metadata & GPA Badge */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-xs w-full sm:w-auto">
                  <p><span className="font-bold text-slate-500">Student Name:</span> <span className="font-bold text-slate-900 text-sm uppercase">{isBangla ? marksheet.studentName_bn : marksheet.studentName_en}</span></p>
                  <p><span className="font-bold text-slate-500">Student ID:</span> <span className="font-mono font-bold">{marksheet.studentId}</span></p>
                  <p><span className="font-bold text-slate-500">Class:</span> <span className="font-bold">{marksheet.class} (Section {marksheet.section})</span></p>
                  <p><span className="font-bold text-slate-500">Roll Number:</span> <span className="font-bold font-mono text-emerald-800 text-sm">{marksheet.roll}</span></p>
                  <p><span className="font-bold text-slate-500">Father's Name:</span> <span>{isBangla ? marksheet.fatherName_bn : marksheet.fatherName_en}</span></p>
                  <p><span className="font-bold text-slate-500">Mother's Name:</span> <span>{isBangla ? marksheet.motherName_bn : marksheet.motherName_en}</span></p>
                </div>

                {/* Score badge */}
                <div className="shrink-0 text-center bg-white p-4 rounded-2xl border-2 border-emerald-700 shadow-sm min-w-[130px]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Grade Point Average</span>
                  <span className="text-3xl font-black text-emerald-800 font-mono block">
                    {marksheet.gpa.toFixed(2)}
                  </span>
                  <span className="inline-block mt-1 bg-amber-100 text-amber-900 font-black text-xs px-2.5 py-0.5 rounded border border-amber-300">
                    Grade: {marksheet.grade}
                  </span>
                </div>
              </div>

              {/* Subject Marks Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-emerald-950 text-white font-bold">
                      <th className="p-3 border border-emerald-900">Code</th>
                      <th className="p-3 border border-emerald-900">Subject Name</th>
                      <th className="p-3 border border-emerald-900 text-center">MCQ</th>
                      <th className="p-3 border border-emerald-900 text-center">CQ</th>
                      <th className="p-3 border border-emerald-900 text-center">Practical</th>
                      <th className="p-3 border border-emerald-900 text-center">Total</th>
                      <th className="p-3 border border-emerald-900 text-center">Highest</th>
                      <th className="p-3 border border-emerald-900 text-center">GP</th>
                      <th className="p-3 border border-emerald-900 text-center">Grade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {marksheet.subjects.map((sub, i) => (
                      <tr key={i} className="hover:bg-slate-50">
                        <td className="p-2.5 border font-mono">{sub.code}</td>
                        <td className="p-2.5 border font-bold text-slate-800">{isBangla ? sub.name_bn : sub.name_en}</td>
                        <td className="p-2.5 border text-center">{sub.mcq || "-"}</td>
                        <td className="p-2.5 border text-center">{sub.cq || "-"}</td>
                        <td className="p-2.5 border text-center">{sub.practical || "-"}</td>
                        <td className="p-2.5 border text-center font-bold text-emerald-900">{sub.total}</td>
                        <td className="p-2.5 border text-center text-slate-500">{sub.highest}</td>
                        <td className="p-2.5 border text-center font-mono font-bold">{sub.gradePoint.toFixed(1)}</td>
                        <td className="p-2.5 border text-center font-bold text-emerald-800">{sub.letterGrade}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Bangladesh Grading Scale Reference */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-[10px] text-slate-600 flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold">Grading Scale:</span>
                <span>80-100: A+ (5.0)</span>
                <span>70-79: A (4.0)</span>
                <span>60-69: A- (3.5)</span>
                <span>50-59: B (3.0)</span>
                <span>40-49: C (2.0)</span>
                <span>33-39: D (1.0)</span>
                <span>0-32: F (0.0)</span>
              </div>

              {/* Signatures */}
              <div className="pt-10 flex justify-between text-xs text-slate-600 font-bold border-t">
                <div className="text-center">
                  <div className="w-36 border-b border-slate-400 mb-1"></div>
                  <span>শ্রেণি শিক্ষকের স্বাক্ষর</span>
                </div>
                <div className="text-center">
                  <div className="w-36 border-b border-slate-400 mb-1"></div>
                  <span>আহ্বায়ক, পরীক্ষা কমিটি</span>
                </div>
                <div className="text-center">
                  <div className="w-36 border-b border-slate-400 mb-1"></div>
                  <span className="text-emerald-950 font-black">প্রধান শিক্ষকের স্বাক্ষর ও সিল</span>
                </div>
              </div>
            </div>
          </div>
        ) : searched && !marksheet ? (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-12 border text-center space-y-3">
            <AlertCircle className="w-12 h-12 text-amber-500 mx-auto" />
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">
              {isBangla ? "কোনো ফলাফল পাওয়া যায়নি" : "No results found"}
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              {isBangla
                ? "প্রদত্ত শ্রেণি ও রোল নম্বরের কোনো ফলাফল প্রকাশিত হয়নি। অনুগ্রহ করে উপরের টেস্ট রোলগুলো চেষ্টা করুন।"
                : "No student records match this roll and class. Please try the sample test rolls above."}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
