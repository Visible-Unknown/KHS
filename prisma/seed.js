const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database on Neon PostgreSQL...");

  // 1. Create or upsert Admin User
  const adminUser = await prisma.user.upsert({
    where: { email: "admin@khs.edu.bd" },
    update: {},
    create: {
      email: "admin@khs.edu.bd",
      username: "admin_khs",
      passwordHash: "pbkdf2_sha256$260000$admin_hash_khs_2026", // Simulated secure hash
      name: "School Administrator",
      role: "SUPER_ADMIN",
    },
  });
  console.log("Admin user seeded:", adminUser.email);

  // 2. Seed Notices
  const noticesData = [
    {
      title_bn: "শিক্ষাবর্ষ ২০২৬ এর ৬ষ্ঠ থেকে ৯ম শ্রেণিতে ভর্তি পরীক্ষার ফলাফল প্রকাশ ও চূড়ান্ত ভর্তি বিজ্ঞপ্তি",
      title_en: "Publication of Admission Test Results & Final Admission Notice for Classes 6-9 (Session 2026)",
      content_bn: "এতদ্বারা সংশ্লিষ্ট সকলের অবগতির জন্য জানানো যাচ্ছে যে, কেওয়াটখালী উচ্চ বিদ্যালয়ের ২০২৬ শিক্ষাবর্ষের ৬ষ্ঠ থেকে ৯ম শ্রেণির ভর্তি পরীক্ষার মেধা তালিকা ও অপেক্ষমাণ তালিকা অত্র বিজ্ঞপ্তির সাথে প্রকাশ করা হলো।",
      content_en: "It is hereby notified that the merit list and waiting list for admission into classes 6-9 for the 2026 academic year have been published.",
      category: "admission",
      isUrgent: true,
      published: true,
    },
    {
      title_bn: "বার্ষিক পরীক্ষা ২০২৬ এর সংশোধিত সময়সূচী ও আসন বিন্যাস সংক্রান্ত নোটিশ",
      title_en: "Notice Regarding Revised Schedule & Seat Plan for Annual Examination 2026",
      content_bn: "কেওয়াটখালী উচ্চ বিদ্যালয়ের সকল শিক্ষার্থী ও অভিভাবকদের অবগতির জন্য জানানো যাচ্ছে যে, আগামী ১ ডিসেম্বর ২০২৬ থেকে অনুষ্ঠিতব্য বার্ষিক পরীক্ষার সংশোধিত রুটিন কার্যকর হবে।",
      content_en: "All students and guardians are informed that the revised routine for the Annual Examination 2026 will be effective from December 1, 2026.",
      category: "academic",
      isUrgent: true,
      published: true,
    },
    {
      title_bn: "শীতকালীন অবকাশ ও বিজয় দিবস উপলক্ষে বিদ্যালয় বন্ধের নোটিশ",
      title_en: "Winter Vacation & Victory Day School Holiday Notice",
      content_bn: "আগামী ১৫ ডিসেম্বর থেকে ২৫ ডিসেম্বর ২০২৬ পর্যন্ত শীতকালীন অবকাশ এবং ১৬ ডিসেম্বর মহান বিজয় দিবস উপলক্ষে বিদ্যালয়ের সকল একাডেমিক কার্যক্রম বন্ধ থাকবে।",
      content_en: "All academic activities of the school will remain closed from Dec 15 to Dec 25, 2026 on account of Winter Vacation and Victory Day.",
      category: "general",
      isUrgent: false,
      published: true,
    },
    {
      title_bn: "বিজ্ঞান মেলা ও ক্যালিগ্রাফি প্রতিযোগিতা ২০২৬ এ অংশগ্রহণের জন্য আহ্বান",
      title_en: "Call for Participation in Science Fair & Calligraphy Competition 2026",
      content_bn: "বিদ্যালয়ের বিজ্ঞান ক্লাব ও সাহিত্য পরিষদের উদ্যোগে আগামী ২৮ নভেম্বর ২০২৬ বিদ্যালয় প্রাঙ্গণে বার্ষিক বিজ্ঞান মেলা অনুষ্ঠিত হবে।",
      content_en: "The Annual Science Fair will be held on November 28, 2026 organized by the School Science Club and Literary Forum.",
      category: "academic",
      isUrgent: false,
      published: true,
    },
  ];

  for (const n of noticesData) {
    await prisma.notice.create({ data: n });
  }
  console.log("Seeded 4 notices.");

  // 3. Seed Teachers
  const teachersData = [
    {
      name_bn: "মোঃ রফিকুল ইসলাম",
      name_en: "Md. Rafiqul Islam",
      designation_bn: "প্রধান শিক্ষক",
      designation_en: "Headmaster",
      subject_bn: "গণিত",
      subject_en: "Mathematics",
      qualification_bn: "এম.এস.সি (১ম শ্রেণি), বি.এড",
      qualification_en: "M.Sc (1st Class), B.Ed",
      email: "headmaster@khs.edu.bd",
      phone: "01712-345678",
      order: 1,
      isHeadmaster: true,
    },
    {
      name_bn: "নাসরীন জাহান",
      name_en: "Nasreen Jahan",
      designation_bn: "সহকারী প্রধান শিক্ষক",
      designation_en: "Assistant Headmaster",
      subject_bn: "ইংরেজি",
      subject_en: "English",
      qualification_bn: "এম.এ (ইংরেজি), বি.এড",
      qualification_en: "M.A (English), B.Ed",
      email: "nasreen@khs.edu.bd",
      phone: "01713-987654",
      order: 2,
    },
    {
      name_bn: "মোহাম্মদ তারেক রহমান",
      name_en: "Mohammad Tareq Rahman",
      designation_bn: "সিনিয়র শিক্ষক",
      designation_en: "Senior Teacher",
      subject_bn: "পদার্থবিজ্ঞান",
      subject_en: "Physics",
      qualification_bn: "এম.এস.সি (পদার্থবিজ্ঞান)",
      qualification_en: "M.Sc in Physics",
      email: "tareq@khs.edu.bd",
      phone: "01715-112233",
      order: 3,
    },
    {
      name_bn: "ফাতেমা খাতুন",
      name_en: "Fatema Khatun",
      designation_bn: "সিনিয়র শিক্ষক",
      designation_en: "Senior Teacher",
      subject_bn: "বাংলা সাহিত্য",
      subject_en: "Bangla Literature",
      qualification_bn: "এম.এ (বাংলা), ঢাকা বিশ্ববিদ্যালয়",
      qualification_en: "M.A (Bangla), University of Dhaka",
      email: "fatema@khs.edu.bd",
      phone: "01819-334455",
      order: 4,
    },
  ];

  for (const t of teachersData) {
    await prisma.teacher.create({ data: t });
  }
  console.log("Seeded 4 teachers.");

  // 4. Seed Facilities
  const facilitiesData = [
    {
      title_bn: "আধুনিক কম্পিউটার ল্যাব ও আইসিটি কক্ষ",
      title_en: "Modern Computer Lab & ICT Center",
      description_bn: "৪০+ উচ্চগতির আধুনিক কম্পিউটার, সার্বক্ষণিক ব্রডব্যান্ড ইন্টারনেট এবং মাল্টিমিডিয়া প্রজেক্টর সমৃদ্ধ সমৃদ্ধ ডিজিটাল ল্যাব।",
      description_en: "Fully equipped digital lab featuring 40+ high-speed modern computers, continuous fiber-optic broadband internet, and interactive projection systems.",
      imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
      features: ["৪০+ উচ্চগতির কম্পিউটার", "হাই-স্পিড ব্রডব্যান্ড ইন্টারনেট", "মাল্টিমিডিয়া প্রজেক্টর", "কোডিং ও রোবটিক্স ওয়ার্কশপ"],
      order: 1,
    },
    {
      title_bn: "সুসজ্জিত বিজ্ঞান গবেষণাগার (ল্যাবরেটরি)",
      title_en: "State-of-the-Art Science Laboratories",
      description_bn: "পদার্থবিজ্ঞান, রসায়ন ও জীববিজ্ঞান বিষয়ের জন্য পৃথক পৃথক ব্যবহারিক গবেষণাগার যেখানে রয়েছে প্রয়োজনীয় সকল আধুনিক যন্ত্রপাতি ও বিকারক।",
      description_en: "Dedicated individual experimental laboratories for Physics, Chemistry, and Biology equipped with advanced apparatus, glassware, and precision testing tools.",
      imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&auto=format&fit=crop",
      features: ["পৃথক পদার্থ, রসায়ন ও জীব ল্যাব", "নিরাপত্তা সরঞ্জাম ও ফায়ার এক্সটিংগুইশার", "ডিজিটাল মাইক্রোস্কোপ", "হাতেনাতে ব্যবহারিক ক্লাসের সুযোগ"],
      order: 2,
    },
  ];

  for (const f of facilitiesData) {
    await prisma.facility.create({ data: f });
  }
  console.log("Seeded 2 facilities.");

  console.log("All database tables seeded successfully on Neon PostgreSQL!");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
