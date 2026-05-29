"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ChatWidget } from "@/components/ChatWidget";
import { api, type PublicAgent } from "@/lib/api";

export default function EmbedChatPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [agent, setAgent] = useState<PublicAgent | null>(null);

  useEffect(() => {
    api.public.getAgent(slug).then(setAgent).catch(() => setAgent(null));
  }, [slug]);

  if (!agent) {
    return (
      <div className="flex h-[600px] items-center justify-center bg-white">
        <p className="text-slate-500">Yükleniyor...</p>
      </div>
    );
  }

  return <ChatWidget slug={slug} agent={agent} embed />;
}
