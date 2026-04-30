export interface Transaction {
  id: string;
  type: "income" | "expense";
  category: string;
  categoryIcon: string;
  notes: string;
  amount: number;
  date: string;
  needWant?: "need" | "want";
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  type: "income" | "expense";
  color: string;
  isDefault: boolean;
}

export interface BudgetItem {
  id: string;
  category: string;
  categoryIcon: string;
  allocated: number;
  spent: number;
  color: string;
}

export interface Notification {
  id: string;
  type: "reminder" | "warning" | "info" | "ai";
  title: string;
  message: string;
  date: string;
  read: boolean;
}

export const MOCK_USER = {
  name: "Nadella",
  fullName: "Nadella Ezi Ramadhan",
  email: "nadella.ezi@student.ac.id",
  avatar: null,
  monthlySavingsTarget: 500000,
};

export const INCOME_CATEGORIES: Category[] = [
  { id: "ic1", name: "Uang Saku", icon: "💰", type: "income", color: "#3B82F6", isDefault: true },
  { id: "ic2", name: "Beasiswa", icon: "🎓", type: "income", color: "#8B5CF6", isDefault: true },
  { id: "ic3", name: "Kerja Part-time", icon: "💼", type: "income", color: "#10B981", isDefault: true },
  { id: "ic4", name: "Hadiah", icon: "🎁", type: "income", color: "#F59E0B", isDefault: true },
  { id: "ic5", name: "Lainnya", icon: "📦", type: "income", color: "#6B7280", isDefault: true },
];

export const EXPENSE_CATEGORIES: Category[] = [
  { id: "ec1", name: "Makan", icon: "🍱", type: "expense", color: "#EF4444", isDefault: true },
  { id: "ec2", name: "Transportasi", icon: "🚌", type: "expense", color: "#F97316", isDefault: true },
  { id: "ec3", name: "Pendidikan", icon: "📚", type: "expense", color: "#3B82F6", isDefault: true },
  { id: "ec4", name: "Kos", icon: "🏠", type: "expense", color: "#8B5CF6", isDefault: true },
  { id: "ec5", name: "Internet", icon: "📶", type: "expense", color: "#06B6D4", isDefault: true },
  { id: "ec6", name: "Hiburan", icon: "🎮", type: "expense", color: "#EC4899", isDefault: true },
  { id: "ec7", name: "Belanja", icon: "🛍️", type: "expense", color: "#F59E0B", isDefault: true },
  { id: "ec8", name: "Lainnya", icon: "📦", type: "expense", color: "#6B7280", isDefault: true },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: "t1",
    type: "income",
    category: "Uang Saku",
    categoryIcon: "💰",
    notes: "Uang saku bulanan dari orang tua",
    amount: 4000000,
    date: "2025-04-01",
  },
  {
    id: "t2",
    type: "expense",
    category: "Kos",
    categoryIcon: "🏠",
    notes: "Bayar kos bulan April",
    amount: 1500000,
    date: "2025-04-02",
    needWant: "need",
  },
  {
    id: "t3",
    type: "expense",
    category: "Makan",
    categoryIcon: "🍱",
    notes: "Makan siang di kantin",
    amount: 25000,
    date: "2025-04-03",
    needWant: "need",
  },
  {
    id: "t4",
    type: "expense",
    category: "Transportasi",
    categoryIcon: "🚌",
    notes: "Transport ke kampus",
    amount: 15000,
    date: "2025-04-03",
    needWant: "need",
  },
  {
    id: "t5",
    type: "expense",
    category: "Internet",
    categoryIcon: "📶",
    notes: "Top up paket data",
    amount: 85000,
    date: "2025-04-05",
    needWant: "need",
  },
  {
    id: "t6",
    type: "expense",
    category: "Hiburan",
    categoryIcon: "🎮",
    notes: "Nonton bioskop dengan teman",
    amount: 75000,
    date: "2025-04-07",
    needWant: "want",
  },
  {
    id: "t7",
    type: "expense",
    category: "Makan",
    categoryIcon: "🍱",
    notes: "Makan malam di warteg",
    amount: 20000,
    date: "2025-04-08",
    needWant: "need",
  },
  {
    id: "t8",
    type: "expense",
    category: "Pendidikan",
    categoryIcon: "📚",
    notes: "Beli buku referensi skripsi",
    amount: 120000,
    date: "2025-04-10",
    needWant: "need",
  },
  {
    id: "t9",
    type: "income",
    category: "Kerja Part-time",
    categoryIcon: "💼",
    notes: "Honorarium asisten dosen",
    amount: 500000,
    date: "2025-04-15",
  },
  {
    id: "t10",
    type: "expense",
    category: "Belanja",
    categoryIcon: "🛍️",
    notes: "Beli keperluan kamar",
    amount: 150000,
    date: "2025-04-16",
    needWant: "want",
  },
  {
    id: "t11",
    type: "expense",
    category: "Makan",
    categoryIcon: "🍱",
    notes: "Sarapan dan makan siang",
    amount: 45000,
    date: "2025-04-17",
    needWant: "need",
  },
  {
    id: "t12",
    type: "expense",
    category: "Transportasi",
    categoryIcon: "🚌",
    notes: "Ojek online ke perpustakaan",
    amount: 22000,
    date: "2025-04-18",
    needWant: "need",
  },
];

export const MOCK_BUDGET: BudgetItem[] = [
  { id: "b1", category: "Makan", categoryIcon: "🍱", allocated: 700000, spent: 500000, color: "#EF4444" },
  { id: "b2", category: "Transportasi", categoryIcon: "🚌", allocated: 300000, spent: 150000, color: "#F97316" },
  { id: "b3", category: "Kos", categoryIcon: "🏠", allocated: 1500000, spent: 1500000, color: "#8B5CF6" },
  { id: "b4", category: "Internet", categoryIcon: "📶", allocated: 100000, spent: 85000, color: "#06B6D4" },
  { id: "b5", category: "Hiburan", categoryIcon: "🎮", allocated: 200000, spent: 250000, color: "#EC4899" },
  { id: "b6", category: "Pendidikan", categoryIcon: "📚", allocated: 300000, spent: 120000, color: "#3B82F6" },
  { id: "b7", category: "Belanja", categoryIcon: "🛍️", allocated: 200000, spent: 150000, color: "#F59E0B" },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    type: "warning",
    title: "Anggaran Hiburan Melebihi Batas",
    message: "Pengeluaran kategori Hiburan sudah melebihi anggaran Rp200.000. Pertimbangkan untuk mengurangi pengeluaran ini.",
    date: "2025-04-18T10:30:00",
    read: false,
  },
  {
    id: "n2",
    type: "ai",
    title: "Insight AI Tersedia",
    message: "AI FinMate telah menyiapkan analisis keuangan bulan April untukmu. Yuk cek sekarang!",
    date: "2025-04-18T08:00:00",
    read: false,
  },
  {
    id: "n3",
    type: "warning",
    title: "Anggaran Makan Hampir Habis",
    message: "Kamu telah menggunakan 71% anggaran Makan. Sisa anggaran makan: Rp200.000.",
    date: "2025-04-17T20:00:00",
    read: false,
  },
  {
    id: "n4",
    type: "reminder",
    title: "Jangan Lupa Catat Transaksi",
    message: "Kamu belum mencatat transaksi hari ini. Yuk catat sekarang agar keuanganmu tetap terpantau!",
    date: "2025-04-17T19:00:00",
    read: true,
  },
  {
    id: "n5",
    type: "info",
    title: "Evaluasi Keuangan Mingguan",
    message: "Minggu ini kamu sudah mengeluarkan Rp350.000. Bagaimana kondisi keuanganmu minggu ini? Lihat ringkasan.",
    date: "2025-04-14T09:00:00",
    read: true,
  },
  {
    id: "n6",
    type: "reminder",
    title: "Catat Pemasukan Bulan Ini",
    message: "Apakah kamu sudah menerima uang saku bulan ini? Catat sekarang agar saldo tercatat dengan tepat.",
    date: "2025-04-01T08:00:00",
    read: true,
  },
];

export const MONTHLY_SUMMARY = {
  totalIncome: 4500000,
  totalExpense: 3250000,
  netBalance: 1250000,
  remainingBudget: 750000,
  totalBudget: 4000000,
  spendingByCategory: [
    { name: "Makan", value: 590000, color: "#EF4444" },
    { name: "Kos", value: 1500000, color: "#8B5CF6" },
    { name: "Transportasi", value: 187000, color: "#F97316" },
    { name: "Internet", value: 85000, color: "#06B6D4" },
    { name: "Hiburan", value: 325000, color: "#EC4899" },
    { name: "Pendidikan", value: 120000, color: "#3B82F6" },
    { name: "Belanja", value: 150000, color: "#F59E0B" },
    { name: "Lainnya", value: 293000, color: "#6B7280" },
  ],
  weeklyData: [
    { week: "M1", pemasukan: 4000000, pengeluaran: 1625000 },
    { week: "M2", pemasukan: 0, pengeluaran: 892000 },
    { week: "M3", pemasukan: 500000, pengeluaran: 733000 },
    { week: "M4", pemasukan: 0, pengeluaran: 0 },
  ],
  needsVsWants: {
    needs: 2482000,
    wants: 768000,
  },
};

export const AI_RECOMMENDATIONS = [
  {
    id: "ai1",
    type: "spending",
    title: "Pola Pengeluaran",
    icon: "📊",
    content:
      "Bulan ini pengeluaranmu masih cukup terkendali, tetapi kategori Makan mulai mendekati batas anggaran. Kamu dapat mengurangi pembelian makanan di luar sebanyak 2–3 kali seminggu untuk menjaga sisa anggaran.",
    highlight: "Makan = 71% dari anggaran",
  },
  {
    id: "ai2",
    type: "budget",
    title: "Prioritas Anggaran",
    icon: "🎯",
    content:
      "Sebaiknya alokasikan anggaran sesuai prinsip 50/30/20: 50% untuk kebutuhan pokok, 30% untuk keinginan, dan 20% untuk tabungan. Saat ini kebutuhan pokokmu sudah 76% dari total pengeluaran — sudah cukup baik!",
    highlight: "Alokasi tabungan: 20%",
  },
  {
    id: "ai3",
    type: "savings",
    title: "Saran Tabungan",
    icon: "💡",
    content:
      "Dengan sisa anggaran Rp750.000, kamu bisa mulai menabung Rp500.000 bulan ini. Pertimbangkan untuk membuka rekening tabungan terpisah atau menggunakan fitur auto-debet agar lebih konsisten.",
    highlight: "Target: Rp500.000/bulan",
  },
  {
    id: "ai4",
    type: "needs-wants",
    title: "Kebutuhan vs Keinginan",
    icon: "⚖️",
    content:
      "Pengeluaran keinginanmu (hiburan dan belanja) mencapai Rp768.000 atau sekitar 24% dari total pengeluaran. Ini masih dalam batas wajar, tetapi perhatikan pengeluaran hiburan yang sudah melebihi anggaran.",
    highlight: "Keinginan: 24% dari pengeluaran",
  },
];
