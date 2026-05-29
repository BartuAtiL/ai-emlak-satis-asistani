"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { api, type Listing } from "@/lib/api";
export default function ListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;
      const data = await api.listings.list(session.access_token);
      setListings(data);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return <p className="text-slate-500">Yükleniyor...</p>;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">İlanlarım</h1>
        <Link href="/listings/new" className="btn-primary">
          Yeni ilan
        </Link>
      </div>
      {listings.length === 0 ? (
        <p className="mt-8 text-slate-500">Henüz ilan yok.</p>
      ) : (
        <ul className="mt-6 space-y-4">
          {listings.map((l) => (
            <li
              key={l.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4"
            >
              <div>
                <h2 className="font-medium">{l.title}</h2>
                <p className="text-sm text-slate-500">
                  {l.city}
                  {l.district ? `, ${l.district}` : ""} ·{" "}
                  <span
                    className={
                      l.is_ready ? "text-emerald-600" : "text-amber-600"
                    }
                  >
                    {l.is_ready ? "AI hazır" : "Kurulum bekliyor"}
                  </span>
                </p>
              </div>
              <div className="flex gap-2">
                {!l.is_ready ? (
                  <Link
                    href={`/listings/${l.id}/setup`}
                    className="btn-secondary text-sm"
                  >
                    Kurulumu tamamla
                  </Link>
                ) : (
                  <Link
                    href={`/listings/${l.id}/share`}
                    className="btn-primary text-sm"
                  >
                    Paylaş
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
