import type { Metadata } from "next";
import { SOLD_BEFORE_LABELS } from "@/lib/creava/admin";
import type { EarlyAccessApplication } from "@/lib/creava/applications";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Erken Erişim Başvuruları — CREAVA Admin",
  robots: { index: false, follow: false },
};

export default async function AdminApplicationsPage() {
  const supabase = await createClient();

  const { data: applications, error } = await supabase
    .from("early_access_applications")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-800">
        Başvurular yüklenemedi: {error.message}
      </div>
    );
  }

  const rows = (applications ?? []) as EarlyAccessApplication[];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">
            Erken Erişim Başvuruları
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Toplam {rows.length} başvuru
          </p>
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-zinc-200 bg-white p-12 text-center">
          <p className="text-zinc-500">Henüz başvuru yok.</p>
        </div>
      ) : (
        <div className="mt-8 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-medium uppercase tracking-wider text-zinc-500">
                  <th className="px-4 py-3 sm:px-6">Tarih</th>
                  <th className="px-4 py-3 sm:px-6">Ad Soyad</th>
                  <th className="px-4 py-3 sm:px-6">E-posta</th>
                  <th className="px-4 py-3 sm:px-6">Tasarım Alanı</th>
                  <th className="px-4 py-3 sm:px-6">Satış geçmişi</th>
                  <th className="px-4 py-3 sm:px-6">Portföy / Instagram</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {rows.map((app) => (
                  <tr key={app.id} className="hover:bg-zinc-50/80">
                    <td className="whitespace-nowrap px-4 py-4 text-zinc-500 sm:px-6">
                      {new Date(app.created_at).toLocaleString("tr-TR", {
                        dateStyle: "short",
                        timeStyle: "short",
                      })}
                    </td>
                    <td className="px-4 py-4 font-medium text-zinc-950 sm:px-6">
                      {app.full_name}
                    </td>
                    <td className="px-4 py-4 sm:px-6">
                      <a
                        href={`mailto:${app.email}`}
                        className="text-zinc-700 underline-offset-2 hover:underline"
                      >
                        {app.email}
                      </a>
                    </td>
                    <td className="px-4 py-4 text-zinc-600 sm:px-6">{app.design_category}</td>
                    <td className="px-4 py-4 text-zinc-600 sm:px-6">
                      {SOLD_BEFORE_LABELS[app.sold_before] ?? app.sold_before}
                    </td>
                    <td className="px-4 py-4 sm:px-6">
                      <div className="flex flex-col gap-1">
                        {app.portfolio_link ? (
                          <a
                            href={app.portfolio_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-zinc-700 underline-offset-2 hover:underline"
                          >
                            Portföy
                          </a>
                        ) : (
                          <span className="text-zinc-400">—</span>
                        )}
                        {app.instagram && (
                          <span className="text-zinc-600">{app.instagram}</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <p className="mt-6 text-xs text-zinc-400">
        Admin erişimi: Supabase&apos;de <code className="rounded bg-zinc-100 px-1">profiles.is_creava_admin = true</code>{" "}
        veya <code className="rounded bg-zinc-100 px-1">CREAVA_ADMIN_EMAILS</code> ortam değişkeni.
      </p>
    </div>
  );
}
