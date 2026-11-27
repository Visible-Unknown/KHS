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
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="text-cyan-400 text-xs font-bold uppercase tracking-widest bg-blue-500/10 border border-cyan-400/30 px-3 py-1 rounded-full">
              {isBangla ? "অফিসিয়াল নোটিশ বোর্ড" : "Official Notice Board"}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 font-bangla tracking-tight">
              {isBangla ? "বিজ্ঞপ্তি, সার্কুলার ও আদেশনামা" : "Notices, Circulars & Orders"}
            </h1>
            <p className="text-blue-200/90 text-sm sm:text-base mt-2">
              {isBangla
                ? "একাডেমিক পরীক্ষা, ভর্তি, ছুটির বিজ্ঞপ্তি ও প্রশাসনিক সকল হালনাগাদ তথ্য"
                : "All authoritative announcements regarding academics, admissions and holidays"}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        {/* Unified Notices Card Container */}
        <div className="bg-white dark:bg-[#121217] rounded-2xl border border-zinc-200/80 dark:border-zinc-800 shadow-sm overflow-hidden">
          {/* Top Filter & Search Header */}
          <div className="p-3 sm:px-6 sm:py-3.5 bg-[#faf9f6] dark:bg-[#18181b]/60 border-b border-zinc-200/80 dark:border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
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
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                    activeTab === tab.id
                      ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 shadow-sm"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.05]"
                  }`}
                >
                  {isBangla ? tab.label_bn : tab.label_en}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={isBangla ? "নোটিশ খুঁজুন..." : "Search notices..."}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-600 text-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          {/* Notices Rows List */}
          <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800">
            {filtered.length > 0 ? (
              filtered.map((notice) => (
                <div
                  key={notice.id}
                  className="p-5 sm:p-6 hover:bg-zinc-50/70 dark:hover:bg-zinc-800/40 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 group"
                >
                  <div className="flex items-start gap-4">
                    {/* Date badge */}
                    <div className="shrink-0 w-14 h-14 rounded-xl bg-[#faf9f6] dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-700/80 flex flex-col items-center justify-center text-center">
                      <span className="text-xl font-black font-mono text-zinc-900 dark:text-white leading-none">
                        {isBangla ? formatBanglaNumber(notice.date.split("-")[2]) : notice.date.split("-")[2]}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mt-0.5">
                        {isBangla ? "নভেম্বর" : "Nov"}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        {notice.isUrgent && (
                          <span className="px-2 py-0.5 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 font-bold text-[10px] rounded-md border border-rose-200/80 dark:border-rose-900">
                            {isBangla ? "জরুরি" : "Urgent"}
                          </span>
                        )}
                        <span className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-semibold text-[10px] rounded-md capitalize">
                          {notice.category}
                        </span>
                      </div>

                      <Link
                        href={`/notices/${notice.id}`}
                        className="text-base font-bold text-zinc-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 font-bangla block transition"
                      >
                        {isBangla ? notice.title_bn : notice.title_en}
                      </Link>

                      <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                        {isBangla ? notice.content_bn : notice.content_en}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                    <Link
                      href={`/notices/${notice.id}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5 text-blue-500" />
                      <span>{isBangla ? "বিস্তারিত" : "Read Details"}</span>
                    </Link>

                    <button
                      onClick={() => alert(isBangla ? "পিডিএফ নোটিশ ডাউনলোড হচ্ছে..." : "Notice PDF downloading...")}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 text-zinc-600 dark:text-zinc-300 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">PDF</span>
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center text-zinc-500">
                <AlertCircle className="w-8 h-8 mx-auto text-zinc-400 mb-2" />
                <p className="text-xs">{isBangla ? "কোনো নোটিশ পাওয়া যায়নি।" : "No notices found."}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
