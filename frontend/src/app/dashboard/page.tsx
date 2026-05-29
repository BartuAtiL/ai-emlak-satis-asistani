"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { api, type Lead, type Listing } from "@/lib/api";

export default function DashboardPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;
      try {
        const [l, ld] = await Promise.all([
          api.listings.list(session.access_token),
          api.leads.list(session.access_token),
        ]);
        setListings(l);
        setLeads(ld);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const activeCount = listings.filter((l) => l.status === "active").length;
  const readyCount = listings.filter((l) => l.is_ready).length;

  if (loading) {
    return <p className="text-slate-500">Yükleniyor...</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Özet</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-sm text-slate-500">Toplam ilan</p>
          <p className="text-3xl font-bold text-emerald-800">{listings.length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-sm text-slate-500">Aktif AI asistan</p>
          <p className="text-3xl font-bold text-emerald-800">{readyCount}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-sm text-slate-500">Toplam lead</p>
          <p className="text-3xl font-bold text-emerald-800">{leads.length}</p>
        </div>
      </div>

      <div className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Son leadler</h2>
          <Link href="/listings/new" className="btn-primary text-sm">
            Yeni ilan
          </Link>
        </div>
        {leads.length === 0 ? (
          <p className="mt-4 text-slate-500">
            Henüz lead yok. İlanınızı paylaşıp müşteri sohbetini başlatın.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {leads.slice(0, 5).map((lead) => (
              <li
                key={lead.id}
                className="rounded-lg border border-slate-200 bg-white p-4"
              >
                <div className="flex justify-between">
                  <span className="font-medium">{lead.phone}</span>
                  <span className="text-xs text-slate-400">
                    {new Date(lead.created_at).toLocaleDateString("tr-TR")}
                  </span>
                </div>
                {lead.listing_title && (
                  <p className="text-sm text-emerald-700">{lead.listing_title}</p>
                )}
                {lead.summary && (
                  <p className="mt-1 text-sm text-slate-600">{lead.summary}</p>
                )}
                {(lead.budget_min || lead.budget_max) && (
                  <p className="mt-1 text-xs text-slate-500">
                    Bütçe:{" "}
                    {lead.budget_min?.toLocaleString("tr-TR")} –{" "}
                    {lead.budget_max?.toLocaleString("tr-TR")} TRY
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      {activeCount === 0 && listings.length > 0 && (
        <p className="mt-6 rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
          AI asistanı hazır ilanınız yok. İlan oluşturup kurulumu tamamlayın.
        </p>
      )}
    </div>
  );
}
