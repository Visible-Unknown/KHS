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
    <section className="py-14 bg-white dark:bg-[#09090b] border-t border-black/[0.06] dark:border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-2 mb-6 justify-center">
          <Landmark className="w-4 h-4 text-zinc-500" />
          <h3 className="text-xs sm:text-sm font-bold text-zinc-700 dark:text-zinc-300 font-bangla text-center uppercase tracking-wider">
            {t.govtPortals.title}
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
          {links.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#faf9f6] dark:bg-zinc-900/90 hover:bg-white dark:hover:bg-zinc-800 p-3 sm:p-3.5 rounded-xl border border-black/[0.06] dark:border-white/[0.08] hover:border-black/20 dark:hover:border-white/20 flex items-center justify-between group shadow-sm transition-all duration-200"
            >
              <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
                {link.title}
              </span>
              <ExternalLink className="w-3 h-3 text-zinc-400 group-hover:text-blue-500 shrink-0 ml-1 transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
