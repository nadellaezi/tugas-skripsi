"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, CheckCircle2 } from "lucide-react";
import { AppShell } from "@/components/ui/AppShell";
import { Header } from "@/components/ui/Header";
import { FormInput } from "@/components/ui/FormInput";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSend = async () => {
    if (!email) {
      setError("Email tidak boleh kosong");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Format email tidak valid");
      return;
    }
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  return (
    <AppShell>
      <Header title="Lupa Password" showBack backHref="/login" />
      <div className="flex-1 flex flex-col items-center justify-center px-6 bg-white">
        {sent ? (
          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 size={40} className="text-green-500" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Email Terkirim!</h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Kami telah mengirimkan tautan reset password ke{" "}
              <strong>{email}</strong>. Periksa kotak masuk emailmu.
            </p>
            <Link
              href="/login"
              className="inline-block mt-4 text-sm text-blue-600 font-semibold hover:underline"
            >
              Kembali ke halaman masuk
            </Link>
          </div>
        ) : (
          <div className="w-full space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Mail size={28} className="text-blue-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Reset Password</h2>
              <p className="text-gray-500 text-sm mt-2 leading-relaxed">
                Masukkan email yang terdaftar. Kami akan mengirimkan tautan untuk mereset password.
              </p>
            </div>
            <FormInput
              label="Email"
              type="email"
              placeholder="nama@email.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              error={error}
              leftElement={<Mail size={16} />}
            />
            <PrimaryButton onClick={handleSend} fullWidth loading={loading} size="lg">
              Kirim Tautan Reset
            </PrimaryButton>
            <p className="text-center text-sm text-gray-500">
              Ingat password?{" "}
              <Link href="/login" className="text-blue-600 font-semibold hover:underline">
                Masuk
              </Link>
            </p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
