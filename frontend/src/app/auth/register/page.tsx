"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { formatAuthError } from "@/lib/auth-errors";
import { resolvePostLoginPath } from "@/lib/creava/post-login-path";
import { Logo } from "@/components/creava/Logo";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setInfo(null);
    const form = new FormData(e.currentTarget);
    const email = (form.get("email") as string).trim();
    const password = form.get("password") as string;

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL?.includes("supabase.co")) {
      setError("Supabase ayarları eksik. frontend/.env.local dosyasını kontrol edin.");
      setLoading(false);
      return;
    }

    const supabase = createClient();
    const { data, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: form.get("full_name") as string },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (authError) {
      setError(formatAuthError(authError));
      setLoading(false);
      return;
    }

    if (data.session) {
      const path = await resolvePostLoginPath("/admin/applications");
      router.push(path);
      router.refresh();
      return;
    }

    setInfo(
      "Kayıt oluşturuldu. E-postanızdaki onay linkine tıklayın. Geliştirmede Supabase → Authentication → «Confirm email» kapatılabilir."
    );
    setLoading(false);
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4">
      <div className="mb-8">
        <Link href="/">
          <Logo variant="footer" href={undefined} />
        </Link>
      </div>
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-zinc-950">Admin kaydı</h1>
        <p className="mt-2 text-sm text-zinc-500">
          CREAVA yönetim paneli için hesap oluşturun. Kayıttan sonra Supabase&apos;de{" "}
          <code className="rounded bg-zinc-100 px-1 text-xs">is_creava_admin</code> ayarlayın.
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">
              {error}
            </p>
          )}
          {info && (
            <p className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-700">
              {info}
            </p>
          )}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-zinc-700">Ad Soyad</label>
            <input name="full_name" required className="creava-input" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-zinc-700">E-posta</label>
            <input name="email" type="email" required className="creava-input" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-zinc-700">Şifre</label>
            <input
              name="password"
              type="password"
              required
              minLength={6}
              className="creava-input"
            />
          </div>
          <button type="submit" disabled={loading} className="creava-btn-primary w-full">
            {loading ? "Kaydediliyor..." : "Hesap oluştur"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-zinc-500">
          Zaten hesabınız var mı?{" "}
          <Link
            href="/auth/login?next=/admin/applications"
            className="text-zinc-950 hover:underline"
          >
            Giriş yapın
          </Link>
        </p>
      </div>
    </div>
  );
}
