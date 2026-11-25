"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type UserRole = "superadmin" | "admin" | "teacher" | "student" | "guardian" | null;

export interface User {
  id: string;
  name_bn: string;
  name_en: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  studentId?: string;
  roll?: string;
  class?: string;
  assignedSubject?: string;
}

interface AuthContextType {
  user: User | null;
  role: UserRole;
  login: (role: UserRole, customUser?: Partial<User>) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("khs_user");
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const login = (role: UserRole, customUser?: Partial<User>) => {
    if (!role) return;

    let defaultUser: User = {
      id: "u-01",
      name_bn: "অ্যাডমিন ইউজার",
      name_en: "System Administrator",
      email: "admin@kewatlhalihs.edu.bd",
      role: "admin",
      avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"
    };

    if (role === "teacher") {
      defaultUser = {
        id: "u-tch-01",
        name_bn: "এ. কে. এম. রফিকুল ইসলাম",
        name_en: "A. K. M. Rafiqul Islam",
        email: "headmaster@kewatlhalihs.edu.bd",
        role: "teacher",
        assignedSubject: "Physics & Math",
        avatarUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=200&auto=format&fit=crop"
      };
    } else if (role === "student") {
      defaultUser = {
        id: "u-stu-01",
        name_bn: "সাদিয়া আফরোজ তুলি",
        name_en: "Sadia Afroz Tuli",
        email: "sadia.student@kewatlhalihs.edu.bd",
        role: "student",
        studentId: "KHS-2026-10101",
        roll: "101",
        class: "10",
        avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop"
      };
    } else if (role === "guardian") {
      defaultUser = {
        id: "u-grd-01",
        name_bn: "মোঃ রফিকুল হাসান",
        name_en: "Md. Rafiqul Hasan",
        email: "guardian.rafiq@gmail.com",
        role: "guardian",
        studentId: "KHS-2026-10101",
        roll: "101",
        class: "10",
        avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
      };
    }

    const finalUser = { ...defaultUser, ...customUser, role };
    setUser(finalUser);
    localStorage.setItem("khs_user", JSON.stringify(finalUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("khs_user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user ? user.role : null,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
