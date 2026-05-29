"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { api } from "@/lib/api";

export function ListingForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const supabase = createClient();
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      setError("Oturum bulunamadı");
      setLoading(false);
      return;
    }
    try {
      const listing = await api.listings.create(session.access_token, {
        external_url: form.get("external_url") || null,
        title: form.get("title"),
        price: form.get("price") ? Number(form.get("price")) : null,
        currency: form.get("currency") || "TRY",
        city: form.get("city") || null,
        district: form.get("district") || null,
        rooms: form.get("rooms") || null,
        sqm: form.get("sqm") ? Number(form.get("sqm")) : null,
        property_type: form.get("property_type") || null,
        description: form.get("description") || null,
        status: "draft",
      });
      router.push(`/listings/${listing.id}/setup`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Hata oluştu");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <div>
        <label className="mb-1 block text-sm font-medium">İlan linki (Sahibinden vb.)</label>
        <input name="external_url" type="url" className="input" placeholder="https://..." />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Başlık *</label>
        <input name="title" required className="input" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">Fiyat</label>
          <input name="price" type="number" className="input" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Para birimi</label>
          <select name="currency" className="input" defaultValue="TRY">
            <option value="TRY">TRY</option>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
          </select>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">Şehir</label>
          <input name="city" className="input" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">İlçe</label>
          <input name="district" className="input" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-sm font-medium">Oda</label>
          <input name="rooms" className="input" placeholder="3+1" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">m²</label>
          <input name="sqm" type="number" className="input" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Tip</label>
          <select name="property_type" className="input">
            <option value="">Seçin</option>
            <option value="daire">Daire</option>
            <option value="villa">Villa</option>
            <option value="arsa">Arsa</option>
            <option value="işyeri">İşyeri</option>
          </select>
        </div>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Açıklama</label>
        <textarea name="description" rows={4} className="input" />
      </div>
      <button type="submit" disabled={loading} className="btn-primary">
        {loading ? "Kaydediliyor..." : "Kaydet ve AI kurulumuna geç"}
      </button>
    </form>
  );
}
