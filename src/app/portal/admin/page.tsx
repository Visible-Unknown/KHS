"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import {
  MOCK_NOTICES,
  INITIAL_ADMISSION_APPLICATIONS,
  AdmissionApplication,
  Notice,
  SCHOOL_INFO
} from "@/data/mockData";
import {
  Users,
  Award,
  Bell,
  Mail,
  CheckCircle2,
  Settings,
  Plus,
  Trash2,
  Printer,
  ShieldCheck,
  TrendingUp,
  LogOut,
  FolderOpen
} from "lucide-react";

export default function AdminPortal() {
  const { user, role, logout } = useAuth();
  const { isBangla } = useLanguage();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<"overview" | "admissions" | "notices" | "messages" | "settings">("overview");

  // State for applications
  const [applications, setApplications] = useState<AdmissionApplication[]>([]);
  // State for notices
  const [notices, setNotices] = useState<Notice[]>(MOCK_NOTICES);
  // State for messages
  const [messages, setMessages] = useState<any[]>([]);

  // New notice form
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<"academic" | "admission" | "urgent" | "general">("academic");
  const [newContent, setNewContent] = useState("");
  const [isUrgent, setIsUrgent] = useState(false);

  useEffect(() => {
    // Load persisted admissions
    try {
      const stored = JSON.parse(localStorage.getItem("khs_admissions") || "[]");
      setApplications([...stored, ...INITIAL_ADMISSION_APPLICATIONS]);
    } catch (e) {
      setApplications(INITIAL_ADMISSION_APPLICATIONS);
    }

    // Load persisted contact messages
    try {
      const msgs = JSON.parse(localStorage.getItem("khs_messages") || "[]");
      setMessages(msgs);
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleUpdateStatus = (appId: string, status: "Approved" | "Shortlisted" | "Pending") => {
    const updated = applications.map((a) => (a.id === appId ? { ...a, status } : a));
    setApplications(updated);
    localStorage.setItem("khs_admissions", JSON.stringify(updated));
  };

  const handleAddNotice = (e: React.FormEvent) => {
    e.preventDefault();
    const created: Notice = {
      id: `not-${Date.now()}`,
      title_bn: newTitle,
      title_en: newTitle,
      category: newCategory,
      date: new Date().toISOString().split("T")[0],
      isUrgent: isUrgent,
      content_bn: newContent,
      content_en: newContent
    };

    setNotices([created, ...notices]);
    setNewTitle("");
    setNewContent("");
    setIsUrgent(false);
    alert(isBangla ? "নতুন নোটিশ সফলভাবে প্রকাশিত হয়েছে!" : "New notice published successfully!");
  };

  const handleDeleteNotice = (id: string) => {
    setNotices(notices.filter((n) => n.id !== id));
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-20">
      {/* Admin Header */}
      <div className="bg-slate-950 text-white border-b border-slate-800 py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg text-white font-bangla">
                কেওয়াটখালী উচ্চ বিদ্যালয় • সেন্ট্রাল অ্যাডমিন কন্ট্রোল প্যানেল (CMS)
              </h1>
              <p className="text-xs text-emerald-400">
                Logged in as: Super Administrator (IT Desk) • Role: Super Admin
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                logout();
                router.push("/login");
              }}
              className="inline-flex items-center gap-1.5 bg-rose-600/80 hover:bg-rose-700 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 space-y-8">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-200 dark:border-slate-800 pb-3">
          {[
            { id: "overview", label: "ড্যাশবোর্ড ওভারভিউ (Overview)", icon: TrendingUp },
            { id: "admissions", label: `ভর্তি আবেদন (${applications.length})`, icon: Award },
            { id: "notices", label: `নোটিশ ব্যবস্থাপনা (${notices.length})`, icon: Bell },
            { id: "messages", label: `ইনবক্স বার্তা (${messages.length})`, icon: Mail },
            { id: "settings", label: "ওয়েবসাইট সেটিংস", icon: Settings },
          ].map((tb) => {
            const Icon = tb.icon;
            return (
              <button
                key={tb.id}
                onClick={() => setActiveTab(tb.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition flex items-center gap-2 ${
                  activeTab === tb.id
                    ? "bg-emerald-800 text-white shadow"
                    : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tb.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Overview */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm">
                <span className="text-xs text-slate-500 font-bold block">মোট শিক্ষার্থী (Active)</span>
                <span className="text-3xl font-black text-slate-900 dark:text-white font-bangla">১,৪৮০ জন</span>
                <span className="text-[11px] text-emerald-600 font-bold block mt-1">৬ষ্ঠ থেকে ১০ম শ্রেণি</span>
              </div>

              <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm">
                <span className="text-xs text-slate-500 font-bold block">অনলাইন ভর্তি আবেদন ২০২৬</span>
                <span className="text-3xl font-black text-amber-600 font-bangla">{applications.length} টি</span>
                <span className="text-[11px] text-amber-600 font-bold block mt-1">Shortlisted / Approved</span>
              </div>

              <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm">
                <span className="text-xs text-slate-500 font-bold block">প্রকাশিত সক্রিয় নোটিশ</span>
                <span className="text-3xl font-black text-blue-600 font-bangla">{notices.length} টি</span>
                <span className="text-[11px] text-blue-600 font-bold block mt-1">সব ক্যাটাগরি মিলিয়ে</span>
              </div>

              <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm">
                <span className="text-xs text-slate-500 font-bold block">শিক্ষক ও কর্মকর্তা</span>
                <span className="text-3xl font-black text-purple-600 font-bangla">৫০ জন</span>
                <span className="text-[11px] text-purple-600 font-bold block mt-1">৩৮ শিক্ষক, ১২ কর্মচারী</span>
              </div>
            </div>

            {/* Quick Actions Guide */}
            <div className="bg-gradient-to-br from-emerald-900 to-slate-900 text-white p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-black font-bangla">সিস্টেম কনফিগারেশন ও ক্লাউড স্টোরেজ প্রস্তুত</h3>
                <p className="text-xs sm:text-sm text-emerald-200/80 mt-1">
                  Cloudinary ইমেজ ও পিডিএফ স্টোরেজ, Neon PostgreSQL ডাটাবেজ ইন্টিগ্রেশন এবং RBAC সিকিউরিটি একটিভ।
                </p>
              </div>
              <button
                onClick={() => setActiveTab("admissions")}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs whitespace-nowrap shadow"
              >
                ভর্তি আবেদন পর্যালোচনা →
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Admission Management */}
        {activeTab === "admissions" && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-bangla">
                  অনলাইন ভর্তি আবেদনকারী তালিকা (Session 2026)
                </h3>
                <p className="text-xs text-slate-500">
                  আবেদনকারীর স্ট্যাটাস পরিবর্তন করুন (Pending, Shortlisted, Approved)
                </p>
              </div>

              <button
                onClick={() => window.print()}
                className="bg-emerald-800 text-white font-bold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5"
              >
                <Printer className="w-4 h-4" />
                <span>প্রিন্ট লিস্ট</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 dark:bg-slate-900 uppercase font-bold text-slate-900 dark:text-white">
                  <tr>
                    <th className="p-3 rounded-l-xl">App ID</th>
                    <th className="p-3">Candidate</th>
                    <th className="p-3">Class</th>
                    <th className="p-3">Mobile</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 rounded-r-xl">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                  {applications.map((app) => (
                    <tr key={app.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                      <td className="p-3 font-mono font-bold text-emerald-800 dark:text-emerald-400">{app.id}</td>
                      <td className="p-3 font-bold font-bangla">{app.applicantName_bn || app.applicantName_en}</td>
                      <td className="p-3 font-semibold">Class {app.appliedClass}</td>
                      <td className="p-3 font-mono">{app.phone}</td>
                      <td className="p-3 text-slate-500">{app.submissionDate}</td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-black ${
                            app.status === "Approved"
                              ? "bg-green-100 text-green-800"
                              : app.status === "Shortlisted"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {app.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleUpdateStatus(app.id, "Approved")}
                            className="bg-green-600 hover:bg-green-700 text-white text-[10px] font-bold px-2 py-1 rounded"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(app.id, "Shortlisted")}
                            className="bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold px-2 py-1 rounded"
                          >
                            Shortlist
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Notices Management */}
        {activeTab === "notices" && (
          <div className="space-y-8">
            {/* Create new notice form */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-bangla flex items-center gap-2">
                <Plus className="w-5 h-5 text-emerald-600" />
                <span>নতুন নোটিশ প্রকাশ করুন (Publish Notice)</span>
              </h3>

              <form onSubmit={handleAddNotice} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      নোটিশের শিরোনাম (Title) *
                    </label>
                    <input
                      type="text"
                      required
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="নোটিশের বিস্তারিত শিরোনাম লিখুন..."
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      ক্যাটাগরি *
                    </label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as any)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                    >
                      <option value="academic">একাডেমিক (Academic)</option>
                      <option value="admission">ভর্তি (Admission)</option>
                      <option value="urgent">জরুরি (Urgent)</option>
                      <option value="general">সাধারণ (General)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    নোটিশের পূর্ণাঙ্গ বিবরণ (Body Content) *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    placeholder="নোটিশের বিস্তারিত বার্তা লিখুন..."
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-rose-600">
                    <input
                      type="checkbox"
                      checked={isUrgent}
                      onChange={(e) => setIsUrgent(e.target.checked)}
                      className="rounded text-rose-600"
                    />
                    <span>জরুরি নোটিশ হিসেবে হেডার ব্যানারে প্রদর্শন করুন</span>
                  </label>

                  <button
                    type="submit"
                    className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow"
                  >
                    নোটিশ প্রকাশ করুন
                  </button>
                </div>
              </form>
            </div>

            {/* Existing notices list with delete */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 space-y-4">
              <h3 className="font-bold text-lg text-slate-900 dark:text-white font-bangla">
                প্রকাশিত নোটিশ তালিকা ({notices.length})
              </h3>

              <div className="space-y-3">
                {notices.map((n) => (
                  <div
                    key={n.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-4"
                  >
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 block">{n.date} • {n.category}</span>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white font-bangla">
                        {n.title_bn}
                      </h4>
                    </div>

                    <button
                      onClick={() => handleDeleteNotice(n.id)}
                      className="text-red-500 hover:text-red-700 p-2 rounded-lg hover:bg-red-50"
                      title="Delete notice"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Messages Inbox */}
        {activeTab === "messages" && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-bangla">
              ওয়েবসাইট থেকে প্রাপ্ত যোগাযোগ বার্তা ({messages.length})
            </h3>

            {messages.length > 0 ? (
              <div className="space-y-4">
                {messages.map((m, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border space-y-2">
                    <div className="flex justify-between items-center text-xs text-slate-500">
                      <span className="font-bold text-slate-800 dark:text-white">{m.name} ({m.phone})</span>
                      <span>{m.date}</span>
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-300">{m.message}</p>
                    <span className="text-xs text-slate-400 block">{m.email}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-slate-500 border rounded-2xl">
                কোনো নতুন বার্তা নেই।
              </div>
            )}
          </div>
        )}

        {/* Tab 5: Site Settings */}
        {activeTab === "settings" && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-bangla">
              প্রাতিষ্ঠানিক সেটিংস ও তথ্য
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">EIIN Number</label>
                <input type="text" readOnly value={SCHOOL_INFO.eiin} className="w-full p-2.5 rounded-xl border bg-slate-100" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">School Code</label>
                <input type="text" readOnly value={SCHOOL_INFO.schoolCode} className="w-full p-2.5 rounded-xl border bg-slate-100" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">Phone</label>
                <input type="text" readOnly value={SCHOOL_INFO.phone} className="w-full p-2.5 rounded-xl border bg-slate-100" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">Email</label>
                <input type="text" readOnly value={SCHOOL_INFO.email} className="w-full p-2.5 rounded-xl border bg-slate-100" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
