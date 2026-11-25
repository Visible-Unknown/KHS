"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { Quote, ArrowRight, Award, GraduationCap } from "lucide-react";

export default function LeadershipMessages() {
  const { t, isBangla } = useLanguage();

  const leaders = [
    {
      designation: t.speeches.chairmanDesignation,
      name: t.speeches.chairmanName,
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300&auto=format&fit=crop",
      quote_bn: "কেওয়াটখালী উচ্চ বিদ্যালয় ময়মনসিংহের ঐতিহ্যবাহী বাতিঘর। শিক্ষার্থীদের নৈতিক চরিত্র গঠন ও আধুনিক তথ্যপ্রযুক্তিভিত্তিক শিক্ষায় দক্ষ করে গড়ে তোলাই আমাদের মূল লক্ষ্য। অভিভাবক, শিক্ষক ও এলাকাবাসীর সম্মিলিত সহযোগিতায় আমরা বিদ্যালয়টিকে মডেল শিক্ষাপ্রতিষ্ঠান হিসেবে প্রতিষ্ঠিত করেছি।",
      quote_en: "Kewatlhali High School is a historic sanctuary of education. Our primary goal is to foster moral integrity and high-tech competency among our students. Together with teachers, guardians, and the community, we march forward towards academic distinction.",
      subtitle_bn: "ব্যবস্থাপনা কমিটি",
      subtitle_en: "School Management",
      href: "/administration/chairman",
      accentColor: "border-amber-400/60",
      dotColor: "bg-amber-500",
    },
    {
      designation: t.speeches.headmasterDesignation,
      name: t.speeches.headmasterName,
      photo: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=300&auto=format&fit=crop",
      quote_bn: "একবিংশ শতাব্দীর বৈশ্বিক চ্যালেঞ্জ মোকাবিলায় আমাদের শিক্ষার্থীরা যাতে অগ্রণী ভূমিকা রাখতে পারে, সেই লক্ষ্যে আমরা মাল্টিমিডিয়া ক্লাসরুম, আধুনিক কম্পিউটার ল্যাব ও বিজ্ঞানাগার স্থাপন করেছি। ক্রীড়া, বিতর্ক ও সাংস্কৃতিক কর্মকাণ্ডেও আমাদের শিক্ষার্থীরা জেলা ও জাতীয় পর্যায়ে সাফল্য অর্জন করে চলেছে।",
      quote_en: "To prepare our students for 21st-century opportunities, we have enriched our classrooms with multimedia tools, advanced computer labs, and laboratories. Our students continuously shine at district and national stages in debate and sports.",
      subtitle_bn: "একাডেমিক প্রশাসন",
      subtitle_en: "Academic Administration",
      href: "/administration/headmaster",
      accentColor: "border-emerald-500/60",
      dotColor: "bg-emerald-600",
    },
  ];

  return (
    <section className="py-20 bg-[#fafaf8] dark:bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400 bg-emerald-100/80 dark:bg-emerald-950/60 px-3 py-1.5 rounded-full mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            {isBangla ? "নেতৃত্বের বাণী" : "Leadership Messages"}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-bangla">
            {isBangla ? "সভাপতি ও প্রধান শিক্ষকের বাণী" : "Messages from Our Leaders"}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {leaders.map((leader, idx) => (
            <div
              key={idx}
              className="group bg-white dark:bg-slate-900/80 p-7 sm:p-9 rounded-3xl border border-slate-200/60 dark:border-slate-800/60 shadow-[0_2px_8px_rgba(0,0,0,0.03),0_8px_24px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_16px_rgba(0,0,0,0.05),0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1 relative overflow-hidden flex flex-col justify-between"
            >
              {/* Decorative Quote */}
              <Quote className="w-16 h-16 text-emerald-600/[0.06] absolute right-4 top-4" />

              <div>
                {/* Designation Badge */}
                <div className="flex items-center gap-2 mb-5">
                  <span className={`w-2 h-2 rounded-full ${leader.dotColor}`} />
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                    {leader.designation}
                  </span>
                </div>

                {/* Profile */}
                <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center mb-6">
                  <div className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 border-2 ${leader.accentColor} shadow-md ring-4 ring-slate-100 dark:ring-slate-800`}>
                    <Image
                      src={leader.photo}
                      alt={leader.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-bangla">
                      {leader.name}
                    </h3>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
                      {leader.designation}
                    </p>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                      কেওয়াটখালী উচ্চ বিদ্যালয়, ময়মনসিংহ
                    </p>
                  </div>
                </div>

                {/* Quote with accent border */}
                <div className="pl-4 border-l-[3px] border-emerald-400/40 dark:border-emerald-600/30">
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic">
                    &ldquo;{isBangla ? leader.quote_bn : leader.quote_en}&rdquo;
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-7 pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-400">
                  {isBangla ? leader.subtitle_bn : leader.subtitle_en}
                </span>
                <Link
                  href={leader.href}
                  className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 flex items-center gap-1 group/link"
                >
                  <span>{t.speeches.readMore}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
