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
  Award
} from "lucide-react";

export default function Footer() {
  const { t, isBangla } = useLanguage();

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t-4 border-emerald-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1: Identity & About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-900 text-amber-400 flex items-center justify-center p-2 shadow-lg">
                <GraduationCap className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base font-bangla">
                  {t.schoolName}
                </h3>
                <p className="text-xs text-emerald-400 font-medium">
                  {t.eiin}: {SCHOOL_INFO.eiin} | {t.estd}: {SCHOOL_INFO.estd}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {t.footer.aboutSchool}
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-emerald-950 text-emerald-300 px-3 py-1 rounded-full border border-emerald-800">
                <ShieldCheck className="w-3.5 h-3.5" />
                {isBangla ? "স্বীকৃত ও অনুমোদিত শিক্ষা প্রতিষ্ঠান" : "Govt. Approved Secondary Institution"}
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400"></span>
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-emerald-500" />
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/administration/teachers" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-emerald-500" />
                  {t.nav.adminTeachers}
                </Link>
              </li>
              <li>
                <Link href="/admission" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-emerald-500" />
                  {t.nav.admission}
                </Link>
              </li>
              <li>
                <Link href="/notices" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-emerald-500" />
                  {t.nav.notices}
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-emerald-500" />
                  {t.nav.facilities}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-emerald-500" />
                  {t.nav.gallery}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Academic & Results */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              {t.footer.academicLinks}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/results" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-emerald-500" />
                  {t.nav.resultsSearch}
                </Link>
              </li>
              <li>
                <Link href="/results/board" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-emerald-500" />
                  {t.nav.resultsBoard}
                </Link>
              </li>
              <li>
                <Link href="/academic/routine" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-emerald-500" />
                  {t.nav.academicRoutine}
                </Link>
              </li>
              <li>
                <Link href="/academic/syllabus" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-emerald-500" />
                  {t.nav.academicSyllabus}
                </Link>
              </li>
              <li>
                <Link href="/academic/calendar" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-emerald-500" />
                  {t.nav.academicCalendar}
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-amber-400 transition flex items-center gap-1.5 font-semibold text-amber-300">
                  <ChevronRight className="w-3.5 h-3.5 text-amber-400" />
                  {isBangla ? "শিক্ষার্থী ও শিক্ষক পোর্টাল" : "Student & Faculty Portal"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Location */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-base mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400"></span>
              {t.footer.contactInfo}
            </h4>
            <div className="flex items-start gap-3 text-sm text-slate-400">
              <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <span>{isBangla ? SCHOOL_INFO.address_bn : SCHOOL_INFO.address_en}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>{SCHOOL_INFO.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <Mail className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="truncate">{SCHOOL_INFO.email}</span>
            </div>
            <div className="pt-3">
              <Link
                href="/contact"
                className="inline-block bg-slate-800 hover:bg-emerald-800 text-white font-medium text-xs px-4 py-2 rounded-lg border border-slate-700 transition"
              >
                {isBangla ? "গুগল ম্যাপে দেখুন ও মতামত পাঠান →" : "View Map & Send Feedback →"}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>{t.footer.rights}</p>
          <div className="flex items-center gap-4">
            <Link href="/about#rules" className="hover:underline">
              {isBangla ? "গোপনীয়তা ও শর্তাবলী" : "Privacy Policy"}
            </Link>
            <span>•</span>
            <Link href="/login" className="hover:underline">
              {isBangla ? "প্রশাসনিক লগইন" : "Admin Login"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
