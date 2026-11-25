"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { MOCK_GALLERY, MOCK_VIDEOS } from "@/data/mockData";
import { Image as ImageIcon, Video, Calendar, Sparkles } from "lucide-react";

export default function GalleryPage() {
  const { isBangla } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredPhotos = MOCK_GALLERY.filter(
    (item) => activeCategory === "all" || item.category === activeCategory
  );

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-20">
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-950 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-amber-400/10 border border-amber-400/30 px-3 py-1 rounded-full">
              {isBangla ? "ফটোগ্রাফি ও স্মৃতিমালা" : "Visual Moments"}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 font-bangla tracking-tight">
              {isBangla ? "ফটোগ্যালারি ও ভিডিও কর্নার" : "Photo & Video Gallery"}
            </h1>
            <p className="text-emerald-200/90 text-sm sm:text-base mt-2">
              {isBangla
                ? "বার্ষিক ক্রীড়া, বিজ্ঞান মেলা, সাংস্কৃতিক অনুষ্ঠান ও সবুজ ক্যাম্পাসের স্থিরচিত্র"
                : "Glimpses of athletics meets, science expositions, and cultural festivities"}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 space-y-16">
        {/* Photo Gallery Section */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-emerald-600" />
              <h2 className="text-2xl font-black text-slate-900 dark:text-white font-bangla">
                {isBangla ? "স্থিরচিত্র অ্যালবাম" : "Photo Albums"}
              </h2>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
              {[
                { id: "all", label_bn: "সকল অ্যালবাম", label_en: "All" },
                { id: "sports", label_bn: "ক্রীড়া প্রতিযোগিতা", label_en: "Sports" },
                { id: "celebration", label_bn: "বিজ্ঞান ও অর্জন", label_en: "Achievements" },
                { id: "culture", label_bn: "সাংস্কৃতিক অনুষ্ঠান", label_en: "Culture" },
                { id: "campus", label_bn: "ক্যাম্পাস দৃশ্য", label_en: "Campus" },
              ].map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCategory(c.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                    activeCategory === c.id
                      ? "bg-emerald-800 text-white shadow"
                      : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                  }`}
                >
                  {isBangla ? c.label_bn : c.label_en}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPhotos.map((photo) => (
              <div
                key={photo.id}
                className="group bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-64 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={photo.imageUrl}
                    alt={photo.title_en}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-5">
                    <span className="text-[10px] font-mono text-emerald-300 mb-1">{photo.date}</span>
                    <h3 className="font-bold text-sm sm:text-base text-white font-bangla line-clamp-2">
                      {isBangla ? photo.title_bn : photo.title_en}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Video Gallery Section */}
        <section className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Video className="w-5 h-5 text-rose-600" />
            <h2 className="text-2xl font-black text-slate-900 dark:text-white font-bangla">
              {isBangla ? "ভিডিও গ্যালারি" : "Video Highlights"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MOCK_VIDEOS.map((vid) => (
              <div
                key={vid.id}
                className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm p-4 space-y-3"
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950">
                  <iframe
                    src={`https://www.youtube.com/embed/${vid.youtubeId}`}
                    title={vid.title_en}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white font-bangla line-clamp-2">
                    {isBangla ? vid.title_bn : vid.title_en}
                  </h4>
                  <span className="text-[11px] text-slate-400 font-mono mt-1 block">
                    Duration: {vid.duration}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
