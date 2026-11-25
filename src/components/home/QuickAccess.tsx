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
  ArrowUpRight
} from "lucide-react";

export default function QuickAccess() {
  const { isBangla } = useLanguage();

  const items = [
    {
      title_bn: "ক্লাস রুটিন",
      title_en: "Class Routine",
      desc_bn: "শ্রেণিভিত্তিক সময়সূচী",
      desc_en: "Daily Class Schedules",
      href: "/academic/routine",
      icon: Clock,
      color: "from-blue-600 to-indigo-600",
      accent: "text-blue-600 dark:text-blue-400",
    },
    {
      title_bn: "পরীক্ষার রুটিন",
      title_en: "Exam Routine",
      desc_bn: "বার্ষিক ও সাময়িক পরীক্ষা",
      desc_en: "Term & Final Schedules",
      href: "/academic/routine#exam",
      icon: Calendar,
      color: "from-cyan-600 to-blue-600",
      accent: "text-cyan-600 dark:text-cyan-400",
    },
    {
      title_bn: "অনলাইন রেজাল্ট",
      title_en: "Online Results",
      desc_bn: "রোল দিয়ে মার্কশিট দেখুন",
      desc_en: "Search Marksheet by Roll",
      href: "/results",
      icon: FileCheck2,
      color: "from-indigo-600 to-purple-600",
      accent: "text-indigo-600 dark:text-indigo-400",
    },
    {
      title_bn: "সিলেবাস ও পাঠ্যক্রম",
      title_en: "Syllabus & Curriculum",
      desc_bn: "সকল শ্রেণির সিলেবাস পিডিএফ",
      desc_en: "Download Curriculum PDF",
      href: "/academic/syllabus",
      icon: BookOpen,
      color: "from-sky-600 to-cyan-600",
      accent: "text-sky-600 dark:text-sky-400",
    },
    {
      title_bn: "অনলাইন ভর্তি আবেদন",
      title_en: "Online Admission",
      desc_bn: "৬ষ্ঠ-৯ম শ্রেণি ভর্তি সেশন ২০২৬",
      desc_en: "Apply Online in 6 Steps",
      href: "/admission",
      icon: Award,
      color: "from-blue-600 to-cyan-600",
      accent: "text-blue-600 dark:text-blue-400",
    },
    {
      title_bn: "শিক্ষক তথ্য",
      title_en: "Faculty Directory",
      desc_bn: "শিক্ষকমণ্ডলীর প্রোফাইল ও যোগাযোগ",
      desc_en: "Teachers & Staff Profiles",
      href: "/administration/teachers",
      icon: Users2,
      color: "from-slate-700 to-zinc-900",
      accent: "text-slate-600 dark:text-slate-400",
    },
  ];

  return (
    <section className="relative z-30 -mt-16 sm:-mt-20 max-w-[1600px] mx-auto px-4 sm:px-8">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
        {items.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Link
              key={idx}
              href={item.href}
              className="group bg-white dark:bg-[#121217] rounded-2xl p-4 sm:p-5 border border-zinc-200/80 dark:border-zinc-800/80 hover:border-blue-500/40 dark:hover:border-blue-500/40 transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between shadow-sm hover:shadow-xl"
            >
              <div>
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 bg-gradient-to-br ${item.color} text-white shadow-md group-hover:scale-105 transition-transform duration-200`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 font-bangla">
                  {isBangla ? item.title_bn : item.title_en}
                </h3>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-1 font-medium">
                  {isBangla ? item.desc_bn : item.desc_en}
                </p>
              </div>

              <div className="mt-4 pt-2.5 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-semibold text-zinc-500 dark:text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                <span>{isBangla ? "প্রবেশ করুন" : "Explore"}</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
