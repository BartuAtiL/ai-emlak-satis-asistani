"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const links = [
  { href: "/dashboard", label: "Özet" },
  { href: "/dashboard/leads", label: "Leadler" },
  { href: "/listings", label: "İlanlar" },
  { href: "/listings/new", label: "Yeni İlan" },
];

export function DashboardNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/dashboard" className="text-lg font-semibold text-emerald-800">
          AI Emlak
        </Link>
        <nav className="flex items-center gap-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={
                pathname === l.href || pathname.startsWith(l.href + "/")
                  ? "font-medium text-emerald-700"
                  : "text-slate-600 hover:text-emerald-700"
              }
            >
              {l.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={signOut}
            className="text-sm text-slate-500 hover:text-slate-800"
          >
            Çıkış
          </button>
        </nav>
      </div>
    </header>
  );
}
