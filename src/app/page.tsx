"use client";

import React from "react";
import HeroSlider from "@/components/home/HeroSlider";
import QuickAccess from "@/components/home/QuickAccess";
import LeadershipMessages from "@/components/home/LeadershipMessages";
import NoticeSection from "@/components/home/NoticeSection";
import SchoolAtAGlance from "@/components/home/SchoolAtAGlance";
import FacilitiesPreview from "@/components/home/FacilitiesPreview";
import GovtLinks from "@/components/home/GovtLinks";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { Trophy, ChevronRight, CheckCircle2, ArrowRight } from "lucide-react";

export default function Home() {
  const { t, isBangla } = useLanguage();

  return (
    <div>
      {/* 1. Hero Slider */}
      <HeroSlider />

      {/* 2. Quick Access Tiles (with ProjonmoLab-style Watermarks) */}
      <QuickAccess />

      {/* 3. Leadership Messages (Editorial Magazine Layout) */}
      <LeadershipMessages />

      {/* 4. Notice Board Preview (Clean studio-finish) */}
      <NoticeSection />

      {/* 5. School at a Glance Metric Counters */}
      <SchoolAtAGlance />

      {/* 6. Why Study Here (Studio Dark Showcase) */}
      <section className="py-20 bg-[#faf9f6] dark:bg-[#09090b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-[#0f172a] rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden border border-white/10">
            {/* Subtle Ambient Glows */}
            <div className="absolute right-0 top-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute left-0 bottom-0 w-80 h-80 bg-blue-600/10 rounded-full blur-[80px] pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 px-3 py-1 rounded-full mb-3.5">
                  <Trophy className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{isBangla ? "কেন কেওয়াটখালী উচ্চ বিদ্যালয়?" : "Why Choose Us"}</span>
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black font-bangla leading-tight mb-4 text-white">
                  {isBangla
                    ? "সৃজনশীল শিক্ষা ও শৃঙ্খলাবদ্ধ ব্যক্তিত্বের অনন্য মেলবন্ধন"
                    : "Inspiring Leadership, Moral Integrity & Academic Eminence"}
                </h2>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                  {isBangla
                    ? "আমরা শুধু পাঠ্যপুস্তকীয় জ্ঞানে সীমাবদ্ধ নই; শিক্ষার্থীদের আধুনিক বিজ্ঞানমনস্কতা, রোবটিক্স, খেলাধুলা ও মানবিক মূল্যবোধে বলীয়ান করে তুলতে নিরলসভাবে কাজ করে যাচ্ছি।"
                    : "Beyond textbooks, we cultivate critical thinking, scientific curiosity, debate proficiency, and character building to prepare the leaders of tomorrow."}
                </p>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm transition-all shadow-md hover:scale-105"
                  >
                    <span>{isBangla ? "আমাদের ইতিহাস ও লক্ষ্য" : "Our Heritage & Mission"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/admission"
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-2.5 rounded-xl text-xs sm:text-sm border border-white/20 backdrop-blur-sm transition-all"
                  >
                    <span>{isBangla ? "ভর্তি তথ্য নির্দেশিকা" : "Admission Guide"}</span>
                  </Link>
                </div>
              </div>

              {/* Checklist Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                {[
                  {
                    title_bn: "ডিজিটাল পাঠদান পদ্ধতি",
                    title_en: "Multimedia Classrooms",
                    desc_bn: "প্রজেক্টর ও স্মার্ট প্যানেল সমৃদ্ধ ইন্টারঅ্যাক্টিভ ক্লাস",
                    desc_en: "Smart visual learning for easy comprehension",
                  },
                  {
                    title_bn: "শতভাগ যোগ্য শিক্ষক",
                    title_en: "Expert Mentorship",
                    desc_bn: "ঢাকা ও ময়মনসিংহ বিশ্ববিদ্যালয়ের স্নাতকোত্তর শিক্ষক",
                    desc_en: "Postgraduate trained educators dedicated to care",
                  },
                  {
                    title_bn: "আধুনিক বিজ্ঞানাগার",
                    title_en: "Triple Science Labs",
                    desc_bn: "পদার্থ, রসায়ন ও জীববিজ্ঞানের পৃথক গবেষণাগার",
                    desc_en: "Independent Physics, Chemistry & Bio labs",
                  },
                  {
                    title_bn: "সহশিক্ষা ও বিতর্ক চর্চা",
                    title_en: "Co-Curricular Excellence",
                    desc_bn: "জেলা পর্যায়ে চ্যাম্পিয়ন বিতর্ক দল ও স্কাউট দল",
                    desc_en: "Championship debate club, sports & scout troop",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="bg-white/5 hover:bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 mb-2" />
                    <h4 className="font-bold text-xs sm:text-sm text-white font-bangla">
                      {isBangla ? item.title_bn : item.title_en}
                    </h4>
                    <p className="text-[11px] text-slate-300 mt-1 font-light leading-snug">
                      {isBangla ? item.desc_bn : item.desc_en}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Facilities Preview */}
      <FacilitiesPreview />

      {/* 8. Official Government Links */}
      <GovtLinks />
    </div>
  );
}
