"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import {
  Calendar,
  FileCheck2,
  BookOpen,
  Award,
  Users2,
  Clock,
  Sparkles,
  Search
} from "lucide-react";

export default function QuickAccess() {
  const { isBangla } = useLanguage();

  const items = [
    {
      title_bn: "ক্লাস রুটিন",
      title_en: "Class Routine",
      desc_bn: "শ্রেণিভিত্তিক সময়সূচী",
      desc_en: "Classwise Daily Timetable",
      href: "/academic/routine",
      icon: Clock,
      color: "from-blue-500 to-indigo-600",
      iconBg: "bg-blue-50 dark:bg-blue-950/30",
    },
    {
      title_bn: "পরীক্ষার রুটিন",
      title_en: "Exam Routine",
      desc_bn: "বার্ষিক ও সাময়িক পরীক্ষা",
      desc_en: "Term & Final Schedules",
      href: "/academic/routine#exam",
      icon: Calendar,
      color: "from-emerald-500 to-emerald-700",
      iconBg: "bg-emerald-50 dark:bg-emerald-950/30",
    },
    {
      title_bn: "অনলাইন রেজাল্ট",
      title_en: "Online Results",
      desc_bn: "রোল দিয়ে মার্কশিট দেখুন",
      desc_en: "Search Marksheet by Roll",
      href: "/results",
      icon: FileCheck2,
      color: "from-amber-500 to-amber-600",
      iconBg: "bg-amber-50 dark:bg-amber-950/30",
    },
    {
      title_bn: "সিলেবাস ও পাঠ্যক্রম",
      title_en: "Syllabus & Curriculum",
      desc_bn: "সকল শ্রেণির সিলেবাস পিডিএফ",
      desc_en: "Download Curriculum PDF",
      href: "/academic/syllabus",
      icon: BookOpen,
      color: "from-purple-500 to-purple-700",
      iconBg: "bg-purple-50 dark:bg-purple-950/30",
    },
    {
      title_bn: "অনলাইন ভর্তি আবেদন",
      title_en: "Online Admission",
      desc_bn: "৬ষ্ঠ-৯ম শ্রেণি ভর্তি সেশন ২০২৬",
      desc_en: "Apply Online in 6 Steps",
      href: "/admission",
      icon: Award,
      color: "from-rose-500 to-rose-700",
      iconBg: "bg-rose-50 dark:bg-rose-950/30",
    },
    {
      title_bn: "শিক্ষক তথ্য",
      title_en: "Faculty Directory",
      desc_bn: "শিক্ষকমণ্ডলীর প্রোফাইল ও যোগাযোগ",
      desc_en: "Teachers & Staff Profiles",
      href: "/administration/teachers",
      icon: Users2,
      color: "from-teal-500 to-teal-700",
      iconBg: "bg-teal-50 dark:bg-teal-950/30",
    },
  ];

  return (
    <section className="relative z-30 -mt-14 sm:-mt-16 max-w-7xl mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {items.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Link
              key={idx}
              href={item.href}
              className="group bg-white dark:bg-slate-900/90 rounded-2xl p-4 sm:p-5 border border-slate-200/60 dark:border-slate-800/60 hover:border-emerald-400/40 dark:hover:border-emerald-500/30 transition-all duration-300 transform hover:-translate-y-2 flex flex-col justify-between shadow-[0_2px_8px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_16px_rgba(0,0,0,0.06),0_16px_40px_rgba(0,0,0,0.1)]"
            >
              <div>
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3.5 bg-gradient-to-br ${item.color} text-white shadow-md group-hover:scale-110 group-hover:shadow-lg transition-all duration-300`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm sm:text-base text-slate-800 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors duration-300 font-bangla">
                  {isBangla ? item.title_bn : item.title_en}
                </h3>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1 line-clamp-1">
                  {isBangla ? item.desc_bn : item.desc_en}
                </p>
              </div>

              <div className="mt-4 pt-2.5 border-t border-slate-100 dark:border-slate-800/60 flex items-center text-xs font-semibold text-emerald-600 dark:text-emerald-400 group-hover:text-emerald-700">
                <span>{isBangla ? "প্রবেশ করুন" : "View Now"}</span>
                <span className="ml-1 group-hover:translate-x-1 transition-transform duration-300">→</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
