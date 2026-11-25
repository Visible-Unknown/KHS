"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { MOCK_COMMITTEE, MOCK_STAFF } from "@/data/mockData";
import { Users2, ShieldCheck, Phone, Briefcase } from "lucide-react";

export default function CommitteePage() {
  const { isBangla } = useLanguage();

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-950 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-amber-400/10 border border-amber-400/30 px-3 py-1 rounded-full">
              {isBangla ? "পরিচালনা পর্ষদ" : "Governing Body"}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 font-bangla tracking-tight">
              {isBangla ? "ম্যানেজিং কমিটি ও কর্মকর্তা-কর্মচারী" : "School Managing Committee & Staff"}
            </h1>
            <p className="text-emerald-200/90 text-sm sm:text-base mt-2">
              {isBangla
                ? "বিদ্যালয়ের সার্বিক পরিচালনা ও প্রশাসনিক শৃঙ্খলা রক্ষায় নিবেদিত কমিটি সদস্য ও কর্মকর্তা"
                : "Leadership ensuring institutional governance, discipline and infrastructure"}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 space-y-16">
        {/* Managing Committee (SMC) Section */}
        <section>
          <div className="flex items-center gap-2.5 mb-8">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white font-bangla">
                {isBangla ? "বর্তমান ম্যানেজিং কমিটি (২০২৫ - ২০২৭)" : "Managing Committee (2025 - 2027)"}
              </h2>
              <p className="text-xs text-slate-500">
                {isBangla ? "শিক্ষা মন্ত্রণালয় ও ময়মনসিংহ শিক্ষা বোর্ড কর্তৃক অনুমোদিত" : "Approved by Ministry of Education & BISE Mymensingh"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_COMMITTEE.map((member) => (
              <div
                key={member.id}
                className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-4 hover:shadow-md transition"
              >
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden shrink-0 border-2 border-emerald-600/30 shadow-md">
                  <Image
                    src={member.photoUrl}
                    alt={member.name_en}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white font-bangla">
                    {isBangla ? member.name_bn : member.name_en}
                  </h3>
                  <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-400">
                    {isBangla ? member.role_bn : member.role_en}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {member.occupation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Office Staff Section */}
        <section>
          <div className="flex items-center gap-2.5 mb-8">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white font-bangla">
                {isBangla ? "অফিস কর্মকর্তা ও কর্মচারী বৃন্দ" : "Office & Support Staff"}
              </h2>
              <p className="text-xs text-slate-500">
                {isBangla ? "বিদ্যালয় প্রশাসনিক শাখা ও ল্যাব সহকারী" : "Administrative staff and lab personnel"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MOCK_STAFF.map((staff) => (
              <div
                key={staff.id}
                className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm text-center space-y-3 hover:shadow-md transition"
              >
                <div className="relative w-20 h-20 mx-auto rounded-full overflow-hidden border-2 border-emerald-500/40 shadow-sm">
                  <Image
                    src={staff.photoUrl}
                    alt={staff.name_en}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white font-bangla">
                    {isBangla ? staff.name_bn : staff.name_en}
                  </h3>
                  <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                    {isBangla ? staff.designation_bn : staff.designation_en}
                  </p>
                  <p className="text-xs text-slate-500 mt-2 flex items-center justify-center gap-1">
                    <Phone className="w-3 h-3" />
                    <span>{staff.phone}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
