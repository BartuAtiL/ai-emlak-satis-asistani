import Link from "next/link";
import { Logo } from "@/components/creava/Logo";
import { SignOutButton } from "@/components/creava/SignOutButton";
import { getAdminEmailsFromEnv } from "@/lib/creava/admin-emails";
import { createClient } from "@/lib/supabase/server";

export default async function AccessDeniedPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const allowedEmails = getAdminEmailsFromEnv();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4">
      <Logo variant="footer" href="/" />
      <div className="mt-8 w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
        <h1 className="text-xl font-semibold text-zinc-950">Admin erişimi yok</h1>
        <p className="mt-3 text-sm text-zinc-600">
          Bu hesap CREAVA yönetim paneline erişemiyor.
        </p>

        {user ? (
          <dl className="mt-6 space-y-3 rounded-xl bg-zinc-50 p-4 text-sm">
            <div>
              <dt className="text-zinc-500">Giriş yaptığınız e-posta</dt>
              <dd className="mt-0.5 font-medium text-zinc-950">{user.email}</dd>
            </div>
            <div>
              <dt className="text-zinc-500">İzin verilen admin e-postaları</dt>
              <dd className="mt-0.5 font-medium text-zinc-950">
                {allowedEmails.length > 0
                  ? allowedEmails.join(", ")
                  : "( .env.local içinde CREAVA_ADMIN_EMAILS tanımlı değil )"}
              </dd>
            </div>
          </dl>
        ) : (
          <p className="mt-4 text-sm text-zinc-500">Oturum açık değil.</p>
        )}

        <div className="mt-6 flex flex-col gap-2">
          {user && (
            <SignOutButton className="creava-btn-primary w-full py-2.5 text-sm" />
          )}
          <Link
            href="/auth/login?next=/admin/applications"
            className="creava-btn-secondary text-center"
          >
            Giriş sayfasına git
          </Link>
          <Link href="/" className="text-center text-sm text-zinc-500 hover:text-zinc-950">
            Ana sayfaya dön
          </Link>
        </div>

        <p className="mt-6 text-xs text-zinc-400">
          Alternatif: Supabase SQL Editor&apos;da{" "}
          <code className="rounded bg-zinc-100 px-1">profiles.is_creava_admin = true</code>{" "}
          yapın.
        </p>
      </div>
    </div>
  );
}
