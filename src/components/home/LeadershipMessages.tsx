"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { Quote, ArrowRight, GraduationCap, ArrowUpRight } from "lucide-react";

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
      accentDot: "bg-blue-600",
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
      accentDot: "bg-cyan-500",
    },
  ];

  return (
    <section className="py-20 bg-[#faf9f6] dark:bg-[#09090b] relative">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-md mb-3 border border-blue-200/60 dark:border-blue-900/40">
            <GraduationCap className="w-3.5 h-3.5" />
            {isBangla ? "নেতৃত্বের বাণী" : "School Leadership"}
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-zinc-950 dark:text-white font-bangla tracking-tight">
            {isBangla ? "সভাপতি ও প্রধান শিক্ষকের বাণী" : "Messages from Leadership"}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {leaders.map((leader, idx) => (
            <div
              key={idx}
              className="group bg-white dark:bg-[#121217] p-7 sm:p-9 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header Tag */}
                <div className="flex items-center gap-2 mb-6">
                  <span className={`w-2 h-2 rounded-full ${leader.accentDot}`} />
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                    {leader.designation}
                  </span>
                </div>

                {/* Profile Info */}
                <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center mb-6">
                  <div className="relative w-20 h-20 sm:w-22 sm:h-22 rounded-xl overflow-hidden shrink-0 border border-zinc-200 dark:border-zinc-700 shadow-sm">
                    <Image
                      src={leader.photo}
                      alt={leader.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-zinc-950 dark:text-white font-bangla">
                      {leader.name}
                    </h3>
                    <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold mt-0.5">
                      {leader.designation}
                    </p>
                    <p className="text-[11px] text-zinc-400 mt-1">
                      কেওয়াটখালী উচ্চ বিদ্যালয়, ময়মনসিংহ
                    </p>
                  </div>
                </div>

                {/* Quote */}
                <div className="pl-4 border-l-2 border-blue-500/40">
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed italic font-light">
                    &ldquo;{isBangla ? leader.quote_bn : leader.quote_en}&rdquo;
                  </p>
                </div>
              </div>

              {/* Read More */}
              <div className="mt-7 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
                <span className="text-[11px] font-medium text-zinc-400">
                  {isBangla ? leader.subtitle_bn : leader.subtitle_en}
                </span>
                <Link
                  href={leader.href}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-500 flex items-center gap-1 group/link"
                >
                  <span>{t.speeches.readMore}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
