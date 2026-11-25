"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { MOCK_NOTICES, Notice } from "@/data/mockData";
import { formatBanglaNumber } from "@/lib/utils";
import {
  Bell,
  Calendar,
  FileText,
  Download,
  ArrowRight,
  Sparkles,
  Search,
  Filter
} from "lucide-react";

export default function NoticeSection() {
  const { t, isBangla } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredNotices = MOCK_NOTICES.filter((n) => {
    const matchesTab = activeTab === "all" || n.category === activeTab;
    const title = isBangla ? n.title_bn : n.title_en;
    const matchesSearch = title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <section className="py-20 bg-white dark:bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400 bg-emerald-100/80 dark:bg-emerald-950/60 px-3 py-1.5 rounded-full mb-3">
              <Bell className="w-3.5 h-3.5" />
              <span>{isBangla ? "বিজ্ঞপ্তি ও ঘোষণা" : "Updates & Announcements"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-bangla">
              {t.noticesSec.title}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1.5">{t.noticesSec.subtitle}</p>
          </div>

          <Link
            href="/notices"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 group"
          >
            <span>{t.noticesSec.viewAll}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-[#fafaf8] dark:bg-slate-900/60 p-3 rounded-2xl border border-slate-200/60 dark:border-slate-800/60">
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {[
              { id: "all", label: t.noticesSec.tabs.all },
              { id: "academic", label: t.noticesSec.tabs.academic },
              { id: "admission", label: t.noticesSec.tabs.admission },
              { id: "urgent", label: t.noticesSec.tabs.urgent },
              { id: "general", label: t.noticesSec.tabs.general },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-emerald-700 to-emerald-800 text-white shadow-md shadow-emerald-900/15"
                    : "text-slate-500 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 hover:text-slate-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={isBangla ? "নোটিশ খুঁজুন..." : "Search notices..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/40 text-slate-900 dark:text-slate-100 transition-all"
            />
          </div>
        </div>

        {/* Notice Cards */}
        <div className="space-y-3">
          {filteredNotices.length > 0 ? (
            filteredNotices.slice(0, 4).map((notice) => (
              <div
                key={notice.id}
                className="group bg-[#fafaf8] dark:bg-slate-900/60 p-5 sm:p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 hover:border-emerald-400/40 dark:hover:border-emerald-500/30 transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-[0_1px_3px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)] border-l-4 border-l-emerald-500/30 hover:border-l-emerald-500/70"
              >
                <div className="flex items-start gap-4">
                  {/* Date Badge */}
                  <div className="shrink-0 w-14 h-14 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/40 flex flex-col items-center justify-center text-emerald-800 dark:text-emerald-300">
                    <span className="text-lg font-black leading-none">
                      {isBangla ? formatBanglaNumber(notice.date.split("-")[2]) : notice.date.split("-")[2]}
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-wider mt-0.5 text-emerald-600/80">
                      {isBangla ? "নভেম্বর" : "Nov"}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      {notice.isUrgent && (
                        <span className="px-2 py-0.5 bg-rose-100 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 font-bold text-[10px] rounded-md border border-rose-200 dark:border-rose-800/40">
                          {isBangla ? "জরুরি" : "Urgent"}
                        </span>
                      )}
                      <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-semibold text-[10px] rounded-md capitalize">
                        {notice.category}
                      </span>
                    </div>

                    <Link
                      href={`/notices/${notice.id}`}
                      className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors duration-300 font-bangla block leading-snug"
                    >
                      {isBangla ? notice.title_bn : notice.title_en}
                    </Link>

                    <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-500 line-clamp-1">
                      {isBangla ? notice.content_bn : notice.content_en}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 self-end md:self-center shrink-0">
                  <Link
                    href={`/notices/${notice.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-950/60 border border-emerald-200/40 dark:border-emerald-800/30 transition-all duration-300"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>{isBangla ? "বিস্তারিত" : "Read Details"}</span>
                  </Link>

                  <a
                    href="#download"
                    onClick={(e) => {
                      e.preventDefault();
                      alert(isBangla ? "পিডিএফ নোটিশ ডাউনলোড শুরু হয়েছে।" : "PDF notice download initiated.");
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 border border-slate-200/40 dark:border-slate-700/40 transition-all duration-300"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t.noticesSec.downloadPdf}</span>
                  </a>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 bg-[#fafaf8] dark:bg-slate-900/60 rounded-2xl border border-slate-200/60 dark:border-slate-800/60">
              <Bell className="w-10 h-10 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
              <p className="text-slate-400 text-sm">
                {isBangla ? "কোনো নোটিশ পাওয়া যায়নি।" : "No notices found matching the filter."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
