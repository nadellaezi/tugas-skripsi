"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ArrowLeftRight, PieChart, Sparkles, User } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", icon: Home, label: "Beranda" },
  { href: "/transactions", icon: ArrowLeftRight, label: "Transaksi" },
  { href: "/budget", icon: PieChart, label: "Anggaran" },
  { href: "/ai-insight", icon: Sparkles, label: "AI FinMate" },
  { href: "/profile", icon: User, label: "Profil" },
];

export function BottomNavigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-gray-100 shadow-lg z-50">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href || pathname.startsWith(href + "/");
          const isAI = label === "AI FinMate";
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all",
                isAI
                  ? isActive
                    ? "text-white bg-blue-600"
                    : "text-blue-600 bg-blue-50"
                  : isActive
                  ? "text-blue-600"
                  : "text-gray-400"
              )}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
              <span
                className={cn(
                  "text-[10px] font-medium",
                  isActive && !isAI ? "text-blue-600" : ""
                )}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
