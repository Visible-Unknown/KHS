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
      num: "01",
      title_bn: "ক্লাস রুটিন",
      title_en: "Class Routine",
      desc_bn: "শ্রেণিভিত্তিক সময়সূচী",
      desc_en: "Daily Class Schedules",
      href: "/academic/routine",
      icon: Clock,
      bg: "bg-[#f8f7f4] dark:bg-[#121217]",
      iconBg: "bg-blue-600 text-white",
    },
    {
      num: "02",
      title_bn: "পরীক্ষার রুটিন",
      title_en: "Exam Routine",
      desc_bn: "বার্ষিক ও সাময়িক পরীক্ষা",
      desc_en: "Term & Final Schedules",
      href: "/academic/routine#exam",
      icon: Calendar,
      bg: "bg-[#f3f5f8] dark:bg-[#121217]",
      iconBg: "bg-cyan-600 text-white",
    },
    {
      num: "03",
      title_bn: "অনলাইন রেজাল্ট",
      title_en: "Online Results",
      desc_bn: "রোল দিয়ে মার্কশিট দেখুন",
      desc_en: "Search Marksheet by Roll",
      href: "/results",
      icon: FileCheck2,
      bg: "bg-[#f0f2f5] dark:bg-[#121217]",
      iconBg: "bg-indigo-600 text-white",
    },
    {
      num: "04",
      title_bn: "সিলেবাস ও পাঠ্যক্রম",
      title_en: "Syllabus & Curriculum",
      desc_bn: "সকল শ্রেণির সিলেবাস পিডিএফ",
      desc_en: "Download Curriculum PDF",
      href: "/academic/syllabus",
      icon: BookOpen,
      bg: "bg-[#f5f3f0] dark:bg-[#121217]",
      iconBg: "bg-slate-800 text-white",
    },
    {
      num: "05",
      title_bn: "অনলাইন ভর্তি আবেদন",
      title_en: "Online Admission",
      desc_bn: "৬ষ্ঠ-৯ম শ্রেণি ভর্তি সেশন ২০২৬",
      desc_en: "Apply Online in 6 Steps",
      href: "/admission",
      icon: Award,
      bg: "bg-[#f0f4f4] dark:bg-[#121217]",
      iconBg: "bg-blue-700 text-white",
    },
    {
      num: "06",
      title_bn: "শিক্ষক তথ্য",
      title_en: "Faculty Directory",
      desc_bn: "শিক্ষকমণ্ডলীর প্রোফাইল ও যোগাযোগ",
      desc_en: "Teachers & Staff Profiles",
      href: "/administration/teachers",
      icon: Users2,
      bg: "bg-[#f4f2f5] dark:bg-[#121217]",
      iconBg: "bg-zinc-900 text-white",
    },
  ];

  return (
    <section className="relative z-30 -mt-14 sm:-mt-16 max-w-7xl mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-3.5">
        {items.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Link
              key={idx}
              href={item.href}
              className={`group ${item.bg} relative rounded-2xl p-4 sm:p-4.5 border border-black/[0.06] dark:border-white/[0.08] hover:border-black/20 dark:hover:border-white/20 transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between shadow-sm hover:shadow-lg overflow-hidden min-h-[160px]`}
            >
              {/* ProjonmoLab-style Numbered Watermark */}
              <span className="font-mono font-black text-4xl opacity-[0.08] absolute top-2 right-3 pointer-events-none select-none text-zinc-950 dark:text-white">
                {item.num}
              </span>

              <div>
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3.5 ${item.iconBg} shadow-sm group-hover:scale-105 transition-transform duration-200`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-sm text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 font-bangla leading-snug">
                  {isBangla ? item.title_bn : item.title_en}
                </h3>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-1 font-normal">
                  {isBangla ? item.desc_bn : item.desc_en}
                </p>
              </div>

              <div className="mt-3.5 pt-2 border-t border-black/[0.04] dark:border-white/[0.06] flex items-center justify-between text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white">
                <span>{isBangla ? "প্রবেশ করুন" : "Explore"}</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 text-zinc-400 group-hover:text-blue-600" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
