"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRight, Bell, ChevronLeft, ChevronRight, FileCheck, Sparkles, ArrowUpRight } from "lucide-react";

const slides = [
  {
    id: 1,
    title_bn: "কেওয়াটখালী উচ্চ বিদ্যালয়, ময়মনসিংহের গৌরবময় পথচলা",
    title_en: "Excellence in Modern Education at Kewatlhali High School",
    subtitle_bn: "আধুনিক ডিজিটাল শিক্ষা, শৃঙ্খলা ও সৃজনশীল মানবিক গুণাবলীর অনন্য সমন্বয়",
    subtitle_en: "Fostering academic distinction, scientific curiosity, and moral integrity since 1968",
    bgImage: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1600&auto=format&fit=crop",
    badge_bn: "শিক্ষাবর্ষ ২০২৬ এ ভর্তি আবেদন চলছে",
    badge_en: "Admissions Open for Session 2026",
    ctaLink: "/admission/apply",
    ctaText_bn: "অনলাইনে ভর্তি আবেদন",
    ctaText_en: "Apply for Admission",
  },
  {
    id: 2,
    title_bn: "অত্যাধুনিক বিজ্ঞানাগার ও শেখ রাসেল ডিজিটাল কম্পিউটার ল্যাব",
    title_en: "Next-Gen Science Labs & Advanced Digital Technology",
    subtitle_bn: "আমাদের শিক্ষার্থীদের আন্তর্জাতিক মানসম্পন্ন ব্যবহারিক বিজ্ঞান ও আইসিটি প্রশিক্ষণ",
    subtitle_en: "Hands-on STEM curriculum, coding instruction, and high-tech multimedia laboratories",
    bgImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop",
    badge_bn: "আধুনিক বিজ্ঞান ও প্রযুক্তি সুবিধা",
    badge_en: "Advanced STEM Infrastructure",
    ctaLink: "/facilities",
    ctaText_bn: "ক্যাম্পাস সুযোগ-সুবিধা",
    ctaText_en: "Explore Facilities",
  },
  {
    id: 3,
    title_bn: "বোর্ড পরীক্ষায় বিগত ৫ বছরে গড়ে ৯৮.৪% পাসের অভূতপূর্ব সাফল্য",
    title_en: "Proven Academic Track Record: 98.4% Average Pass Rate",
    subtitle_bn: "দক্ষ ও নিবেদিতপ্রাণ শিক্ষকমণ্ডলীর আন্তরিক দিকনির্দেশনায় শতভাগ জিপিএ-৫ লক্ষ্যমাত্রা",
    subtitle_en: "Dedicated faculty mentorship guiding every learner toward extraordinary results",
    bgImage: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1600&auto=format&fit=crop",
    badge_bn: "এসএসসি পরীক্ষার অনন্য ফলাফল",
    badge_en: "Top SSC Board Rankings",
    ctaLink: "/results",
    ctaText_bn: "অনলাইন রেজাল্ট ও মার্কশিট",
    ctaText_en: "Search Results",
  }
];

export default function HeroSlider() {
  const { isBangla } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback((idx: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrent(idx);
    setTimeout(() => setIsTransitioning(false), 800);
  }, [isTransitioning]);

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [current, goTo]);

  const slide = slides[current];

  return (
    <div className="relative w-full h-[560px] sm:h-[620px] lg:h-[680px] overflow-hidden bg-[#09090b]">
      {/* Background Slides with Slow Zoom */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${s.bgImage})`,
            animation: i === current ? "kenBurns 14s ease-out forwards" : "none",
          }}
        />
      ))}

      {/* Modern High-Tech Gradient Overlays (Replacing Green/Yellow) */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#09090b] via-[#09090b]/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-black/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.15),transparent_60%)]" />
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#fafafa] dark:from-[#09090b] to-transparent pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-20 max-w-[1600px] mx-auto h-full px-4 sm:px-8 flex flex-col justify-center">
        <div className="max-w-3xl space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-cyan-300 text-xs sm:text-sm font-semibold backdrop-blur-xl shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>{isBangla ? slide.badge_bn : slide.badge_en}</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] font-bangla">
            {isBangla ? slide.title_bn : slide.title_en}
          </h2>

          {/* Subtitle */}
          <p className="text-zinc-300 text-base sm:text-lg lg:text-xl font-normal leading-relaxed max-w-2xl font-sans">
            {isBangla ? slide.subtitle_bn : slide.subtitle_en}
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href={slide.ctaLink}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-7 py-3.5 rounded-xl shadow-xl shadow-blue-600/30 hover:shadow-blue-600/50 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] text-sm sm:text-base border border-blue-400/30"
            >
              <span>{isBangla ? slide.ctaText_bn : slide.ctaText_en}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/notices"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-xl border border-white/15 backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base"
            >
              <Bell className="w-4 h-4 text-cyan-300" />
              <span>{isBangla ? "সর্বশেষ নোটিশ" : "Notice Board"}</span>
            </Link>

            <Link
              href="/results"
              className="inline-flex items-center gap-2 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 hover:text-white font-semibold px-6 py-3.5 rounded-xl border border-zinc-700/80 backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base"
            >
              <FileCheck className="w-4 h-4 text-blue-400" />
              <span>{isBangla ? "ফলাফল সন্ধান" : "Search Results"}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Nav Controls */}
      <button
        onClick={() => goTo((current - 1 + slides.length) % slides.length)}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-zinc-900/60 hover:bg-zinc-900 text-zinc-300 hover:text-white border border-zinc-700/60 transition-all duration-200 backdrop-blur-md hidden sm:flex items-center justify-center hover:scale-105"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => goTo((current + 1) % slides.length)}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-zinc-900/60 hover:bg-zinc-900 text-zinc-300 hover:text-white border border-zinc-700/60 transition-all duration-200 backdrop-blur-md hidden sm:flex items-center justify-center hover:scale-105"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current ? "w-8 bg-blue-500 shadow-sm shadow-blue-500/50" : "w-2 bg-white/30 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes kenBurns {
          0% { transform: scale(1); }
          100% { transform: scale(1.08); }
        }
      `}</style>
    </div>
  );
}
