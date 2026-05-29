"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { api, type Lead } from "@/lib/api";

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;
      const data = await api.leads.list(session.access_token);
      setLeads(data);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return <p className="text-slate-500">Yükleniyor...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold">Leadler</h1>
      <p className="mt-2 text-slate-600">Ön elemeden geçmiş müşteri adayları</p>
      {leads.length === 0 ? (
        <p className="mt-8 text-slate-500">Henüz lead yok.</p>
      ) : (
        <ul className="mt-6 space-y-4">
          {leads.map((lead) => (
            <li
              key={lead.id}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="flex flex-wrap justify-between gap-2">
                <div>
                  <p className="text-lg font-semibold">{lead.phone}</p>
                  {lead.name && <p className="text-sm text-slate-600">{lead.name}</p>}
                </div>
                <time className="text-sm text-slate-400">
                  {new Date(lead.created_at).toLocaleString("tr-TR")}
                </time>
              </div>
              {lead.listing_title && (
                <p className="mt-2 text-sm font-medium text-emerald-700">
                  İlan: {lead.listing_title}
                </p>
              )}
              {lead.summary && (
                <p className="mt-3 text-sm text-slate-700">{lead.summary}</p>
              )}
              <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                {(lead.budget_min != null || lead.budget_max != null) && (
                  <div>
                    <dt className="text-slate-500">Bütçe</dt>
                    <dd>
                      {lead.budget_min?.toLocaleString("tr-TR") ?? "?"} –{" "}
                      {lead.budget_max?.toLocaleString("tr-TR") ?? "?"} TRY
                    </dd>
                  </div>
                )}
                {lead.credit_status && (
                  <div>
                    <dt className="text-slate-500">Kredi durumu</dt>
                    <dd>{lead.credit_status}</dd>
                  </div>
                )}
                {lead.preferred_regions?.length > 0 && (
                  <div className="sm:col-span-2">
                    <dt className="text-slate-500">Bölge tercihleri</dt>
                    <dd>{lead.preferred_regions.join(", ")}</dd>
                  </div>
                )}
              </dl>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
