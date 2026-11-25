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
  ExternalLink,
  Heart,
  ChevronRight,
  ShieldCheck,
  Award,
  Facebook,
  Youtube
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
    <footer className="relative bg-gradient-to-b from-slate-950 via-[#0a1a12] to-[#071510] text-slate-300 pt-0 pb-8">
      {/* Decorative Top Gradient Line */}
      <div className="h-1 w-full bg-gradient-to-r from-emerald-600 via-amber-500 to-emerald-600" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-white/5">
          {/* ── Col 1: Identity ── */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-900 text-amber-400 flex items-center justify-center shadow-lg shadow-emerald-900/30">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base font-bangla">{t.schoolName}</h3>
                <p className="text-[11px] text-emerald-400/80 font-medium">
                  {t.eiin}: {SCHOOL_INFO.eiin} | {t.estd}: {SCHOOL_INFO.estd}
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-400/90 leading-relaxed">{t.footer.aboutSchool}</p>

            <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-emerald-900/30 text-emerald-300/90 px-3 py-1.5 rounded-full border border-emerald-800/30">
              <ShieldCheck className="w-3.5 h-3.5" />
              {isBangla ? "স্বীকৃত ও অনুমোদিত শিক্ষা প্রতিষ্ঠান" : "Govt. Approved Secondary Institution"}
            </span>

            {/* Social Icons */}
            <div className="flex items-center gap-2 pt-1">
              <a href="#" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-blue-600/20 border border-white/5 hover:border-blue-500/30 flex items-center justify-center text-slate-400 hover:text-blue-400 transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-red-600/20 border border-white/5 hover:border-red-500/30 flex items-center justify-center text-slate-400 hover:text-red-400 transition-all duration-300">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* ── Col 2: Quick Links ── */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5 flex items-center gap-2">
              <span className="w-8 h-px bg-gradient-to-r from-amber-500 to-transparent" />
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors duration-300">
                    <ChevronRight className="w-3.5 h-3.5 text-emerald-600/60 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all duration-300" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Academic Links ── */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5 flex items-center gap-2">
              <span className="w-8 h-px bg-gradient-to-r from-emerald-500 to-transparent" />
              {t.footer.academicLinks}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {academicLinks.map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.href}
                    className={`group flex items-center gap-2 transition-colors duration-300 ${
                      link.highlight
                        ? "text-amber-300/90 hover:text-amber-200 font-semibold"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <ChevronRight className={`w-3.5 h-3.5 group-hover:translate-x-0.5 transition-all duration-300 ${link.highlight ? "text-amber-400/70" : "text-emerald-600/60 group-hover:text-amber-400"}`} />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 4: Contact ── */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm mb-5 flex items-center gap-2">
              <span className="w-8 h-px bg-gradient-to-r from-amber-500 to-transparent" />
              {t.footer.contactInfo}
            </h4>

            <div className="flex items-start gap-3 text-sm text-slate-400">
              <div className="w-8 h-8 rounded-lg bg-emerald-900/30 border border-emerald-800/20 flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-4 h-4 text-emerald-400/70" />
              </div>
              <span className="leading-relaxed">{isBangla ? SCHOOL_INFO.address_bn : SCHOOL_INFO.address_en}</span>
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-400">
              <div className="w-8 h-8 rounded-lg bg-emerald-900/30 border border-emerald-800/20 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-emerald-400/70" />
              </div>
              <span>{SCHOOL_INFO.phone}</span>
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-400">
              <div className="w-8 h-8 rounded-lg bg-emerald-900/30 border border-emerald-800/20 flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4 text-emerald-400/70" />
              </div>
              <span className="truncate">{SCHOOL_INFO.email}</span>
            </div>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-block bg-gradient-to-r from-emerald-800/60 to-emerald-900/60 hover:from-emerald-700/80 hover:to-emerald-800/80 text-emerald-100 font-medium text-xs px-5 py-2.5 rounded-xl border border-emerald-700/20 hover:border-emerald-600/30 transition-all duration-300 shadow-sm"
              >
                {isBangla ? "গুগল ম্যাপে দেখুন ও মতামত পাঠান →" : "View Map & Send Feedback →"}
              </Link>
            </div>
          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500/80 gap-4">
          <p className="flex items-center gap-1.5">
            {t.footer.rights}
            <span className="mx-1 text-slate-700">•</span>
            <span className="inline-flex items-center gap-1 text-slate-500/60">
              Crafted with <Heart className="w-3 h-3 text-rose-500/60" /> in Mymensingh
            </span>
          </p>
          <div className="flex items-center gap-4">
            <Link href="/about#rules" className="hover:text-slate-300 transition-colors">
              {isBangla ? "গোপনীয়তা ও শর্তাবলী" : "Privacy Policy"}
            </Link>
            <span className="text-slate-800">•</span>
            <Link href="/login" className="hover:text-slate-300 transition-colors">
              {isBangla ? "প্রশাসনিক লগইন" : "Admin Login"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
