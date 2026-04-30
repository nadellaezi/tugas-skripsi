"use client";

import { cn, formatCurrency } from "@/lib/utils";
import type { BudgetItem } from "@/lib/mock-data";

interface BudgetProgressCardProps {
  item: BudgetItem;
}

export function BudgetProgressCard({ item }: BudgetProgressCardProps) {
  const percentage = Math.min((item.spent / item.allocated) * 100, 100);
  const isOver = item.spent > item.allocated;
  const isWarning = !isOver && percentage >= 70;

  const statusLabel = isOver ? "Melebihi Anggaran" : isWarning ? "Waspada" : "Aman";
  const statusColor = isOver
    ? "bg-red-100 text-red-600"
    : isWarning
    ? "bg-amber-100 text-amber-600"
    : "bg-green-100 text-green-600";
  const barColor = isOver ? "bg-red-500" : isWarning ? "bg-amber-400" : "bg-green-500";

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xl">{item.categoryIcon}</span>
          <span className="text-sm font-semibold text-gray-800">{item.category}</span>
        </div>
        <span className={cn("text-[10px] font-semibold px-2 py-1 rounded-full", statusColor)}>
          {statusLabel}
        </span>
      </div>
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-gray-500">
          <span>{formatCurrency(item.spent)} terpakai</span>
          <span>dari {formatCurrency(item.allocated)}</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={cn("h-full rounded-full transition-all", barColor)}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px]">
          <span className={cn("font-medium", isOver ? "text-red-500" : "text-gray-400")}>
            {percentage.toFixed(0)}% terpakai
          </span>
          {isOver ? (
            <span className="text-red-500 font-medium">
              Lebih {formatCurrency(item.spent - item.allocated)}
            </span>
          ) : (
            <span className="text-gray-400">
              Sisa {formatCurrency(item.allocated - item.spent)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
