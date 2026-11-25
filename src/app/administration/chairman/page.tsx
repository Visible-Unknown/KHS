"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function ChairmanPage() {
  const { t, isBangla } = useLanguage();

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-20">
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-950 text-white py-14 px-4">
        <div className="max-w-4xl mx-auto">
          <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-amber-400/10 border border-amber-400/30 px-3 py-1 rounded-full">
            {isBangla ? "পরিচালনা পর্ষদের বার্তা" : "Presidential Address"}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 font-bangla tracking-tight">
            {t.speeches.chairmanTitle}
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-12">
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-700 shadow-xl space-y-8">
          <div className="flex flex-col sm:flex-row gap-6 items-center border-b border-slate-100 dark:border-slate-700 pb-8">
            <div className="relative w-36 h-36 rounded-3xl overflow-hidden shrink-0 border-4 border-amber-500 shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop"
                alt="Chairman"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-1 text-center sm:text-left">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white font-bangla">
                {t.speeches.chairmanName}
              </h2>
              <p className="text-sm font-bold text-amber-600 dark:text-amber-400">
                {t.speeches.chairmanDesignation}
              </p>
              <p className="text-xs text-slate-500">
                কেওয়াটখালী উচ্চ বিদ্যালয়, ময়মনসিংহ
              </p>
            </div>
          </div>

          <div className="space-y-4 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            <p>
              {isBangla
                ? "ময়মনসিংহের ঐতিহ্যবাহী কেওয়াটখালী উচ্চ বিদ্যালয়ের পরিচালনা কমিটির সভাপতি হিসেবে এই প্রতিষ্ঠানের সাথে যুক্ত থাকতে পেরে আমি গর্বিত। প্রতিষ্ঠালগ্ন থেকে অত্র বিদ্যালয়টি যে সুনামের সাথে হাজার হাজার শিক্ষার্থীর আলোকিত জীবনের ভিত্তি স্থাপন করেছে, তা সত্যিই অনুকরণীয়।"
                : "As the President of the Managing Committee of Kewatlhali High School, Mymensingh, it is an immense honour to serve this historic citadel of learning. For over five decades, it has stood as a bastion of discipline, morality and academic brilliance."}
            </p>
            <p>
              {isBangla
                ? "বর্তমান পরিচালনা কমিটি বিদ্যালয়ের অবকাঠামোগত উন্নয়ন, শিক্ষার্থীদের জন্য স্বাস্থ্যসম্মত পরিবেশ ও প্রযুক্তিনির্ভর আধুনিক শ্রেণিকক্ষ বিনির্মাণে সর্বোচ্চ অগ্রাধিকার দিচ্ছে। স্থানীয় অভিভাবক, শিক্ষক ও সুশীল সমাজের আন্তরিক সমর্থনে আমরা শিক্ষাবান্ধব একটি মনোরম পরিবেশ উপহার দিতে পেরেছি।"
                : "Our current governing body is dedicated to ongoing infrastructure modernisation, ensuring safe, healthy learning spaces equipped with digital aids. With the continuous backing of guardians and educators, we maintain an inspiring academic culture."}
            </p>
            <p>
              {isBangla
                ? "আমি শিক্ষার্থীদের উজ্জ্বল ভবিষ্যৎ কামনা করি এবং তাদের প্রতি আহ্বান জানাই নিষ্ঠা ও দেশপ্রেমের সাথে নিজেদের সুনাগরিক হিসেবে গড়ে তুলতে।"
                : "I wish our students every success and encourage them to pursue excellence with unwavering patriotism, discipline and honesty."}
            </p>
            <div className="pt-4 text-right">
              <p className="font-bold text-slate-900 dark:text-white font-bangla">
                {t.speeches.chairmanName}
              </p>
              <p className="text-xs text-slate-500">
                সভাপতি, বিদ্যালয় ব্যবস্থাপনা কমিটি
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
