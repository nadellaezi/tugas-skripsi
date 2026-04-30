"use client";

import { useState } from "react";
import { Sparkles, Send, AlertCircle } from "lucide-react";
import { AppShell } from "@/components/ui/AppShell";
import { Header } from "@/components/ui/Header";
import { BottomNavigation } from "@/components/ui/BottomNavigation";
import { AIInsightCard } from "@/components/ui/AIInsightCard";
import { SummaryCard } from "@/components/ui/SummaryCard";
import { formatCurrency } from "@/lib/utils";
import { AI_RECOMMENDATIONS, MONTHLY_SUMMARY } from "@/lib/mock-data";
import { TrendingUp, TrendingDown } from "lucide-react";

const SUGGESTED_QUESTIONS = [
  "Bagaimana kondisi keuanganku bulan ini?",
  "Bagaimana cara mengurangi pengeluaran makan?",
  "Berapa yang bisa aku tabung bulan ini?",
];

export default function AIInsightPage() {
  const [question, setQuestion] = useState("");
  const [chatMessages, setChatMessages] = useState<{ role: "user" | "ai"; text: string }[]>([]);
  const [loading, setLoading] = useState(false);

  const { totalIncome, totalExpense, netBalance } = MONTHLY_SUMMARY;

  const handleSend = async () => {
    if (!question.trim()) return;
    const userMsg = question.trim();
    setQuestion("");
    setChatMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setChatMessages((prev) => [
      ...prev,
      {
        role: "ai",
        text: `Berdasarkan data keuanganmu bulan ini, ${userMsg.toLowerCase().includes("tabung")
          ? "kamu bisa menabung sekitar Rp500.000 dari sisa anggaran Rp750.000. Sisihkan di awal bulan agar lebih konsisten!"
          : userMsg.toLowerCase().includes("makan")
          ? "Untuk mengurangi pengeluaran makan, coba masak sendiri 3-4 kali seminggu. Kamu bisa hemat hingga Rp300.000 per bulan!"
          : "kondisi keuanganmu cukup baik. Pengeluaran terkontrol di 72% dari pemasukan. Pertahankan pola ini dan tambah tabungan bulan depan."
        }`,
      },
    ]);
  };

  return (
    <AppShell>
      <Header
        title="AI Insight"
        subtitle="Analisis Bulan Ini · April 2025"
        rightElement={
          <div className="flex items-center gap-1 px-2.5 py-1 bg-blue-50 rounded-xl">
            <Sparkles size={12} className="text-blue-600" />
            <span className="text-xs font-semibold text-blue-600">AI</span>
          </div>
        }
      />

      <div className="flex-1 overflow-y-auto page-content bg-gray-50">
        <div className="px-4 py-4 space-y-4">
          {/* Financial snapshot */}
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2 px-1">
              Ringkasan Keuangan
            </p>
            <div className="grid grid-cols-2 gap-2">
              <SummaryCard label="Total Pemasukan" amount={totalIncome} icon={<TrendingUp size={16} />} variant="income" />
              <SummaryCard label="Total Pengeluaran" amount={totalExpense} icon={<TrendingDown size={16} />} variant="expense" />
              <SummaryCard label="Saldo Bersih" amount={netBalance} icon="💰" variant="balance" className="col-span-2" />
            </div>
          </div>

          {/* AI Recommendations */}
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2 px-1">
              Rekomendasi AI
            </p>
            <div className="space-y-3">
              {AI_RECOMMENDATIONS.map((rec) => (
                <AIInsightCard
                  key={rec.id}
                  title={rec.title}
                  content={rec.content}
                  highlight={rec.highlight}
                  icon={rec.icon}
                />
              ))}
            </div>
          </div>

          {/* Tanya AI section */}
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2 px-1">
              Tanya AI FinMate
            </p>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-50 overflow-hidden">
              {/* Chat messages */}
              {chatMessages.length > 0 && (
                <div className="p-4 space-y-3 border-b border-gray-50">
                  {chatMessages.map((msg, i) => (
                    <div
                      key={i}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      {msg.role === "ai" && (
                        <div className="w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center mr-2 mt-1 flex-shrink-0">
                          <Sparkles size={12} className="text-white" />
                        </div>
                      )}
                      <div
                        className={`max-w-[78%] px-3 py-2.5 rounded-2xl text-sm leading-relaxed ${
                          msg.role === "user"
                            ? "bg-blue-600 text-white rounded-tr-sm"
                            : "bg-gray-50 text-gray-700 rounded-tl-sm border border-gray-100"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div className="flex justify-start">
                      <div className="w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                        <Sparkles size={12} className="text-white" />
                      </div>
                      <div className="bg-gray-50 border border-gray-100 rounded-2xl rounded-tl-sm px-3 py-3 flex gap-1">
                        {[0, 1, 2].map((i) => (
                          <div
                            key={i}
                            className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: `${i * 0.15}s` }}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Suggested questions */}
              {chatMessages.length === 0 && (
                <div className="p-4 space-y-2">
                  <p className="text-xs text-gray-400 font-medium mb-3">Pertanyaan populer:</p>
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      onClick={() => {
                        setQuestion(q);
                      }}
                      className="w-full text-left text-xs px-3 py-2.5 bg-blue-50 text-blue-700 rounded-xl hover:bg-blue-100 transition-colors font-medium leading-relaxed"
                    >
                      💬 {q}
                    </button>
                  ))}
                </div>
              )}

              {/* Input */}
              <div className="p-3 flex gap-2 border-t border-gray-50">
                <input
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Tanya tentang keuanganmu..."
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
                <button
                  onClick={handleSend}
                  disabled={!question.trim() || loading}
                  className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3">
            <AlertCircle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-amber-700 leading-relaxed">
              <strong>Perhatian:</strong> Rekomendasi ini bersifat pendukung dan bukan nasihat
              keuangan profesional. Keputusan keuangan tetap ada di tanganmu.
            </p>
          </div>
        </div>
      </div>

      <BottomNavigation />
    </AppShell>
  );
}
