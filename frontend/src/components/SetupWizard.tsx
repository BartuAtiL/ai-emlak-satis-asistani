"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { api, type SetupQuestion } from "@/lib/api";

type Props = { listingId: string };

export function SetupWizard({ listingId }: Props) {
  const router = useRouter();
  const [questions, setQuestions] = useState<SetupQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [tone, setTone] = useState("professional");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;
      try {
        const res = await api.setup.start(session.access_token, listingId);
        setQuestions(res.questions);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Sorular yüklenemedi");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [listingId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const supabase = createClient();
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;
    try {
      const answerList = questions.map((q) => ({
        question_id: q.id,
        answer: answers[q.id] || "",
      }));
      await api.setup.complete(session.access_token, listingId, answerList, tone);
      router.push(`/listings/${listingId}/share`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Kayıt başarısız");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <p className="text-slate-500">AI soruları hazırlanıyor...</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <p className="text-slate-600">
        Bu ilan için özel satış asistanınızı eğitmek üzere birkaç soru. Cevaplarınız müşteri
        sohbetine yansıyacak.
      </p>
      {error && <p className="rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {questions.map((q) => (
        <div key={q.id}>
          <label className="mb-1 block text-sm font-medium">{q.question}</label>
          <textarea
            className="input"
            rows={2}
            value={answers[q.id] || ""}
            onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
            required
          />
        </div>
      ))}
      <div>
        <label className="mb-1 block text-sm font-medium">Konuşma tonu</label>
        <select value={tone} onChange={(e) => setTone(e.target.value)} className="input">
          <option value="professional">Profesyonel</option>
          <option value="friendly">Samimi</option>
          <option value="formal">Resmi</option>
        </select>
      </div>
      <button type="submit" disabled={submitting} className="btn-primary">
        {submitting ? "Oluşturuluyor..." : "AI asistanı aktifleştir"}
      </button>
    </form>
  );
}
