"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { MOCK_NOTICES, Notice } from "@/data/mockData";
import { formatBanglaNumber } from "@/lib/utils";
import {
  Bell,
  Search,
  Filter,
  FileText,
  Download,
  Calendar,
  AlertCircle
} from "lucide-react";

export default function NoticesPage() {
  const { isBangla } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>("all");
  const [search, setSearch] = useState("");

  const filtered = MOCK_NOTICES.filter((n) => {
    const matchesTab = activeTab === "all" || n.category === activeTab;
    const title = isBangla ? n.title_bn : n.title_en;
    const body = isBangla ? n.content_bn : n.content_en;
    const matchesSearch =
      title.toLowerCase().includes(search.toLowerCase()) ||
      body.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-20">
      {/* Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-950 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-amber-400/10 border border-amber-400/30 px-3 py-1 rounded-full">
              {isBangla ? "অফিসিয়াল নোটিশ বোর্ড" : "Official Notice Board"}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 font-bangla tracking-tight">
              {isBangla ? "বিজ্ঞপ্তি, সার্কুলার ও আদেশনামা" : "Notices, Circulars & Orders"}
            </h1>
            <p className="text-emerald-200/90 text-sm sm:text-base mt-2">
              {isBangla
                ? "একাডেমিক পরীক্ষা, ভর্তি, ছুটির বিজ্ঞপ্তি ও প্রশাসনিক সকল হালনাগাদ তথ্য"
                : "All authoritative announcements regarding academics, admissions and holidays"}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 space-y-8">
        {/* Filter & Search Bar */}
        <div className="bg-white dark:bg-slate-800 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            {[
              { id: "all", label_bn: "সকল", label_en: "All" },
              { id: "academic", label_bn: "একাডেমিক", label_en: "Academic" },
              { id: "admission", label_bn: "ভর্তি", label_en: "Admission" },
              { id: "urgent", label_bn: "জরুরি", label_en: "Urgent" },
              { id: "general", label_bn: "সাধারণ", label_en: "General" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition ${
                  activeTab === tab.id
                    ? "bg-emerald-800 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                }`}
              >
                {isBangla ? tab.label_bn : tab.label_en}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={isBangla ? "নোটিশ খুঁজুন..." : "Search notices..."}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 text-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        {/* Notices Cards List */}
        <div className="space-y-4">
          {filtered.length > 0 ? (
            filtered.map((notice) => (
              <div
                key={notice.id}
                className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:border-emerald-500/50 hover:shadow-md transition flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="flex items-start gap-4">
                  {/* Date badge */}
                  <div className="shrink-0 w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 flex flex-col items-center justify-center text-emerald-950 dark:text-emerald-300">
                    <span className="text-xl font-black font-bangla leading-none">
                      {isBangla ? formatBanglaNumber(notice.date.split("-")[2]) : notice.date.split("-")[2]}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider mt-0.5">
                      {isBangla ? "নভেম্বর" : "Nov"}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      {notice.isUrgent && (
                        <span className="px-2.5 py-0.5 bg-rose-100 text-rose-700 font-bold text-xs rounded-md border border-rose-300">
                          {isBangla ? "জরুরি" : "Urgent"}
                        </span>
                      )}
                      <span className="px-2.5 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-xs rounded-md capitalize">
                        {notice.category}
                      </span>
                    </div>

                    <Link
                      href={`/notices/${notice.id}`}
                      className="text-lg font-extrabold text-slate-900 dark:text-white hover:text-emerald-700 font-bangla block transition"
                    >
                      {isBangla ? notice.title_bn : notice.title_en}
                    </Link>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {isBangla ? notice.content_bn : notice.content_en}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 self-end md:self-center">
                  <Link
                    href={`/notices/${notice.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-800 text-white hover:bg-emerald-900 transition shadow-sm"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>{isBangla ? "সম্পূর্ণ নোটিশ" : "Read Full"}</span>
                  </Link>

                  <button
                    onClick={() => alert(isBangla ? "পিডিএফ নোটিশ ডাউনলোড হচ্ছে..." : "Notice PDF downloading...")}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>PDF</span>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-12 text-center text-slate-500 border">
              <AlertCircle className="w-10 h-10 mx-auto text-amber-500 mb-2" />
              <p>{isBangla ? "কোনো নোটিশ পাওয়া যায়নি।" : "No notices found."}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
