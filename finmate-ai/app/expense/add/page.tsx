"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, FileText, Calendar } from "lucide-react";
import { AppShell } from "@/components/ui/AppShell";
import { Header } from "@/components/ui/Header";
import { BottomNavigation } from "@/components/ui/BottomNavigation";
import { FormInput } from "@/components/ui/FormInput";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { EXPENSE_CATEGORIES } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface FormErrors {
  amount?: string;
  category?: string;
  date?: string;
}

export default function AddExpensePage() {
  const router = useRouter();
  const [amount, setAmount] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [notes, setNotes] = useState("");
  const [needWant, setNeedWant] = useState<"need" | "want" | "">("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const formatAmount = (val: string) => {
    const num = val.replace(/\D/g, "");
    return num ? parseInt(num).toLocaleString("id-ID") : "";
  };

  const validate = (): FormErrors => {
    const errs: FormErrors = {};
    if (!amount) errs.amount = "Jumlah pengeluaran tidak boleh kosong";
    if (!selectedCategory) errs.category = "Pilih kategori pengeluaran";
    if (!date) errs.date = "Tanggal tidak boleh kosong";
    return errs;
  };

  const handleSave = async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSuccess(true);
    setTimeout(() => router.push("/dashboard"), 1800);
  };

  if (success) {
    return (
      <AppShell>
        <div className="flex-1 flex flex-col items-center justify-center px-6 bg-white">
          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 size={40} className="text-green-500" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Pengeluaran Tersimpan!</h2>
            <p className="text-gray-500 text-sm">
              Pengeluaran kamu berhasil dicatat. Mengarahkan ke beranda...
            </p>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <Header
        title="Tambah Pengeluaran"
        showBack
        backHref="/dashboard"
        variant="blue"
      />

      <div className="flex-1 overflow-y-auto page-content">
        {/* Amount section */}
        <div className="bg-gradient-to-b from-red-500 to-red-400 px-5 py-6">
          <p className="text-red-100 text-xs mb-2">Jumlah Pengeluaran</p>
          <div className="flex items-center gap-2">
            <span className="text-white text-2xl font-bold">Rp</span>
            <input
              type="text"
              inputMode="numeric"
              value={formatAmount(amount)}
              onChange={(e) => {
                setAmount(e.target.value.replace(/\D/g, ""));
                if (errors.amount) setErrors((p) => ({ ...p, amount: undefined }));
              }}
              placeholder="0"
              className="flex-1 bg-transparent text-white text-3xl font-bold placeholder:text-red-200 focus:outline-none"
            />
          </div>
          {errors.amount && (
            <p className="text-red-100 text-xs mt-1">⚠ {errors.amount}</p>
          )}
        </div>

        {/* Form */}
        <div className="bg-white rounded-t-3xl -mt-3 px-5 pt-6 pb-6 space-y-5">
          {/* Need/Want toggle */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Jenis Pengeluaran</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setNeedWant("need")}
                className={cn(
                  "flex items-center gap-2 p-3 rounded-2xl border-2 transition-all",
                  needWant === "need"
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-100 bg-gray-50"
                )}
              >
                <div
                  className={cn(
                    "w-8 h-8 rounded-xl flex items-center justify-center text-base",
                    needWant === "need" ? "bg-blue-600" : "bg-gray-100"
                  )}
                >
                  🛒
                </div>
                <div className="text-left">
                  <p
                    className={cn(
                      "text-xs font-semibold",
                      needWant === "need" ? "text-blue-700" : "text-gray-700"
                    )}
                  >
                    Kebutuhan
                  </p>
                  <p className="text-[10px] text-gray-400">Wajib dipenuhi</p>
                </div>
              </button>
              <button
                onClick={() => setNeedWant("want")}
                className={cn(
                  "flex items-center gap-2 p-3 rounded-2xl border-2 transition-all",
                  needWant === "want"
                    ? "border-amber-500 bg-amber-50"
                    : "border-gray-100 bg-gray-50"
                )}
              >
                <div
                  className={cn(
                    "w-8 h-8 rounded-xl flex items-center justify-center text-base",
                    needWant === "want" ? "bg-amber-500" : "bg-gray-100"
                  )}
                >
                  🎮
                </div>
                <div className="text-left">
                  <p
                    className={cn(
                      "text-xs font-semibold",
                      needWant === "want" ? "text-amber-700" : "text-gray-700"
                    )}
                  >
                    Keinginan
                  </p>
                  <p className="text-[10px] text-gray-400">Tidak mendesak</p>
                </div>
              </button>
            </div>
          </div>

          {/* Category selector */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Kategori Pengeluaran</label>
            <div className="grid grid-cols-4 gap-2">
              {EXPENSE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    if (errors.category) setErrors((p) => ({ ...p, category: undefined }));
                  }}
                  className={cn(
                    "flex flex-col items-center gap-1 p-2.5 rounded-2xl border-2 transition-all",
                    selectedCategory === cat.id
                      ? "border-red-400 bg-red-50"
                      : "border-gray-100 bg-gray-50 hover:border-gray-200"
                  )}
                >
                  <span className="text-lg">{cat.icon}</span>
                  <span
                    className={cn(
                      "text-[9px] font-semibold text-center leading-tight",
                      selectedCategory === cat.id ? "text-red-600" : "text-gray-600"
                    )}
                  >
                    {cat.name}
                  </span>
                </button>
              ))}
            </div>
            {errors.category && (
              <p className="text-xs text-red-500">⚠ {errors.category}</p>
            )}
          </div>

          {/* Date */}
          <FormInput
            label="Tanggal"
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              if (errors.date) setErrors((p) => ({ ...p, date: undefined }));
            }}
            error={errors.date}
            leftElement={<Calendar size={16} />}
          />

          {/* Notes */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">
              Catatan <span className="text-gray-400 font-normal">(opsional)</span>
            </label>
            <div className="relative">
              <FileText
                size={16}
                className="absolute left-3 top-3.5 text-gray-400"
              />
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tambahkan catatan..."
                rows={3}
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 pl-10 pr-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent focus:bg-white transition-all resize-none"
              />
            </div>
          </div>

          <PrimaryButton
            onClick={handleSave}
            fullWidth
            loading={loading}
            size="lg"
            variant="danger"
          >
            🧾 Simpan Pengeluaran
          </PrimaryButton>
        </div>
      </div>

      <BottomNavigation />
    </AppShell>
  );
}
