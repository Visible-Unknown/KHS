"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth, UserRole } from "@/context/AuthContext";
import { SCHOOL_INFO } from "@/data/mockData";
import {
  GraduationCap,
  Lock,
  Mail,
  User,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  KeyRound
} from "lucide-react";

export default function LoginPage() {
  const { isBangla } = useLanguage();
  const { login } = useAuth();
  const router = useRouter();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [roleSelect, setRoleSelect] = useState<UserRole>("admin");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      login(roleSelect);
      setLoading(false);
      if (roleSelect === "admin") router.push("/portal/admin");
      else if (roleSelect === "teacher") router.push("/portal/teacher");
      else router.push("/portal/student");
    }, 400);
  };

  const handleQuickDemoLogin = (role: UserRole) => {
    login(role);
    if (role === "admin") router.push("/portal/admin");
    else if (role === "teacher") router.push("/portal/teacher");
    else router.push("/portal/student");
  };

  return (
    <div className="bg-[#fafaf8] dark:bg-slate-950 min-h-screen py-16 px-4 flex flex-col justify-center items-center">
      <div className="w-full max-w-md space-y-7">
        {/* Brand Identity */}
        <div className="text-center space-y-3">
          <Link href="/" className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-700 to-emerald-950 text-amber-400 mb-2 shadow-lg shadow-emerald-900/20">
            <GraduationCap className="w-10 h-10" />
          </Link>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white font-bangla">
            {isBangla ? "কেওয়াটখালী উচ্চ বিদ্যালয় পোর্টাল" : "KHS Integrated Portal"}
          </h1>
          <p className="text-xs text-slate-400">
            {isBangla
              ? "প্রশাসক, শিক্ষক, শিক্ষার্থী ও অভিভাবকদের জন্য সমন্বিত লগইন"
              : "Single secure login for Administration, Faculty, Students & Guardians"}
          </p>
        </div>

        {/* Quick Demo Card */}
        <div className="relative overflow-hidden rounded-3xl">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-[#0a2e1c] to-slate-950" />
          <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/[0.06] rounded-full blur-[60px]" />

          <div className="relative z-10 p-6 text-white space-y-4">
            <div className="flex items-center gap-2 text-amber-300/90 text-xs font-bold">
              <Sparkles className="w-4 h-4 text-amber-400/80" />
              <span>{isBangla ? "দ্রুত টেস্ট লগইন (১-ক্লিক ডেমো):" : "Quick Demo Fast-Login (1-Click):"}</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-xs font-bold">
              {[
                { role: "admin" as UserRole, label: "এডমিন প্যানেল", badge: "Super Admin", color: "text-amber-400/80" },
                { role: "teacher" as UserRole, label: "শিক্ষক পোর্টাল", badge: "Faculty Staff", color: "text-emerald-400/80" },
                { role: "student" as UserRole, label: "শিক্ষার্থী পোর্টাল", badge: "Class 10 Student", color: "text-blue-400/80" },
                { role: "guardian" as UserRole, label: "অভিভাবক পোর্টাল", badge: "Parent", color: "text-rose-400/80" },
              ].map((item) => (
                <button
                  key={item.role}
                  type="button"
                  onClick={() => handleQuickDemoLogin(item.role)}
                  className="bg-white/[0.04] hover:bg-white/[0.1] p-3 rounded-xl border border-white/[0.06] hover:border-white/[0.12] text-left transition-all duration-300"
                >
                  <span className={`block ${item.color} text-[10px]`}>{item.badge}</span>
                  <span className="text-white/90">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Login Form */}
        <div className="bg-white dark:bg-slate-900/80 p-8 rounded-3xl border border-slate-200/60 dark:border-slate-800/60 shadow-premium space-y-6">
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5">
                {isBangla ? "ভূমিকা / Role *" : "Login Role *"}
              </label>
              <select
                value={roleSelect || "admin"}
                onChange={(e) => setRoleSelect(e.target.value as UserRole)}
                className="w-full p-3 rounded-xl border border-slate-200/80 dark:border-slate-700 bg-[#fafaf8] dark:bg-slate-950 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/40 transition-all"
              >
                <option value="admin">{isBangla ? "অ্যাডমিন (Admin)" : "Administrator"}</option>
                <option value="teacher">{isBangla ? "শিক্ষক (Teacher)" : "Teacher"}</option>
                <option value="student">{isBangla ? "শিক্ষার্থী (Student)" : "Student"}</option>
                <option value="guardian">{isBangla ? "অভিভাবক (Guardian)" : "Guardian"}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5">
                {isBangla ? "ইমেইল বা ইউজার আইডি *" : "Email or User ID *"}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="admin@kewatlhalihs.edu.bd"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200/80 dark:border-slate-700 bg-[#fafaf8] dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5">
                {isBangla ? "পাসওয়ার্ড *" : "Password *"}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200/80 dark:border-slate-700 bg-[#fafaf8] dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40 transition-all"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded text-emerald-600" />
                <span>{isBangla ? "মনে রাখুন" : "Remember me"}</span>
              </label>
              <a href="#forgot" onClick={(e) => { e.preventDefault(); alert("Please contact school IT office to reset credentials."); }} className="text-emerald-600 hover:text-emerald-700 hover:underline transition-colors">
                {isBangla ? "পাসওয়ার্ড ভুলে গেছেন?" : "Forgot Password?"}
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-600 hover:to-emerald-700 text-white font-extrabold py-3.5 rounded-xl text-sm transition-all duration-300 shadow-lg shadow-emerald-900/15 hover:shadow-emerald-900/25 flex items-center justify-center gap-2"
            >
              <span>{loading ? "লগইন হচ্ছে..." : isBangla ? "লগইন করুন" : "Sign In to Portal"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
