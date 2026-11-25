"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { INITIAL_ADMISSION_APPLICATIONS, AdmissionApplication, SCHOOL_INFO } from "@/data/mockData";
import {
  Search,
  CheckCircle2,
  Clock,
  Printer,
  FileText,
  User,
  AlertCircle,
  Calendar
} from "lucide-react";

export default function StatusPage() {
  const { isBangla } = useLanguage();
  const [appId, setAppId] = useState("");
  const [phone, setPhone] = useState("");
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState<AdmissionApplication | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);

    // Check localStorage first, then fallback to mock data
    let applications: AdmissionApplication[] = [...INITIAL_ADMISSION_APPLICATIONS];
    try {
      const local = JSON.parse(localStorage.getItem("khs_admissions") || "[]");
      applications = [...local, ...applications];
    } catch (e) {
      console.error(e);
    }

    const cleanAppId = appId.trim().toUpperCase();
    const cleanPhone = phone.trim();

    const match = applications.find(
      (app) =>
        app.id.toUpperCase() === cleanAppId ||
        (cleanPhone && app.phone.includes(cleanPhone))
    );

    setResult(match || null);
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-14 px-4">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950 px-3 py-1 rounded-full">
            {isBangla ? "আবেদন স্থিতি ও প্রবেশপত্র" : "Verify Admission Status"}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-bangla">
            {isBangla ? "ভর্তি আবেদন যাচাই ও প্রবেশপত্র ডাউনলোড" : "Track Application & Download Admit Card"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            {isBangla
              ? "আপনার আবেদন আইডি (যেমন: KHS-ADM-2026-001) অথবা মোবাইল নম্বর প্রদান করুন"
              : "Enter your Application ID or registered mobile number to check selection status"}
          </p>
        </div>

        {/* Search Box */}
        <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-md">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isBangla ? "আবেদন আইডি (Application ID) *" : "Application ID *"}
                </label>
                <input
                  type="text"
                  placeholder="e.g. KHS-ADM-2026-001"
                  value={appId}
                  onChange={(e) => setAppId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm font-mono font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isBangla ? "অভিভাবকের মোবাইল নম্বর" : "Guardian Mobile No."}
                </label>
                <input
                  type="tel"
                  placeholder="017XXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3 rounded-xl text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/20"
            >
              <Search className="w-4 h-4" />
              <span>{isBangla ? "আবেদন অনুসন্ধান করুন" : "Search Application"}</span>
            </button>
          </form>

          {/* Quick Demo Test Buttons */}
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center gap-2 flex-wrap text-xs text-slate-500">
            <span>{isBangla ? "ডেমো টেস্ট আইডি:" : "Sample Test IDs:"}</span>
            <button
              type="button"
              onClick={() => {
                setAppId("KHS-ADM-2026-001");
                setPhone("01711223344");
              }}
              className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-emerald-700 font-mono font-bold hover:bg-emerald-100"
            >
              KHS-ADM-2026-001
            </button>
            <button
              type="button"
              onClick={() => {
                setAppId("KHS-ADM-2026-002");
                setPhone("01722334455");
              }}
              className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-emerald-700 font-mono font-bold hover:bg-emerald-100"
            >
              KHS-ADM-2026-002
            </button>
          </div>
        </div>

        {/* Search Results Display */}
        {searched && (
          <div>
            {result ? (
              <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6 animate-in fade-in">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-4">
                  <div>
                    <span className="text-xs font-mono font-bold text-slate-500">
                      ID: {result.id}
                    </span>
                    <h3 className="text-xl font-black text-slate-900 dark:text-white font-bangla">
                      {isBangla ? result.applicantName_bn : result.applicantName_en}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {isBangla ? `শ্রেণি: ${result.appliedClass}ম` : `Applied Class: ${result.appliedClass}`} • {result.gender}
                    </p>
                  </div>

                  <div>
                    <span
                      className={`px-3 py-1.5 rounded-xl text-xs font-black inline-flex items-center gap-1.5 ${
                        result.status === "Approved"
                          ? "bg-green-100 text-green-800 border border-green-300"
                          : result.status === "Shortlisted"
                          ? "bg-blue-100 text-blue-800 border border-blue-300"
                          : "bg-amber-100 text-amber-800 border border-amber-300"
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{result.status}</span>
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-slate-400 font-semibold block">Father's Name:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{result.fatherName_en}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-semibold block">Mother's Name:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{result.motherName_en}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-semibold block">Test Roll No:</span>
                    <span className="font-mono font-black text-emerald-700 text-sm">{result.testRoll || "Assigned"}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-semibold block">Previous School:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200 truncate block">{result.previousSchool}</span>
                  </div>
                </div>

                <div className="bg-emerald-50 dark:bg-emerald-950/60 p-4 rounded-2xl border border-emerald-200 dark:border-emerald-800 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                    <Calendar className="w-4 h-4 text-emerald-600" />
                    <span>{isBangla ? "ভর্তি পরীক্ষার তারিখ: ১০ ডিসেম্বর ২০২৬, সকাল ১০:০০" : "Exam Date: 10 December 2026, 10:00 AM"}</span>
                  </div>

                  <button
                    onClick={() => window.print()}
                    className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 shadow"
                  >
                    <Printer className="w-4 h-4" />
                    <span>{isBangla ? "প্রবেশপত্র প্রিন্ট" : "Print Admit Card"}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border text-center space-y-3">
                <AlertCircle className="w-10 h-10 text-amber-500 mx-auto" />
                <h4 className="font-bold text-slate-800 dark:text-white">
                  {isBangla ? "কোনো আবেদন পাওয়া যায়নি" : "No application record found"}
                </h4>
                <p className="text-xs text-slate-500">
                  {isBangla
                    ? "অনুগ্রহ করে সঠিক আবেদন আইডি ও মোবাইল নম্বর পুনরায় পরীক্ষা করে লিখুন।"
                    : "Please check your application ID or phone number and try again."}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
