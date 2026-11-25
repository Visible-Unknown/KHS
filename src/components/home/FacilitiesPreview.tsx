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
    <section className="py-16 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/80 px-3 py-1 rounded-full mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isBangla ? "অবকাঠামো ও সুযোগ-সুবিধা" : "Campus Facilities"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-bangla">
              {t.facilitiesSec.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
              {t.facilitiesSec.subtitle}
            </p>
          </div>

          <Link
            href="/facilities"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 hover:underline"
          >
            <span>{isBangla ? "সকল সুবিধা দেখুন" : "View All Facilities"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_FACILITIES.slice(0, 3).map((facility) => (
            <div
              key={facility.id}
              className="group bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-700 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={facility.imageUrl}
                    alt={facility.title_en}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                </div>

                <div className="p-6">
                  <h3 className="font-extrabold text-lg text-slate-900 dark:text-white group-hover:text-emerald-700 transition font-bangla mb-2">
                    {isBangla ? facility.title_bn : facility.title_en}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed mb-4">
                    {isBangla ? facility.description_bn : facility.description_en}
                  </p>

                  <div className="space-y-1.5">
                    {facility.features.slice(0, 2).map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-emerald-800 dark:text-emerald-300 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  href="/facilities"
                  className="w-full text-center block py-2.5 rounded-xl bg-white dark:bg-slate-700 hover:bg-emerald-700 hover:text-white text-emerald-800 dark:text-emerald-200 font-bold text-xs border border-slate-200 dark:border-slate-600 transition shadow-sm"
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
