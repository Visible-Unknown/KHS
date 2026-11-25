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
import { Award, Trophy, Star, ChevronRight, CheckCircle2 } from "lucide-react";

export default function Home() {
  const { t, isBangla } = useLanguage();

  return (
    <div>
      {/* 1. Hero Banner Slider */}
      <HeroSlider />

      {/* 2. Quick Access Tiles */}
      <QuickAccess />

      {/* 3. Leadership Messages */}
      <LeadershipMessages />

      {/* 4. Notice Board Preview */}
      <NoticeSection />

      {/* 5. School at a Glance Counter */}
      <SchoolAtAGlance />

      {/* 6. Why Study Here */}
      <section className="py-20 bg-white dark:bg-slate-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-br from-emerald-950 via-[#0a2e1c] to-slate-950 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
            {/* Decorative orbs */}
            <div className="absolute right-0 top-0 w-80 h-80 bg-amber-500/[0.06] rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute left-0 bottom-0 w-60 h-60 bg-emerald-500/[0.06] rounded-full blur-[60px] pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-amber-300/90 bg-amber-400/[0.08] border border-amber-400/20 px-4 py-1.5 rounded-full mb-5">
                  <Trophy className="w-3.5 h-3.5 text-amber-400/80" />
                  <span>{isBangla ? "কেন কেওয়াটখালী উচ্চ বিদ্যালয়?" : "Why Choose Us"}</span>
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-bangla leading-tight mb-5 text-white">
                  {isBangla
                    ? "সৃজনশীল শিক্ষা ও শৃঙ্খলাবদ্ধ ব্যক্তিত্বের অনন্য মেলবন্ধন"
                    : "Inspiring Leadership, Moral Integrity & Academic Eminence"}
                </h2>
                <p className="text-emerald-200/60 text-sm sm:text-base leading-relaxed mb-8">
                  {isBangla
                    ? "আমরা শুধু পাঠ্যপুস্তকীয় জ্ঞানে সীমাবদ্ধ নই; শিক্ষার্থীদের আধুনিক বিজ্ঞানমনস্কতা, রোবটিক্স, খেলাধুলা ও মানবিক মূল্যবোধে বলীয়ান করে তুলতে নিরলসভাবে কাজ করে যাচ্ছি।"
                    : "Beyond textbooks, we cultivate critical thinking, scientific curiosity, debate proficiency, and character building to prepare the leaders of tomorrow."}
                </p>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold px-6 py-3 rounded-xl text-sm transition-all duration-300 shadow-lg shadow-amber-500/15 hover:shadow-amber-500/30 hover:-translate-y-px"
                  >
                    <span>{isBangla ? "আমাদের ইতিহাস ও লক্ষ্য" : "Our Heritage & Mission"}</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/admission"
                    className="inline-flex items-center gap-2 bg-white/[0.06] hover:bg-white/[0.12] text-white font-semibold px-6 py-3 rounded-xl text-sm border border-white/[0.1] hover:border-white/[0.2] backdrop-blur-sm transition-all duration-300"
                  >
                    <span>{isBangla ? "ভর্তি তথ্য নির্দেশিকা" : "Admission Guide"}</span>
                  </Link>
                </div>
              </div>

              {/* Feature Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    className="bg-white/[0.04] hover:bg-white/[0.08] backdrop-blur-md p-5 rounded-2xl border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300"
                  >
                    <CheckCircle2 className="w-5 h-5 text-amber-400/80 mb-3" />
                    <h4 className="font-bold text-sm text-white font-bangla">
                      {isBangla ? item.title_bn : item.title_en}
                    </h4>
                    <p className="text-xs text-emerald-200/50 mt-1.5">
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

      {/* 8. Government Links */}
      <GovtLinks />
    </div>
  );
}
