"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { AppShell } from "@/components/ui/AppShell";
import { Header } from "@/components/ui/Header";
import { BottomNavigation } from "@/components/ui/BottomNavigation";
import { CategoryItem } from "@/components/ui/CategoryItem";
import { EmptyState } from "@/components/ui/EmptyState";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES, Category } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type Tab = "income" | "expense";

export default function CategoriesPage() {
  const [activeTab, setActiveTab] = useState<Tab>("income");
  const [incomeCategories] = useState(INCOME_CATEGORIES);
  const [expenseCategories] = useState(EXPENSE_CATEGORIES);

  const categories = activeTab === "income" ? incomeCategories : expenseCategories;
  const customCategories = categories.filter((c) => !c.isDefault);

  const handleEdit = (cat: Category) => {
    alert(`Edit kategori: ${cat.name}`);
  };

  return (
    <AppShell>
      <Header
        title="Kategori Transaksi"
        showBack
        backHref="/dashboard"
        rightElement={
          <button className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-xl hover:bg-blue-700 transition-colors">
            <Plus size={14} />
            Tambah
          </button>
        }
      />

      {/* Tab switcher */}
      <div className="px-4 py-3 bg-white border-b border-gray-100">
        <div className="flex bg-gray-100 rounded-2xl p-1">
          {(["income", "expense"] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex-1 py-2 px-3 rounded-xl text-sm font-semibold transition-all",
                activeTab === tab
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              )}
            >
              {tab === "income" ? "💰 Pemasukan" : "🧾 Pengeluaran"}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto page-content bg-gray-50">
        <div className="px-4 py-4 space-y-4">
          {/* Default categories */}
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2 px-1">
              Kategori Bawaan
            </p>
            <div className="space-y-2">
              {categories
                .filter((c) => c.isDefault)
                .map((cat) => (
                  <CategoryItem key={cat.id} category={cat} onEdit={handleEdit} />
                ))}
            </div>
          </div>

          {/* Custom categories */}
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2 px-1">
              Kategori Kustom
            </p>
            {customCategories.length === 0 ? (
              <div className="bg-white rounded-2xl border border-dashed border-gray-200">
                <EmptyState
                  icon="🗂️"
                  title="Belum ada kategori kustom"
                  description="Tambahkan kategori khusus sesuai kebutuhan keuanganmu"
                  action={
                    <PrimaryButton size="sm" variant="secondary">
                      <Plus size={14} /> Tambah Kategori
                    </PrimaryButton>
                  }
                />
              </div>
            ) : (
              <div className="space-y-2">
                {customCategories.map((cat) => (
                  <CategoryItem key={cat.id} category={cat} onEdit={handleEdit} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <BottomNavigation />
    </AppShell>
  );
}
