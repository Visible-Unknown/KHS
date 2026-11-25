"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { Quote, ArrowRight, Award, GraduationCap } from "lucide-react";

export default function LeadershipMessages() {
  const { t, isBangla } = useLanguage();

  return (
    <section className="py-16 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Chairman's Message Card */}
          <div className="bg-gradient-to-br from-slate-50 to-emerald-50/40 dark:from-slate-800 dark:to-slate-850 p-6 sm:p-8 rounded-3xl border border-emerald-900/10 dark:border-slate-700 shadow-sm relative flex flex-col justify-between">
            <Quote className="w-10 h-10 text-emerald-600/15 absolute right-6 top-6" />

            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
                  {t.speeches.chairmanDesignation}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center mb-5">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 border-2 border-emerald-600/30 shadow-md">
                  <Image
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300&auto=format&fit=crop"
                    alt={t.speeches.chairmanName}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-bangla">
                    {t.speeches.chairmanName}
                  </h3>
                  <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold mt-0.5">
                    {t.speeches.chairmanDesignation}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    কেওয়াটখালী উচ্চ বিদ্যালয়, ময়মনসিংহ
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic">
                {isBangla
                  ? "“কেওয়াটখালী উচ্চ বিদ্যালয় ময়মনসিংহের ঐতিহ্যবাহী বাতিঘর। শিক্ষার্থীদের নৈতিক চরিত্র গঠন ও আধুনিক তথ্যপ্রযুক্তিভিত্তিক শিক্ষায় দক্ষ করে গড়ে তোলাই আমাদের মূল লক্ষ্য। অভিভাবক, শিক্ষক ও এলাকাবাসীর সম্মিলিত সহযোগিতায় আমরা বিদ্যালয়টিকে মডেল শিক্ষাপ্রতিষ্ঠান হিসেবে প্রতিষ্ঠিত করেছি।”"
                  : "“Kewatlhali High School is a historic sanctuary of education. Our primary goal is to foster moral integrity and high-tech competency among our students. Together with teachers, guardians, and the community, we march forward towards academic distinction.”"}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">
                {isBangla ? "ব্যবস্থাপনা কমিটি" : "School Management"}
              </span>
              <Link
                href="/administration/chairman"
                className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 flex items-center gap-1 group"
              >
                <span>{t.speeches.readMore}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Headmaster's Message Card */}
          <div className="bg-gradient-to-br from-slate-50 to-emerald-50/40 dark:from-slate-800 dark:to-slate-850 p-6 sm:p-8 rounded-3xl border border-emerald-900/10 dark:border-slate-700 shadow-sm relative flex flex-col justify-between">
            <Quote className="w-10 h-10 text-emerald-600/15 absolute right-6 top-6" />

            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
                  {t.speeches.headmasterDesignation}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center mb-5">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 border-2 border-emerald-600/30 shadow-md">
                  <Image
                    src="https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=300&auto=format&fit=crop"
                    alt={t.speeches.headmasterName}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-bangla">
                    {t.speeches.headmasterName}
                  </h3>
                  <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold mt-0.5">
                    {t.speeches.headmasterDesignation}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    কেওয়াটখালী উচ্চ বিদ্যালয়, ময়মনসিংহ
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic">
                {isBangla
                  ? "“একবিংশ শতাব্দীর বৈশ্বিক চ্যালেঞ্জ মোকাবিলায় আমাদের শিক্ষার্থীরা যাতে অগ্রণী ভূমিকা রাখতে পারে, সেই লক্ষ্যে আমরা মাল্টিমিডিয়া ক্লাসরুম, আধুনিক কম্পিউটার ল্যাব ও বিজ্ঞানাগার স্থাপন করেছি। ক্রীড়া, বিতর্ক ও সাংস্কৃতিক কর্মকাণ্ডেও আমাদের শিক্ষার্থীরা জেলা ও জাতীয় পর্যায়ে সাফল্য অর্জন করে চলেছে।”"
                  : "“To prepare our students for 21st-century opportunities, we have enriched our classrooms with multimedia tools, advanced computer labs, and laboratories. Our students continuously shine at district and national stages in debate and sports.”"}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">
                {isBangla ? "একাডেমিক প্রশাসন" : "Academic Administration"}
              </span>
              <Link
                href="/administration/headmaster"
                className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 flex items-center gap-1 group"
              >
                <span>{t.speeches.readMore}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
