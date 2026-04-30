"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/utils";

interface SummaryCardProps {
  label: string;
  amount: number;
  icon: ReactNode;
  variant?: "default" | "income" | "expense" | "balance" | "remaining";
  className?: string;
}

export function SummaryCard({
  label,
  amount,
  icon,
  variant = "default",
  className,
}: SummaryCardProps) {
  const colorMap = {
    default: "bg-gray-50 text-gray-700",
    income: "bg-green-50 text-green-700",
    expense: "bg-red-50 text-red-700",
    balance: "bg-blue-600 text-white",
    remaining: "bg-blue-50 text-blue-700",
  };

  const amountColorMap = {
    default: "text-gray-900",
    income: "text-green-600",
    expense: "text-red-600",
    balance: "text-white",
    remaining: "text-blue-600",
  };

  const labelColorMap = {
    default: "text-gray-500",
    income: "text-green-600",
    expense: "text-red-500",
    balance: "text-blue-100",
    remaining: "text-blue-500",
  };

  return (
    <div
      className={cn(
        "rounded-2xl p-4 flex flex-col gap-2 shadow-sm",
        colorMap[variant],
        className
      )}
    >
      <div className="flex items-center justify-between">
        <span className={cn("text-xs font-medium", labelColorMap[variant])}>
          {label}
        </span>
        <span className="text-lg">{icon}</span>
      </div>
      <p className={cn("text-xl font-bold leading-tight", amountColorMap[variant])}>
        {formatCurrency(amount)}
      </p>
    </div>
  );
}
