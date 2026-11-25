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
      color: "from-blue-600 to-indigo-700",
      bgLight: "bg-blue-50 text-blue-700 border-blue-200",
    },
    {
      title_bn: "পরীক্ষার রুটিন",
      title_en: "Exam Routine",
      desc_bn: "বার্ষিক ও সাময়িক পরীক্ষা",
      desc_en: "Term & Final Schedules",
      href: "/academic/routine#exam",
      icon: Calendar,
      color: "from-emerald-600 to-emerald-800",
      bgLight: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    {
      title_bn: "অনলাইন রেজাল্ট",
      title_en: "Online Results",
      desc_bn: "রোল দিয়ে মার্কশিট দেখুন",
      desc_en: "Search Marksheet by Roll",
      href: "/results",
      icon: FileCheck2,
      color: "from-amber-600 to-amber-700",
      bgLight: "bg-amber-50 text-amber-700 border-amber-200",
    },
    {
      title_bn: "সিলেবাস ও পাঠ্যক্রম",
      title_en: "Syllabus & Curriculum",
      desc_bn: "সকল শ্রেণির সিলেবাস পিডিএফ",
      desc_en: "Download Curriculum PDF",
      href: "/academic/syllabus",
      icon: BookOpen,
      color: "from-purple-600 to-purple-800",
      bgLight: "bg-purple-50 text-purple-700 border-purple-200",
    },
    {
      title_bn: "অনলাইন ভর্তি আবেদন",
      title_en: "Online Admission",
      desc_bn: "৬ষ্ঠ-৯ম শ্রেণি ভর্তি সেশন ২০২৬",
      desc_en: "Apply Online in 6 Steps",
      href: "/admission",
      icon: Award,
      color: "from-rose-600 to-rose-800",
      bgLight: "bg-rose-50 text-rose-700 border-rose-200",
    },
    {
      title_bn: "শিক্ষক তথ্য",
      title_en: "Faculty Directory",
      desc_bn: "শিক্ষকমণ্ডলীর প্রোফাইল ও যোগাযোগ",
      desc_en: "Teachers & Staff Profiles",
      href: "/administration/teachers",
      icon: Users2,
      color: "from-teal-600 to-teal-800",
      bgLight: "bg-teal-50 text-teal-700 border-teal-200",
    },
  ];

  return (
    <section className="relative z-30 -mt-12 sm:-mt-16 max-w-7xl mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {items.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Link
              key={idx}
              href={item.href}
              className="group bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 shadow-premium border border-slate-200/90 dark:border-slate-800 hover:border-emerald-500/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 shadow-md bg-gradient-to-br ${item.color} text-white group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm sm:text-base text-slate-800 dark:text-slate-100 group-hover:text-emerald-700 transition font-bangla">
                  {isBangla ? item.title_bn : item.title_en}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                  {isBangla ? item.desc_bn : item.desc_en}
                </p>
              </div>

              <div className="mt-4 pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <span>{isBangla ? "প্রবেশ করুন →" : "View Now →"}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
