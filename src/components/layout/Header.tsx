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
  FileText,
  Sparkles,
  ArrowRight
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
    return `relative px-3 py-2 text-xs font-semibold tracking-wide transition-all duration-200 rounded-lg ${
      isActive
        ? "text-blue-600 dark:text-blue-400 bg-blue-50/70 dark:bg-blue-950/40"
        : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
    }`;
  };

  const dropdownTriggerClass = (path: string) => {
    const isActive = pathname.startsWith(path);
    return `flex items-center gap-1 px-3 py-2 text-xs font-semibold tracking-wide transition-all duration-200 rounded-lg ${
      isActive
        ? "text-blue-600 dark:text-blue-400 bg-blue-50/70 dark:bg-blue-950/40"
        : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
    }`;
  };

  const dropdownLinkClass =
    "flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white transition-all duration-150";

  return (
    <header className="w-full select-none z-50">
      {/* ═══ Ultra-Clean Top Bar ═══ */}
      <div className="bg-[#09090b] text-zinc-300 text-xs py-2 px-4 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-2 font-mono text-[11px] font-medium bg-zinc-900/90 text-zinc-300 px-2.5 py-0.5 rounded-md border border-zinc-800">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              EIIN: {SCHOOL_INFO.eiin} | CODE: {SCHOOL_INFO.schoolCode}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-200 transition-colors">
              <Phone className="w-3 h-3 text-blue-400" />
              {SCHOOL_INFO.phone.split(",")[0]}
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-200 transition-colors">
              <Mail className="w-3 h-3 text-cyan-400" />
              {SCHOOL_INFO.email}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === "bn" ? "en" : "bn")}
              className="flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white px-2.5 py-1 rounded-md text-xs font-medium border border-zinc-800 transition-all duration-200"
              title="Change Language"
            >
              <Globe className="w-3 h-3 text-blue-400" />
              <span>{language === "bn" ? "English" : "বাংলা"}</span>
            </button>

            {/* Portal / User */}
            {user ? (
              <div className="flex items-center gap-2 bg-zinc-900 px-3 py-1 rounded-md text-xs border border-zinc-800">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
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
                  className="text-blue-400 font-bold ml-1 hover:text-blue-300 transition-colors"
                >
                  Dashboard
                </Link>
                <button
                  onClick={logout}
                  className="ml-1 text-zinc-400 hover:text-rose-400 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 bg-white text-zinc-950 hover:bg-zinc-100 font-bold px-3 py-1 rounded-md text-xs transition-all duration-200 shadow-sm hover:scale-[1.02]"
              >
                <User className="w-3 h-3 text-blue-600" />
                <span>{t.nav.portal}</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* ═══ Main Navigation Bar (ProjonmoLab Studio Finish) ═══ */}
      <div
        className={`w-full transition-all duration-300 border-b ${
          scrolled
            ? "sticky top-0 z-50 bg-[#faf9f6]/95 dark:bg-[#09090b]/95 backdrop-blur-2xl shadow-sm border-black/[0.06] dark:border-white/[0.08]"
            : "bg-[#faf9f6] dark:bg-[#09090b] border-black/[0.04] dark:border-white/[0.06]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
          {/* School Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-zinc-900 to-black text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-all duration-300 border border-white/10">
              <GraduationCap className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h1 className="font-black text-base sm:text-lg text-zinc-950 dark:text-white tracking-tight leading-tight font-bangla group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                {t.schoolName}
              </h1>
              <p className="text-[11px] text-zinc-400 font-medium tracking-wide">
                {isBangla ? "ময়মনসিংহ সদর • স্থাপিত ১৯৬৮ • ময়মনসিংহ বোর্ড" : "Estd. 1968 • Mymensingh Sadar • BISE Mymensingh"}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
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
                <ChevronDown className={`w-3 h-3 opacity-50 transition-transform duration-200 ${activeDropdown === "about" ? "rotate-180 text-blue-600" : ""}`} />
              </button>
              <div className={`absolute top-full left-0 w-64 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200/80 dark:border-zinc-800 p-2 z-50 transition-all duration-200 origin-top ${activeDropdown === "about" ? "opacity-100 scale-100 translate-y-1" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"}`}>
                <Link href="/about#history" className={dropdownLinkClass}>
                  <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                  <span>{t.nav.aboutHistory}</span>
                </Link>
                <Link href="/about#mission" className={dropdownLinkClass}>
                  <Award className="w-3.5 h-3.5 text-blue-500" />
                  <span>{t.nav.aboutMission}</span>
                </Link>
                <Link href="/about#glance" className={dropdownLinkClass}>
                  <Building className="w-3.5 h-3.5 text-blue-500" />
                  <span>{t.nav.aboutGlance}</span>
                </Link>
                <Link href="/about#rules" className={dropdownLinkClass}>
                  <FileText className="w-3.5 h-3.5 text-blue-500" />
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
                <ChevronDown className={`w-3 h-3 opacity-50 transition-transform duration-200 ${activeDropdown === "admin" ? "rotate-180 text-blue-600" : ""}`} />
              </button>
              <div className={`absolute top-full left-0 w-64 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200/80 dark:border-zinc-800 p-2 z-50 transition-all duration-200 origin-top ${activeDropdown === "admin" ? "opacity-100 scale-100 translate-y-1" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"}`}>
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
                <ChevronDown className={`w-3 h-3 opacity-50 transition-transform duration-200 ${activeDropdown === "academic" ? "rotate-180 text-blue-600" : ""}`} />
              </button>
              <div className={`absolute top-full left-0 w-64 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200/80 dark:border-zinc-800 p-2 z-50 transition-all duration-200 origin-top ${activeDropdown === "academic" ? "opacity-100 scale-100 translate-y-1" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"}`}>
                <Link href="/academic/routine" className={dropdownLinkClass}>
                  <Calendar className="w-3.5 h-3.5 text-blue-500" />
                  <span>{t.nav.academicRoutine}</span>
                </Link>
                <Link href="/academic/syllabus" className={dropdownLinkClass}>
                  <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                  <span>{t.nav.academicSyllabus}</span>
                </Link>
                <Link href="/academic/calendar" className={dropdownLinkClass}>
                  <Calendar className="w-3.5 h-3.5 text-blue-500" />
                  <span>{t.nav.academicCalendar}</span>
                </Link>
                <Link href="/academic/students" className={dropdownLinkClass}>
                  <GraduationCap className="w-3.5 h-3.5 text-blue-500" />
                  <span>{t.nav.academicStudents}</span>
                </Link>
              </div>
            </div>

            <Link href="/results" className={navLinkClass("/results")}>{t.nav.results}</Link>
            <Link href="/notices" className={navLinkClass("/notices")}>{t.nav.notices}</Link>
            <Link href="/facilities" className={navLinkClass("/facilities")}>{t.nav.facilities}</Link>
            <Link href="/gallery" className={navLinkClass("/gallery")}>{t.nav.gallery}</Link>
            <Link href="/contact" className={navLinkClass("/contact")}>{t.nav.contact}</Link>

            {/* ProjonmoLab-style High-Contrast CTA Button */}
            <Link
              href="/admission"
              className="ml-3 px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-1.5 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-100 shadow-sm hover:scale-[1.03] active:scale-95 border border-black/10 dark:border-white/10"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 dark:text-blue-600" />
              <span>{t.nav.admission}</span>
            </Link>
          </nav>

          {/* Mobile Hamburger */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <Link
              href="/admission"
              className="bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm"
            >
              {t.nav.admission}
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <>
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden" onClick={() => setMobileMenuOpen(false)} />
            <div className="lg:hidden absolute left-0 right-0 top-full z-50 bg-[#faf9f6] dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 px-5 py-5 space-y-1 max-h-[80vh] overflow-y-auto shadow-2xl">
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
                  className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    pathname === item.href
                      ? "text-blue-600 bg-blue-50 dark:bg-blue-950/40 dark:text-blue-400 font-bold"
                      : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/admission"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-white bg-zinc-950 dark:bg-white dark:text-zinc-950 mt-2 text-center"
              >
                {t.nav.admission}
              </Link>
              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center block bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-white font-bold py-2.5 rounded-xl text-sm"
                >
                  {t.nav.portal}
                </Link>
              </div>
            </div>
          </>
        )}
      </div>

      {/* ═══ Breaking Notice Marquee / Ticker ═══ */}
      {urgentNotice && (
        <div className="bg-[#09090b] text-zinc-200 font-medium py-2 px-4 text-xs sm:text-sm border-b border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full flex items-center gap-3">
            <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px] bg-blue-600 text-white px-2.5 py-0.5 rounded-md shadow-sm whitespace-nowrap">
              <Bell className="w-3 h-3 animate-bounce" />
              {isBangla ? "জরুরি বিজ্ঞপ্তি" : "Breaking News"}
            </span>
            <div className="overflow-hidden whitespace-nowrap w-full">
              <Link
                href={`/notices/${urgentNotice.id}`}
                className="hover:underline font-semibold text-zinc-300 hover:text-white transition-colors"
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
