"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { SCHOOL_INFO } from "@/data/mockData";
import { formatBanglaNumber } from "@/lib/utils";
import { Users, GraduationCap, Award, CheckCircle2, Trees } from "lucide-react";

export default function SchoolAtAGlance() {
  const { t, isBangla } = useLanguage();

  const stats = [
    {
      value: SCHOOL_INFO.stats.students,
      suffix: "+",
      label: t.glance.students,
      icon: Users,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      value: SCHOOL_INFO.stats.teachers,
      suffix: "+",
      label: t.glance.teachers,
      icon: GraduationCap,
      gradient: "from-indigo-500 to-blue-500",
    },
    {
      value: `${SCHOOL_INFO.stats.passRate}%`,
      suffix: "",
      label: t.glance.passRate,
      icon: CheckCircle2,
      gradient: "from-cyan-400 to-teal-400",
    },
    {
      value: SCHOOL_INFO.stats.gpa5LastYear,
      suffix: " জন",
      suffix_en: " Students",
      label: t.glance.gpa5,
      icon: Award,
      gradient: "from-sky-400 to-blue-500",
    },
    {
      value: SCHOOL_INFO.stats.campusAcres,
      suffix: " একর",
      suffix_en: " Acres",
      label: t.glance.campus,
      icon: Trees,
      gradient: "from-slate-400 to-zinc-200",
    },
  ];

  return (
    <section className="py-28 px-4 sm:px-8 bg-[#09090b] text-white relative overflow-hidden">
      {/* ProjonmoLab Radial Dot Texture */}
      <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none" />

      {/* Ambient Cool Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-cyan-400 text-xs font-bold uppercase tracking-widest bg-cyan-500/10 border border-cyan-400/20 px-3.5 py-1.5 rounded-full">
            {isBangla ? "পরিসংখ্যান ও শ্রেষ্ঠত্ব" : "Institutional Metrics"}
          </span>
          <h2 className="text-3xl sm:text-5xl font-black mt-4 font-bangla text-white tracking-tight">
            {t.glance.title}
          </h2>
          <p className="text-zinc-400 text-sm mt-3 font-light">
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
                className="bg-[#121217] hover:bg-[#18181f] p-7 rounded-2xl border border-zinc-800 text-center transition-all duration-300 transform hover:-translate-y-1.5 group hover:border-zinc-700 shadow-lg"
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-blue-400 mb-5 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-cyan-300" />
                </div>
                <div className={`text-2xl sm:text-4xl font-black font-bangla tracking-tight bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                  {displayValue}
                </div>
                <div className="text-xs sm:text-sm text-zinc-400 font-medium mt-2">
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
