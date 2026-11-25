# কেওয়াটখালী উচ্চ বিদ্যালয়, ময়মনসিংহ (Kewatlhali High School, Mymensingh)
### Official Website & Comprehensive Academic Portal

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://www.typescriptlang.org/)
[![EIIN](https://img.shields.io/badge/EIIN-111834-emerald)](https://kewatlhalihs.edu.bd)

A premium, modern, bilingual (Bangla & English) official web portal and Content Management System built according to the **Software Requirements Specification (SRS v1.0)** for **Kewatlhali High School, Mymensingh**.

Inspired by executive aesthetics (such as [PROJONMOLAB](https://www.projonmolab.me/)), this project avoids the common pitfalls of government-school websites (outdated visuals, cluttered layouts, image-only unsearchable notices, or non-functional placeholder links).

---

## 🌟 Key Features & Requirements Matrix

### 1. Public School Experience
- **Bilingual Interface**: Seamless 1-click toggle between **বাংলা (Bangla)** and **English** with URL and client-side translation across all pages.
- **Hero Slider**: Admin-manageable high-resolution slides with quick-action CTAs (Online Admission, Notice Board, Results Search).
- **Urgent Notification Ticker**: Breaking news banner pinned on top of the portal with marquee effect and direct notice linkage.
- **School At a Glance Statistics**: Real-time counter metrics (1,480+ Students, 38+ Faculty, 98.4% Pass Rate, 78 GPA-5s, 3.2-Acre Campus).
- **Executive Leadership Statements**: Messages from the President of the Managing Committee and the Headmaster with portrait photography.
- **Government Educational Directory**: Instant links to Ministry of Education, DSHE, Mymensingh Education Board, NCTB, Shikkhok Batayon, and Muktopaath.

### 2. Academic Administration & Results
- **Online Marksheet & Grade Sheet Generator**: Searchable by Class, Roll Number, and Exam (Annual, Half-Yearly, Model Test). Generates official marksheets with subject breakdown (MCQ, CQ, Practical, Total, Highest, GP, Letter Grade) conforming to the Bangladesh 5.0 GPA grading scale.
- **Printable Marksheets**: Official CSS `@media print` layout styled with school seal, memo, and headmaster signature line.
- **Historical Board Results Archive**: 2020-2025 SSC performance table with visual completion bars and pass rates.
- **Class & Examination Routines**: Classwise and shift-wise timetable search with room numbers and PDF download capability.
- **Syllabus & Academic Calendar**: NCTB curriculum syllabus downloads and yearly holiday calendars.

### 3. Online Admission Management
- **6-Step Interactive Admission Journey**: Visual roadmap from circular release to final enrolment and textbook distribution.
- **Online Admission Form**: Comprehensive form for student details, parents' info, previous school, NID, and photo upload simulation.
- **Instant Admit Card & Application ID**: Auto-generates unique application IDs (e.g., `KHS-ADM-2026-XXXX`) with confetti celebration and printable official admit cards with roll number and exam schedule.
- **Application Status Tracker**: Verify admission shortlisting and test roll using Application ID and phone number.

### 4. Role-Based Access Control (RBAC) & Portals
- **Single Integrated Login Page**: Fast-switch demo test buttons for effortless evaluation:
  - **Super Admin / Admin**: Full CMS dashboard for managing notices, reviewing admission applications (with Approve/Shortlist actions), viewing contact messages, and configuring school settings.
  - **Teacher Portal**: Class schedules, assigned subject overview, and real-time student mark entry tool with automatic GPA calculation.
  - **Student & Guardian Portal**: Personalized academic marksheet access, student profile, daily class routine, and targeted notices.

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js `v18.0.0` or higher (`v24.x` recommended)
- npm or pnpm

### 2. Installation
```bash
# Clone or navigate to the directory
cd d:/project/KHS

# Install dependencies
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```bash
npm run build
npm run start
```

---

## 🔐 Demo Credentials for Evaluation

On `/login`, click any of the 1-click test buttons or use:

| Role | Email / ID | Password | Portal URL |
| :--- | :--- | :--- | :--- |
| **Super Admin** | `admin@kewatlhalihs.edu.bd` | `admin123` | `/portal/admin` |
| **Teacher** | `headmaster@kewatlhalihs.edu.bd` | `teacher123` | `/portal/teacher` |
| **Student (Class 10)** | `sadia.student@kewatlhalihs.edu.bd` | `student123` | `/portal/student` |
| **Guardian** | `guardian.rafiq@gmail.com` | `guardian123` | `/portal/student` |

---

## 🛠️ Tech Stack & Production Architecture

| Technology | Purpose |
| :--- | :--- |
| **Next.js 15 (App Router)** | Hybrid SSG/ISR rendering, server components, and routing |
| **React 19** | Component architecture & client interactivity |
| **Tailwind CSS & Custom CSS** | Premium glassmorphism, responsive grid, and design tokens |
| **Lucide Icons** | High-definition SVG icons |
| **Canvas Confetti** | Celebration micro-interactions upon application submission |
| **Print CSS Engine** | Pixel-perfect physical and PDF printing for marksheets & admit cards |
| **PostgreSQL / Neon & Cloudinary** | Ready for connection strings via `.env.local` with zero-crash mock store fallback |

---

## 🏛️ Institution Details
- **School**: Kewatlhali High School, Mymensingh (কেওয়াটখালী উচ্চ বিদ্যালয়, ময়মনসিংহ)
- **EIIN**: 111834 | **School Code**: 4015 | **Center Code**: 305
- **Board**: Board of Intermediate and Secondary Education (BISE), Mymensingh
- **Location**: Kewatlhali, Mymensingh Sadar, Mymensingh - 2200, Bangladesh
