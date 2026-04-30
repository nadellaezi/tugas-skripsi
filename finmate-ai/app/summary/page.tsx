"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { AppShell } from "@/components/ui/AppShell";
import { Header } from "@/components/ui/Header";
import { BottomNavigation } from "@/components/ui/BottomNavigation";
import { SummaryCard } from "@/components/ui/SummaryCard";
import { formatCurrency } from "@/lib/utils";
import { MONTHLY_SUMMARY } from "@/lib/mock-data";
import { TrendingUp, TrendingDown } from "lucide-react";

const MONTHS = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

export default function SummaryPage() {
  const [monthIndex, setMonthIndex] = useState(3); // April
  const { totalIncome, totalExpense, netBalance, spendingByCategory, weeklyData, needsVsWants } =
    MONTHLY_SUMMARY;

  const RADIAN = Math.PI / 180;
  const renderCustomLabel = (props: {
    cx?: number; cy?: number; midAngle?: number; innerRadius?: number; outerRadius?: number; percent?: number;
  }) => {
    const { cx = 0, cy = 0, midAngle = 0, innerRadius = 0, outerRadius = 0, percent = 0 } = props;
    if (percent < 0.05) return null;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    return (
      <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={10} fontWeight="bold">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <AppShell>
      <Header title="Ringkasan Keuangan" showBack backHref="/dashboard" />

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
          {/* Summary cards */}
          <div className="grid grid-cols-2 gap-3">
            <SummaryCard label="Total Pemasukan" amount={totalIncome} icon={<TrendingUp size={16} />} variant="income" />
            <SummaryCard label="Total Pengeluaran" amount={totalExpense} icon={<TrendingDown size={16} />} variant="expense" />
            <SummaryCard label="Saldo Bersih" amount={netBalance} icon="💰" variant="balance" className="col-span-2" />
          </div>

          {/* Written summary */}
          <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-base">📝</span>
              <p className="text-sm font-semibold text-blue-800">Ringkasan Bulan Ini</p>
            </div>
            <p className="text-sm text-blue-700 leading-relaxed">
              Pengeluaran terbesar bulan ini berasal dari kategori{" "}
              <strong>Kos</strong> dan <strong>Makan</strong>. Total pengeluaran{" "}
              {formatCurrency(totalExpense)} dari pemasukan {formatCurrency(totalIncome)}.
              Saldo bersih kamu bulan ini adalah{" "}
              <strong>{formatCurrency(netBalance)}</strong>.
            </p>
          </div>

          {/* Income vs Expense chart */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50">
            <h3 className="text-sm font-bold text-gray-800 mb-4">Pemasukan vs Pengeluaran</h3>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={weeklyData} barSize={14} barGap={4}>
                <XAxis dataKey="week" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip
                  contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", fontSize: "11px" }}
                  formatter={(v) => [formatCurrency(Number(v)), ""]}
                />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "10px", paddingTop: "8px" }} />
                <Bar dataKey="pemasukan" name="Pemasukan" fill="#22C55E" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pengeluaran" name="Pengeluaran" fill="#EF4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Spending by category pie */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50">
            <h3 className="text-sm font-bold text-gray-800 mb-4">Pengeluaran per Kategori</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={spendingByCategory}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={renderCustomLabel}
                  outerRadius={80}
                  dataKey="value"
                >
                  {spendingByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => [formatCurrency(Number(v)), ""]} />
              </PieChart>
            </ResponsiveContainer>
            {/* Legend */}
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {spendingByCategory.map((cat) => (
                <div key={cat.name} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: cat.color }} />
                  <span className="text-xs text-gray-600 truncate">{cat.name}</span>
                  <span className="text-xs text-gray-400 ml-auto flex-shrink-0">
                    {Math.round((cat.value / totalExpense) * 100)}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Needs vs Wants */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50">
            <h3 className="text-sm font-bold text-gray-800 mb-4">Kebutuhan vs Keinginan</h3>
            <div className="space-y-3">
              {[
                {
                  label: "🛒 Kebutuhan",
                  value: needsVsWants.needs,
                  color: "bg-blue-500",
                  pct: Math.round((needsVsWants.needs / totalExpense) * 100),
                },
                {
                  label: "🎮 Keinginan",
                  value: needsVsWants.wants,
                  color: "bg-amber-400",
                  pct: Math.round((needsVsWants.wants / totalExpense) * 100),
                },
              ].map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-gray-700">{item.label}</span>
                    <span className="text-sm font-bold text-gray-800">
                      {formatCurrency(item.value)}{" "}
                      <span className="text-xs text-gray-400 font-normal">({item.pct}%)</span>
                    </span>
                  </div>
                  <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500 text-center">
                Rasio kebutuhan vs keinginan:{" "}
                <strong className="text-gray-700">
                  {Math.round((needsVsWants.needs / totalExpense) * 100)}%{" "}
                  :{" "}
                  {Math.round((needsVsWants.wants / totalExpense) * 100)}%
                </strong>
              </p>
            </div>
          </div>
        </div>
      </div>

      <BottomNavigation />
    </AppShell>
  );
}
