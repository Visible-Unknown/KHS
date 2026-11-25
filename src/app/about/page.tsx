"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { SCHOOL_INFO } from "@/data/mockData";
import {
  BookOpen,
  Award,
  CheckCircle2,
  Building,
  Target,
  Compass,
  FileText,
  ShieldCheck,
  ChevronRight,
  GraduationCap
} from "lucide-react";

export default function AboutPage() {
  const { isBangla } = useLanguage();

  return (
    <div className="bg-[#fafaf8] dark:bg-slate-950 min-h-screen pb-20">
      {/* Page Banner */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-[#0a2e1c] to-slate-950" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/[0.06] rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/[0.06] rounded-full blur-[80px]" />

        <div className="relative z-10 text-white py-20 px-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl">
              <span className="text-amber-400/90 text-xs font-bold uppercase tracking-[0.2em] bg-amber-400/[0.08] border border-amber-400/20 px-4 py-1.5 rounded-full">
                {isBangla ? "আমাদের ইতিহাস ও পরিচিতি" : "About Our Institution"}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-5 font-bangla tracking-tight">
                {isBangla ? "ঐতিহ্য ও আধুনিক শিক্ষার সেতুবন্ধন" : "Heritage, Excellence & Educational Eminence"}
              </h1>
              <p className="text-emerald-200/60 text-sm sm:text-base mt-3">
                {isBangla
                  ? "কেওয়াটখালী উচ্চ বিদ্যালয়, ময়মনসিংহ – ১৯৬৮ সাল থেকে নিরবচ্ছিন্ন জ্ঞান বিতরণের অনন্য প্রতিষ্ঠান"
                  : "Kewatlhali High School, Mymensingh – Nurturing generations since 1968"}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 space-y-20">
        {/* 1. History */}
        <section id="history" className="scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400 bg-emerald-100/80 dark:bg-emerald-950/60 px-3 py-1.5 rounded-full">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{isBangla ? "ইতিহাস ও ঐতিহ্য" : "History & Heritage"}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-bangla">
                {isBangla ? "অর্ধ শতাব্দীর গৌরবোজ্জ্বল পথচলা" : "Over Five Decades of Educational Legacy"}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                {isBangla
                  ? "১৯৬৮ সালে ময়মনসিংহ সদর উপজেলার কেওয়াটখালী অঞ্চলের বিশিষ্ট শিক্ষানুরাগী, সমাজসেবক ও গুণীজনদের ঐকান্তিক প্রচেষ্টায় কেওয়াটখালী উচ্চ বিদ্যালয় প্রতিষ্ঠিত হয়। সূচনালগ্নে স্থানীয় সন্তানদের মানসম্মত মাধ্যমিক শিক্ষার সুযোগ নিশ্চিত করার লক্ষ্য নিয়ে একটি টিনশেড ভবনে পাঠদান শুরু হয়। পরবর্তীতে শিক্ষক, শিক্ষার্থী, অভিভাবক ও শুভানুধ্যায়ীদের অক্লান্ত পরিশ্রমে এটি ময়মনসিংহ শিক্ষা বোর্ডের অন্যতম শীর্ষ বিদ্যাপীঠ হিসেবে স্বীকৃতি লাভ করে।"
                  : "Founded in 1968 by local philanthropists and visionary educators of Kewatlhali, Mymensingh, the school began its journey in a humble setting to bring quality secondary education within reach. Through decades of dedication by qualified educators, governing committees, and enthusiastic students, it evolved into one of the most respected secondary institutions under Mymensingh Education Board."}
              </p>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                {isBangla
                  ? "বর্তমানে বিদ্যালয়টিতে সুবিশাল বহুতল একাডেমিক ভবন, আধুনিক বিজ্ঞান গবেষণাগার, শেখ রাসেল ডিজিটাল কম্পিউটার ল্যাব, সমৃদ্ধ কেন্দ্রীয় লাইব্রেরি এবং সুপরিসর সবুজ খেলার মাঠ রয়েছে।"
                  : "Today, the school boasts modern multi-story academic buildings, well-equipped science laboratories, the Sheikh Russel Digital Computer Lab, a central library, and an expansive natural playground."}
              </p>
            </div>

            <div className="relative h-80 sm:h-96 rounded-3xl overflow-hidden shadow-elevated border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800&auto=format&fit=crop"
                alt="School Campus"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent flex items-end p-6">
                <span className="text-white text-sm font-semibold bg-black/20 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                  {isBangla ? "কেওয়াটখালী উচ্চ বিদ্যালয়ের সুরম্য ক্যাম্পাস প্রাঙ্গণ" : "Scenic view of Kewatlhali High School Campus"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Mission & Vision */}
        <section id="mission" className="scroll-mt-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-slate-900/80 p-8 sm:p-10 rounded-3xl border border-slate-200/60 dark:border-slate-800/60 shadow-card space-y-5 hover:shadow-elevated transition-shadow duration-500">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100/80 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-bangla">
                {isBangla ? "আমাদের লক্ষ্য (Mission)" : "Our Mission"}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                {isBangla
                  ? "বিজ্ঞানমনস্ক, মানবিক মূল্যবোধসম্পন্ন ও নৈতিক গুণাবলীতে সমৃদ্ধ ভবিষ্যৎ প্রজন্ম গড়ে তোলা। আধুনিক তথ্যপ্রযুক্তিভিত্তিক শিক্ষাদানের মাধ্যমে প্রতিটি শিক্ষার্থীর মেধা ও সৃজনশীলতার পূর্ণ বিকাশ নিশ্চিত করা।"
                  : "To nurture visionary citizens grounded in ethical integrity, scientific temperament, and human values through innovative curriculum and technology-enabled pedagogy."}
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900/80 p-8 sm:p-10 rounded-3xl border border-slate-200/60 dark:border-slate-800/60 shadow-card space-y-5 hover:shadow-elevated transition-shadow duration-500">
              <div className="w-12 h-12 rounded-2xl bg-amber-100/80 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-bangla">
                {isBangla ? "আমাদের ভিশন (Vision)" : "Our Vision"}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                {isBangla
                  ? "ময়মনসিংহ অঞ্চলের শ্রেষ্ঠ মডেল শিক্ষাপ্রতিষ্ঠানে রূপান্তরিত হওয়া, যেখানে শিক্ষার্থীরা একবিংশ শতাব্দীর বৈশ্বিক চ্যালেঞ্জ মোকাবিলায় প্রযুক্তি ও নেতৃত্বের গুণাবলীতে সেরা হিসেবে গড়ে উঠবে।"
                  : "To stand as the model secondary school in greater Mymensingh, producing future leaders, scientists, entrepreneurs, and enlightened human beings."}
              </p>
            </div>
          </div>
        </section>

        {/* 3. Institutional Profile */}
        <section id="glance" className="scroll-mt-24">
          <div className="bg-white dark:bg-slate-900/80 rounded-3xl p-6 sm:p-10 border border-slate-200/60 dark:border-slate-800/60 shadow-card">
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-bangla mb-7 flex items-center gap-3">
              <Building className="w-5 h-5 text-emerald-600" />
              <span>{isBangla ? "এক নজরে বিদ্যালয়ের প্রাতিষ্ঠানিক তথ্য" : "Institutional Profile at a Glance"}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              {[
                { label: isBangla ? "প্রতিষ্ঠানের নাম" : "Institution Name", val: isBangla ? SCHOOL_INFO.name_bn : SCHOOL_INFO.name_en },
                { label: isBangla ? "ইআইআইএন (EIIN)" : "EIIN", val: SCHOOL_INFO.eiin },
                { label: isBangla ? "বিদ্যালয় কোড" : "School Code", val: SCHOOL_INFO.schoolCode },
                { label: isBangla ? "শিক্ষা বোর্ড" : "Education Board", val: isBangla ? "ময়মনসিংহ শিক্ষা বোর্ড" : SCHOOL_INFO.board },
                { label: isBangla ? "স্থাপিত" : "Established Year", val: SCHOOL_INFO.estd },
                { label: isBangla ? "ক্যাম্পাসের আয়তন" : "Campus Area", val: `${SCHOOL_INFO.stats.campusAcres} একর (Acres)` },
                { label: isBangla ? "শ্রেণি স্তর" : "Class Levels", val: isBangla ? "৬ষ্ঠ শ্রেণি হতে ১০ম শ্রেণি (এসএসসি)" : "Class 6 to Class 10 (SSC)" },
                { label: isBangla ? "শাখা ও শিফট" : "Shifts & Streams", val: isBangla ? "বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা (দিবা শাখা)" : "Science, Humanities & Business Studies (Day Shift)" },
                { label: isBangla ? "অধ্যয়নরত শিক্ষার্থী" : "Current Students", val: `${SCHOOL_INFO.stats.students}+` },
                { label: isBangla ? "শিক্ষক ও কর্মকর্তা" : "Faculty & Staff", val: `${SCHOOL_INFO.stats.teachers + SCHOOL_INFO.stats.staff}` },
              ].map((row, i) => (
                <div key={i} className="flex justify-between p-3.5 rounded-xl bg-[#fafaf8] dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800/40">
                  <span className="font-semibold text-slate-400 dark:text-slate-500">{row.label}:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200 text-right">{row.val}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Rules */}
        <section id="rules" className="scroll-mt-24">
          <div className="relative overflow-hidden rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-[#0a2e1c] to-slate-950" />
            <div className="absolute top-0 right-0 w-72 h-72 bg-amber-500/[0.05] rounded-full blur-[80px]" />

            <div className="relative z-10 p-8 sm:p-12 text-white space-y-7">
              <h3 className="text-xl sm:text-2xl font-extrabold font-bangla flex items-center gap-3 text-amber-300/90">
                <ShieldCheck className="w-6 h-6 text-amber-400/80" />
                <span>{isBangla ? "বিদ্যালয়ের নিয়মাবলী ও আচরণবিধি" : "Rules & Code of Conduct"}</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-emerald-100/80">
                {[
                  isBangla ? "প্রতিদিন সকাল ৯:৪৫ ঘটিকার মধ্যে নির্ধারিত ইউনিফর্ম পরিধান করে বিদ্যালয়ে উপস্থিত থাকা বাধ্যতামূলক।" : "Students must arrive at school in designated uniform by 9:45 AM daily.",
                  isBangla ? "জাতীয় সংগীত ও প্রাত্যহিক সমাবেশে সকল শিক্ষার্থীর সক্রিয় অংশগ্রহণ আবশ্যক।" : "Active participation in the daily assembly and National Anthem is mandatory.",
                  isBangla ? "শ্রেণিকক্ষে মোবাইল ফোন বা যেকোনো ডিজিটাল গ্যাজেট আনা সম্পূর্ণরূপে নিষিদ্ধ।" : "Mobile phones and personal electronic gadgets are strictly prohibited on campus.",
                  isBangla ? "বার্ষিক ও সাময়িক পরীক্ষায় অংশগ্রহণের জন্য ন্যূনতম ৭৫% ক্লাসে উপস্থিতি বাধ্যতামূলক।" : "Minimum 75% classroom attendance is required to qualify for term & final exams.",
                  isBangla ? "বিদ্যালয়ের সম্পদ, গবেষণাগারের সরঞ্জাম ও আসবাবপত্রের যত্নশীল ব্যবহার নিশ্চিত করতে হবে।" : "Proper care and respect for school property, lab apparatus and sports assets must be maintained.",
                  isBangla ? "শিক্ষকমণ্ডলী, সহপাঠী ও কর্মচারীদের সাথে সর্বাবস্থায় মার্জিত ও বিনম্র আচরণ প্রদর্শনীয়।" : "Respectful and courteous conduct towards teachers, staff, and fellow students is strictly enforced."
                ].map((rule, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-white/[0.04] p-4 rounded-xl border border-white/[0.06]">
                    <CheckCircle2 className="w-4 h-4 text-amber-400/80 shrink-0 mt-0.5" />
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
