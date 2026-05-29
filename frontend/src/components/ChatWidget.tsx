"use client";

import { useEffect, useRef, useState } from "react";
import { api, type PublicAgent } from "@/lib/api";
import { getVisitorId } from "@/lib/visitor";

type Message = { role: "user" | "assistant"; content: string };

type Props = {
  slug: string;
  agent: PublicAgent;
  embed?: boolean;
};

export function ChatWidget({ slug, agent, embed = false }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [consent, setConsent] = useState(false);
  const [started, setStarted] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [leadDone, setLeadDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (started && messages.length === 0) {
      setMessages([
        {
          role: "assistant",
          content: `Merhaba! ${agent.title} ilanı hakkında size yardımcı olabilirim. Bütçeniz ve aradığınız özellikler neler?`,
        },
      ]);
    }
  }, [started, agent.title, messages.length]);

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || !started || loading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((m) => [...m, { role: "user", content: userMsg }]);
    setLoading(true);
    setError(null);
    try {
      const res = await api.public.chat(slug, {
        message: userMsg,
        conversation_id: conversationId || undefined,
        visitor_id: getVisitorId(),
      });
      setConversationId(res.conversation_id);
      setMessages((m) => {
        const next: Message[] = [
          ...m,
          { role: "assistant", content: res.reply },
        ];
        if (next.length >= 4) setShowLeadForm(true);
        return next;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Mesaj gönderilemedi");
    } finally {
      setLoading(false);
    }
  }

  async function submitLead(e: React.FormEvent) {
    e.preventDefault();
    if (!conversationId || !phone) return;
    setLoading(true);
    try {
      await api.public.lead(slug, {
        conversation_id: conversationId,
        visitor_id: getVisitorId(),
        phone,
        name: name || undefined,
        consent: true,
      });
      setLeadDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Kayıt başarısız");
    } finally {
      setLoading(false);
    }
  }

  const priceStr =
    agent.price != null
      ? `${agent.price.toLocaleString("tr-TR")} ${agent.currency}`
      : "Fiyat sorulabilir";

  return (
    <div
      className={
        embed
          ? "flex h-[600px] flex-col bg-white"
          : "mx-auto flex min-h-[70vh] max-w-2xl flex-col rounded-xl border border-slate-200 bg-white shadow-sm"
      }
    >
      <div className="border-b border-slate-100 bg-emerald-50 px-4 py-3">
        <h1 className="font-semibold text-emerald-900">{agent.title}</h1>
        <p className="text-sm text-emerald-700">
          {agent.city}
          {agent.district ? `, ${agent.district}` : ""} · {priceStr}
          {agent.rooms ? ` · ${agent.rooms}` : ""}
        </p>
        {agent.agent_name && (
          <p className="text-xs text-slate-500">{agent.agent_name} — AI satış asistanı</p>
        )}
      </div>

      {!started ? (
        <div className="flex flex-1 flex-col justify-center p-6">
          <p className="mb-4 text-sm text-slate-600">
            Kişisel verileriniz KVKK kapsamında yalnızca emlak danışmanınızla iletişim kurmak için
            işlenecektir. Sohbete devam ederek onay vermiş olursunuz.
          </p>
          <label className="mb-4 flex items-start gap-2 text-sm">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1"
            />
            <span>KVKK aydınlatma metnini okudum ve kabul ediyorum.</span>
          </label>
          <button
            type="button"
            disabled={!consent}
            onClick={() => setStarted(true)}
            className="btn-primary"
          >
            Sohbete başla
          </button>
        </div>
      ) : leadDone ? (
        <div className="flex flex-1 items-center justify-center p-6 text-center">
          <div>
            <p className="text-lg font-medium text-emerald-800">Teşekkürler!</p>
            <p className="mt-2 text-slate-600">
              Bilgileriniz emlak danışmanına iletildi. En kısa sürede sizinle iletişime geçilecek.
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-lg px-3 py-2 text-sm ${
                  m.role === "user"
                    ? "ml-auto bg-emerald-600 text-white"
                    : "bg-slate-100 text-slate-800"
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <p className="text-sm text-slate-400">Yazıyor...</p>
            )}
            <div ref={bottomRef} />
          </div>

          {showLeadForm && !leadDone && (
            <form onSubmit={submitLead} className="border-t border-slate-100 bg-amber-50 p-4">
              <p className="mb-2 text-sm font-medium">İletişim bilgileriniz</p>
              <input
                type="tel"
                placeholder="Telefon *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="input mb-2"
                required
              />
              <input
                type="text"
                placeholder="Ad (opsiyonel)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input mb-2"
              />
              <button type="submit" disabled={loading} className="btn-primary w-full text-sm">
                Bilgilerimi gönder
              </button>
            </form>
          )}

          {error && <p className="px-4 text-sm text-red-600">{error}</p>}

          <form onSubmit={sendMessage} className="border-t border-slate-100 p-3 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Mesajınızı yazın..."
              className="input flex-1"
              disabled={loading}
            />
            <button type="submit" disabled={loading || !input.trim()} className="btn-primary">
              Gönder
            </button>
          </form>
          {messages.length >= 2 && !showLeadForm && (
            <button
              type="button"
              onClick={() => setShowLeadForm(true)}
              className="px-4 pb-3 text-center text-xs text-emerald-700 underline"
            >
              İletişim bilgimi bırakmak istiyorum
            </button>
          )}
        </>
      )}
    </div>
  );
}
