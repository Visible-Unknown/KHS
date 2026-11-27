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
  Search,
  ArrowUpRight,
  ChevronRight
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
    <section className="py-20 bg-white dark:bg-[#09090b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full border border-blue-200/60 dark:border-blue-900/40 mb-2.5">
              <Bell className="w-3 h-3" />
              <span>{isBangla ? "বিজ্ঞপ্তি ও ঘোষণা" : "Official Notice Board"}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white font-bangla tracking-tight">
              {t.noticesSec.title}
            </h2>
            <p className="text-zinc-500 text-xs sm:text-sm mt-1 font-normal">{t.noticesSec.subtitle}</p>
          </div>

          <Link
            href="/notices"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-zinc-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 group transition-colors"
          >
            <span>{t.noticesSec.viewAll}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200 text-blue-600" />
          </Link>
        </div>

        {/* Unified Notice Board Container (ProjonmoLab Studio Finish) */}
        <div className="bg-white dark:bg-[#121217] rounded-2xl border border-zinc-200/80 dark:border-zinc-800 shadow-sm overflow-hidden">
          {/* Top Filter & Search Header */}
          <div className="p-3 sm:px-6 sm:py-3.5 bg-[#faf9f6] dark:bg-[#18181b]/60 border-b border-zinc-200/80 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3">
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
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                    activeTab === tab.id
                      ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 shadow-sm"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.05]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={isBangla ? "বিজ্ঞপ্তি খুঁজুন..." : "Filter notices..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-600 text-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          {/* Notices Rows List */}
          <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800">
            {filteredNotices.length > 0 ? (
              filteredNotices.slice(0, 4).map((notice) => (
                <div
                  key={notice.id}
                  className="group p-4 sm:p-5 hover:bg-zinc-50/70 dark:hover:bg-zinc-800/40 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    {/* Studio Date Box */}
                    <div className="shrink-0 w-13 h-13 sm:w-14 sm:h-14 rounded-xl bg-[#faf9f6] dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-700/80 flex flex-col items-center justify-center text-center">
                      <span className="text-lg sm:text-xl font-black leading-none font-mono text-zinc-900 dark:text-white">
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
                        className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors font-bangla block leading-snug"
                      >
                        {isBangla ? notice.title_bn : notice.title_en}
                      </Link>

                      <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1 font-normal">
                        {isBangla ? notice.content_bn : notice.content_en}
                      </p>
                    </div>
                  </div>

                  {/* Right Action Buttons */}
                  <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                    <Link
                      href={`/notices/${notice.id}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5 text-blue-500" />
                      <span>{isBangla ? "বিস্তারিত" : "Read Details"}</span>
                    </Link>

                    <a
                      href="#download"
                      onClick={(e) => {
                        e.preventDefault();
                        alert(isBangla ? "পিডিএফ নোটিশ ডাউনলোড শুরু হয়েছে।" : "PDF notice download initiated.");
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 text-zinc-600 dark:text-zinc-300 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{t.noticesSec.downloadPdf}</span>
                    </a>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-zinc-500 text-xs">
                {isBangla ? "কোনো নোটিশ পাওয়া যায়নি।" : "No notices found."}
              </div>
            )}
          </div>

          {/* Bottom Card Footer */}
          <div className="px-4 sm:px-6 py-3 bg-[#faf9f6]/80 dark:bg-[#18181b]/40 border-t border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>
              {isBangla
                ? `সর্বমোট ${filteredNotices.length} টি নোটিশ প্রকাশিত হয়েছে`
                : `Showing ${filteredNotices.length} notices`}
            </span>
            <Link
              href="/notices"
              className="font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              <span>{isBangla ? "সকল নোটিশ আর্কাইভ" : "View Full Notice Archive"}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
