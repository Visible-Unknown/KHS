"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { MOCK_TEACHERS, Teacher } from "@/data/mockData";
import { Search, Mail, Phone, GraduationCap, Calendar, BookOpen, Award } from "lucide-react";

export default function TeachersPage() {
  const { isBangla } = useLanguage();
  const [search, setSearch] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("all");

  const subjects = [
    { id: "all", label_bn: "সকল বিষয়", label_en: "All Subjects" },
    { id: "math", label_bn: "গণিত", label_en: "Mathematics" },
    { id: "science", label_bn: "বিজ্ঞান", label_en: "Science" },
    { id: "english", label_bn: "ইংরেজি", label_en: "English" },
    { id: "bangla", label_bn: "বাংলা", label_en: "Bangla" },
    { id: "ict", label_bn: "আইসিটি", label_en: "ICT" },
  ];

  const filteredTeachers = MOCK_TEACHERS.filter((teacher) => {
    const name = isBangla ? teacher.name_bn : teacher.name_en;
    const subject = isBangla ? teacher.subject_bn : teacher.subject_en;
    const matchesSearch =
      name.toLowerCase().includes(search.toLowerCase()) ||
      subject.toLowerCase().includes(search.toLowerCase()) ||
      teacher.qualification.toLowerCase().includes(search.toLowerCase());

    const matchesSubject =
      selectedSubject === "all" ||
      (selectedSubject === "math" && (teacher.subject_en.includes("Math") || teacher.subject_bn.includes("গণিত"))) ||
      (selectedSubject === "science" && (teacher.subject_en.includes("Physics") || teacher.subject_en.includes("Biology") || teacher.subject_en.includes("Chemistry") || teacher.subject_bn.includes("পদার্থ") || teacher.subject_bn.includes("বিজ্ঞান"))) ||
      (selectedSubject === "english" && (teacher.subject_en.includes("English") || teacher.subject_bn.includes("ইংরেজি"))) ||
      (selectedSubject === "bangla" && (teacher.subject_en.includes("Bangla") || teacher.subject_bn.includes("বাংলা"))) ||
      (selectedSubject === "ict" && (teacher.subject_en.includes("ICT") || teacher.subject_bn.includes("তথ্য")));

    return matchesSearch && matchesSubject;
  });

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-20">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-950 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-amber-400/10 border border-amber-400/30 px-3 py-1 rounded-full">
              {isBangla ? "প্রশাসন ও শিক্ষকমণ্ডলী" : "Faculty & Administration"}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 font-bangla tracking-tight">
              {isBangla ? "সম্মানিত শিক্ষকমণ্ডলীর তালিকা" : "Our Respected Educators"}
            </h1>
            <p className="text-emerald-200/90 text-sm sm:text-base mt-2">
              {isBangla
                ? "অভিজ্ঞ, নিবেদিতপ্রাণ ও উচ্চশিক্ষিত শিক্ষকদের দিকনির্দেশনায় আমাদের শিক্ষার্থীরা আলোকিত হচ্ছে"
                : "Meet our qualified and dedicated faculty guiding students toward greatness"}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        {/* Search and Filter Controls */}
        <div className="bg-white dark:bg-slate-800 p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            {subjects.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedSubject(s.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition ${
                  selectedSubject === s.id
                    ? "bg-emerald-800 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                }`}
              >
                {isBangla ? s.label_bn : s.label_en}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={isBangla ? "শিক্ষকের নাম বা বিষয় দিয়ে খুঁজুন..." : "Search teacher by name or subject..."}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 text-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        {/* Teachers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTeachers.map((teacher) => (
            <div
              key={teacher.id}
              className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-60 w-full overflow-hidden bg-slate-100 dark:bg-slate-700">
                  <Image
                    src={teacher.photoUrl}
                    alt={teacher.name_en}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-4">
                    <span className="text-xs font-bold bg-emerald-800/90 text-emerald-100 px-2.5 py-1 rounded-md backdrop-blur-sm border border-emerald-600/40">
                      {isBangla ? teacher.designation_bn : teacher.designation_en}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="font-extrabold text-lg text-slate-900 dark:text-white font-bangla group-hover:text-emerald-700 transition">
                    {isBangla ? teacher.name_bn : teacher.name_en}
                  </h3>

                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 dark:text-emerald-400">
                    <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{isBangla ? teacher.subject_bn : teacher.subject_en}</span>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                    {teacher.qualification}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-slate-100 dark:border-slate-700/60 mt-4 space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{teacher.phone}</span>
                </div>
                <div className="flex items-center gap-2 truncate">
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{teacher.email}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
