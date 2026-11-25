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
      color: "from-emerald-500 to-emerald-700",
    },
    {
      value: SCHOOL_INFO.stats.teachers,
      suffix: "+",
      label: t.glance.teachers,
      icon: GraduationCap,
      color: "from-blue-500 to-indigo-700",
    },
    {
      value: `${SCHOOL_INFO.stats.passRate}%`,
      suffix: "",
      label: t.glance.passRate,
      icon: CheckCircle2,
      color: "from-teal-500 to-teal-700",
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
      color: "from-green-500 to-emerald-700",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Rich gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-[#0a2e1c] to-slate-950" />

      {/* Decorative blurred orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/[0.07] rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/[0.08] rounded-full blur-[80px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/[0.04] rounded-full blur-[120px]" />

      {/* Subtle dot pattern */}
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle, #d4a017 1px, transparent 1px)", backgroundSize: "28px 28px" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-amber-400/90 text-xs font-bold uppercase tracking-[0.2em] bg-amber-400/[0.08] border border-amber-400/20 px-4 py-1.5 rounded-full">
            {isBangla ? "পরিসংখ্যান ও শ্রেষ্ঠত্ব" : "Excellence in Numbers"}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mt-5 font-bangla text-white tracking-tight">
            {t.glance.title}
          </h2>
          <p className="text-emerald-200/60 text-sm mt-3">
            {isBangla
              ? "১৯৬৮ সাল থেকে শিক্ষার্থীদের সামগ্রিক বিকাশ ও উজ্জ্বল ভবিষ্যৎ বিনির্মাণে আমাদের নিরবচ্ছিন্ন অর্জন"
              : "Decades of relentless dedication in shaping visionary minds since 1968"}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            const displayValue = isBangla
              ? formatBanglaNumber(stat.value) + (stat.suffix || "")
              : `${stat.value}${stat.suffix_en || stat.suffix || ""}`;

            return (
              <div
                key={i}
                className="bg-white/[0.04] hover:bg-white/[0.08] backdrop-blur-md p-6 sm:p-7 rounded-2xl border border-white/[0.06] hover:border-white/[0.12] text-center transition-all duration-500 transform hover:-translate-y-1.5 group"
              >
                <div
                  className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-5 shadow-lg shadow-black/15 group-hover:scale-110 group-hover:shadow-xl transition-all duration-300`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white font-bangla tracking-tight">
                  {displayValue}
                </div>
                <div className="text-xs sm:text-sm text-emerald-200/50 font-medium mt-1.5">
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
