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
    <section className="py-16 bg-slate-50 dark:bg-slate-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/80 px-3 py-1 rounded-full mb-2">
              <Bell className="w-3.5 h-3.5" />
              <span>{isBangla ? "বিজ্ঞপ্তি ও ঘোষণা" : "Updates & Announcements"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-bangla">
              {t.noticesSec.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
              {t.noticesSec.subtitle}
            </p>
          </div>

          <Link
            href="/notices"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 hover:underline"
          >
            <span>{t.noticesSec.viewAll}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 bg-white dark:bg-slate-800 p-2.5 rounded-2xl shadow-sm border border-slate-200/80 dark:border-slate-700">
          {/* Category Tabs */}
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
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition ${
                  activeTab === tab.id
                    ? "bg-emerald-800 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Quick Search */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={isBangla ? "নোটিশ খুঁজুন..." : "Search notices..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 text-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        {/* Notices Cards List */}
        <div className="space-y-3.5">
          {filteredNotices.length > 0 ? (
            filteredNotices.slice(0, 4).map((notice) => (
              <div
                key={notice.id}
                className="group bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-200/80 dark:border-slate-700/80 hover:border-emerald-500/60 hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  {/* Date badge */}
                  <div className="shrink-0 w-14 h-14 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex flex-col items-center justify-center text-emerald-900 dark:text-emerald-300">
                    <span className="text-lg font-black leading-none">
                      {isBangla ? formatBanglaNumber(notice.date.split("-")[2]) : notice.date.split("-")[2]}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider mt-0.5">
                      {isBangla ? "নভেম্বর" : "Nov"}
                    </span>
                  </div>

                  {/* Title and Excerpt */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      {notice.isUrgent && (
                        <span className="px-2 py-0.5 bg-rose-100 text-rose-700 font-bold text-[11px] rounded-md border border-rose-300">
                          {isBangla ? "জরুরি" : "Urgent"}
                        </span>
                      )}
                      <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-[11px] rounded-md capitalize">
                        {notice.category}
                      </span>
                    </div>

                    <Link
                      href={`/notices/${notice.id}`}
                      className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-700 transition font-bangla block leading-snug"
                    >
                      {isBangla ? notice.title_bn : notice.title_en}
                    </Link>

                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 line-clamp-1">
                      {isBangla ? notice.content_bn : notice.content_en}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2.5 self-end md:self-center shrink-0">
                  <Link
                    href={`/notices/${notice.id}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 transition"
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
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t.noticesSec.downloadPdf}</span>
                  </a>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
              <p className="text-slate-500 text-sm">
                {isBangla ? "কোনো নোটিশ পাওয়া যায়নি।" : "No notices found matching the filter."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
