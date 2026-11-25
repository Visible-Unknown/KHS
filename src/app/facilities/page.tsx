"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { MOCK_FACILITIES } from "@/data/mockData";
import { Sparkles, CheckCircle2 } from "lucide-react";

export default function FacilitiesPage() {
  const { isBangla } = useLanguage();

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-20">
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-950 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-amber-400/10 border border-amber-400/30 px-3 py-1 rounded-full">
              {isBangla ? "অবকাঠামো ও পরিবেশ" : "Campus Facilities"}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 font-bangla tracking-tight">
              {isBangla ? "আধুনিক শিক্ষা ও ক্যাম্পাস সুযোগ-সুবিধা" : "World-Class Learning Infrastructure"}
            </h1>
            <p className="text-emerald-200/90 text-sm sm:text-base mt-2">
              {isBangla
                ? "ডিজিটাল কম্পিউটার ল্যাব, অত্যাধুনিক বিজ্ঞানাগার, কেন্দ্রীয় লাইব্রেরি ও বিশাল খেলার মাঠ"
                : "Explore our labs, sports facilities, digital smart classrooms, and hygienic canteen"}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_FACILITIES.map((facility) => (
            <div
              key={facility.id}
              className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={facility.imageUrl}
                    alt={facility.title_en}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-5">
                    <span className="text-xs font-bold bg-emerald-800 text-white px-3 py-1 rounded-full shadow">
                      Facility
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="font-extrabold text-xl text-slate-900 dark:text-white font-bangla">
                    {isBangla ? facility.title_bn : facility.title_en}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {isBangla ? facility.description_bn : facility.description_en}
                  </p>

                  <div className="pt-2 space-y-2">
                    {facility.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
