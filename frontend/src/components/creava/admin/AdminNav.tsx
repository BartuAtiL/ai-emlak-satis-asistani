"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function AdminNav() {
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/auth/login");
    router.refresh();
  }

  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link href="/admin/applications" className="text-sm font-semibold text-zinc-950">
            CREAVA Admin
          </Link>
          <Link
            href="/admin/applications"
            className="hidden text-sm text-zinc-500 transition-colors hover:text-zinc-950 sm:inline"
          >
            Erken Erişim Başvuruları
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-950">
            Siteye dön
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="text-sm text-zinc-500 hover:text-zinc-950"
          >
            Çıkış
          </button>
        </div>
      </div>
    </header>
  );
}
