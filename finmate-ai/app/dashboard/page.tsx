"use client";

import Link from "next/link";
import {
  Bell,
  Plus,
  Minus,
  BarChart3,
  Wallet,
  Sparkles,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { AppShell } from "@/components/ui/AppShell";
import { BottomNavigation } from "@/components/ui/BottomNavigation";
import { SummaryCard } from "@/components/ui/SummaryCard";
import { AIInsightCard } from "@/components/ui/AIInsightCard";
import { TransactionItem } from "@/components/ui/TransactionItem";
import { formatCurrency } from "@/lib/utils";
import { MOCK_USER, MOCK_TRANSACTIONS, MONTHLY_SUMMARY } from "@/lib/mock-data";

const chartData = [
  { week: "M1", Pemasukan: 4000000, Pengeluaran: 1625000 },
  { week: "M2", Pemasukan: 0, Pengeluaran: 892000 },
  { week: "M3", Pemasukan: 500000, Pengeluaran: 733000 },
  { week: "M4", Pemasukan: 0, Pengeluaran: 0 },
];

const quickActions = [
  {
    href: "/income/add",
    icon: Plus,
    label: "Tambah\nPemasukan",
    color: "bg-green-50 text-green-600",
    iconBg: "bg-green-600",
  },
  {
    href: "/expense/add",
    icon: Minus,
    label: "Tambah\nPengeluaran",
    color: "bg-red-50 text-red-600",
    iconBg: "bg-red-500",
  },
  {
    href: "/summary",
    icon: BarChart3,
    label: "Lihat\nRingkasan",
    color: "bg-blue-50 text-blue-600",
    iconBg: "bg-blue-600",
  },
  {
    href: "/budget",
    icon: Wallet,
    label: "Atur\nAnggaran",
    color: "bg-purple-50 text-purple-600",
    iconBg: "bg-purple-600",
  },
];

const recentTransactions = MOCK_TRANSACTIONS.slice(0, 4);

export default function DashboardPage() {
  const { totalIncome, totalExpense, netBalance, remainingBudget } = MONTHLY_SUMMARY;

  return (
    <AppShell>
      <div className="flex-1 flex flex-col overflow-y-auto page-content">
        {/* Header */}
        <div className="bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 px-5 pt-12 pb-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-800/20 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 flex items-start justify-between">
            <div>
              <p className="text-blue-200 text-sm font-medium">Halo, 👋</p>
              <h1 className="text-white text-2xl font-bold mt-0.5">{MOCK_USER.name}</h1>
              <p className="text-blue-100 text-xs mt-1">Berikut kondisi keuanganmu bulan ini</p>
            </div>
            <div className="flex gap-2">
              <Link
                href="/notifications"
                className="relative w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <Bell size={18} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-400 rounded-full" />
              </Link>
            </div>
          </div>
        </div>

        <div className="px-4 -mt-16 relative z-10 space-y-4 pb-6">
          {/* Main balance card */}
          <div className="bg-white rounded-3xl p-5 shadow-xl border border-gray-50">
            <p className="text-gray-400 text-xs font-medium">Saldo Bersih Bulan Ini</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">
              {formatCurrency(netBalance)}
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <TrendingUp size={12} className="text-green-500" />
                  <span className="text-xs text-gray-400">Pemasukan</span>
                </div>
                <p className="text-sm font-bold text-green-600">
                  {formatCurrency(totalIncome)}
                </p>
              </div>
              <div className="w-px bg-gray-100 mx-auto" />
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <TrendingDown size={12} className="text-red-500" />
                  <span className="text-xs text-gray-400">Pengeluaran</span>
                </div>
                <p className="text-sm font-bold text-red-500">
                  {formatCurrency(totalExpense)}
                </p>
              </div>
            </div>
          </div>

          {/* Summary cards */}
          <div className="grid grid-cols-2 gap-3">
            <SummaryCard
              label="Total Pemasukan"
              amount={totalIncome}
              icon={<TrendingUp size={16} />}
              variant="income"
            />
            <SummaryCard
              label="Total Pengeluaran"
              amount={totalExpense}
              icon={<TrendingDown size={16} />}
              variant="expense"
            />
            <SummaryCard
              label="Saldo Bersih"
              amount={netBalance}
              icon="💰"
              variant="balance"
            />
            <SummaryCard
              label="Sisa Anggaran"
              amount={remainingBudget}
              icon="🎯"
              variant="remaining"
            />
          </div>

          {/* Quick actions */}
          <div>
            <h2 className="text-sm font-bold text-gray-800 mb-3">Aksi Cepat</h2>
            <div className="grid grid-cols-4 gap-2">
              {quickActions.map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className="flex flex-col items-center gap-2 p-3 bg-white rounded-2xl shadow-sm border border-gray-50 hover:shadow-md transition-shadow"
                >
                  <div
                    className={`w-10 h-10 ${action.iconBg} rounded-xl flex items-center justify-center`}
                  >
                    <action.icon size={18} className="text-white" />
                  </div>
                  <span className="text-[10px] font-semibold text-gray-600 text-center leading-tight whitespace-pre-line">
                    {action.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Weekly chart */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-gray-800">Pemasukan vs Pengeluaran</h2>
              <span className="text-xs text-gray-400">April 2025</span>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={chartData} barSize={12} barGap={4}>
                <XAxis
                  dataKey="week"
                  tick={{ fontSize: 10, fill: "#9CA3AF" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                    fontSize: "11px",
                  }}
                  formatter={(value) => [formatCurrency(Number(value)), ""]}
                />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: "10px", paddingTop: "8px" }}
                />
                <Bar dataKey="Pemasukan" fill="#22C55E" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Pengeluaran" fill="#EF4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Spending by category */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50">
            <h2 className="text-sm font-bold text-gray-800 mb-3">Pengeluaran per Kategori</h2>
            <div className="space-y-2.5">
              {MONTHLY_SUMMARY.spendingByCategory.slice(0, 4).map((cat) => {
                const pct = Math.round((cat.value / totalExpense) * 100);
                return (
                  <div key={cat.name} className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-medium text-gray-700">{cat.name}</span>
                      <span className="text-xs text-gray-400">{formatCurrency(cat.value)}</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${pct}%`, backgroundColor: cat.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <Link
              href="/summary"
              className="flex items-center justify-center gap-1 mt-3 text-xs text-blue-600 font-medium"
            >
              Lihat semua kategori <ChevronRight size={12} />
            </Link>
          </div>

          {/* Budget warning */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
            <div className="flex gap-3">
              <div className="w-9 h-9 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <AlertTriangle size={18} className="text-amber-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-amber-800">Peringatan Anggaran</p>
                <p className="text-xs text-amber-600 mt-0.5 leading-relaxed">
                  Anggaran Hiburan sudah melebihi batas. Periksa anggaran kamu sekarang.
                </p>
                <Link
                  href="/budget"
                  className="text-xs font-semibold text-amber-700 mt-1 inline-flex items-center gap-1"
                >
                  Lihat Anggaran <ChevronRight size={12} />
                </Link>
              </div>
            </div>
          </div>

          {/* AI Insight preview */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-bold text-gray-800">AI Insight</h2>
              <Link
                href="/ai-insight"
                className="text-xs text-blue-600 font-medium flex items-center gap-0.5"
              >
                Lihat semua <ChevronRight size={12} />
              </Link>
            </div>
            <AIInsightCard
              title="Insight Bulan Ini"
              content="Bulan ini pengeluaranmu masih cukup terkendali, tetapi kategori Makan mulai mendekati batas anggaran. Pertimbangkan mengurangi makan di luar 2–3 kali seminggu."
              highlight="Makan = 71% dari anggaran"
              variant="compact"
            />
          </div>

          {/* Recent transactions */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-bold text-gray-800">Transaksi Terakhir</h2>
              <Link
                href="/transactions"
                className="text-xs text-blue-600 font-medium flex items-center gap-0.5"
              >
                Lihat semua <ChevronRight size={12} />
              </Link>
            </div>
            <div className="space-y-2">
              {recentTransactions.map((t) => (
                <TransactionItem key={t.id} transaction={t} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <BottomNavigation />
    </AppShell>
  );
}
