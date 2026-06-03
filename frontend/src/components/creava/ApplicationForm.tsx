"use client";

import { type FormEvent, type ReactNode, useState } from "react";
import { DESIGN_CATEGORIES } from "@/lib/creava/data";
import { createClient } from "@/lib/supabase/client";
import { FadeIn } from "./FadeIn";
import { Section } from "./Section";

export type ApplicationData = {
  fullName: string;
  email: string;
  portfolioLink: string;
  instagram: string;
  designCategory: string;
  soldBefore: string;
};

const initialForm: ApplicationData = {
  fullName: "",
  email: "",
  portfolioLink: "",
  instagram: "",
  designCategory: "",
  soldBefore: "",
};

export function ApplicationForm() {
  const [form, setForm] = useState<ApplicationData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);

    const supabase = createClient();
    const { error } = await supabase.from("early_access_applications").insert({
      full_name: form.fullName.trim(),
      email: form.email.trim().toLowerCase(),
      portfolio_link: form.portfolioLink.trim() || null,
      instagram: form.instagram.trim() || null,
      design_category: form.designCategory,
      sold_before: form.soldBefore,
    });

    setSubmitting(false);

    if (error) {
      setSubmitError(
        "Başvuru gönderilemedi. Lütfen tekrar deneyin veya daha sonra başvurun."
      );
      console.error("[CREAVA başvuru hatası]", error);
      return;
    }

    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <Section id="apply" className="bg-zinc-50">
      <FadeIn>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
            Erken Erişim Başvurusu
          </h2>
          <p className="mt-4 text-zinc-500">
            Kendinizden kısaca bahsedin. Başvuruları sürekli değerlendiriyoruz.
          </p>
        </div>
      </FadeIn>

      <FadeIn delay={100}>
        <div className="mx-auto mt-12 max-w-xl">
          {submitted ? (
            <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-zinc-950 text-white">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-zinc-950">Başvurunuz alındı</h3>
              <p className="mt-2 text-sm text-zinc-500">
                Başvurduğunuz için teşekkürler. Erken erişim için seçilirseniz sizinle iletişime geçeceğiz.
              </p>
              <button
                type="button"
                className="creava-btn-secondary mt-6"
                onClick={() => setSubmitted(false)}
              >
                Yeni başvuru gönder
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8"
            >
              {submitError && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                  {submitError}
                </p>
              )}
              <FormField label="Ad Soyad" htmlFor="fullName" required>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  className="creava-input"
                  value={form.fullName}
                  onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                  placeholder="Ayşe Yılmaz"
                />
              </FormField>

              <FormField label="E-posta" htmlFor="email" required>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="creava-input"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="siz@email.com"
                />
              </FormField>

              <FormField label="Portföy Linki" htmlFor="portfolioLink" hint="İsteğe bağlı">
                <input
                  id="portfolioLink"
                  name="portfolioLink"
                  type="url"
                  className="creava-input"
                  value={form.portfolioLink}
                  onChange={(e) => setForm((f) => ({ ...f, portfolioLink: e.target.value }))}
                  placeholder="https://behance.net/calismalariniz"
                />
              </FormField>

              <FormField label="Instagram" htmlFor="instagram" hint="İsteğe bağlı">
                <input
                  id="instagram"
                  name="instagram"
                  type="text"
                  className="creava-input"
                  value={form.instagram}
                  onChange={(e) => setForm((f) => ({ ...f, instagram: e.target.value }))}
                  placeholder="@kullaniciadi"
                />
              </FormField>

              <FormField label="Tasarım Alanınız" htmlFor="designCategory" required>
                <select
                  id="designCategory"
                  name="designCategory"
                  required
                  className="creava-input"
                  value={form.designCategory}
                  onChange={(e) => setForm((f) => ({ ...f, designCategory: e.target.value }))}
                >
                  <option value="" disabled>
                    Kategori seçin
                  </option>
                  {DESIGN_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField label="Daha önce ürün sattınız mı?" htmlFor="soldBefore" required>
                <select
                  id="soldBefore"
                  name="soldBefore"
                  required
                  className="creava-input"
                  value={form.soldBefore}
                  onChange={(e) => setForm((f) => ({ ...f, soldBefore: e.target.value }))}
                >
                  <option value="" disabled>
                    Seçenek belirleyin
                  </option>
                  <option value="yes">Evet</option>
                  <option value="no">Hayır</option>
                  <option value="planning">Yakında planlıyorum</option>
                </select>
              </FormField>

              <button
                type="submit"
                disabled={submitting}
                className="creava-btn-primary w-full py-3.5 text-base disabled:opacity-60"
              >
                {submitting ? "Gönderiliyor..." : "Başvuruyu Gönder"}
              </button>

              <p className="text-center text-xs text-zinc-400">
                Başvurarak CREAVA erken erişim hakkında iletişime geçilmesini kabul edersiniz.
              </p>
            </form>
          )}
        </div>
      </FadeIn>
    </Section>
  );
}

function FormField({
  label,
  htmlFor,
  required,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline gap-2 text-sm font-medium text-zinc-700">
        <span>
          {label}
          {required && <span className="text-zinc-400"> *</span>}
        </span>
        {hint && <span className="text-xs font-normal text-zinc-400">{hint}</span>}
      </label>
      {children}
    </div>
  );
}
