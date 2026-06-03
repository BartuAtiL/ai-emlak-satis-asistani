import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kullanım Şartları — CREAVA",
  description: "CREAVA erken erişim programı kullanım şartları.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white px-4 py-20">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-950">
          ← CREAVA&apos;ya dön
        </Link>
        <h1 className="mt-8 text-3xl font-semibold text-zinc-950">Kullanım Şartları</h1>
        <p className="mt-4 text-zinc-500">
          CREAVA erken erişim programı şartları burada yayımlanacaktır. Sorularınız için{" "}
          <a href="mailto:hello@creava.com" className="text-zinc-950 underline">
            hello@creava.com
          </a>
          adresine yazabilirsiniz.
        </p>
      </div>
    </div>
  );
}
