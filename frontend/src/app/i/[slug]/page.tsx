"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ChatWidget } from "@/components/ChatWidget";
import { api, type PublicAgent } from "@/lib/api";

export default function PublicChatPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [agent, setAgent] = useState<PublicAgent | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.public
      .getAgent(slug)
      .then(setAgent)
      .catch(() => setError("Bu ilan için asistan bulunamadı."));
  }, [slug]);

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <p className="text-slate-600">{error}</p>
      </div>
    );
  }

  if (!agent) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <p className="text-slate-500">Yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-4">
      <ChatWidget slug={slug} agent={agent} />
    </div>
  );
}
