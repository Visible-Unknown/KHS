"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { SCHOOL_INFO } from "@/data/mockData";
import { formatBanglaNumber } from "@/lib/utils";
import { Users, GraduationCap, Award, CheckCircle2, Trees, Building2 } from "lucide-react";

export default function SchoolAtAGlance() {
  const { t, isBangla } = useLanguage();

  const stats = [
    {
      value: SCHOOL_INFO.stats.students,
      suffix: "+",
      label: t.glance.students,
      icon: Users,
      color: "from-emerald-600 to-emerald-800",
    },
    {
      value: SCHOOL_INFO.stats.teachers,
      suffix: "+",
      label: t.glance.teachers,
      icon: GraduationCap,
      color: "from-blue-600 to-indigo-800",
    },
    {
      value: `${SCHOOL_INFO.stats.passRate}%`,
      suffix: "",
      label: t.glance.passRate,
      icon: CheckCircle2,
      color: "from-teal-600 to-teal-800",
    },
    {
      value: SCHOOL_INFO.stats.gpa5LastYear,
      suffix: " জন",
      suffix_en: " Students",
      label: t.glance.gpa5,
      icon: Award,
      color: "from-amber-500 to-amber-700",
    },
    {
      value: SCHOOL_INFO.stats.campusAcres,
      suffix: " একর",
      suffix_en: " Acres",
      label: t.glance.campus,
      icon: Trees,
      color: "from-green-600 to-emerald-700",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-emerald-950 via-[#0d3b25] to-slate-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:24px_24px] opacity-10"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-amber-400/10 border border-amber-400/30 px-3 py-1 rounded-full">
            {isBangla ? "পরিসংখ্যান ও শ্রেষ্ঠত্ব" : "Excellence in Numbers"}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mt-3 font-bangla text-white tracking-tight">
            {t.glance.title}
          </h2>
          <p className="text-emerald-200/80 text-sm mt-2">
            {isBangla
              ? "১৯৬৮ সাল থেকে শিক্ষার্থীদের সামগ্রিক বিকাশ ও উজ্জ্বল ভবিষ্যৎ বিনির্মাণে আমাদের নিরবচ্ছিন্ন অর্জন"
              : "Decades of relentless dedication in shaping visionary minds since 1968"}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            const displayValue = isBangla
              ? formatBanglaNumber(stat.value) + (stat.suffix || "")
              : `${stat.value}${stat.suffix_en || stat.suffix || ""}`;

            return (
              <div
                key={i}
                className="bg-white/5 hover:bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-center transition-all duration-300 transform hover:-translate-y-1 group"
              >
                <div
                  className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-4 shadow-lg shadow-black/20 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white font-bangla tracking-tight">
                  {displayValue}
                </div>
                <div className="text-xs sm:text-sm text-emerald-200/80 font-medium mt-1">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
