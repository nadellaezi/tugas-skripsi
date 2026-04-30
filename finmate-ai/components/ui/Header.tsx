"use client";

import { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  backHref?: string;
  rightElement?: ReactNode;
  variant?: "default" | "transparent" | "blue";
  className?: string;
}

export function Header({
  title,
  subtitle,
  showBack = false,
  backHref,
  rightElement,
  variant = "default",
  className,
}: HeaderProps) {
  const router = useRouter();

  const handleBack = () => {
    if (backHref) {
      router.push(backHref);
    } else {
      router.back();
    }
  };

  return (
    <header
      className={cn(
        "flex items-center px-4 py-3 sticky top-0 z-40",
        variant === "blue"
          ? "bg-blue-600 text-white"
          : variant === "transparent"
          ? "bg-transparent"
          : "bg-white border-b border-gray-100",
        className
      )}
    >
      {showBack && (
        <button
          onClick={handleBack}
          className={cn(
            "p-2 -ml-2 rounded-xl mr-1 transition-colors",
            variant === "blue"
              ? "hover:bg-blue-500 text-white"
              : "hover:bg-gray-100 text-gray-700"
          )}
        >
          <ChevronLeft size={22} />
        </button>
      )}
      <div className="flex-1">
        <h1
          className={cn(
            "font-semibold text-base leading-tight",
            variant === "blue" ? "text-white" : "text-gray-900"
          )}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className={cn(
              "text-xs mt-0.5",
              variant === "blue" ? "text-blue-100" : "text-gray-500"
            )}
          >
            {subtitle}
          </p>
        )}
      </div>
      {rightElement && <div className="ml-2">{rightElement}</div>}
    </header>
  );
}
