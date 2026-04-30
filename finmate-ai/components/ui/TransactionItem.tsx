"use client";

import { Pencil, Trash2 } from "lucide-react";
import { cn, formatCurrency, formatDateShort } from "@/lib/utils";
import type { Transaction } from "@/lib/mock-data";

interface TransactionItemProps {
  transaction: Transaction;
  showActions?: boolean;
  onEdit?: (t: Transaction) => void;
  onDelete?: (id: string) => void;
}

export function TransactionItem({
  transaction,
  showActions = false,
  onEdit,
  onDelete,
}: TransactionItemProps) {
  const isIncome = transaction.type === "income";

  return (
    <div className="flex items-center gap-3 p-3 bg-white rounded-2xl shadow-sm border border-gray-50">
      <div className="w-11 h-11 rounded-xl bg-gray-50 flex items-center justify-center text-xl flex-shrink-0">
        {transaction.categoryIcon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <p className="text-sm font-semibold text-gray-800 truncate">
            {transaction.category}
          </p>
          {transaction.needWant && (
            <span
              className={cn(
                "text-[9px] font-semibold px-1.5 py-0.5 rounded-full",
                transaction.needWant === "need"
                  ? "bg-blue-50 text-blue-600"
                  : "bg-amber-50 text-amber-600"
              )}
            >
              {transaction.needWant === "need" ? "Kebutuhan" : "Keinginan"}
            </span>
          )}
        </div>
        <p className="text-xs text-gray-400 truncate mt-0.5">{transaction.notes}</p>
        <p className="text-[10px] text-gray-300 mt-0.5">{formatDateShort(transaction.date)}</p>
      </div>
      <div className="flex flex-col items-end gap-1.5">
        <p
          className={cn(
            "text-sm font-bold",
            isIncome ? "text-green-600" : "text-red-500"
          )}
        >
          {isIncome ? "+" : "-"}{formatCurrency(transaction.amount)}
        </p>
        {showActions && (
          <div className="flex gap-1">
            <button
              onClick={() => onEdit?.(transaction)}
              className="p-1 rounded-lg hover:bg-blue-50 text-blue-400 transition-colors"
            >
              <Pencil size={12} />
            </button>
            <button
              onClick={() => onDelete?.(transaction.id)}
              className="p-1 rounded-lg hover:bg-red-50 text-red-400 transition-colors"
            >
              <Trash2 size={12} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
