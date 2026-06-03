"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import { createClient } from "@/lib/supabase/client";
import { formatAuthError } from "@/lib/auth-errors";
import { resolvePostLoginPath } from "@/lib/creava/post-login-path";
import { Logo } from "@/components/creava/Logo";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isAdminLogin = searchParams.get("next")?.startsWith("/admin");
  const [error, setError] = useState<string | null>(
    searchParams.get("error") === "auth_callback_failed"
      ? "E-posta onayı tamamlanamadı. Tekrar giriş yapın veya kayıt olun."
      : null
  );
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({
      email: (form.get("email") as string).trim(),
      password: form.get("password") as string,
    });
    if (authError) {
      setError(formatAuthError(authError));
      setLoading(false);
      return;
    }
    const next = searchParams.get("next");
    const path = await resolvePostLoginPath(next);
    router.push(path);
    router.refresh();
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4">
      <div className="mb-8">
        <Link href="/">
          <Logo variant="footer" href={undefined} />
        </Link>
      </div>
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-zinc-950">Giriş</h1>
        <p className="mt-2 text-sm text-zinc-500">
          {isAdminLogin
            ? "CREAVA yönetim paneline giriş yapın"
            : "Hesabınıza giriş yapın"}
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">
              {error}
            </p>
          )}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-zinc-700">E-posta</label>
            <input
              name="email"
              type="email"
              required
              className="creava-input"
              autoComplete="email"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-zinc-700">Şifre</label>
            <input
              name="password"
              type="password"
              required
              className="creava-input"
              autoComplete="current-password"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="creava-btn-primary w-full disabled:opacity-60"
          >
            {loading ? "Giriş yapılıyor..." : "Giriş yap"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-zinc-500">
          <Link href="/" className="text-zinc-950 hover:underline">
            ← Ana sayfaya dön
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<p className="p-8 text-center text-zinc-500">Yükleniyor...</p>}>
      <LoginForm />
    </Suspense>
  );
}
