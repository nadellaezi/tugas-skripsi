"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sparkles } from "lucide-react";
import { AppShell } from "@/components/ui/AppShell";

export default function SplashPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/onboarding");
    }, 2800);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <AppShell>
      <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-400/20 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-800/20 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="absolute top-1/3 left-1/4 w-32 h-32 bg-white/5 rounded-full" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center gap-6 px-8">
          {/* Logo */}
          <div className="relative">
            <div className="w-28 h-28 bg-white rounded-3xl shadow-2xl flex items-center justify-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-400 rounded-2xl flex items-center justify-center shadow-inner">
                <Sparkles size={36} className="text-white" fill="white" />
              </div>
            </div>
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full border-2 border-white animate-pulse" />
          </div>

          {/* App name */}
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white tracking-tight">
              FinMate <span className="text-blue-200">AI</span>
            </h1>
            <p className="text-blue-100 text-sm mt-2 font-medium tracking-wide">
              Kelola Keuangan • Capai Tujuan
            </p>
          </div>

          {/* Tagline */}
          <div className="bg-white/15 backdrop-blur rounded-2xl px-6 py-3 mt-4">
            <p className="text-white/90 text-xs text-center leading-relaxed">
              Sistem Informasi Keuangan Pribadi
              <br />
              Berbasis Generative AI
            </p>
          </div>
        </div>

        {/* Bottom loading */}
        <div className="absolute bottom-16 left-0 right-0 flex flex-col items-center gap-3">
          <div className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 bg-white/60 rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
          <p className="text-blue-100/70 text-xs">Memuat aplikasi...</p>
        </div>
      </div>
    </AppShell>
  );
}
