"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { AppShell } from "@/components/ui/AppShell";
import { Header } from "@/components/ui/Header";
import { BottomNavigation } from "@/components/ui/BottomNavigation";
import { TransactionItem } from "@/components/ui/TransactionItem";
import { EmptyState } from "@/components/ui/EmptyState";
import { MOCK_TRANSACTIONS, Transaction } from "@/lib/mock-data";
import { cn, formatDateShort } from "@/lib/utils";

type FilterTab = "all" | "income" | "expense";

export default function TransactionsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterTab>("all");
  const [transactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      const matchSearch =
        t.category.toLowerCase().includes(search.toLowerCase()) ||
        t.notes.toLowerCase().includes(search.toLowerCase());
      const matchFilter =
        filter === "all" || t.type === (filter === "income" ? "income" : "expense");
      return matchSearch && matchFilter;
    });
  }, [transactions, search, filter]);

  // Group by date
  const grouped = useMemo(() => {
    const groups: Record<string, Transaction[]> = {};
    filtered.forEach((t) => {
      const key = t.date;
      if (!groups[key]) groups[key] = [];
      groups[key].push(t);
    });
    return Object.entries(groups).sort(
      ([a], [b]) => new Date(b).getTime() - new Date(a).getTime()
    );
  }, [filtered]);

  const handleEdit = (t: Transaction) => alert(`Edit transaksi: ${t.category}`);
  const handleDelete = (id: string) => alert(`Hapus transaksi ID: ${id}`);

  return (
    <AppShell>
      <Header title="Riwayat Transaksi" />

      {/* Search & filter */}
      <div className="px-4 py-3 bg-white border-b border-gray-100 space-y-3">
        {/* Search */}
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari transaksi..."
            className="w-full bg-gray-50 border border-gray-200 rounded-2xl pl-10 pr-4 py-2.5 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2">
          {(["all", "income", "expense"] as FilterTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={cn(
                "flex-1 py-1.5 px-2 rounded-xl text-xs font-semibold transition-all",
                filter === tab
                  ? tab === "income"
                    ? "bg-green-100 text-green-700"
                    : tab === "expense"
                    ? "bg-red-100 text-red-700"
                    : "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              )}
            >
              {tab === "all" ? "Semua" : tab === "income" ? "Pemasukan" : "Pengeluaran"}
            </button>
          ))}
          <button className="p-2 bg-gray-100 rounded-xl text-gray-500 hover:bg-gray-200">
            <SlidersHorizontal size={14} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto page-content bg-gray-50">
        {grouped.length === 0 ? (
          <EmptyState
            icon="📋"
            title="Tidak ada transaksi"
            description={
              search
                ? `Tidak ada transaksi yang cocok dengan "${search}"`
                : "Belum ada transaksi yang dicatat. Mulai catat keuanganmu!"
            }
          />
        ) : (
          <div className="px-4 py-4 space-y-5">
            {grouped.map(([date, txs]) => {
              const dayTotal = txs.reduce(
                (sum, t) => sum + (t.type === "income" ? t.amount : -t.amount),
                0
              );
              return (
                <div key={date}>
                  <div className="flex items-center justify-between mb-2 px-1">
                    <span className="text-xs font-semibold text-gray-500">
                      {formatDateShort(date)}
                    </span>
                    <span
                      className={cn(
                        "text-xs font-bold",
                        dayTotal >= 0 ? "text-green-600" : "text-red-500"
                      )}
                    >
                      {dayTotal >= 0 ? "+" : ""}
                      {new Intl.NumberFormat("id-ID", {
                        style: "currency",
                        currency: "IDR",
                        minimumFractionDigits: 0,
                      }).format(dayTotal)}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {txs.map((t) => (
                      <TransactionItem
                        key={t.id}
                        transaction={t}
                        showActions
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <BottomNavigation />
    </AppShell>
  );
}
