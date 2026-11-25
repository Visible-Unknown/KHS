"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { SCHOOL_INFO } from "@/data/mockData";
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  ShieldCheck,
  Facebook,
  Youtube,
  ArrowUpRight
} from "lucide-react";

export default function Footer() {
  const { t, isBangla } = useLanguage();

  const quickLinks = [
    { href: "/about", label: t.nav.about },
    { href: "/administration/teachers", label: t.nav.adminTeachers },
    { href: "/admission", label: t.nav.admission },
    { href: "/notices", label: t.nav.notices },
    { href: "/facilities", label: t.nav.facilities },
    { href: "/gallery", label: t.nav.gallery },
  ];

  const academicLinks = [
    { href: "/results", label: t.nav.resultsSearch },
    { href: "/results/board", label: t.nav.resultsBoard },
    { href: "/academic/routine", label: t.nav.academicRoutine },
    { href: "/academic/syllabus", label: t.nav.academicSyllabus },
    { href: "/academic/calendar", label: t.nav.academicCalendar },
    { href: "/login", label: isBangla ? "শিক্ষার্থী ও শিক্ষক পোর্টাল" : "Student & Faculty Portal", highlight: true },
  ];

  return (
    <footer className="relative bg-[#09090b] text-zinc-300 pt-16 pb-10 border-t border-zinc-800 overflow-hidden">
      {/* Background Dot Texture */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-zinc-800">
          {/* ── Col 1: Brand ── */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-950 text-white flex items-center justify-center shadow-lg shadow-blue-600/20 border border-blue-400/20">
                <GraduationCap className="w-6 h-6 text-cyan-300" />
              </div>
              <div>
                <h3 className="font-black text-white text-base tracking-tight font-bangla">{t.schoolName}</h3>
                <p className="text-[11px] text-zinc-400 font-mono">
                  {t.eiin}: {SCHOOL_INFO.eiin} | {t.estd}: {SCHOOL_INFO.estd}
                </p>
              </div>
            </div>

            <p className="text-sm text-zinc-400 leading-relaxed font-light">{t.footer.aboutSchool}</p>

            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-zinc-900 text-blue-400 px-3 py-1.5 rounded-lg border border-zinc-800">
                <ShieldCheck className="w-3.5 h-3.5" />
                {isBangla ? "স্বীকৃত ও অনুমোদিত শিক্ষা প্রতিষ্ঠান" : "Govt. Approved Secondary Institution"}
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2 pt-1">
              <a href="#" className="w-9 h-9 rounded-lg bg-zinc-900 hover:bg-blue-600 hover:text-white border border-zinc-800 flex items-center justify-center text-zinc-400 transition-all duration-200">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-zinc-900 hover:bg-rose-600 hover:text-white border border-zinc-800 flex items-center justify-center text-zinc-400 transition-all duration-200">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* ── Col 2: Quick Links ── */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="group flex items-center gap-2 text-zinc-400 hover:text-white transition-colors duration-200">
                    <ChevronRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all duration-200" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Academic Links ── */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              {t.footer.academicLinks}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {academicLinks.map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.href}
                    className={`group flex items-center gap-2 transition-colors duration-200 ${
                      link.highlight
                        ? "text-blue-400 hover:text-blue-300 font-semibold"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <ChevronRight className={`w-3.5 h-3.5 group-hover:translate-x-1 transition-all duration-200 ${link.highlight ? "text-blue-400" : "text-zinc-600 group-hover:text-cyan-400"}`} />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 4: Contact ── */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              {t.footer.contactInfo}
            </h4>

            <div className="flex items-start gap-3 text-sm text-zinc-400">
              <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-4 h-4 text-blue-400" />
              </div>
              <span className="leading-relaxed">{isBangla ? SCHOOL_INFO.address_bn : SCHOOL_INFO.address_en}</span>
            </div>

            <div className="flex items-center gap-3 text-sm text-zinc-400">
              <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-cyan-400" />
              </div>
              <span>{SCHOOL_INFO.phone}</span>
            </div>

            <div className="flex items-center gap-3 text-sm text-zinc-400">
              <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4 text-blue-400" />
              </div>
              <span className="truncate">{SCHOOL_INFO.email}</span>
            </div>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white font-medium text-xs px-4 py-2.5 rounded-xl border border-zinc-800 transition-all duration-200 shadow-sm"
              >
                <span>{isBangla ? "গুগল ম্যাপে দেখুন ও মতামত পাঠান" : "View Map & Feedback"}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-blue-400" />
              </Link>
            </div>
          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>{t.footer.rights}</p>
          <div className="flex items-center gap-4">
            <Link href="/about#rules" className="hover:text-zinc-300 transition-colors">
              {isBangla ? "গোপনীয়তা ও শর্তাবলী" : "Privacy Policy"}
            </Link>
            <span className="text-zinc-700">•</span>
            <Link href="/login" className="hover:text-zinc-300 transition-colors">
              {isBangla ? "প্রশাসনিক লগইন" : "Admin Login"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
