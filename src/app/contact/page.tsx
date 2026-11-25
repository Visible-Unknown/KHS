"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { SCHOOL_INFO } from "@/data/mockData";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Building
} from "lucide-react";

export default function ContactPage() {
  const { isBangla } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Persist to localStorage for Admin Inbox
    try {
      const messages = JSON.parse(localStorage.getItem("khs_messages") || "[]");
      messages.push({
        id: `MSG-${Date.now()}`,
        name,
        email,
        phone,
        message,
        date: new Date().toISOString().split("T")[0]
      });
      localStorage.setItem("khs_messages", JSON.stringify(messages));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-20">
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-950 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-amber-400/10 border border-amber-400/30 px-3 py-1 rounded-full">
              {isBangla ? "যোগাযোগ ও তথ্যসেবা" : "Contact & Support"}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 font-bangla tracking-tight">
              {isBangla ? "আমাদের সাথে যোগাযোগ করুন" : "Get In Touch With Us"}
            </h1>
            <p className="text-emerald-200/90 text-sm sm:text-base mt-2">
              {isBangla
                ? "ভর্তি, প্রাতিষ্ঠানিক তথ্য বা যেকোনো জিজ্ঞাসায় সরাসরি অফিস বা বার্তা পাঠান"
                : "Reach our administrative office for admissions, inquiries, or feedback"}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Details & Info */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white font-bangla">
                {isBangla ? "বিদ্যালয় কার্যালয় ও ঠিকানা" : "School Administrative Office"}
              </h2>

              <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{isBangla ? "ঠিকানা:" : "Address:"}</h4>
                    <p>{isBangla ? SCHOOL_INFO.address_bn : SCHOOL_INFO.address_en}</p>
                    <span className="text-xs text-slate-400">ময়মনসিংহ সদর, ময়মনসিংহ - ২২০০</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{isBangla ? "হেল্পলাইন ও ফোন:" : "Helpline & Phone:"}</h4>
                    <p>{SCHOOL_INFO.phone}</p>
                    <span className="text-xs text-slate-400">রবিবার - বৃহস্পতিবার (সকাল ৯:০০ - বিকাল ৪:০০)</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{isBangla ? "ইমেইল:" : "Official Email:"}</h4>
                    <p>{SCHOOL_INFO.email}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Embed Container */}
            <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
              <div className="h-64 w-full rounded-2xl overflow-hidden bg-slate-200 relative">
                <iframe
                  title="Kewatlhali High School Location"
                  src="https://maps.google.com/maps?q=Kewatlhali%2C%20Mymensingh&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Interactive Inquiry Form */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl space-y-6">
            <div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white font-bangla">
                {isBangla ? "অনলাইন বার্তা ও অনুসন্ধান" : "Send an Inquiry"}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {isBangla
                  ? "আপনার যেকোনো প্রশ্ন বা মতামত আমাদের কাছে সরাসরি পাঠান"
                  : "Submit your inquiry or message directly to the school office"}
              </p>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {isBangla ? "আপনার পূর্ণ নাম *" : "Your Full Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isBangla ? "যেমন: মোঃ আব্দুল্লাহ" : "e.g. John Doe"}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {isBangla ? "মোবাইল নম্বর *" : "Mobile Number *"}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="017XXXXXXXX"
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {isBangla ? "ইমেইল ঠিকানা" : "Email Address"}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {isBangla ? "আপনার বার্তা বা জিজ্ঞাসা *" : "Your Message / Query *"}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={isBangla ? "বার্তা বিস্তারিত লিখুন..." : "Write your inquiry details here..."}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3 rounded-xl text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/20"
                >
                  <Send className="w-4 h-4" />
                  <span>{isBangla ? "বার্তা পাঠান" : "Submit Message"}</span>
                </button>
              </form>
            ) : (
              <div className="p-8 text-center bg-emerald-50 dark:bg-emerald-950/60 rounded-2xl border border-emerald-300 dark:border-emerald-800 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="font-extrabold text-base text-emerald-900 dark:text-emerald-200 font-bangla">
                  {isBangla ? "আপনার বার্তা সফলভাবে প্রেরণ করা হয়েছে!" : "Your message has been sent successfully!"}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {isBangla
                    ? "আমাদের প্রশাসনিক টিম দ্রুত আপনার সাথে যোগাযোগ করবে।"
                    : "Our administrative desk will get back to you shortly."}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-xs font-bold text-emerald-700 hover:underline"
                >
                  {isBangla ? "আরেকটি বার্তা পাঠান" : "Send another message"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
