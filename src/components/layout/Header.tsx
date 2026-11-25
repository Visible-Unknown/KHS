"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { SCHOOL_INFO, MOCK_NOTICES } from "@/data/mockData";
import {
  Menu,
  X,
  Globe,
  Phone,
  Mail,
  GraduationCap,
  ChevronDown,
  User,
  LogOut,
  Bell,
  Search,
  Award,
  BookOpen,
  Calendar,
  Building,
  FileText
} from "lucide-react";

export default function Header() {
  const { t, language, setLanguage, isBangla } = useLanguage();
  const { user, role, logout } = useAuth();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const urgentNotice = MOCK_NOTICES.find((n) => n.isUrgent);

  return (
    <header className="w-full select-none z-50">
      {/* Top Bar with EIIN and Hotline */}
      <div className="bg-[#092514] text-emerald-100 text-xs py-2 px-4 border-b border-emerald-900/50">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5 font-medium bg-emerald-900/60 px-2 py-0.5 rounded text-amber-300">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
              {t.eiin}: {SCHOOL_INFO.eiin} | {t.schoolCode}: {SCHOOL_INFO.schoolCode}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 opacity-90">
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              {SCHOOL_INFO.phone.split(",")[0]}
            </span>
            <span className="hidden md:inline-flex items-center gap-1 opacity-90">
              <Mail className="w-3.5 h-3.5 text-emerald-400" />
              {SCHOOL_INFO.email}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Bilingual Toggle */}
            <button
              onClick={() => setLanguage(language === "bn" ? "en" : "bn")}
              className="flex items-center gap-1.5 bg-emerald-950/80 hover:bg-emerald-800 text-amber-300 hover:text-white px-2.5 py-1 rounded-full text-xs font-semibold border border-emerald-700/60 transition shadow-sm"
              title="Change Language"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{language === "bn" ? "English" : "বাংলা"}</span>
            </button>

            {/* User portal indicator if logged in */}
            {user ? (
              <div className="flex items-center gap-2 bg-emerald-800/80 px-2.5 py-1 rounded text-xs">
                <span className="w-2 h-2 rounded-full bg-green-400"></span>
                <span className="font-medium text-white max-w-[120px] truncate">
                  {isBangla ? user.name_bn : user.name_en}
                </span>
                <Link
                  href={
                    user.role === "admin"
                      ? "/portal/admin"
                      : user.role === "teacher"
                      ? "/portal/teacher"
                      : "/portal/student"
                  }
                  className="underline text-amber-300 font-bold ml-1 hover:text-white"
                >
                  Dashboard
                </Link>
                <button
                  onClick={logout}
                  className="ml-1 text-red-300 hover:text-white"
                  title="Logout"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-3 py-1 rounded-md text-xs transition shadow-sm"
              >
                <User className="w-3.5 h-3.5" />
                <span>{t.nav.portal}</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Brand & Mega-Navigation Header */}
      <div
        className={`w-full transition-all duration-300 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 ${
          scrolled ? "sticky top-0 shadow-md backdrop-blur-md bg-white/95 dark:bg-slate-900/95" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          {/* School Crest & Name */}
          <Link href="/" className="flex items-center gap-3.5 group">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-emerald-800 to-emerald-950 text-amber-400 flex items-center justify-center p-2 shadow-lg shadow-emerald-950/20 group-hover:scale-105 transition-transform border border-emerald-700/50">
              <GraduationCap className="w-8 h-8 sm:w-9 sm:h-9" />
            </div>
            <div>
              <h1 className="font-extrabold text-base sm:text-lg md:text-xl text-emerald-950 dark:text-emerald-400 tracking-tight leading-snug font-bangla group-hover:text-emerald-700 transition">
                {t.schoolName}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {isBangla ? "ময়মনসিংহ সদর • স্থাপিত ১৯৬৮ • ময়মনসিংহ বোর্ড" : "Estd. 1968 • Mymensingh Sadar • BISE Mymensingh"}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              href="/"
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition ${
                pathname === "/" ? "text-emerald-700 bg-emerald-50 dark:bg-emerald-950/50" : "text-slate-700 dark:text-slate-200 hover:text-emerald-700 hover:bg-slate-50"
              }`}
            >
              {t.nav.home}
            </Link>

            {/* About Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("about")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition ${
                  pathname.startsWith("/about") ? "text-emerald-700 bg-emerald-50" : "text-slate-700 dark:text-slate-200 hover:text-emerald-700 hover:bg-slate-50"
                }`}
              >
                <span>{t.nav.about}</span>
                <ChevronDown className="w-4 h-4 opacity-70" />
              </button>

              {activeDropdown === "about" && (
                <div className="absolute top-full left-0 w-64 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <Link
                    href="/about#history"
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-700"
                  >
                    <BookOpen className="w-4 h-4 text-emerald-600" />
                    <span>{t.nav.aboutHistory}</span>
                  </Link>
                  <Link
                    href="/about#mission"
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-700"
                  >
                    <Award className="w-4 h-4 text-emerald-600" />
                    <span>{t.nav.aboutMission}</span>
                  </Link>
                  <Link
                    href="/about#glance"
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-700"
                  >
                    <Building className="w-4 h-4 text-emerald-600" />
                    <span>{t.nav.aboutGlance}</span>
                  </Link>
                  <Link
                    href="/about#rules"
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-700"
                  >
                    <FileText className="w-4 h-4 text-emerald-600" />
                    <span>{t.nav.aboutRules}</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Administration Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("admin")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition ${
                  pathname.startsWith("/administration") ? "text-emerald-700 bg-emerald-50" : "text-slate-700 dark:text-slate-200 hover:text-emerald-700 hover:bg-slate-50"
                }`}
              >
                <span>{t.nav.administration}</span>
                <ChevronDown className="w-4 h-4 opacity-70" />
              </button>

              {activeDropdown === "admin" && (
                <div className="absolute top-full left-0 w-64 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <Link
                    href="/administration/headmaster"
                    className="block px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-700"
                  >
                    {t.nav.adminHeadmaster}
                  </Link>
                  <Link
                    href="/administration/chairman"
                    className="block px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-700"
                  >
                    {t.nav.adminChairman}
                  </Link>
                  <Link
                    href="/administration/teachers"
                    className="block px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-700"
                  >
                    {t.nav.adminTeachers}
                  </Link>
                  <Link
                    href="/administration/committee"
                    className="block px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-700"
                  >
                    {t.nav.adminCommittee}
                  </Link>
                </div>
              )}
            </div>

            {/* Academic Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("academic")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition ${
                  pathname.startsWith("/academic") ? "text-emerald-700 bg-emerald-50" : "text-slate-700 dark:text-slate-200 hover:text-emerald-700 hover:bg-slate-50"
                }`}
              >
                <span>{t.nav.academic}</span>
                <ChevronDown className="w-4 h-4 opacity-70" />
              </button>

              {activeDropdown === "academic" && (
                <div className="absolute top-full left-0 w-64 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <Link
                    href="/academic/routine"
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-700"
                  >
                    <Calendar className="w-4 h-4 text-emerald-600" />
                    <span>{t.nav.academicRoutine}</span>
                  </Link>
                  <Link
                    href="/academic/syllabus"
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-700"
                  >
                    <BookOpen className="w-4 h-4 text-emerald-600" />
                    <span>{t.nav.academicSyllabus}</span>
                  </Link>
                  <Link
                    href="/academic/calendar"
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-700"
                  >
                    <Calendar className="w-4 h-4 text-emerald-600" />
                    <span>{t.nav.academicCalendar}</span>
                  </Link>
                  <Link
                    href="/academic/students"
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-700"
                  >
                    <GraduationCap className="w-4 h-4 text-emerald-600" />
                    <span>{t.nav.academicStudents}</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Results */}
            <Link
              href="/results"
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition ${
                pathname.startsWith("/results") ? "text-emerald-700 bg-emerald-50" : "text-slate-700 dark:text-slate-200 hover:text-emerald-700 hover:bg-slate-50"
              }`}
            >
              {t.nav.results}
            </Link>

            {/* Notices */}
            <Link
              href="/notices"
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition ${
                pathname.startsWith("/notices") ? "text-emerald-700 bg-emerald-50" : "text-slate-700 dark:text-slate-200 hover:text-emerald-700 hover:bg-slate-50"
              }`}
            >
              {t.nav.notices}
            </Link>

            {/* Admission Button highlight */}
            <Link
              href="/admission"
              className={`px-3.5 py-2 rounded-lg text-sm font-bold transition flex items-center gap-1.5 ${
                pathname.startsWith("/admission")
                  ? "bg-emerald-800 text-white"
                  : "bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm"
              }`}
            >
              <Award className="w-4 h-4 text-amber-300" />
              <span>{t.nav.admission}</span>
            </Link>

            {/* Facilities */}
            <Link
              href="/facilities"
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition ${
                pathname.startsWith("/facilities") ? "text-emerald-700 bg-emerald-50" : "text-slate-700 dark:text-slate-200 hover:text-emerald-700 hover:bg-slate-50"
              }`}
            >
              {t.nav.facilities}
            </Link>

            {/* Gallery */}
            <Link
              href="/gallery"
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition ${
                pathname.startsWith("/gallery") ? "text-emerald-700 bg-emerald-50" : "text-slate-700 dark:text-slate-200 hover:text-emerald-700 hover:bg-slate-50"
              }`}
            >
              {t.nav.gallery}
            </Link>

            {/* Contact */}
            <Link
              href="/contact"
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition ${
                pathname.startsWith("/contact") ? "text-emerald-700 bg-emerald-50" : "text-slate-700 dark:text-slate-200 hover:text-emerald-700 hover:bg-slate-50"
              }`}
            >
              {t.nav.contact}
            </Link>
          </nav>

          {/* Mobile Menu Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/admission"
              className="bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-md"
            >
              {t.nav.admission}
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-4 space-y-2 max-h-[85vh] overflow-y-auto">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md font-medium text-slate-800 dark:text-slate-200 hover:bg-emerald-50"
            >
              {t.nav.home}
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md font-medium text-slate-800 dark:text-slate-200 hover:bg-emerald-50"
            >
              {t.nav.about}
            </Link>
            <Link
              href="/administration/teachers"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md font-medium text-slate-800 dark:text-slate-200 hover:bg-emerald-50"
            >
              {t.nav.adminTeachers}
            </Link>
            <Link
              href="/administration/committee"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md font-medium text-slate-800 dark:text-slate-200 hover:bg-emerald-50"
            >
              {t.nav.adminCommittee}
            </Link>
            <Link
              href="/academic/routine"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md font-medium text-slate-800 dark:text-slate-200 hover:bg-emerald-50"
            >
              {t.nav.academicRoutine}
            </Link>
            <Link
              href="/academic/syllabus"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md font-medium text-slate-800 dark:text-slate-200 hover:bg-emerald-50"
            >
              {t.nav.academicSyllabus}
            </Link>
            <Link
              href="/results"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md font-medium text-slate-800 dark:text-slate-200 hover:bg-emerald-50"
            >
              {t.nav.results}
            </Link>
            <Link
              href="/notices"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md font-medium text-slate-800 dark:text-slate-200 hover:bg-emerald-50"
            >
              {t.nav.notices}
            </Link>
            <Link
              href="/admission"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md font-bold text-emerald-700 bg-emerald-50"
            >
              {t.nav.admission}
            </Link>
            <Link
              href="/facilities"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md font-medium text-slate-800 dark:text-slate-200 hover:bg-emerald-50"
            >
              {t.nav.facilities}
            </Link>
            <Link
              href="/gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md font-medium text-slate-800 dark:text-slate-200 hover:bg-emerald-50"
            >
              {t.nav.gallery}
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md font-medium text-slate-800 dark:text-slate-200 hover:bg-emerald-50"
            >
              {t.nav.contact}
            </Link>
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center block bg-amber-500 font-bold text-slate-900 py-2.5 rounded-lg text-sm"
              >
                {t.nav.portal}
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Urgent Notice Marquee Ticker */}
      {urgentNotice && (
        <div className="bg-amber-500 text-slate-950 font-medium py-1.5 px-4 text-xs sm:text-sm flex items-center shadow-inner">
          <div className="max-w-7xl mx-auto w-full flex items-center gap-3">
            <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-xs bg-slate-950 text-amber-400 px-2.5 py-0.5 rounded shadow-sm whitespace-nowrap">
              <Bell className="w-3.5 h-3.5 animate-bounce" />
              {isBangla ? "জরুরি বিজ্ঞপ্তি" : "Breaking News"}
            </span>
            <div className="overflow-hidden whitespace-nowrap w-full">
              <Link
                href={`/notices/${urgentNotice.id}`}
                className="hover:underline font-semibold hover:text-emerald-950 transition"
              >
                {isBangla ? urgentNotice.title_bn : urgentNotice.title_en}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
