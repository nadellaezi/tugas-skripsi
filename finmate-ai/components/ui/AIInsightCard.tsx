"use client";

import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface AIInsightCardProps {
  title: string;
  content: string;
  highlight?: string;
  icon?: string;
  variant?: "default" | "compact";
  className?: string;
}

export function AIInsightCard({
  title,
  content,
  highlight,
  icon = "✨",
  variant = "default",
  className,
}: AIInsightCardProps) {
  if (variant === "compact") {
    return (
      <div className={cn("bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-4 text-white shadow-md", className)}>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles size={14} className="text-blue-200" />
          <span className="text-xs font-semibold text-blue-100">AI FinMate</span>
        </div>
        <p className="text-sm font-medium leading-relaxed">{content}</p>
        {highlight && (
          <div className="mt-2 bg-white/20 rounded-xl px-3 py-1.5 inline-block">
            <span className="text-xs font-semibold">{highlight}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={cn("bg-white rounded-2xl p-4 shadow-sm border border-blue-50", className)}>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 bg-blue-50 rounded-xl flex items-center justify-center text-base">
          {icon}
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-800">{title}</p>
          <div className="flex items-center gap-1 mt-0.5">
            <Sparkles size={10} className="text-blue-500" />
            <span className="text-[10px] text-blue-500 font-medium">AI FinMate</span>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-600 leading-relaxed">{content}</p>
      {highlight && (
        <div className="mt-3 bg-blue-50 rounded-xl px-3 py-2">
          <span className="text-xs font-semibold text-blue-700">{highlight}</span>
        </div>
      )}
    </div>
  );
}
