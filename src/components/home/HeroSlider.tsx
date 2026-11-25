"use client";

import React, { useState, useEffect } from "react";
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

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <div className="relative w-full h-[520px] sm:h-[580px] lg:h-[620px] overflow-hidden bg-slate-950">
      {/* Background with Dark Overlay & Mesh */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000 transform scale-105"
        style={{ backgroundImage: `url(${slide.bgImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-slate-950/85 to-slate-900/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />
      </div>

      {/* Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto h-full px-4 sm:px-6 flex flex-col justify-center">
        <div className="max-w-3xl space-y-5 animate-in fade-in duration-500">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-900/80 border border-emerald-500/40 text-amber-300 text-xs sm:text-sm font-semibold backdrop-blur-md shadow-lg">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>{isBangla ? slide.badge_bn : slide.badge_en}</span>
          </div>

          {/* Title */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight font-bangla drop-shadow-md">
            {isBangla ? slide.title_bn : slide.title_en}
          </h2>

          {/* Subtitle */}
          <p className="text-slate-200 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-2xl drop-shadow">
            {isBangla ? slide.subtitle_bn : slide.subtitle_en}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-4">
            <Link
              href={slide.ctaLink}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-amber-500/25 transition-all transform hover:-translate-y-0.5 text-sm sm:text-base"
            >
              <span>{isBangla ? slide.ctaText_bn : slide.ctaText_en}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/notices"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-3.5 rounded-xl border border-white/20 backdrop-blur-md transition text-sm sm:text-base"
            >
              <Bell className="w-4 h-4 text-emerald-400" />
              <span>{isBangla ? "সর্বশেষ নোটিশ" : "Notice Board"}</span>
            </Link>

            <Link
              href="/results"
              className="inline-flex items-center gap-2 bg-emerald-800/60 hover:bg-emerald-800 text-emerald-100 font-semibold px-5 py-3.5 rounded-xl border border-emerald-600/40 backdrop-blur-md transition text-sm sm:text-base"
            >
              <FileCheck className="w-4 h-4 text-amber-300" />
              <span>{isBangla ? "ফলাফল সন্ধান" : "Search Results"}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/40 hover:bg-black/60 text-white/80 hover:text-white border border-white/10 transition backdrop-blur-sm hidden sm:block"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/40 hover:bg-black/60 text-white/80 hover:text-white border border-white/10 transition backdrop-blur-sm hidden sm:block"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === current ? "w-8 bg-amber-400" : "w-2.5 bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
