"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ExternalLink, Landmark } from "lucide-react";

export default function GovtLinks() {
  const { t, isBangla } = useLanguage();

  const links = [
    { title: t.govtPortals.moedu, url: "https://moedu.gov.bd" },
    { title: t.govtPortals.dshe, url: "https://dshe.gov.bd" },
    { title: t.govtPortals.mymboard, url: "https://www.mymensingheducationboard.gov.bd" },
    { title: t.govtPortals.nctb, url: "https://nctb.gov.bd" },
    { title: t.govtPortals.teachersPortal, url: "https://www.teachers.gov.bd" },
    { title: t.govtPortals.muktopaath, url: "https://muktopaath.gov.bd" },
  ];

  return (
    <section className="py-14 bg-white dark:bg-slate-950/60 border-t border-slate-200/40 dark:border-slate-800/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-3 mb-7 justify-center">
          <div className="w-8 h-8 rounded-lg bg-emerald-100/80 dark:bg-emerald-950/40 flex items-center justify-center">
            <Landmark className="w-4 h-4 text-emerald-600" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-700 dark:text-slate-200 font-bangla text-center">
            {t.govtPortals.title}
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {links.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#fafaf8] dark:bg-slate-900/60 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 p-4 rounded-xl border border-slate-200/60 dark:border-slate-800/60 hover:border-emerald-400/40 dark:hover:border-emerald-600/30 flex items-center justify-between group transition-all duration-300 hover:-translate-y-0.5 shadow-[0_1px_3px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)] border-l-2 border-l-emerald-400/30 hover:border-l-emerald-500/60"
            >
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors duration-300 line-clamp-2 leading-relaxed">
                {link.title}
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400/60 group-hover:text-emerald-500 group-hover:rotate-12 shrink-0 ml-2 transition-all duration-300" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
