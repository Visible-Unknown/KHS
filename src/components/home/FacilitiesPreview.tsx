"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { MOCK_FACILITIES } from "@/data/mockData";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

export default function FacilitiesPreview() {
  const { t, isBangla } = useLanguage();

  return (
    <section className="py-20 bg-[#fafaf8] dark:bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400 bg-emerald-100/80 dark:bg-emerald-950/60 px-3 py-1.5 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isBangla ? "অবকাঠামো ও সুযোগ-সুবিধা" : "Campus Facilities"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-bangla">
              {t.facilitiesSec.title}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1.5">{t.facilitiesSec.subtitle}</p>
          </div>

          <Link
            href="/facilities"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 group"
          >
            <span>{isBangla ? "সকল সুবিধা দেখুন" : "View All Facilities"}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_FACILITIES.slice(0, 3).map((facility) => (
            <div
              key={facility.id}
              className="group bg-white dark:bg-slate-900/80 rounded-2xl overflow-hidden border border-slate-200/60 dark:border-slate-800/60 hover:border-emerald-400/40 shadow-[0_2px_8px_rgba(0,0,0,0.03),0_8px_24px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_16px_rgba(0,0,0,0.05),0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 w-full overflow-hidden">
                  <Image
                    src={facility.imageUrl}
                    alt={facility.title_en}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
                </div>

                <div className="p-6 sm:p-7">
                  <h3 className="font-extrabold text-lg text-slate-800 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors duration-300 font-bangla mb-3">
                    {isBangla ? facility.title_bn : facility.title_en}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed mb-4">
                    {isBangla ? facility.description_bn : facility.description_en}
                  </p>

                  <div className="space-y-2">
                    {facility.features.slice(0, 2).map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500/70 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 sm:pb-7">
                <Link
                  href="/facilities"
                  className="w-full text-center block py-2.5 rounded-xl bg-transparent hover:bg-emerald-700 text-emerald-700 dark:text-emerald-400 hover:text-white font-bold text-xs border border-emerald-200 dark:border-emerald-800/40 hover:border-emerald-700 transition-all duration-300"
                >
                  {isBangla ? "বিস্তারিত জানুন" : "Learn More"}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
