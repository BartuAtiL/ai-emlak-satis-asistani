"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { api, type Listing } from "@/lib/api";
import { EmbedCode } from "@/components/EmbedCode";

export default function SharePage() {
  const params = useParams();
  const listingId = params.id as string;
  const [listing, setListing] = useState<Listing | null>(null);

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;
      const data = await api.listings.get(session.access_token, listingId);
      setListing(data);
    }
    load();
  }, [listingId]);

  if (!listing) {
    return <p className="text-slate-500">Yükleniyor...</p>;
  }

  if (!listing.is_ready) {
    return (
      <div>
        <p className="text-amber-700">Önce AI kurulumunu tamamlayın.</p>
        <Link href={`/listings/${listing.id}/setup`} className="btn-primary mt-4 inline-block">
          Kuruluma git
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold">Paylaş</h1>
      <p className="mt-2 text-slate-600">{listing.title}</p>
      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
        <EmbedCode slug={listing.slug} />
      </div>
      <Link href="/listings" className="mt-6 inline-block text-sm text-emerald-700 hover:underline">
        ← İlanlara dön
      </Link>
    </div>
  );
}
