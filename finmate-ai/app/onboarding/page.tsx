"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight, Sparkles } from "lucide-react";
import { AppShell } from "@/components/ui/AppShell";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { cn } from "@/lib/utils";

const slides = [
  {
    id: 1,
    icon: "📒",
    bgIcon: "💵",
    title: "Catat Keuangan Lebih Mudah",
    description:
      "Pantau pemasukan dan pengeluaran harianmu dalam satu aplikasi yang sederhana dan mudah digunakan.",
    color: "from-blue-50 to-blue-100",
    iconBg: "bg-blue-600",
    accent: "#3B82F6",
  },
  {
    id: 2,
    icon: "📊",
    bgIcon: "📈",
    title: "Pahami Kondisi Keuangan",
    description:
      "Lihat ringkasan keuangan, kategori pengeluaran, dan sisa anggaran secara jelas dalam satu tampilan.",
    color: "from-indigo-50 to-blue-100",
    iconBg: "bg-indigo-600",
    accent: "#4F46E5",
  },
  {
    id: 3,
    icon: "🤖",
    bgIcon: "✨",
    title: "Dapatkan Insight AI",
    description:
      "Terima rekomendasi perencanaan keuangan yang sederhana dan mudah dipahami dari AI FinMate.",
    color: "from-blue-50 to-cyan-100",
    iconBg: "bg-blue-500",
    accent: "#0EA5E9",
  },
];

export default function OnboardingPage() {
  const [current, setCurrent] = useState(0);
  const router = useRouter();

  const slide = slides[current];
  const isLast = current === slides.length - 1;

  const handleNext = () => {
    if (isLast) {
      router.push("/login");
    } else {
      setCurrent((c) => c + 1);
    }
  };

  const handleSkip = () => {
    router.push("/login");
  };

  return (
    <AppShell>
      <div className="flex-1 flex flex-col">
        {/* Skip button */}
        <div className="flex justify-end px-6 pt-6">
          <button
            onClick={handleSkip}
            className="text-sm text-gray-400 hover:text-gray-600 transition-colors font-medium"
          >
            Lewati
          </button>
        </div>

        {/* Illustration area */}
        <div
          className={cn(
            "flex-1 flex flex-col items-center justify-center bg-gradient-to-b px-8 py-8 mx-5 mt-2 rounded-3xl",
            slide.color
          )}
        >
          <div className="relative">
            {/* Background circle */}
            <div className="w-48 h-48 bg-white/60 rounded-full flex items-center justify-center shadow-inner">
              <div className="w-36 h-36 bg-white rounded-full flex items-center justify-center shadow-md">
                <div
                  className={cn(
                    "w-24 h-24 rounded-3xl flex items-center justify-center text-5xl shadow-lg",
                    slide.iconBg
                  )}
                >
                  <span>{slide.icon}</span>
                </div>
              </div>
            </div>
            {/* Floating decoration */}
            <div className="absolute -top-2 -right-2 w-10 h-10 bg-white rounded-2xl flex items-center justify-center shadow-md text-xl">
              {slide.bgIcon}
            </div>
            <div className="absolute bottom-2 -left-4 w-8 h-8 bg-white rounded-xl flex items-center justify-center shadow-md">
              <Sparkles size={16} style={{ color: slide.accent }} />
            </div>
          </div>

          <div className="mt-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 leading-tight">
              {slide.title}
            </h2>
            <p className="text-gray-500 text-sm mt-3 leading-relaxed max-w-xs">
              {slide.description}
            </p>
          </div>
        </div>

        {/* Bottom section */}
        <div className="px-6 py-8 space-y-6">
          {/* Progress indicator */}
          <div className="flex items-center justify-center gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  idx === current
                    ? "w-8 bg-blue-600"
                    : "w-2 bg-gray-200"
                )}
              />
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            {current > 0 && (
              <button
                onClick={() => setCurrent((c) => c - 1)}
                className="flex-1 py-3 rounded-2xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
              >
                Kembali
              </button>
            )}
            <PrimaryButton
              onClick={handleNext}
              fullWidth={current === 0}
              className={cn("flex-1", current === 0 ? "" : "")}
            >
              {isLast ? (
                "Mulai Sekarang"
              ) : (
                <span className="flex items-center gap-1">
                  Lanjut <ChevronRight size={16} />
                </span>
              )}
            </PrimaryButton>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
