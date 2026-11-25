"use client";

import React, { useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { useLanguage } from "@/context/LanguageContext";
import { SCHOOL_INFO } from "@/data/mockData";
import {
  Award,
  Upload,
  CheckCircle2,
  Printer,
  Calendar,
  User,
  Phone,
  School,
  FileCheck,
  ArrowRight,
  ShieldAlert,
  Sparkles
} from "lucide-react";

export default function ApplyPage() {
  const { isBangla } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    applicantName_bn: "",
    applicantName_en: "",
    dob: "",
    gender: "Male",
    bloodGroup: "A+",
    religion: "Islam",
    appliedClass: "6",
    fatherName_bn: "",
    fatherName_en: "",
    motherName_bn: "",
    motherName_en: "",
    guardianNid: "",
    phone: "",
    email: "",
    address: "",
    previousSchool: "",
    previousPscGpa: "",
  });

  const [generatedAppId, setGeneratedAppId] = useState("");
  const [generatedRoll, setGeneratedRoll] = useState("");

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Generate random application ID & Roll
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const appId = `KHS-ADM-2026-${randomNum}`;
    const testRoll = `${formData.appliedClass}${Math.floor(100 + Math.random() * 900)}`;

    setGeneratedAppId(appId);
    setGeneratedRoll(testRoll);
    setSubmitted(true);

    // Save to local storage for status checker persistence
    try {
      const stored = JSON.parse(localStorage.getItem("khs_admissions") || "[]");
      stored.push({
        id: appId,
        applicantName_bn: formData.applicantName_bn || formData.applicantName_en,
        applicantName_en: formData.applicantName_en,
        fatherName_en: formData.fatherName_en,
        motherName_en: formData.motherName_en,
        phone: formData.phone,
        appliedClass: formData.appliedClass,
        gender: formData.gender,
        dob: formData.dob,
        previousSchool: formData.previousSchool,
        submissionDate: new Date().toISOString().split("T")[0],
        status: "Approved",
        testRoll: testRoll,
        photoUrl: photoPreview || "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=200&auto=format&fit=crop"
      });
      localStorage.setItem("khs_admissions", JSON.stringify(stored));
    } catch (err) {
      console.error(err);
    }

    // Trigger celebratory confetti
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto">
        {!submitted ? (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-700 shadow-xl space-y-8">
            {/* Header info */}
            <div className="border-b border-slate-200 dark:border-slate-700 pb-6 text-center">
              <span className="text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950 px-3 py-1 rounded-full">
                {isBangla ? "ভর্তি ফরম সেশন ২০২৬" : "Admission Form 2026"}
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-bangla mt-2">
                {isBangla ? "অনলাইন ভর্তি আবেদন ফরম" : "Online Student Admission Application"}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {isBangla
                  ? "সকল তথ্য জন্মনিবন্ধন ও পূর্ববর্তী বিদ্যালয়ের প্রত্যয়নপত্র অনুযায়ী সঠিকভাবে পূরণ করুন"
                  : "Please provide accurate information as per birth registration and academic transcript"}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Section 1: Applied Class & Student Basic */}
              <div className="space-y-4">
                <h3 className="font-extrabold text-base text-emerald-900 dark:text-emerald-400 flex items-center gap-2 border-b pb-2">
                  <Award className="w-5 h-5 text-emerald-600" />
                  <span>{isBangla ? "১. আবেদনকৃত শ্রেণি ও শিক্ষার্থীর তথ্য" : "1. Applied Class & Student Identity"}</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {isBangla ? "আবেদনকৃত শ্রেণি *" : "Applied Class *"}
                    </label>
                    <select
                      required
                      value={formData.appliedClass}
                      onChange={(e) => setFormData({ ...formData, appliedClass: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm font-semibold"
                    >
                      <option value="6">{isBangla ? "৬ষ্ঠ শ্রেণি (Class 6)" : "Class 6"}</option>
                      <option value="7">{isBangla ? "৭ম শ্রেণি (Class 7)" : "Class 7"}</option>
                      <option value="8">{isBangla ? "৮ম শ্রেণি (Class 8)" : "Class 8"}</option>
                      <option value="9">{isBangla ? "৯ম শ্রেণি (Class 9)" : "Class 9"}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {isBangla ? "শিক্ষার্থীর পূর্ণ নাম (বাংলায়) *" : "Student Full Name (Bangla) *"}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={isBangla ? "যেমন: তানভীর আহমেদ" : "In Bangla"}
                      value={formData.applicantName_bn}
                      onChange={(e) => setFormData({ ...formData, applicantName_bn: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {isBangla ? "শিক্ষার্থীর পূর্ণ নাম (ইংরেজিতে বড় অক্ষরে) *" : "Student Full Name (English Capital) *"}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. TANVIR AHMED"
                      value={formData.applicantName_en}
                      onChange={(e) => setFormData({ ...formData, applicantName_en: e.target.value.toUpperCase() })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm uppercase"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {isBangla ? "জন্ম তারিখ *" : "Date of Birth *"}
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.dob}
                      onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {isBangla ? "লিঙ্গ *" : "Gender *"}
                    </label>
                    <select
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                    >
                      <option value="Male">{isBangla ? "ছাত্র (Male)" : "Male"}</option>
                      <option value="Female">{isBangla ? "ছাত্রী (Female)" : "Female"}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {isBangla ? "রক্তের গ্রুপ" : "Blood Group"}
                    </label>
                    <select
                      value={formData.bloodGroup}
                      onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                    >
                      {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((bg) => (
                        <option key={bg} value={bg}>{bg}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {isBangla ? "ধর্ম" : "Religion"}
                    </label>
                    <select
                      value={formData.religion}
                      onChange={(e) => setFormData({ ...formData, religion: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                    >
                      <option value="Islam">Islam</option>
                      <option value="Hinduism">Hinduism</option>
                      <option value="Christianity">Christianity</option>
                      <option value="Buddhism">Buddhism</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 2: Guardian Details */}
              <div className="space-y-4">
                <h3 className="font-extrabold text-base text-emerald-900 dark:text-emerald-400 flex items-center gap-2 border-b pb-2">
                  <User className="w-5 h-5 text-emerald-600" />
                  <span>{isBangla ? "২. পিতা, মাতা ও অভিভাবকের তথ্য" : "2. Parents & Guardian Details"}</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {isBangla ? "পিতার নাম (ইংরেজি বড় অক্ষরে) *" : "Father's Name (Capital) *"}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. MD. RAFIQUL ISLAM"
                      value={formData.fatherName_en}
                      onChange={(e) => setFormData({ ...formData, fatherName_en: e.target.value.toUpperCase() })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {isBangla ? "মাতার নাম (ইংরেজি বড় অক্ষরে) *" : "Mother's Name (Capital) *"}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. MST. SHAMSUNNAHAR"
                      value={formData.motherName_en}
                      onChange={(e) => setFormData({ ...formData, motherName_en: e.target.value.toUpperCase() })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {isBangla ? "অভিভাবকের সক্রিয় মোবাইল নম্বর *" : "Active Guardian Mobile No. *"}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="017XXXXXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {isBangla ? "অভিভাবকের জাতীয় পরিচয়পত্র (NID)" : "Guardian NID Number"}
                    </label>
                    <input
                      type="text"
                      placeholder="10 or 17 digit NID"
                      value={formData.guardianNid}
                      onChange={(e) => setFormData({ ...formData, guardianNid: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {isBangla ? "পূর্ববর্তী বিদ্যালয়ের নাম *" : "Previous School Name *"}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="School name & address"
                      value={formData.previousSchool}
                      onChange={(e) => setFormData({ ...formData, previousSchool: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Photo Upload & Declaration */}
              <div className="space-y-4">
                <h3 className="font-extrabold text-base text-emerald-900 dark:text-emerald-400 flex items-center gap-2 border-b pb-2">
                  <Upload className="w-5 h-5 text-emerald-600" />
                  <span>{isBangla ? "৩. ছবি ও ঘোষণাপত্র" : "3. Photograph & Declaration"}</span>
                </h3>

                <div className="flex flex-col sm:flex-row items-center gap-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700">
                  <div className="w-24 h-28 rounded-xl bg-slate-200 dark:bg-slate-800 border flex items-center justify-center overflow-hidden shrink-0">
                    {photoPreview ? (
                      <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-[10px] text-slate-500 text-center px-1">
                        {isBangla ? "পাসপোর্ট ছবি" : "Passport Photo"}
                      </span>
                    )}
                  </div>
                  <div className="space-y-1 text-center sm:text-left">
                    <label className="cursor-pointer bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2 rounded-xl inline-block transition">
                      <span>{isBangla ? "ছবি নির্বাচন করুন" : "Upload Candidate Photo"}</span>
                      <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
                    </label>
                    <p className="text-xs text-slate-500">
                      {isBangla ? "সর্বোচ্চ ৫ এমবি (JPG, PNG বা WebP ফরম্যাট)" : "Max 5 MB (JPG, PNG or WebP)"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2">
                  <input type="checkbox" required id="declaration" className="mt-1 w-4 h-4 text-emerald-600 rounded" />
                  <label htmlFor="declaration" className="text-xs text-slate-600 dark:text-slate-300 leading-normal">
                    {isBangla
                      ? "আমি প্রত্যয়ন করছি যে, ফরমে প্রদত্ত সকল তথ্য সত্য ও নির্ভুল। কোনো তথ্য অসত্য প্রমাণিত হলে আমার ভর্তি বাতিল বলে গণ্য হবে।"
                      : "I hereby certify that all information submitted is true and accurate. Any discrepancies will lead to cancellation of admission."}
                  </label>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4 flex items-center justify-end gap-4">
                <Link
                  href="/admission"
                  className="px-5 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900"
                >
                  {isBangla ? "বাতিল" : "Cancel"}
                </Link>
                <button
                  type="submit"
                  className="bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold px-8 py-3 rounded-xl text-sm transition shadow-lg shadow-emerald-950/20 flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>{isBangla ? "আবেদন জমা দিন" : "Submit Application"}</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Submission Success & Official Printable Admit Card Receipt */
          <div className="space-y-6">
            <div className="bg-emerald-50 dark:bg-emerald-950/60 p-4 rounded-2xl border border-emerald-300 dark:border-emerald-800 flex items-center justify-between no-print">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-emerald-950 dark:text-emerald-200 text-sm">
                    {isBangla ? "আবেদন সফলভাবে গৃহীত হয়েছে!" : "Application Submitted Successfully!"}
                  </h4>
                  <p className="text-xs text-emerald-800 dark:text-emerald-400">
                    {isBangla ? `আবেদন নম্বর: ${generatedAppId}` : `Application ID: ${generatedAppId}`}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-md"
                >
                  <Printer className="w-4 h-4" />
                  <span>{isBangla ? "প্রবেশপত্র প্রিন্ট করুন" : "Print Admit Card"}</span>
                </button>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-white text-slate-700 font-bold text-xs px-3 py-2 rounded-xl border border-slate-200"
                >
                  {isBangla ? "নতুন আবেদন" : "New Application"}
                </button>
              </div>
            </div>

            {/* Official Printable Admit Card / Receipt Area */}
            <div className="printable-area bg-white text-slate-900 p-8 rounded-3xl border-2 border-slate-300 shadow-xl space-y-6">
              {/* Card Header */}
              <div className="border-b-2 border-emerald-900 pb-4 flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-black font-bangla text-emerald-950">
                    {SCHOOL_INFO.name_bn}
                  </h2>
                  <p className="text-xs font-semibold text-slate-600">
                    {SCHOOL_INFO.address_en} • EIIN: {SCHOOL_INFO.eiin}
                  </p>
                  <span className="inline-block mt-1 font-bold text-xs bg-emerald-900 text-white px-2.5 py-0.5 rounded">
                    ভর্তি পরীক্ষার প্রবেশপত্র ও আবেদন রসিদ (SESSION 2026)
                  </span>
                </div>

                <div className="text-right">
                  <div className="w-24 h-28 border border-slate-300 rounded overflow-hidden flex items-center justify-center bg-slate-50">
                    {photoPreview ? (
                      <img src={photoPreview} alt="Candidate" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-[10px] text-slate-400">Candidate Photo</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Candidate Info Table */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="space-y-1.5">
                  <p><span className="font-bold text-slate-500">Application ID:</span> <span className="font-mono font-bold text-emerald-900 text-sm">{generatedAppId}</span></p>
                  <p><span className="font-bold text-slate-500">Candidate Name (EN):</span> <span className="font-bold uppercase">{formData.applicantName_en || "TANVIR AHMED"}</span></p>
                  <p><span className="font-bold text-slate-500">Father's Name:</span> <span className="font-semibold">{formData.fatherName_en || "MD. RAFIQUL ISLAM"}</span></p>
                  <p><span className="font-bold text-slate-500">Mother's Name:</span> <span className="font-semibold">{formData.motherName_en || "MST. SHAMSUNNAHAR"}</span></p>
                  <p><span className="font-bold text-slate-500">Guardian Mobile:</span> <span className="font-bold">{formData.phone || "017XXXXXXXX"}</span></p>
                </div>

                <div className="space-y-1.5">
                  <p><span className="font-bold text-slate-500">Test Roll No:</span> <span className="font-mono font-extrabold text-base text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">{generatedRoll}</span></p>
                  <p><span className="font-bold text-slate-500">Applied Class:</span> <span className="font-bold text-sm">Class {formData.appliedClass}</span></p>
                  <p><span className="font-bold text-slate-500">Date of Birth:</span> <span>{formData.dob || "2014-05-12"}</span></p>
                  <p><span className="font-bold text-slate-500">Gender:</span> <span>{formData.gender}</span></p>
                  <p><span className="font-bold text-slate-500">Exam Center:</span> <span>Kewatlhali High School Main Campus</span></p>
                </div>
              </div>

              {/* Examination Schedule */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs space-y-1">
                <p className="font-bold text-slate-800">পরীক্ষার সময়সূচী ও নির্দেশিকা:</p>
                <p>• লিখিত পরীক্ষা অনুষ্ঠিত হবে: ১০ ডিসেম্বর ২০২৬, সকাল ১০:০০ ঘটিকা (কক্ষ: ১০০-১০৫)।</p>
                <p>• পরীক্ষা শুরুর ৩০ মিনিট পূর্বে প্রার্থীকে এই মূল প্রবেশপত্র ও ২বি পেন্সিল/কলম সহ উপস্থিত হতে হবে।</p>
              </div>

              {/* Signatures */}
              <div className="pt-8 flex justify-between text-xs text-slate-600 font-bold border-t">
                <div>
                  <div className="w-32 border-b border-slate-400 mb-1"></div>
                  <span>প্রার্থীর স্বাক্ষর</span>
                </div>
                <div>
                  <div className="w-32 border-b border-slate-400 mb-1"></div>
                  <span>অভিভাবকের স্বাক্ষর</span>
                </div>
                <div className="text-right">
                  <div className="w-36 border-b border-slate-400 mb-1"></div>
                  <span className="text-emerald-950 font-black">আহ্বায়ক, ভর্তি কমিটি ও প্রধান শিক্ষক</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
