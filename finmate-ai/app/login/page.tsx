"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, Sparkles } from "lucide-react";
import { AppShell } from "@/components/ui/AppShell";
import { FormInput } from "@/components/ui/FormInput";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!email) newErrors.email = "Email tidak boleh kosong";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = "Format email tidak valid";
    if (!password) newErrors.password = "Password tidak boleh kosong";
    else if (password.length < 6)
      newErrors.password = "Password minimal 6 karakter";
    return newErrors;
  };

  const handleLogin = async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    router.push("/dashboard");
  };

  return (
    <AppShell>
      <div className="flex-1 flex flex-col">
        {/* Header illustration */}
        <div className="bg-gradient-to-br from-blue-700 to-blue-500 px-6 pt-16 pb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-blue-400/20 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-800/20 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center">
                <Sparkles size={20} className="text-blue-600" />
              </div>
              <span className="text-white font-bold text-lg">FinMate AI</span>
            </div>
            <h1 className="text-2xl font-bold text-white">Selamat Datang</h1>
            <p className="text-blue-100 text-sm mt-1">
              Masuk ke akun FinMate AI kamu
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="flex-1 bg-white rounded-t-3xl -mt-5 px-6 pt-8 pb-8 shadow-lg space-y-5">
          <h2 className="text-xl font-bold text-gray-900">Masuk ke FinMate AI</h2>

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
            placeholder="Masukkan password"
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
          />

          <div className="flex justify-end">
            <Link
              href="/forgot-password"
              className="text-sm text-blue-600 font-medium hover:underline"
            >
              Lupa Password?
            </Link>
          </div>

          <PrimaryButton onClick={handleLogin} fullWidth loading={loading} size="lg">
            Masuk
          </PrimaryButton>

          {/* Demo login hint */}
          <div className="bg-blue-50 rounded-2xl p-3">
            <p className="text-xs text-blue-600 text-center font-medium">
              Demo: Masukkan email dan password apa saja (min. 6 karakter)
            </p>
          </div>

          <p className="text-center text-sm text-gray-500">
            Belum punya akun?{" "}
            <Link href="/register" className="text-blue-600 font-semibold hover:underline">
              Daftar
            </Link>
          </p>
        </div>
      </div>
    </AppShell>
  );
}
