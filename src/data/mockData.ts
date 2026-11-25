export interface Notice {
  id: string;
  title_bn: string;
  title_en: string;
  category: "academic" | "admission" | "urgent" | "general";
  date: string;
  isUrgent?: boolean;
  content_bn: string;
  content_en: string;
  attachmentUrl?: string;
}

export interface Teacher {
  id: string;
  name_bn: string;
  name_en: string;
  designation_bn: string;
  designation_en: string;
  subject_bn: string;
  subject_en: string;
  qualification: string;
  photoUrl: string;
  phone: string;
  email: string;
  joiningDate: string;
}

export interface Staff {
  id: string;
  name_bn: string;
  name_en: string;
  designation_bn: string;
  designation_en: string;
  photoUrl: string;
  phone: string;
}

export interface CommitteeMember {
  id: string;
  name_bn: string;
  name_en: string;
  role_bn: string;
  role_en: string;
  photoUrl: string;
  occupation: string;
}

export interface BoardResult {
  year: number;
  exam: "SSC";
  appeared: number;
  passed: number;
  gpa5: number;
  passRate: number;
}

export interface Marksheet {
  roll: string;
  studentId: string;
  studentName_bn: string;
  studentName_en: string;
  fatherName_bn: string;
  fatherName_en: string;
  motherName_bn: string;
  motherName_en: string;
  class: string;
  section: string;
  session: string;
  examName_bn: string;
  examName_en: string;
  year: number;
  gpa: number;
  grade: string;
  subjects: {
    code: string;
    name_bn: string;
    name_en: string;
    mcq: number;
    cq: number;
    practical: number;
    total: number;
    highest: number;
    gradePoint: number;
    letterGrade: string;
  }[];
}

export interface RoutineItem {
  id: string;
  class: string;
  section: string;
  day: string;
  period: number;
  time: string;
  subject_bn: string;
  subject_en: string;
  teacher_bn: string;
  teacher_en: string;
  room: string;
}

export interface Facility {
  id: string;
  title_bn: string;
  title_en: string;
  description_bn: string;
  description_en: string;
  imageUrl: string;
  features: string[];
}

export interface GalleryItem {
  id: string;
  title_bn: string;
  title_en: string;
  category: "sports" | "campus" | "culture" | "celebration";
  imageUrl: string;
  date: string;
}

export interface VideoItem {
  id: string;
  title_bn: string;
  title_en: string;
  youtubeId: string;
  duration: string;
}

export const SCHOOL_INFO = {
  name_bn: "কেওয়াটখালী উচ্চ বিদ্যালয়, ময়মনসিংহ",
  name_en: "Kewatlhali High School, Mymensingh",
  eiin: "111834",
  schoolCode: "4015",
  centerCode: "305",
  estd: 1968,
  board: "Mymensingh Education Board",
  address_bn: "কেওয়াটখালী, ময়মনসিংহ সদর, ময়মনসিংহ - ২২০০",
  address_en: "Kewatlhali, Mymensingh Sadar, Mymensingh - 2200",
  phone: "+880 1712-345678, +880 91-65432",
  email: "kewatlhalihs.mym@gmail.com",
  web: "https://kewatlhalihs.edu.bd",
  stats: {
    students: 1480,
    teachers: 38,
    staff: 12,
    passRate: 98.4,
    gpa5LastYear: 76,
    campusAcres: 3.2,
  }
};

export const MOCK_NOTICES: Notice[] = [
  {
    id: "not-01",
    title_bn: "শিক্ষাবর্ষ ২০২৬ এর ৬ষ্ঠ থেকে ৯ম শ্রেণিতে ভর্তি পরীক্ষার ফলাফল প্রকাশ ও চূড়ান্ত ভর্তি বিজ্ঞপ্তি",
    title_en: "Admission Test Results & Final Enrollment Notice for Classes 6-9 (Session 2026)",
    category: "admission",
    date: "2026-11-20",
    isUrgent: true,
    content_bn: "এতদ্বারা সংশ্লিষ্ট সকলের অবগতির জন্য জানানো যাচ্ছে যে, কেওয়াটখালী উচ্চ বিদ্যালয়ের ২০২৬ শিক্ষাবর্ষের ৬ষ্ঠ থেকে ৯ম শ্রেণিতে ভর্তি পরীক্ষার মেধা তালিকা ও অপেক্ষমাণ তালিকা অত্র নোটিশের সাথে সংযুক্ত করা হলো। উত্তীর্ণ শিক্ষার্থীদের আগামী ২৭ নভেম্বর থেকে ৫ ডিসেম্বরের মধ্যে মূল মার্কশিট ও প্রশংসাপত্র সহ অফিসে যোগাযোগ করে ভর্তি সম্পন্ন করার নির্দেশ দেওয়া হচ্ছে।",
    content_en: "This is to inform all concerned that the merit and waiting list for admission to classes 6 through 9 for academic session 2026 have been published. Selected candidates are advised to complete their admission formalities between 27 November and 5 December with original academic certificates.",
    attachmentUrl: "#"
  },
  {
    id: "not-02",
    title_bn: "বার্ষিক পরীক্ষা ২০২৬ এর সংশোধিত সময়সূচী ও আসন বিন্যাস সংক্রান্ত নোটিশ",
    title_en: "Revised Schedule and Seat Plan for Annual Examination 2026",
    category: "academic",
    date: "2026-11-18",
    isUrgent: true,
    content_bn: "অত্র বিদ্যালয়ের ৬ষ্ঠ থেকে ৯ম শ্রেণির শিক্ষার্থীদের বার্ষিক পরীক্ষা ২০২৬ আগামী ১ ডিসেম্বর থেকে শুরু হবে। অনিবার্য কারণবশত গণিত ও ইংরেজি পরীক্ষার তারিখে সাময়িক পরিবর্তন আনা হয়েছে। বিস্তারিত সংশোধিত রুটিন অত্র নোটিশে দেওয়া হলো। সকল শিক্ষার্থীকে সকাল ৯:৩০ মিনিটের মধ্যে নিজ নিজ কক্ষে উপস্থিত থাকতে হবে।",
    content_en: "The annual examination 2026 for classes 6 to 9 will commence from December 1. Due to unavoidable circumstances, the dates for Mathematics and English exams have been rescheduled. Students are requested to be seated by 9:30 AM.",
    attachmentUrl: "#"
  },
  {
    id: "not-03",
    title_bn: "মহান বিজয় দিবস উপলক্ষে সাংস্কৃতিক প্রতিযোগিতা ও দেয়ালিকা প্রকাশ",
    title_en: "Cultural Competitions and Wall Magazine Publication on Victory Day",
    category: "general",
    date: "2026-11-15",
    content_bn: "আগামী ১৬ই ডিসেম্বর মহান বিজয় দিবস যথাযোগ্য মর্যাদায় উদযাপনের লক্ষ্যে রচনা প্রতিযোগিতা, দেশাত্মবোধক গান, আবৃত্তি ও চিত্রাঙ্কন প্রতিযোগিতার আয়োজন করা হয়েছে। আগ্রহী শিক্ষার্থীদের নিজ নিজ শ্রেণি শিক্ষকের নিকট আগামী ১০ ডিসেম্বরের মধ্যে নাম তালিকাভুক্ত করার জন্য বলা হলো।",
    content_en: "On the occasion of Great Victory Day on December 16, competitions in essay writing, patriotic songs, recitation and art will be held. Interested students should submit their names to their class teachers by December 10.",
    attachmentUrl: "#"
  },
  {
    id: "not-04",
    title_bn: "বিজ্ঞান ও তথ্যপ্রযুক্তি ক্লাবের নতুন সদস্য সংগ্রহ কার্যক্রম ২০২৬",
    title_en: "Science & ICT Club Member Recruitment Drive 2026",
    category: "academic",
    date: "2026-11-10",
    content_bn: "কেওয়াটখালী উচ্চ বিদ্যালয় বিজ্ঞান ও প্রযুক্তি ক্লাবের ২০২৬ সেশনের সদস্য সংগ্রহ কার্যক্রম আগামী ২৫ নভেম্বর পর্যন্ত চলবে। উদ্ভাবনী প্রজেক্ট, রোবটিক্স ও কোডিং শেখার দারুণ সুযোগ নিয়ে ক্লাবটি কাজ করছে। ৭ম থেকে ১০ম শ্রেণির শিক্ষার্থীরা ক্লাবে যুক্ত হতে পারবে।",
    content_en: "Recruitment for Kewatlhali High School Science & ICT Club for the 2026 session is open until November 25. High school students interested in robotics, coding, and science exhibitions are invited to apply.",
    attachmentUrl: "#"
  },
  {
    id: "not-05",
    title_bn: "বিদ্যালয়ের নতুন বিজ্ঞান ভবন সংস্কার ও আধুনিকায়নের জন্য দরপত্র আহ্বান",
    title_en: "Tender Invitation for Renovation and Equipment of Science Complex",
    category: "general",
    date: "2026-11-05",
    content_bn: "বিদ্যালয়ের নতুন বিজ্ঞান ভবনের ৩টি অত্যাধুনিক পরীক্ষাগার সংস্কার ও বৈজ্ঞানিক যন্ত্রপাতি সরবরাহের জন্য অনুমোদিত ঠিকাদারি প্রতিষ্ঠানের নিকট থেকে সিলগালা দরপত্র আহ্বান করা যাচ্ছে। বিস্তারিত স্পেসিফিকেশন অফিস চলাকালীন সংগ্রহ করা যাবে।",
    content_en: "Sealed tenders are invited from authorized vendors for lab furnishing and scientific equipment for the newly renovated Science Building. Tender documents are available at the accounts office.",
    attachmentUrl: "#"
  }
];

export const MOCK_TEACHERS: Teacher[] = [
  {
    id: "tch-01",
    name_bn: "এ. কে. এম. রফিকুল ইসলাম",
    name_en: "A. K. M. Rafiqul Islam",
    designation_bn: "প্রধান শিক্ষক",
    designation_en: "Headmaster",
    subject_bn: "পদার্থবিজ্ঞান ও গণিত",
    subject_en: "Physics & Mathematics",
    qualification: "M.Sc (Physics), B.Ed (1st Class), DU",
    photoUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=300&auto=format&fit=crop",
    phone: "+880 1712-112233",
    email: "headmaster@kewatlhalihs.edu.bd",
    joiningDate: "2010-03-15",
  },
  {
    id: "tch-02",
    name_bn: "নাসরীন জাহান",
    name_en: "Nasreen Jahan",
    designation_bn: "সহকারী প্রধান শিক্ষক",
    designation_en: "Assistant Headmaster",
    subject_bn: "ইংরেজি",
    subject_en: "English Literature & Grammar",
    qualification: "M.A in English, B.Ed (RU)",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop",
    phone: "+880 1715-445566",
    email: "nasreen.j@kewatlhalihs.edu.bd",
    joiningDate: "2012-07-01",
  },
  {
    id: "tch-03",
    name_bn: "মোহাম্মদ গোলাম মোস্তফা",
    name_en: "Mohammad Golam Mostafa",
    designation_bn: "সিনিয়র শিক্ষক",
    designation_en: "Senior Teacher",
    subject_bn: "উচ্চতর গণিত",
    subject_en: "Higher Mathematics",
    qualification: "M.Sc in Applied Mathematics, M.Ed",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop",
    phone: "+880 1718-778899",
    email: "gmostafa@kewatlhalihs.edu.bd",
    joiningDate: "2014-01-10",
  },
  {
    id: "tch-04",
    name_bn: "মোছাঃ শামসুন্নাহার বেগম",
    name_en: "Mst. Shamsunnahar Begum",
    designation_bn: "সিনিয়র শিক্ষক",
    designation_en: "Senior Teacher",
    subject_bn: "বাংলা ভাষা ও সাহিত্য",
    subject_en: "Bangla Literature",
    qualification: "M.A in Bangla (DU), B.Ed",
    photoUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop",
    phone: "+880 1719-223344",
    email: "shamsunnahar@kewatlhalihs.edu.bd",
    joiningDate: "2015-04-12",
  },
  {
    id: "tch-05",
    name_bn: "ড. শফিকুল আলম",
    name_en: "Dr. Shafiqul Alam",
    designation_bn: "সিনিয়র শিক্ষক (বিজ্ঞান)",
    designation_en: "Senior Teacher (Science)",
    subject_bn: "জীববিজ্ঞান ও রসায়ন",
    subject_en: "Biology & Chemistry",
    qualification: "Ph.D (Biochemistry), BAU, M.Sc",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop",
    phone: "+880 1722-556677",
    email: "shafiq.sci@kewatlhalihs.edu.bd",
    joiningDate: "2016-09-01",
  },
  {
    id: "tch-06",
    name_bn: "তানভীর আহমেদ তানিম",
    name_en: "Tanvir Ahmed Tanim",
    designation_bn: "সহকারী শিক্ষক (আইসিটি)",
    designation_en: "Assistant Teacher (ICT)",
    subject_bn: "তথ্য ও যোগাযোগ প্রযুক্তি",
    subject_en: "Information & Communication Technology",
    qualification: "B.Sc in Computer Science & Engineering (SUST)",
    photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop",
    phone: "+880 1733-889900",
    email: "tanvir.ict@kewatlhalihs.edu.bd",
    joiningDate: "2018-02-15",
  },
  {
    id: "tch-07",
    name_bn: "ফারহানা ইয়াসমিন",
    name_en: "Farhana Yasmin",
    designation_bn: "সহকারী শিক্ষক (সামাজিক বিজ্ঞান)",
    designation_en: "Assistant Teacher (Social Science)",
    subject_bn: "বাংলাদেশ ও বিশ্বপরিচয়",
    subject_en: "Bangladesh & Global Studies",
    qualification: "M.S.S in Sociology (RU), B.Ed",
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop",
    phone: "+880 1744-112244",
    email: "farhana.soc@kewatlhalihs.edu.bd",
    joiningDate: "2019-06-20",
  },
  {
    id: "tch-08",
    name_bn: "মাওলানা আব্দুল করিম",
    name_en: "Mawlana Abdul Karim",
    designation_bn: "ধর্মীয় শিক্ষক",
    designation_en: "Religious Teacher",
    subject_bn: "ইসলাম ও নৈতিক শিক্ষা",
    subject_en: "Islamic & Moral Studies",
    qualification: "Kamil (Hadith), M.A (Islamic Studies)",
    photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop",
    phone: "+880 1755-334455",
    email: "abdulkarim@kewatlhalihs.edu.bd",
    joiningDate: "2011-03-01",
  }
];

export const MOCK_COMMITTEE: CommitteeMember[] = [
  {
    id: "com-01",
    name_bn: "মোঃ নুরুল ইসলাম খান",
    name_en: "Md. Nurul Islam Khan",
    role_bn: "সভাপতি, ম্যানেজিং কমিটি",
    role_en: "President, Managing Committee",
    photoUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300&auto=format&fit=crop",
    occupation: "সমাজসেবক ও বিশিষ্ট শিক্ষানুরাগী",
  },
  {
    id: "com-02",
    name_bn: "এ. কে. এম. রফিকুল ইসলাম",
    name_en: "A. K. M. Rafiqul Islam",
    role_bn: "সদস্য সচিব (পদাধিকারবলে)",
    role_en: "Member Secretary (Ex-Officio)",
    photoUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=300&auto=format&fit=crop",
    occupation: "প্রধান শিক্ষক",
  },
  {
    id: "com-03",
    name_bn: "অ্যাডভোকেট এম. এ. লতিফ",
    name_en: "Advocate M. A. Latif",
    role_bn: "বিদ্যোৎসাহী সদস্য",
    role_en: "Education Enthusiast Member",
    photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop",
    occupation: "আইনজীবী, জেলা জজ কোর্ট, ময়মনসিংহ",
  },
  {
    id: "com-04",
    name_bn: "মোছাঃ রহিমা বেগম",
    name_en: "Mst. Rahima Begum",
    role_bn: "অভিভাবক প্রতিনিধি (মহিলা)",
    role_en: "Guardian Representative (Female)",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop",
    occupation: "গৃহিণী ও সমাজকর্মী",
  },
  {
    id: "com-05",
    name_bn: "মোঃ আসাদুজ্জামান",
    name_en: "Md. Asaduzzaman",
    role_bn: "অভিভাবক প্রতিনিধি",
    role_en: "Guardian Representative",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop",
    occupation: "ব্যবসায়ী",
  },
  {
    id: "com-06",
    name_bn: "মোহাম্মদ গোলাম মোস্তফা",
    name_en: "Mohammad Golam Mostafa",
    role_bn: "শিক্ষক প্রতিনিধি",
    role_en: "Teacher Representative",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop",
    occupation: "সিনিয়র শিক্ষক, গণিত",
  }
];

export const MOCK_STAFF: Staff[] = [
  {
    id: "stf-01",
    name_bn: "মোঃ মজিবুর রহমান",
    name_en: "Md. Mojibur Rahman",
    designation_bn: "প্রধান সহকারী ও হিসাবরক্ষক",
    designation_en: "Head Assistant & Accountant",
    photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop",
    phone: "+880 1711-223300",
  },
  {
    id: "stf-02",
    name_bn: "আকলিমা খাতুন",
    name_en: "Aklima Khatun",
    designation_bn: "গ্রন্থাগারিক",
    designation_en: "Librarian",
    photoUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop",
    phone: "+880 1712-445511",
  },
  {
    id: "stf-03",
    name_bn: "সজল চন্দ্র দাস",
    name_en: "Sajal Chandra Das",
    designation_bn: "ল্যাব সহকারী (বিজ্ঞান)",
    designation_en: "Science Lab Assistant",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop",
    phone: "+880 1713-667722",
  },
  {
    id: "stf-04",
    name_bn: "মোঃ শামীম মিয়া",
    name_en: "Md. Shamim Mia",
    designation_bn: "কম্পিউটার অপারেটর",
    designation_en: "Computer Operator",
    photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop",
    phone: "+880 1714-889933",
  }
];

export const MOCK_BOARD_RESULTS: BoardResult[] = [
  { year: 2025, exam: "SSC", appeared: 242, passed: 239, gpa5: 78, passRate: 98.76 },
  { year: 2024, exam: "SSC", appeared: 230, passed: 226, gpa5: 72, passRate: 98.26 },
  { year: 2023, exam: "SSC", appeared: 215, passed: 211, gpa5: 65, passRate: 98.13 },
  { year: 2022, exam: "SSC", appeared: 204, passed: 198, gpa5: 58, passRate: 97.05 },
  { year: 2021, exam: "SSC", appeared: 195, passed: 195, gpa5: 64, passRate: 100.00 },
  { year: 2020, exam: "SSC", appeared: 188, passed: 182, gpa5: 49, passRate: 96.80 },
];

export const MOCK_MARKSHEETS: Record<string, Marksheet> = {
  "10-101": {
    roll: "101",
    studentId: "KHS-2026-10101",
    studentName_bn: "সাদিয়া আফরোজ তুলি",
    studentName_en: "Sadia Afroz Tuli",
    fatherName_bn: "মোঃ রফিকুল হাসান",
    fatherName_en: "Md. Rafiqul Hasan",
    motherName_bn: "নাজনীন সুলতানা",
    motherName_en: "Nazneen Sultana",
    class: "10",
    section: "A",
    session: "2026",
    examName_bn: "বার্ষিক পরীক্ষা ২০২৬",
    examName_en: "Annual Examination 2026",
    year: 2026,
    gpa: 5.00,
    grade: "A+",
    subjects: [
      { code: "101", name_bn: "বাংলা ১ম পত্র", name_en: "Bangla 1st", mcq: 28, cq: 62, practical: 0, total: 90, highest: 92, gradePoint: 5.0, letterGrade: "A+" },
      { code: "102", name_bn: "বাংলা ২য় পত্র", name_en: "Bangla 2nd", mcq: 27, cq: 60, practical: 0, total: 87, highest: 90, gradePoint: 5.0, letterGrade: "A+" },
      { code: "107", name_bn: "ইংরেজি ১ম পত্র", name_en: "English 1st", mcq: 0, cq: 85, practical: 0, total: 85, highest: 88, gradePoint: 5.0, letterGrade: "A+" },
      { code: "108", name_bn: "ইংরেজি ২য় পত্র", name_en: "English 2nd", mcq: 0, cq: 88, practical: 0, total: 88, highest: 91, gradePoint: 5.0, letterGrade: "A+" },
      { code: "109", name_bn: "গণিত", name_en: "Mathematics", mcq: 29, cq: 68, practical: 0, total: 97, highest: 99, gradePoint: 5.0, letterGrade: "A+" },
      { code: "136", name_bn: "পদার্থবিজ্ঞান", name_en: "Physics", mcq: 23, cq: 45, practical: 24, total: 92, highest: 95, gradePoint: 5.0, letterGrade: "A+" },
      { code: "137", name_bn: "রসায়ন", name_en: "Chemistry", mcq: 24, cq: 43, practical: 25, total: 92, highest: 94, gradePoint: 5.0, letterGrade: "A+" },
      { code: "138", name_bn: "জীববিজ্ঞান", name_en: "Biology", mcq: 22, cq: 44, practical: 24, total: 90, highest: 93, gradePoint: 5.0, letterGrade: "A+" },
      { code: "126", name_bn: "উচ্চতর গণিত", name_en: "Higher Math", mcq: 25, cq: 46, practical: 24, total: 95, highest: 98, gradePoint: 5.0, letterGrade: "A+" },
      { code: "154", name_bn: "তথ্য ও যোগাযোগ প্রযুক্তি", name_en: "ICT", mcq: 23, cq: 0, practical: 24, total: 47, highest: 49, gradePoint: 5.0, letterGrade: "A+" },
    ]
  },
  "9-102": {
    roll: "102",
    studentId: "KHS-2026-09102",
    studentName_bn: "তাহমিদ হাসান তামিম",
    studentName_en: "Tahmid Hasan Tamim",
    fatherName_bn: "আব্দুল মজিদ",
    fatherName_en: "Abdul Mazid",
    motherName_bn: "পারভীন আক্তার",
    motherName_en: "Parveen Akhter",
    class: "9",
    section: "A",
    session: "2026",
    examName_bn: "অর্ধ-বার্ষিক পরীক্ষা ২০২৬",
    examName_en: "Half-Yearly Examination 2026",
    year: 2026,
    gpa: 4.88,
    grade: "A",
    subjects: [
      { code: "101", name_bn: "বাংলা ১ম পত্র", name_en: "Bangla 1st", mcq: 25, cq: 55, practical: 0, total: 80, highest: 90, gradePoint: 5.0, letterGrade: "A+" },
      { code: "102", name_bn: "বাংলা ২য় পত্র", name_en: "Bangla 2nd", mcq: 24, cq: 54, practical: 0, total: 78, highest: 88, gradePoint: 4.0, letterGrade: "A" },
      { code: "107", name_bn: "ইংরেজি ১ম পত্র", name_en: "English 1st", mcq: 0, cq: 75, practical: 0, total: 75, highest: 85, gradePoint: 4.0, letterGrade: "A" },
      { code: "108", name_bn: "ইংরেজি ২য় পত্র", name_en: "English 2nd", mcq: 0, cq: 82, practical: 0, total: 82, highest: 90, gradePoint: 5.0, letterGrade: "A+" },
      { code: "109", name_bn: "গণিত", name_en: "Mathematics", mcq: 28, cq: 65, practical: 0, total: 93, highest: 98, gradePoint: 5.0, letterGrade: "A+" },
      { code: "136", name_bn: "পদার্থবিজ্ঞান", name_en: "Physics", mcq: 21, cq: 42, practical: 23, total: 86, highest: 92, gradePoint: 5.0, letterGrade: "A+" },
      { code: "137", name_bn: "রসায়ন", name_en: "Chemistry", mcq: 22, cq: 40, practical: 24, total: 86, highest: 93, gradePoint: 5.0, letterGrade: "A+" },
    ]
  },
  "8-103": {
    roll: "103",
    studentId: "KHS-2026-08103",
    studentName_bn: "নুসরাত জাহান মীম",
    studentName_en: "Nusrat Jahan Meem",
    fatherName_bn: "কামরুল ইসলাম",
    fatherName_en: "Kamrul Islam",
    motherName_bn: "ফারজানা শারমিন",
    motherName_en: "Farzana Sharmin",
    class: "8",
    section: "B",
    session: "2026",
    examName_bn: "বার্ষিক পরীক্ষা ২০২৬",
    examName_en: "Annual Examination 2026",
    year: 2026,
    gpa: 5.00,
    grade: "A+",
    subjects: [
      { code: "101", name_bn: "বাংলা", name_en: "Bangla", mcq: 28, cq: 63, practical: 0, total: 91, highest: 93, gradePoint: 5.0, letterGrade: "A+" },
      { code: "107", name_bn: "ইংরেজি", name_en: "English", mcq: 0, cq: 87, practical: 0, total: 87, highest: 89, gradePoint: 5.0, letterGrade: "A+" },
      { code: "109", name_bn: "গণিত", name_en: "Mathematics", mcq: 29, cq: 67, practical: 0, total: 96, highest: 98, gradePoint: 5.0, letterGrade: "A+" },
      { code: "127", name_bn: "বিজ্ঞান", name_en: "General Science", mcq: 27, cq: 61, practical: 0, total: 88, highest: 92, gradePoint: 5.0, letterGrade: "A+" },
      { code: "145", name_bn: "বাংলাদেশ ও বিশ্বপরিচয়", name_en: "BGS", mcq: 28, cq: 62, practical: 0, total: 90, highest: 91, gradePoint: 5.0, letterGrade: "A+" },
      { code: "111", name_bn: "ইসলাম ও নৈতিক শিক্ষা", name_en: "Islam Studies", mcq: 29, cq: 64, practical: 0, total: 93, highest: 95, gradePoint: 5.0, letterGrade: "A+" },
      { code: "154", name_bn: "তথ্য ও যোগাযোগ প্রযুক্তি", name_en: "ICT", mcq: 24, cq: 0, practical: 24, total: 48, highest: 49, gradePoint: 5.0, letterGrade: "A+" },
    ]
  }
};

export const MOCK_ROUTINES: RoutineItem[] = [
  { id: "r-01", class: "10", section: "A", day: "রবিবার", period: 1, time: "১০:০০ - ১০:৪৫", subject_bn: "পদার্থবিজ্ঞান", subject_en: "Physics", teacher_bn: "এ. কে. এম. রফিকুল ইসলাম", teacher_en: "A. K. M. Rafiqul Islam", room: "কক্ষ ২০৩" },
  { id: "r-02", class: "10", section: "A", day: "রবিবার", period: 2, time: "১০:৪৫ - ১১:৩০", subject_bn: "উচ্চতর গণিত", subject_en: "Higher Math", teacher_bn: "মোহাম্মদ গোলাম মোস্তফা", teacher_en: "Mohammad Golam Mostafa", room: "কক্ষ ২০৩" },
  { id: "r-03", class: "10", section: "A", day: "রবিবার", period: 3, time: "১১:৩০ - ১২:১৫", subject_bn: "ইংরেজি", subject_en: "English", teacher_bn: "নাসরীন জাহান", teacher_en: "Nasreen Jahan", room: "কক্ষ ২০৩" },
  { id: "r-04", class: "10", section: "A", day: "রবিবার", period: 4, time: "১২:১৫ - ০১:০০", subject_bn: "রসায়ন", subject_en: "Chemistry", teacher_bn: "ড. শফিকুল আলম", teacher_en: "Dr. Shafiqul Alam", room: "ল্যাব ০১" },
  { id: "r-05", class: "9", section: "A", day: "সোমবার", period: 1, time: "১০:০০ - ১০:৪৫", subject_bn: "বাংলা", subject_en: "Bangla", teacher_bn: "শামসুন্নাহার বেগম", teacher_en: "Shamsunnahar Begum", room: "কক্ষ ১০৫" },
  { id: "r-06", class: "9", section: "A", day: "সোমবার", period: 2, time: "১০:৪৫ - ১১:৩০", subject_bn: "গণিত", subject_en: "Mathematics", teacher_bn: "মোহাম্মদ গোলাম মোস্তফা", teacher_en: "Mohammad Golam Mostafa", room: "কক্ষ ১০৫" },
  { id: "r-07", class: "8", section: "B", day: "মঙ্গলবার", period: 1, time: "১০:০০ - ১০:৪৫", subject_bn: "বিজ্ঞান", subject_en: "Science", teacher_bn: "ড. শফিকুল আলম", teacher_en: "Dr. Shafiqul Alam", room: "কক্ষ ১০১" },
  { id: "r-08", class: "7", section: "A", day: "বুধবার", period: 1, time: "১০:০০ - ১০:৪৫", subject_bn: "আইসিটি", subject_en: "ICT", teacher_bn: "তানভীর আহমেদ তানিম", teacher_en: "Tanvir Ahmed Tanim", room: "কম্পিউটার ল্যাব" },
];

export const MOCK_FACILITIES: Facility[] = [
  {
    id: "fac-01",
    title_bn: "শেখ রাসেল ডিজিটাল কম্পিউটার ল্যাব",
    title_en: "Sheikh Russel Digital Computer Lab",
    description_bn: "৪০টি আধুনিক ব্র্যান্ড পিসি, সার্বক্ষণিক উচ্চগতির ফাইবার-অপটিক ইন্টারনেট, মাল্টিমিডিয়া প্রজেক্টর ও শীতাতপ নিয়ন্ত্রিত ল্যাবরেটরি। শিক্ষার্থীদের কোডিং ও ডিজিটাল লিটারেসি প্রশিক্ষণের বিশেষ ব্যবস্থা।",
    description_en: "Equipped with 40 modern desktop PCs, high-speed fiber internet, multimedia projector, and AC environment fostering coding and digital skill development.",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop",
    features: ["৪০টি আধুনিক কম্পিউটার", "উচ্চগতির ইন্টারনেট", "মাল্টিমিডিয়া প্রজেক্টর", "সার্বক্ষণিক বিদ্যুৎ ব্যাকআপ"]
  },
  {
    id: "fac-02",
    title_bn: "আধুনিক বিজ্ঞান গবেষণাগার (ল্যাব কমপ্লেক্স)",
    title_en: "Advanced Science Laboratories",
    description_bn: "পদার্থবিজ্ঞান, রসায়ন ও জীববিজ্ঞানের জন্য তিনটি পৃথক স্বয়ংসম্পূর্ণ গবেষণাগার। অত্যাধুনিক অণুবীক্ষণ যন্ত্র, বিকারক ও প্র্যাক্টিক্যাল যন্ত্রপাতিতে সমৃদ্ধ।",
    description_en: "Three dedicated, fully equipped laboratories for Physics, Chemistry, and Biology providing hands-on practical experiments.",
    imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=600&auto=format&fit=crop",
    features: ["পৃথক ৩টি বিষয়ভিত্তিক ল্যাব", "আধুনিক মাইক্রোস্কোপ", "নিরাপদ অগ্নিনির্বাপক ব্যবস্থা", "দক্ষ ল্যাব প্রদর্শক"]
  },
  {
    id: "fac-03",
    title_bn: "বঙ্গবন্ধু ও মুক্তিযুদ্ধ কর্নার সমৃদ্ধ কেন্দ্রীয় লাইব্রেরি",
    title_en: "Central Library & Muktijoddha Corner",
    description_bn: "৮,০০০ এর অধিক পাঠ্য ও রেফারেন্স বই, সাহিত্য, বিজ্ঞান কল্পকাহিনী ও বিশ্বকোষ সমৃদ্ধ মনোরম পাঠাগার। প্রতিদিনের জাতীয় পত্রিকা ও ম্যাগাজিন পড়ার সুযোগ।",
    description_en: "Over 8,000 academic, reference, fiction, and encyclopedia books with a quiet reading hall and daily national dailies.",
    imageUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=600&auto=format&fit=crop",
    features: ["৮,০০০+ মূল্যবান বই", "ডিজিটাল ক্যাটালগ", "মুক্তিযুদ্ধ কর্নার", "নিরিবিলি পাঠকক্ষ"]
  },
  {
    id: "fac-04",
    title_bn: "সুপরিসর সবুজ খেলার মাঠ ও স্পোর্টস কমপ্লেক্স",
    title_en: "Vast Sports Playground & Athletics Ground",
    description_bn: "বিদ্যালয়ের মূল ভবনের সামনে সুবিশাল ঘেরা সবুজ মাঠ। ফুটবল, ক্রিকেট, হ্যান্ডবল, ভলিবল ও বার্ষিক অ্যাথলেটিক্স প্রতিযোগিতা নিয়মিত অনুষ্ঠিত হয়।",
    description_en: "A sprawling natural green field for football, cricket, volleyball, and annual track & field athletics meets.",
    imageUrl: "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?q=80&w=600&auto=format&fit=crop",
    features: ["আন্তর্জাতিক মাপের ফুটবল মাঠ", "ক্রিকেট পিচ", "ভলিবল কোর্ট", "অ্যাথলেটিক্স ট্র্যাক"]
  },
  {
    id: "fac-05",
    title_bn: "স্মার্ট মাল্টিমিডিয়া শ্রেণিকক্ষ",
    title_en: "Smart Multimedia Classrooms",
    description_bn: "প্রতিটি শ্রেণিকক্ষে ইন্টারঅ্যাক্টিভ স্মার্ট বোর্ড, ডিজিটাল প্রজেক্টর ও অডিও সাউন্ড সিস্টেম স্থাপন করা হয়েছে যাতে পাঠদান আনন্দদায়ক ও বোধগম্য হয়।",
    description_en: "Interactive smart boards, digital sound systems, and visual projectors transforming traditional lectures into engaging learning.",
    imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=600&auto=format&fit=crop",
    features: ["স্মার্ট ইন্টারঅ্যাক্টিভ ডিসপ্লে", "সাউন্ড সিস্টেম", "আরামদায়ক আসনবিন্যাস", "পর্যাপ্ত আলো-বাতাস"]
  },
  {
    id: "fac-06",
    title_bn: "স্বাস্থ্যসম্মত পরিচ্ছন্ন ক্যান্টিন",
    title_en: "Hygienic School Canteen",
    description_bn: "শিক্ষার্থী ও শিক্ষকবৃন্দের জন্য স্বাস্থ্যকর, পুষ্টিকর ও টাটকা খাবার সুলভ মূল্যে পরিবেশনকারী আধুনিক পরিচ্ছন্ন ক্যান্টিন।",
    description_en: "Clean and hygienic cafeteria serving fresh and nutritional snacks and lunches at student-friendly prices.",
    imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=600&auto=format&fit=crop",
    features: ["বিশুদ্ধ ফিল্টার পানি", "পুষ্টিকর তাজা খাবার", "ক্লিন কিচেন", "নিয়মিত স্বাস্থ্য পরীক্ষা"]
  }
];

export const MOCK_GALLERY: GalleryItem[] = [
  { id: "g-01", title_bn: "বার্ষিক ক্রীড়া প্রতিযোগিতা ও পুরস্কার বিতরণী অনুষ্ঠান", title_en: "Annual Athletics Meet & Prize Distribution", category: "sports", imageUrl: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=600&auto=format&fit=crop", date: "2026-02-15" },
  { id: "g-02", title_bn: "জাতীয় বিজ্ঞান মেলায় আমাদের শিক্ষার্থীদের প্রথম স্থান অর্জন", title_en: "First Prize at National Science Fair", category: "celebration", imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=600&auto=format&fit=crop", date: "2026-03-24" },
  { id: "g-03", title_bn: "মহান শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস উদযাপন", title_en: "International Mother Language Day Celebration", category: "culture", imageUrl: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=600&auto=format&fit=crop", date: "2026-02-21" },
  { id: "g-04", title_bn: "বিদ্যালয় ক্যাম্পাসের দৃষ্টিনন্দন সবুজ প্রাঙ্গণ", title_en: "Scenic Green Campus of Kewatlhali High School", category: "campus", imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=600&auto=format&fit=crop", date: "2026-01-10" },
  { id: "g-05", title_bn: "আন্তঃস্কুল ফুটবল টুর্নামেন্টের ফাইনাল ম্যাচ", title_en: "Interschool Football Championship Final", category: "sports", imageUrl: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=600&auto=format&fit=crop", date: "2026-09-12" },
  { id: "g-06", title_bn: "বার্ষিক সাংস্কৃতিক সন্ধ্যা ও নাটক মঞ্চায়ন", title_en: "Annual Cultural Evening & Drama", category: "culture", imageUrl: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=600&auto=format&fit=crop", date: "2026-04-18" },
];

export const MOCK_VIDEOS: VideoItem[] = [
  { id: "v-01", title_bn: "কেওয়াটখালী উচ্চ বিদ্যালয়ের প্রামাণ্যচিত্র ও ক্যাম্পাসের মনোরম দৃশ্য", title_en: "Kewatlhali High School Campus Documentary", youtubeId: "ScMzIvxBSi4", duration: "05:42" },
  { id: "v-02", title_bn: "জাতীয় দিবস উদযাপনে শিক্ষার্থীদের জমকালো ডিসপ্লে ও কুচকাওয়াজ", title_en: "Students Grand Parade on National Victory Day", youtubeId: "dQw4w9WgXcQ", duration: "08:15" },
  { id: "v-03", title_bn: "বিজ্ঞান মেলায় শিক্ষার্থীদের উদ্ভাবিত রোবট ও স্মার্ট ভিলেজ প্রজেক্ট", title_en: "Robotics & Smart Village Innovation Project", youtubeId: "EngW7tLk6R8", duration: "04:30" },
];

export const MOCK_CALENDAR = [
  { date: "2026-01-01", title_bn: "বই উৎসব ও নতুন শিক্ষাবর্ষ শুরু", title_en: "Book Festival & Academic Year Kickoff", type: "academic" },
  { date: "2026-02-21", title_bn: "আন্তর্জাতিক মাতৃভাষা দিবস (ছুটি)", title_en: "International Mother Language Day (Holiday)", type: "holiday" },
  { date: "2026-03-17", title_bn: "জাতির পিতা বঙ্গবন্ধু শেখ মুজিবুর রহমানের জন্মবার্ষিকী", title_en: "Bangabandhu's Birthday & Children's Day", type: "event" },
  { date: "2026-03-26", title_bn: "মহান স্বাধীনতা ও জাতীয় দিবস (ছুটি)", title_en: "Independence Day (Holiday)", type: "holiday" },
  { date: "2026-04-14", title_bn: "পহেলা বৈশাখ / বাংলা নববর্ষ (ছুটি)", title_en: "Pohela Boishakh (Holiday)", type: "holiday" },
  { date: "2026-05-15", title_bn: "অর্ধ-বার্ষিক পরীক্ষা শুরু", title_en: "Half-Yearly Examination Commences", type: "exam" },
  { date: "2026-06-10", title_bn: "অর্ধ-বার্ষিক পরীক্ষার ফলাফল প্রকাশ", title_en: "Half-Yearly Exam Result Publication", type: "academic" },
  { date: "2026-11-20", title_bn: "নতুন শিক্ষাবর্ষের ভর্তি কার্যক্রম শুরু", title_en: "New Session Admission Starts", type: "admission" },
  { date: "2026-12-01", title_bn: "বার্ষিক পরীক্ষা ২০২৬ শুরু", title_en: "Annual Examination 2026 Starts", type: "exam" },
  { date: "2026-12-16", title_bn: "মহান বিজয় দিবস", title_en: "Great Victory Day", type: "event" },
  { date: "2026-12-28", title_bn: "বার্ষিক পরীক্ষার ফলাফল প্রকাশ", title_en: "Annual Exam Results Publication", type: "academic" },
];

export interface AdmissionApplication {
  id: string;
  applicantName_bn: string;
  applicantName_en: string;
  fatherName_en: string;
  motherName_en: string;
  phone: string;
  appliedClass: string;
  gender: string;
  dob: string;
  previousSchool: string;
  submissionDate: string;
  status: "Pending" | "Shortlisted" | "Approved" | "Enrolled";
  testRoll?: string;
  photoUrl?: string;
}

export const INITIAL_ADMISSION_APPLICATIONS: AdmissionApplication[] = [
  {
    id: "KHS-ADM-2026-001",
    applicantName_bn: "আরিফ মাহমুদ",
    applicantName_en: "Arif Mahmud",
    fatherName_en: "Mahmudul Haque",
    motherName_en: "Salma Begum",
    phone: "01711223344",
    appliedClass: "6",
    gender: "Male",
    dob: "2014-05-12",
    previousSchool: "Kewatlhali Govt. Primary School",
    submissionDate: "2026-11-21",
    status: "Shortlisted",
    testRoll: "6001",
    photoUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: "KHS-ADM-2026-002",
    applicantName_bn: "সুমাইয়া জান্নাত",
    applicantName_en: "Sumaiya Jannat",
    fatherName_en: "Jannatul Ferdous",
    motherName_en: "Rehana Parvin",
    phone: "01722334455",
    appliedClass: "6",
    gender: "Female",
    dob: "2014-08-20",
    previousSchool: "Mymensingh Zilla Model Primary School",
    submissionDate: "2026-11-22",
    status: "Approved",
    testRoll: "6002",
    photoUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: "KHS-ADM-2026-003",
    applicantName_bn: "রাফি আল হাসান",
    applicantName_en: "Rafi Al Hasan",
    fatherName_en: "Hasan Ali",
    motherName_en: "Rokeya Sultana",
    phone: "01733445566",
    appliedClass: "9",
    gender: "Male",
    dob: "2011-03-15",
    previousSchool: "Shambhuganj High School",
    submissionDate: "2026-11-23",
    status: "Pending",
    testRoll: "9001",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
  }
];
