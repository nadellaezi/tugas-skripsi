"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Bell,
  Sparkles,
  Moon,
  ChevronRight,
  LogOut,
  Shield,
  Info,
  Target,
  Pencil,
} from "lucide-react";
import { AppShell } from "@/components/ui/AppShell";
import { Header } from "@/components/ui/Header";
import { BottomNavigation } from "@/components/ui/BottomNavigation";
import { MOCK_USER } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

interface ToggleProps {
  value: boolean;
  onChange: (v: boolean) => void;
}

function Toggle({ value, onChange }: ToggleProps) {
  return (
    <button
      onClick={() => onChange(!value)}
      className={`w-11 h-6 rounded-full transition-all flex items-center px-0.5 ${
        value ? "bg-blue-600" : "bg-gray-200"
      }`}
    >
      <div
        className={`w-5 h-5 bg-white rounded-full shadow-sm transition-all ${
          value ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

function SettingsRow({
  icon: Icon,
  label,
  value,
  toggle,
  onToggleChange,
  onClick,
  iconColor = "text-gray-600",
  iconBg = "bg-gray-100",
  danger = false,
}: {
  icon: React.ElementType;
  label: string;
  value?: string;
  toggle?: boolean;
  onToggleChange?: (v: boolean) => void;
  onClick?: () => void;
  iconColor?: string;
  iconBg?: string;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50 transition-colors"
    >
      <div className={`w-9 h-9 ${iconBg} rounded-xl flex items-center justify-center flex-shrink-0`}>
        <Icon size={18} className={iconColor} />
      </div>
      <span className={`flex-1 text-sm font-medium text-left ${danger ? "text-red-500" : "text-gray-800"}`}>
        {label}
      </span>
      {value && <span className="text-xs text-gray-400">{value}</span>}
      {toggle !== undefined && onToggleChange && (
        <Toggle value={toggle} onChange={onToggleChange} />
      )}
      {!toggle && !value && !onToggleChange && (
        <ChevronRight size={16} className={danger ? "text-red-400" : "text-gray-400"} />
      )}
    </button>
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const [notifBudget, setNotifBudget] = useState(true);
  const [notifReminder, setNotifReminder] = useState(true);
  const [notifAI, setNotifAI] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [aiEnabled, setAiEnabled] = useState(true);

  const handleLogout = () => {
    if (confirm("Apakah kamu yakin ingin keluar?")) {
      router.push("/login");
    }
  };

  return (
    <AppShell>
      <Header title="Profil" />

      <div className="flex-1 overflow-y-auto page-content bg-gray-50">
        {/* Profile header */}
        <div className="bg-gradient-to-br from-blue-700 to-blue-500 px-5 pb-8 pt-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 flex items-center gap-4">
            {/* Avatar */}
            <div className="relative">
              <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-md">
                <span className="text-4xl">👩‍🎓</span>
              </div>
              <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-blue-400 rounded-xl flex items-center justify-center border-2 border-white hover:bg-blue-300 transition-colors">
                <Pencil size={12} className="text-white" />
              </button>
            </div>

            <div className="flex-1">
              <h2 className="text-lg font-bold text-white">{MOCK_USER.fullName}</h2>
              <p className="text-blue-100 text-sm">{MOCK_USER.email}</p>
              <div className="mt-2 flex items-center gap-1 bg-white/20 rounded-xl px-2.5 py-1 inline-flex">
                <Target size={12} className="text-blue-200" />
                <span className="text-xs text-blue-100 font-medium">
                  Target Tabungan: {formatCurrency(MOCK_USER.monthlySavingsTarget)}/bulan
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Settings sections */}
        <div className="px-4 py-4 space-y-4">
          {/* Account */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-50 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-50">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Akun</p>
            </div>
            <SettingsRow
              icon={User}
              label="Edit Profil"
              iconColor="text-blue-600"
              iconBg="bg-blue-50"
            />
            <div className="border-t border-gray-50" />
            <SettingsRow
              icon={Target}
              label="Target Tabungan Bulanan"
              value={formatCurrency(MOCK_USER.monthlySavingsTarget)}
              iconColor="text-green-600"
              iconBg="bg-green-50"
            />
            <div className="border-t border-gray-50" />
            <SettingsRow
              icon={Shield}
              label="Keamanan & Password"
              iconColor="text-purple-600"
              iconBg="bg-purple-50"
            />
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-50 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-50">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Notifikasi</p>
            </div>
            <SettingsRow
              icon={Bell}
              label="Peringatan Anggaran"
              toggle={notifBudget}
              onToggleChange={setNotifBudget}
              iconColor="text-amber-600"
              iconBg="bg-amber-50"
            />
            <div className="border-t border-gray-50" />
            <SettingsRow
              icon={Bell}
              label="Pengingat Input Transaksi"
              toggle={notifReminder}
              onToggleChange={setNotifReminder}
              iconColor="text-blue-600"
              iconBg="bg-blue-50"
            />
            <div className="border-t border-gray-50" />
            <SettingsRow
              icon={Sparkles}
              label="Insight AI Tersedia"
              toggle={notifAI}
              onToggleChange={setNotifAI}
              iconColor="text-blue-600"
              iconBg="bg-blue-50"
            />
          </div>

          {/* AI & Appearance */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-50 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-50">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Preferensi</p>
            </div>
            <SettingsRow
              icon={Sparkles}
              label="Aktifkan AI FinMate"
              toggle={aiEnabled}
              onToggleChange={setAiEnabled}
              iconColor="text-blue-600"
              iconBg="bg-blue-50"
            />
            <div className="border-t border-gray-50" />
            <SettingsRow
              icon={Moon}
              label="Tema Gelap"
              toggle={darkMode}
              onToggleChange={setDarkMode}
              iconColor="text-gray-600"
              iconBg="bg-gray-100"
            />
          </div>

          {/* App info */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-50 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-50">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Informasi Aplikasi</p>
            </div>
            <SettingsRow
              icon={Info}
              label="Tentang FinMate AI"
              iconColor="text-blue-600"
              iconBg="bg-blue-50"
            />
            <div className="border-t border-gray-50" />
            <div className="flex items-center gap-3 px-4 py-3.5">
              <div className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center">
                <Info size={18} className="text-gray-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">Versi Aplikasi</p>
                <p className="text-xs text-gray-400">v1.0.0 (Prototype)</p>
              </div>
            </div>
          </div>

          {/* Logout */}
          <div className="bg-white rounded-2xl shadow-sm border border-red-50 overflow-hidden">
            <SettingsRow
              icon={LogOut}
              label="Keluar"
              iconColor="text-red-500"
              iconBg="bg-red-50"
              danger
              onClick={handleLogout}
            />
          </div>

          {/* Footer */}
          <div className="text-center pb-4">
            <p className="text-xs text-gray-400">
              FinMate AI · Sistem Informasi Keuangan Pribadi
            </p>
            <p className="text-xs text-gray-300 mt-1">
              Berbasis Generative AI untuk Mahasiswa
            </p>
          </div>
        </div>
      </div>

      <BottomNavigation />
    </AppShell>
  );
}
