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
    <section className="py-20 bg-[#faf9f6] dark:bg-[#09090b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full mb-2.5 border border-blue-200/60 dark:border-blue-900/40">
              <Sparkles className="w-3 h-3" />
              <span>{isBangla ? "অবকাঠামো ও সুবিধা" : "Campus Facilities"}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white font-bangla tracking-tight">
              {t.facilitiesSec.title}
            </h2>
            <p className="text-zinc-500 text-xs sm:text-sm mt-1 font-normal">{t.facilitiesSec.subtitle}</p>
          </div>

          <Link
            href="/facilities"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-zinc-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 group transition-colors"
          >
            <span>{isBangla ? "সকল সুবিধা দেখুন" : "Explore All Facilities"}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200 text-blue-600" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_FACILITIES.slice(0, 3).map((facility) => (
            <div
              key={facility.id}
              className="group bg-white dark:bg-[#121217] rounded-2xl overflow-hidden border border-black/[0.06] dark:border-white/[0.08] hover:border-black/20 dark:hover:border-white/20 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                  <Image
                    src={facility.imageUrl}
                    alt={facility.title_en}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="font-bold text-base sm:text-lg text-zinc-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors font-bangla mb-2">
                    {isBangla ? facility.title_bn : facility.title_en}
                  </h3>
                  <p className="text-xs text-zinc-500 line-clamp-3 leading-relaxed mb-4 font-normal">
                    {isBangla ? facility.description_bn : facility.description_en}
                  </p>

                  <div className="space-y-1.5">
                    {facility.features.slice(0, 2).map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 pt-0">
                <Link
                  href="/facilities"
                  className="w-full text-center block py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white font-bold text-xs transition-colors"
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
