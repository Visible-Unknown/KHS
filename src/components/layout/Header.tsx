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
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const urgentNotice = MOCK_NOTICES.find((n) => n.isUrgent);

  const navLinkClass = (path: string, exact = false) => {
    const isActive = exact ? pathname === path : pathname.startsWith(path);
    return `relative px-4 py-2.5 text-[13px] font-semibold tracking-wide transition-all duration-300 ${
      isActive
        ? "text-emerald-700 dark:text-emerald-400"
        : "text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400"
    }`;
  };

  const dropdownTriggerClass = (path: string) => {
    const isActive = pathname.startsWith(path);
    return `flex items-center gap-1 px-4 py-2.5 text-[13px] font-semibold tracking-wide transition-all duration-300 ${
      isActive
        ? "text-emerald-700 dark:text-emerald-400"
        : "text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400"
    }`;
  };

  const dropdownLinkClass =
    "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-slate-600 dark:text-slate-300 hover:bg-emerald-50/80 dark:hover:bg-emerald-950/40 hover:text-emerald-700 dark:hover:text-emerald-400 transition-all duration-200";

  return (
    <header className="w-full select-none z-50">
      {/* ═══ Top Info Bar ═══ */}
      <div className="bg-gradient-to-r from-[#071e13] via-[#0a2a1a] to-[#071e13] text-emerald-100/90 text-xs py-2.5 px-4 border-b border-emerald-900/30">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-5 flex-wrap">
            <span className="flex items-center gap-2 font-semibold bg-emerald-900/40 px-3 py-1 rounded-full text-amber-300/90 border border-emerald-800/30">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              {t.eiin}: {SCHOOL_INFO.eiin} | {t.schoolCode}: {SCHOOL_INFO.schoolCode}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
              <Phone className="w-3.5 h-3.5 text-emerald-400/70" />
              {SCHOOL_INFO.phone.split(",")[0]}
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
              <Mail className="w-3.5 h-3.5 text-emerald-400/70" />
              {SCHOOL_INFO.email}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === "bn" ? "en" : "bn")}
              className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 text-amber-300/90 hover:text-amber-200 px-3 py-1.5 rounded-full text-xs font-semibold border border-white/10 hover:border-amber-400/30 transition-all duration-300"
              title="Change Language"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{language === "bn" ? "English" : "বাংলা"}</span>
            </button>

            {/* User / Login */}
            {user ? (
              <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full text-xs border border-white/10">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="font-medium text-white/90 max-w-[120px] truncate">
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
                  className="text-amber-300 font-bold ml-1 hover:text-amber-200 transition-colors"
                >
                  Dashboard
                </Link>
                <button
                  onClick={logout}
                  className="ml-1 text-red-300/80 hover:text-red-200 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold px-4 py-1.5 rounded-full text-xs transition-all duration-300 shadow-sm shadow-amber-500/20 hover:shadow-amber-500/40"
              >
                <User className="w-3.5 h-3.5" />
                <span>{t.nav.portal}</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* ═══ Main Navigation ═══ */}
      <div
        className={`w-full transition-all duration-500 border-b ${
          scrolled
            ? "sticky top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-2xl shadow-[0_1px_3px_rgba(0,0,0,0.05),0_8px_24px_rgba(0,0,0,0.04)] border-slate-200/50 dark:border-slate-800/50"
            : "bg-white dark:bg-slate-950 border-slate-200/80 dark:border-slate-800"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
          {/* School Logo & Name */}
          <Link href="/" className="flex items-center gap-3.5 group">
            <div className="w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-2xl bg-gradient-to-br from-emerald-700 via-emerald-800 to-emerald-950 text-amber-400 flex items-center justify-center shadow-lg shadow-emerald-900/20 group-hover:shadow-emerald-900/40 group-hover:scale-105 transition-all duration-300 border border-emerald-600/20">
              <GraduationCap className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>
            <div>
              <h1 className="font-extrabold text-base sm:text-lg md:text-xl text-slate-900 dark:text-white tracking-tight leading-snug font-bangla group-hover:text-emerald-800 dark:group-hover:text-emerald-400 transition-colors duration-300">
                {t.schoolName}
              </h1>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium tracking-wide">
                {isBangla ? "ময়মনসিংহ সদর • স্থাপিত ১৯৬৮ • ময়মনসিংহ বোর্ড" : "Estd. 1968 • Mymensingh Sadar • BISE Mymensingh"}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5">
            <Link href="/" className={navLinkClass("/", true)}>
              {t.nav.home}
            </Link>

            {/* About Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("about")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className={dropdownTriggerClass("/about")}>
                <span>{t.nav.about}</span>
                <ChevronDown className={`w-3.5 h-3.5 opacity-50 transition-transform duration-300 ${activeDropdown === "about" ? "rotate-180" : ""}`} />
              </button>
              <div className={`absolute top-full left-0 w-72 bg-white dark:bg-slate-900 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05),0_20px_50px_-12px_rgba(0,0,0,0.12)] border border-slate-200/80 dark:border-slate-800 p-2 z-50 transition-all duration-200 origin-top ${activeDropdown === "about" ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"}`}>
                <Link href="/about#history" className={dropdownLinkClass}>
                  <BookOpen className="w-4 h-4 text-emerald-600/70" />
                  <span>{t.nav.aboutHistory}</span>
                </Link>
                <Link href="/about#mission" className={dropdownLinkClass}>
                  <Award className="w-4 h-4 text-emerald-600/70" />
                  <span>{t.nav.aboutMission}</span>
                </Link>
                <Link href="/about#glance" className={dropdownLinkClass}>
                  <Building className="w-4 h-4 text-emerald-600/70" />
                  <span>{t.nav.aboutGlance}</span>
                </Link>
                <Link href="/about#rules" className={dropdownLinkClass}>
                  <FileText className="w-4 h-4 text-emerald-600/70" />
                  <span>{t.nav.aboutRules}</span>
                </Link>
              </div>
            </div>

            {/* Administration Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("admin")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className={dropdownTriggerClass("/administration")}>
                <span>{t.nav.administration}</span>
                <ChevronDown className={`w-3.5 h-3.5 opacity-50 transition-transform duration-300 ${activeDropdown === "admin" ? "rotate-180" : ""}`} />
              </button>
              <div className={`absolute top-full left-0 w-72 bg-white dark:bg-slate-900 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05),0_20px_50px_-12px_rgba(0,0,0,0.12)] border border-slate-200/80 dark:border-slate-800 p-2 z-50 transition-all duration-200 origin-top ${activeDropdown === "admin" ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"}`}>
                <Link href="/administration/headmaster" className={dropdownLinkClass}>
                  {t.nav.adminHeadmaster}
                </Link>
                <Link href="/administration/chairman" className={dropdownLinkClass}>
                  {t.nav.adminChairman}
                </Link>
                <Link href="/administration/teachers" className={dropdownLinkClass}>
                  {t.nav.adminTeachers}
                </Link>
                <Link href="/administration/committee" className={dropdownLinkClass}>
                  {t.nav.adminCommittee}
                </Link>
              </div>
            </div>

            {/* Academic Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("academic")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className={dropdownTriggerClass("/academic")}>
                <span>{t.nav.academic}</span>
                <ChevronDown className={`w-3.5 h-3.5 opacity-50 transition-transform duration-300 ${activeDropdown === "academic" ? "rotate-180" : ""}`} />
              </button>
              <div className={`absolute top-full left-0 w-72 bg-white dark:bg-slate-900 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05),0_20px_50px_-12px_rgba(0,0,0,0.12)] border border-slate-200/80 dark:border-slate-800 p-2 z-50 transition-all duration-200 origin-top ${activeDropdown === "academic" ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"}`}>
                <Link href="/academic/routine" className={dropdownLinkClass}>
                  <Calendar className="w-4 h-4 text-emerald-600/70" />
                  <span>{t.nav.academicRoutine}</span>
                </Link>
                <Link href="/academic/syllabus" className={dropdownLinkClass}>
                  <BookOpen className="w-4 h-4 text-emerald-600/70" />
                  <span>{t.nav.academicSyllabus}</span>
                </Link>
                <Link href="/academic/calendar" className={dropdownLinkClass}>
                  <Calendar className="w-4 h-4 text-emerald-600/70" />
                  <span>{t.nav.academicCalendar}</span>
                </Link>
                <Link href="/academic/students" className={dropdownLinkClass}>
                  <GraduationCap className="w-4 h-4 text-emerald-600/70" />
                  <span>{t.nav.academicStudents}</span>
                </Link>
              </div>
            </div>

            <Link href="/results" className={navLinkClass("/results")}>{t.nav.results}</Link>
            <Link href="/notices" className={navLinkClass("/notices")}>{t.nav.notices}</Link>

            {/* Admission CTA */}
            <Link
              href="/admission"
              className="ml-1 px-5 py-2.5 rounded-xl text-[13px] font-bold transition-all duration-300 flex items-center gap-2 bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-md shadow-emerald-900/15 hover:shadow-lg hover:shadow-emerald-900/25 hover:-translate-y-px"
            >
              <Award className="w-4 h-4 text-amber-300" />
              <span>{t.nav.admission}</span>
            </Link>

            <Link href="/facilities" className={navLinkClass("/facilities")}>{t.nav.facilities}</Link>
            <Link href="/gallery" className={navLinkClass("/gallery")}>{t.nav.gallery}</Link>
            <Link href="/contact" className={navLinkClass("/contact")}>{t.nav.contact}</Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 lg:hidden">
            <Link
              href="/admission"
              className="bg-gradient-to-r from-emerald-700 to-emerald-800 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-md"
            >
              {t.nav.admission}
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <>
            <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden" onClick={() => setMobileMenuOpen(false)} />
            <div className="lg:hidden absolute left-0 right-0 top-full z-50 bg-white dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800 px-4 py-5 space-y-1 max-h-[80vh] overflow-y-auto shadow-2xl">
              {[
                { href: "/", label: t.nav.home },
                { href: "/about", label: t.nav.about },
                { href: "/administration/teachers", label: t.nav.adminTeachers },
                { href: "/administration/committee", label: t.nav.adminCommittee },
                { href: "/academic/routine", label: t.nav.academicRoutine },
                { href: "/academic/syllabus", label: t.nav.academicSyllabus },
                { href: "/results", label: t.nav.results },
                { href: "/notices", label: t.nav.notices },
                { href: "/facilities", label: t.nav.facilities },
                { href: "/gallery", label: t.nav.gallery },
                { href: "/contact", label: t.nav.contact },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    pathname === item.href
                      ? "text-emerald-700 bg-emerald-50/80 dark:bg-emerald-950/40 dark:text-emerald-400 font-semibold"
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/admission"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 rounded-xl text-sm font-bold text-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400"
              >
                {t.nav.admission}
              </Link>
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center block bg-gradient-to-r from-amber-500 to-amber-600 font-bold text-slate-900 py-3 rounded-xl text-sm shadow-md"
                >
                  {t.nav.portal}
                </Link>
              </div>
            </div>
          </>
        )}
      </div>

      {/* ═══ Urgent Notice Ticker ═══ */}
      {urgentNotice && (
        <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 font-medium py-2 px-4 text-xs sm:text-sm">
          <div className="max-w-7xl mx-auto w-full flex items-center gap-3">
            <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px] bg-slate-900 text-amber-400 px-3 py-1 rounded-full shadow-sm whitespace-nowrap">
              <Bell className="w-3.5 h-3.5 animate-bounce" />
              {isBangla ? "জরুরি" : "Urgent"}
            </span>
            <div className="overflow-hidden whitespace-nowrap w-full">
              <Link
                href={`/notices/${urgentNotice.id}`}
                className="hover:underline font-semibold hover:text-slate-800 transition-colors"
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
