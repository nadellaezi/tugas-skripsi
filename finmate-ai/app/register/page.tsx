"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, User, Sparkles, CheckCircle2 } from "lucide-react";
import { AppShell } from "@/components/ui/AppShell";
import { FormInput } from "@/components/ui/FormInput";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): FormErrors => {
    const errs: FormErrors = {};
    if (!name.trim()) errs.name = "Nama lengkap tidak boleh kosong";
    if (!email) errs.email = "Email tidak boleh kosong";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = "Format email tidak valid";
    if (!password) errs.password = "Password tidak boleh kosong";
    else if (password.length < 8) errs.password = "Password minimal 8 karakter";
    if (!confirmPassword) errs.confirmPassword = "Konfirmasi password tidak boleh kosong";
    else if (password !== confirmPassword) errs.confirmPassword = "Password tidak cocok";
    return errs;
  };

  const handleRegister = async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSuccess(true);
    setTimeout(() => router.push("/login"), 2000);
  };

  if (success) {
    return (
      <AppShell>
        <div className="flex-1 flex flex-col items-center justify-center px-6 bg-white">
          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 size={40} className="text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Akun Berhasil Dibuat!</h2>
            <p className="text-gray-500 text-sm">
              Selamat bergabung dengan FinMate AI. Mengarahkan ke halaman masuk...
            </p>
            <div className="flex justify-center gap-1.5 pt-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-br from-blue-700 to-blue-500 px-6 pt-16 pb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-blue-400/20 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center">
                <Sparkles size={20} className="text-blue-600" />
              </div>
              <span className="text-white font-bold text-lg">FinMate AI</span>
            </div>
            <h1 className="text-2xl font-bold text-white">Buat Akun Baru</h1>
            <p className="text-blue-100 text-sm mt-1">
              Mulai perjalanan finansialmu bersama FinMate AI
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="flex-1 bg-white rounded-t-3xl -mt-5 px-6 pt-8 pb-8 shadow-lg space-y-4 overflow-y-auto">
          <h2 className="text-xl font-bold text-gray-900">Buat Akun</h2>

          <FormInput
            label="Nama Lengkap"
            type="text"
            placeholder="Masukkan nama lengkap"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
            }}
            error={errors.name}
            leftElement={<User size={16} />}
          />

          <FormInput
            label="Email"
            type="email"
            placeholder="nama@email.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
            }}
            error={errors.email}
            leftElement={<Mail size={16} />}
          />

          <FormInput
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="Minimal 8 karakter"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
            }}
            error={errors.password}
            leftElement={<Lock size={16} />}
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
            hint="Gunakan kombinasi huruf, angka, dan simbol"
          />

          <FormInput
            label="Konfirmasi Password"
            type={showConfirm ? "text" : "password"}
            placeholder="Ulangi password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              if (errors.confirmPassword)
                setErrors((p) => ({ ...p, confirmPassword: undefined }));
            }}
            error={errors.confirmPassword}
            leftElement={<Lock size={16} />}
            rightElement={
              <button
                type="button"
                onClick={() => setShowConfirm((v) => !v)}
                className="text-gray-400 hover:text-gray-600"
              >
                {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
          />

          <PrimaryButton onClick={handleRegister} fullWidth loading={loading} size="lg">
            Daftar
          </PrimaryButton>

          <p className="text-center text-sm text-gray-500 pb-4">
            Sudah punya akun?{" "}
            <Link href="/login" className="text-blue-600 font-semibold hover:underline">
              Masuk
            </Link>
          </p>
        </div>
      </div>
    </AppShell>
  );
}
