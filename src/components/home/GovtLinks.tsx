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
    <section className="py-12 bg-slate-100 dark:bg-slate-900/90 border-t border-slate-200/80 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-2 mb-6 justify-center">
          <Landmark className="w-5 h-5 text-emerald-700" />
          <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 font-bangla text-center">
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
              className="bg-white dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between group shadow-sm transition"
            >
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 group-hover:text-emerald-700 transition line-clamp-1">
                {link.title}
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 shrink-0 ml-1" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
