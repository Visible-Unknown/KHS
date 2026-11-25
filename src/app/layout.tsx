import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { AuthProvider } from "@/context/AuthContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "কেওয়াটখালী উচ্চ বিদ্যালয়, ময়মনসিংহ | Kewatlhali High School",
  description:
    "কেওয়াটখালী উচ্চ বিদ্যালয়, ময়মনসিংহ (EIIN: 111834) - ঐতিহ্যবাহী বিদ্যাপীঠ, আধুনিক বিজ্ঞানাগার, দক্ষ শিক্ষক ও শতভাগ পাসের গৌরবময় ইতিহাস।",
  keywords: [
    "Kewatlhali High School",
    "কেওয়াটখালী উচ্চ বিদ্যালয়",
    "Mymensingh High School",
    "ময়মনসিংহ শিক্ষা বোর্ড",
    "EIIN 111834",
    "School Admission Mymensingh"
  ],
  authors: [{ name: "Kewatlhali High School IT Council" }],
  openGraph: {
    title: "Kewatlhali High School, Mymensingh (কেওয়াটখালী উচ্চ বিদ্যালয়)",
    description: "Official Website and Portal of Kewatlhali High School, Mymensingh. EIIN: 111834.",
    url: "https://kewatlhalihs.edu.bd",
    siteName: "Kewatlhali High School",
    locale: "bn_BD",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col justify-between selection:bg-emerald-800 selection:text-white">
        <LanguageProvider>
          <AuthProvider>
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
