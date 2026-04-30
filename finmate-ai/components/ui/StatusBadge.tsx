"use client";

import { cn } from "@/lib/utils";

type BadgeStatus = "success" | "warning" | "danger" | "info" | "neutral";

interface StatusBadgeProps {
  status: BadgeStatus;
  label: string;
  className?: string;
}

const statusConfig: Record<BadgeStatus, { bg: string; text: string; dot: string }> = {
  success: { bg: "bg-green-50", text: "text-green-700", dot: "bg-green-500" },
  warning: { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500" },
  danger: { bg: "bg-red-50", text: "text-red-700", dot: "bg-red-500" },
  info: { bg: "bg-blue-50", text: "text-blue-700", dot: "bg-blue-500" },
  neutral: { bg: "bg-gray-100", text: "text-gray-600", dot: "bg-gray-400" },
};

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const { bg, text, dot } = statusConfig[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold", bg, text, className)}>
      <span className={cn("w-1.5 h-1.5 rounded-full", dot)} />
      {label}
    </span>
  );
}
