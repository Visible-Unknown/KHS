"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRight, Award, Bell, CheckCircle2, ChevronLeft, ChevronRight, FileCheck, Sparkles } from "lucide-react";

const slides = [
  {
    id: 1,
    title_bn: "কেওয়াটখালী উচ্চ বিদ্যালয়, ময়মনসিংহের গৌরবময় পথচলা",
    title_en: "Glorious Educational Journey of Kewatlhali High School",
    subtitle_bn: "আধুনিক ডিজিটাল শিক্ষা, শৃঙ্খলা ও সৃজনশীল মানবিক গুণাবলীর অনন্য সমন্বয়",
    subtitle_en: "A fusion of modern digital learning, ethical discipline, and holistic brilliance",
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
    title_en: "Advanced Science & Sheikh Russel Digital Computer Lab",
    subtitle_bn: "আমাদের শিক্ষার্থীদের আন্তর্জাতিক মানসম্পন্ন ব্যবহারিক বিজ্ঞান ও আইসিটি প্রশিক্ষণ",
    subtitle_en: "Empowering young scholars with high-tech science experiments and coding skills",
    bgImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop",
    badge_bn: "আধুনিক বিজ্ঞান ও প্রযুক্তি সুবিধা",
    badge_en: "Modern STEM Infrastructure",
    ctaLink: "/facilities",
    ctaText_bn: "ক্যাম্পাস সুযোগ-সুবিধা",
    ctaText_en: "Explore Facilities",
  },
  {
    id: 3,
    title_bn: "বোর্ড পরীক্ষায় বিগত ৫ বছরে গড়ে ৯৮.৪% পাসের অভূতপূর্ব সাফল্য",
    title_en: "Stellar 98.4% Average Pass Rate in SSC Board Examinations",
    subtitle_bn: "দক্ষ ও নিবেদিতপ্রাণ শিক্ষকমণ্ডলীর আন্তরিক দিকনির্দেশনায় শতভাগ জিপিএ-৫ লক্ষ্যমাত্রা",
    subtitle_en: "Consistently producing top scorers with dedicated academic mentorship",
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
    <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[650px] overflow-hidden bg-slate-950">
      {/* Background Images with Ken Burns */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${s.bgImage})`,
            animation: i === current ? "kenBurns 12s ease-out forwards" : "none",
          }}
        />
      ))}

      {/* Multi-layer Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#041a0e]/95 via-slate-950/80 to-slate-900/60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(217,160,23,0.08),transparent_60%)]" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#fafaf8] dark:from-slate-950 to-transparent" />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto h-full px-4 sm:px-6 flex flex-col justify-center">
        <div className="max-w-3xl space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.07] border border-white/[0.12] text-amber-300/90 text-xs sm:text-sm font-semibold backdrop-blur-xl shadow-lg shadow-black/10">
            <Sparkles className="w-4 h-4 text-amber-400/80" />
            <span>{isBangla ? slide.badge_bn : slide.badge_en}</span>
          </div>

          {/* Title */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold text-white tracking-tight leading-[1.15] font-bangla" style={{ textShadow: "0 2px 20px rgba(0,0,0,0.3)" }}>
            {isBangla ? slide.title_bn : slide.title_en}
          </h2>

          {/* Subtitle */}
          <p className="text-slate-300/90 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-2xl">
            {isBangla ? slide.subtitle_bn : slide.subtitle_en}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={slide.ctaLink}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-amber-500/20 hover:shadow-amber-500/35 transition-all duration-300 hover:-translate-y-0.5 text-sm sm:text-base"
            >
              <span>{isBangla ? slide.ctaText_bn : slide.ctaText_en}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/notices"
              className="inline-flex items-center gap-2 bg-white/[0.08] hover:bg-white/[0.14] text-white font-semibold px-6 py-3.5 rounded-xl border border-white/[0.12] hover:border-white/[0.2] backdrop-blur-xl transition-all duration-300 text-sm sm:text-base"
            >
              <Bell className="w-4 h-4 text-emerald-400/80" />
              <span>{isBangla ? "সর্বশেষ নোটিশ" : "Notice Board"}</span>
            </Link>

            <Link
              href="/results"
              className="inline-flex items-center gap-2 bg-emerald-800/40 hover:bg-emerald-800/60 text-emerald-100 font-semibold px-6 py-3.5 rounded-xl border border-emerald-600/20 hover:border-emerald-600/35 backdrop-blur-xl transition-all duration-300 text-sm sm:text-base"
            >
              <FileCheck className="w-4 h-4 text-amber-300/80" />
              <span>{isBangla ? "ফলাফল সন্ধান" : "Search Results"}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Nav Arrows */}
      <button
        onClick={() => goTo((current - 1 + slides.length) % slides.length)}
        className="absolute left-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-white/70 hover:text-white border border-white/[0.1] hover:border-white/[0.2] transition-all duration-300 backdrop-blur-sm hidden sm:flex items-center justify-center"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => goTo((current + 1) % slides.length)}
        className="absolute right-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-white/70 hover:text-white border border-white/[0.1] hover:border-white/[0.2] transition-all duration-300 backdrop-blur-sm hidden sm:flex items-center justify-center"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-2.5 rounded-full transition-all duration-500 ${
              i === current ? "w-9 bg-amber-400 shadow-sm shadow-amber-400/40" : "w-2.5 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Ken Burns keyframe */}
      <style jsx>{`
        @keyframes kenBurns {
          0% { transform: scale(1); }
          100% { transform: scale(1.08); }
        }
      `}</style>
    </div>
  );
}
