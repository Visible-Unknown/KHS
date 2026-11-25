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
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-md mb-3 border border-blue-200/60 dark:border-blue-900/40">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isBangla ? "অবকাঠামো ও সুবিধা" : "Campus Facilities"}</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-zinc-950 dark:text-white font-bangla tracking-tight">
              {t.facilitiesSec.title}
            </h2>
            <p className="text-zinc-500 text-sm mt-1">{t.facilitiesSec.subtitle}</p>
          </div>

          <Link
            href="/facilities"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 dark:text-blue-400 hover:text-blue-500 group"
          >
            <span>{isBangla ? "সকল সুবিধা দেখুন" : "Explore All Facilities"}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {MOCK_FACILITIES.slice(0, 3).map((facility) => (
            <div
              key={facility.id}
              className="group bg-white dark:bg-[#121217] rounded-2xl overflow-hidden border border-zinc-200/80 dark:border-zinc-800/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-56 w-full overflow-hidden bg-zinc-100">
                  <Image
                    src={facility.imageUrl}
                    alt={facility.title_en}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>

                <div className="p-6 sm:p-7">
                  <h3 className="font-bold text-lg text-zinc-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors font-bangla mb-2">
                    {isBangla ? facility.title_bn : facility.title_en}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-500 line-clamp-3 leading-relaxed mb-5 font-light">
                    {isBangla ? facility.description_bn : facility.description_en}
                  </p>

                  <div className="space-y-2">
                    {facility.features.slice(0, 2).map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-7 pt-0">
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
