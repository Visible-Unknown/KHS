"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { Quote, GraduationCap, Award, CheckCircle } from "lucide-react";

export default function HeadmasterPage() {
  const { t, isBangla } = useLanguage();

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-20">
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-950 text-white py-14 px-4">
        <div className="max-w-4xl mx-auto">
          <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-amber-400/10 border border-amber-400/30 px-3 py-1 rounded-full">
            {isBangla ? "প্রশাসনিক বার্তা" : "Administrative Message"}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 font-bangla tracking-tight">
            {t.speeches.headmasterTitle}
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-12">
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-700 shadow-xl space-y-8">
          <div className="flex flex-col sm:flex-row gap-6 items-center border-b border-slate-100 dark:border-slate-700 pb-8">
            <div className="relative w-36 h-36 rounded-3xl overflow-hidden shrink-0 border-4 border-emerald-600 shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=400&auto=format&fit=crop"
                alt="Headmaster"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-1 text-center sm:text-left">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white font-bangla">
                {t.speeches.headmasterName}
              </h2>
              <p className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                {t.speeches.headmasterDesignation}
              </p>
              <p className="text-xs text-slate-500">
                কেওয়াটখালী উচ্চ বিদ্যালয়, ময়মনসিংহ
              </p>
              <p className="text-xs text-slate-500">
                ইমেইল: headmaster@kewatlhalihs.edu.bd
              </p>
            </div>
          </div>

          <div className="space-y-4 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            <p className="font-semibold text-emerald-900 dark:text-emerald-300 text-base">
              {isBangla ? "বিসমিল্লাহির রাহমানির রাহিম।" : "In the name of Allah, Most Gracious, Most Merciful."}
            </p>
            <p>
              {isBangla
                ? "কেওয়াটখালী উচ্চ বিদ্যালয়ের পক্ষ থেকে সকল শিক্ষার্থী, অভিভাবক ও শুভানুধ্যায়ীদের জানাই আন্তরিক শুভেচ্ছা ও অভিনন্দন। ১৯৬৮ সালে যাত্রা শুরুর পর থেকে অত্র প্রতিষ্ঠানটি বৃহত্তর ময়মনসিংহ অঞ্চলের শিক্ষা বিস্তারে এক অনন্য দৃষ্টান্ত স্থাপন করেছে।"
                : "Welcome to the official portal of Kewatlhali High School, Mymensingh. Since its founding in 1968, our school has remained steadfast in empowering young minds with modern knowledge, ethical integrity, and discipline."}
            </p>
            <p>
              {isBangla
                ? "বর্তমান যুগ তথ্যপ্রযুক্তি ও বৈশ্বিক প্রতিযোগিতার যুগ। শুধুমাত্র প্রচলিত পাঠ্যপুস্তকের পড়াশোনা দিয়ে নতুন প্রজন্মের চ্যালেঞ্জ মোকাবিলা সম্ভব নয়। এই বিষয়টি গভীরভাবে উপলব্ধি করে আমরা বিদ্যালয়টিতে শেখ রাসেল ডিজিটাল কম্পিউটার ল্যাব, বিষয়ভিত্তিক বিজ্ঞানাগার এবং প্রতিটি ক্লাসরুমে মাল্টিমিডিয়া প্রজেক্টরের ব্যবস্থা করেছি। আমাদের নিবেদিতপ্রাণ শিক্ষকমণ্ডলী নিয়মিত আধুনিক প্রশিক্ষণ গ্রহণ করে শিক্ষার্থীদের আনন্দময় পরিবেশে পাঠদান করে থাকেন।"
                : "In today's fast-paced digital era, textbook learning alone is not enough. Embracing 21st-century requirements, we established state-of-the-art computer labs, science research facilities, and smart classrooms."}
            </p>
            <p>
              {isBangla
                ? "সহশিক্ষা কার্যক্রম যেমন বিতর্ক, বিজ্ঞান প্রদর্শনী, রোবটিক্স ও খেলাধুলায় আমাদের শিক্ষার্থীদের সাফল্য জেলা ও জাতীয় পর্যায়ে প্রশংসিত হয়েছে। আমরা দৃঢ়ভাবে বিশ্বাস করি, প্রতিটি সন্তানের মধ্যেই এক অপার সম্ভাবনা সুপ্ত রয়েছে; সঠিক পরিচর্যা ও স্নেহময় দিকনির্দেশনার মাধ্যমে সেই সম্ভাবনাকে প্রস্ফুটিত করাই আমাদের অঙ্গীকার।"
                : "Our students excel consistently in interschool debates, science expos, robotics initiatives, and athletics. Every child carries unique brilliance, and it is our solemn duty to unlock it."}
            </p>
            <div className="pt-4 text-right">
              <p className="font-bold text-slate-900 dark:text-white font-bangla">
                {t.speeches.headmasterName}
              </p>
              <p className="text-xs text-slate-500">
                প্রধান শিক্ষক, কেওয়াটখালী উচ্চ বিদ্যালয়
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
