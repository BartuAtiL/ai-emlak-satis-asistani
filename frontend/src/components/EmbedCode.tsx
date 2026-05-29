"use client";

import { useState } from "react";
import { getAppUrl } from "@/lib/api";

type Props = { slug: string };

export function EmbedCode({ slug }: Props) {
  const [copied, setCopied] = useState<"link" | "embed" | null>(null);
  const base = getAppUrl();
  const chatUrl = `${base}/i/${slug}`;
  const embedHtml = `<iframe src="${base}/embed/${slug}" width="100%" height="600" frameborder="0" title="AI Emlak Asistanı"></iframe>`;

  function copy(text: string, type: "link" | "embed") {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-2 font-medium">Müşteri sohbet linki</h3>
        <div className="flex gap-2">
          <input readOnly value={chatUrl} className="input flex-1 text-sm" />
          <button type="button" onClick={() => copy(chatUrl, "link")} className="btn-secondary">
            {copied === "link" ? "Kopyalandı" : "Kopyala"}
          </button>
        </div>
        <p className="mt-2 text-sm text-slate-500">
          Bu linki Sahibinden açıklamasına, Instagram biyografisine veya mesajlarınıza ekleyin.
        </p>
      </div>
      <div>
        <h3 className="mb-2 font-medium">Embed kodu (iframe)</h3>
        <textarea readOnly value={embedHtml} rows={3} className="input font-mono text-xs" />
        <button
          type="button"
          onClick={() => copy(embedHtml, "embed")}
          className="btn-secondary mt-2"
        >
          {copied === "embed" ? "Kopyalandı" : "Embed kodunu kopyala"}
        </button>
      </div>
    </div>
  );
}
