"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const supabase = createClient();
    const { error: authError } = await supabase.auth.signUp({
      email: form.get("email") as string,
      password: form.get("password") as string,
      options: {
        data: { full_name: form.get("full_name") as string },
      },
    });
    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Kayıt ol</h1>
        <p className="mt-2 text-sm text-slate-500">AI satış asistanınızı oluşturun</p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && <p className="rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <div>
            <label className="mb-1 block text-sm font-medium">Ad Soyad</label>
            <input name="full_name" required className="input" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">E-posta</label>
            <input name="email" type="email" required className="input" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Şifre</label>
            <input name="password" type="password" required minLength={6} className="input" />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Kaydediliyor..." : "Hesap oluştur"}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-500">
          Zaten hesabınız var mı?{" "}
          <Link href="/auth/login" className="text-emerald-700 hover:underline">
            Giriş yapın
          </Link>
        </p>
      </div>
    </div>
  );
}
