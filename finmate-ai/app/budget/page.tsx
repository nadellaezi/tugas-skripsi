"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles, Settings2 } from "lucide-react";
import { AppShell } from "@/components/ui/AppShell";
import { Header } from "@/components/ui/Header";
import { BottomNavigation } from "@/components/ui/BottomNavigation";
import { BudgetProgressCard } from "@/components/ui/BudgetProgressCard";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { formatCurrency } from "@/lib/utils";
import { MOCK_BUDGET, MONTHLY_SUMMARY } from "@/lib/mock-data";

const MONTHS = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

export default function BudgetPage() {
  const [monthIndex, setMonthIndex] = useState(3);

  const totalAllocated = MOCK_BUDGET.reduce((s, b) => s + b.allocated, 0);
  const totalSpent = MOCK_BUDGET.reduce((s, b) => s + b.spent, 0);
  const remaining = totalAllocated - totalSpent;
  const pctSpent = Math.round((totalSpent / totalAllocated) * 100);
  const overBudgetCount = MOCK_BUDGET.filter((b) => b.spent > b.allocated).length;

  return (
    <AppShell>
      <Header
        title="Anggaran Bulanan"
        rightElement={
          <button className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
            <Settings2 size={18} className="text-gray-600" />
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto page-content bg-gray-50">
        {/* Month selector */}
        <div className="bg-white px-4 py-3 flex items-center justify-between border-b border-gray-100">
          <button
            onClick={() => setMonthIndex((m) => Math.max(0, m - 1))}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <ChevronLeft size={18} className="text-gray-600" />
          </button>
          <span className="text-sm font-bold text-gray-800">
            {MONTHS[monthIndex]} 2025
          </span>
          <button
            onClick={() => setMonthIndex((m) => Math.min(11, m + 1))}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <ChevronRight size={18} className="text-gray-600" />
          </button>
        </div>

        <div className="px-4 py-4 space-y-4">
          {/* Overall budget card */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-500 rounded-3xl p-5 text-white shadow-lg">
            <p className="text-blue-100 text-xs font-medium mb-1">Total Anggaran Bulanan</p>
            <p className="text-3xl font-bold">{formatCurrency(totalAllocated)}</p>

            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-blue-200">Terpakai</span>
                <span className="font-semibold">{formatCurrency(totalSpent)}</span>
              </div>
              <div className="h-2 bg-blue-400/40 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all"
                  style={{ width: `${Math.min(pctSpent, 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-blue-200">Sisa Anggaran</span>
                <span className={`font-semibold ${remaining < 0 ? "text-red-300" : ""}`}>
                  {formatCurrency(Math.abs(remaining))}{remaining < 0 ? " (melebihi)" : ""}
                </span>
              </div>
            </div>

            {overBudgetCount > 0 && (
              <div className="mt-3 bg-red-500/30 rounded-2xl px-3 py-2 flex items-center gap-2">
                <span className="text-sm">⚠️</span>
                <p className="text-xs text-white font-medium">
                  {overBudgetCount} kategori melebihi batas anggaran
                </p>
              </div>
            )}
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-gray-50">
              <p className="text-xs text-gray-400 mb-1">Terpakai</p>
              <p className="text-base font-bold text-gray-900">{pctSpent}%</p>
            </div>
            <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-gray-50">
              <p className="text-xs text-gray-400 mb-1">Aman</p>
              <p className="text-base font-bold text-green-600">
                {MOCK_BUDGET.filter((b) => b.spent <= b.allocated * 0.7).length}
              </p>
            </div>
            <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-gray-50">
              <p className="text-xs text-gray-400 mb-1">Melebihi</p>
              <p className="text-base font-bold text-red-500">{overBudgetCount}</p>
            </div>
          </div>

          {/* Budget list */}
          <div>
            <div className="flex items-center justify-between mb-2 px-1">
              <p className="text-sm font-bold text-gray-800">Anggaran per Kategori</p>
              <PrimaryButton size="sm" variant="secondary">
                Atur Anggaran
              </PrimaryButton>
            </div>
            <div className="space-y-2">
              {MOCK_BUDGET.map((item) => (
                <BudgetProgressCard key={item.id} item={item} />
              ))}
            </div>
          </div>

          {/* AI budget suggestion */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-4 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={14} className="text-blue-200" />
              <span className="text-xs font-semibold text-blue-100">Saran Anggaran AI</span>
            </div>
            <p className="text-sm font-medium leading-relaxed">
              Berdasarkan pola pengeluaranmu, pertimbangkan menaikkan anggaran Makan menjadi Rp750.000
              dan menurunkan anggaran Hiburan menjadi Rp150.000 bulan depan.
            </p>
            <div className="mt-3 bg-white/20 rounded-xl px-3 py-1.5 inline-block">
              <span className="text-xs font-semibold">Prinsip 50/30/20</span>
            </div>
          </div>
        </div>
      </div>

      <BottomNavigation />
    </AppShell>
  );
}
