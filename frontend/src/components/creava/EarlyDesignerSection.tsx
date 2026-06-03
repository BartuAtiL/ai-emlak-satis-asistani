import { FadeIn } from "./FadeIn";
import { Section } from "./Section";

export function EarlyDesignerSection() {
  return (
    <Section id="early-access">
      <FadeIn>
        <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-gradient-to-br from-zinc-50 via-white to-zinc-100 px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-zinc-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-zinc-300/30 blur-3xl" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-zinc-950 opacity-40" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-zinc-950" />
              </span>
              Sınırlı kontenjan
            </span>

            <h2 className="mt-8 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
              İlk Tasarımcılardan Biri Olun
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-zinc-500">
              Erken üyeler öncelikli görünürlük ve gelecekteki premium araçlara erişim kazanır.
            </p>

            <div className="mx-auto mt-10 inline-flex flex-col items-center rounded-2xl border border-zinc-200 bg-white px-10 py-8 shadow-sm">
              <p className="text-5xl font-semibold tracking-tight text-zinc-950 sm:text-6xl">50</p>
              <p className="mt-1 text-sm font-medium uppercase tracking-widest text-zinc-500">
                Erken Erişim Kontenjanı
              </p>
            </div>

            <a href="#apply" className="creava-btn-primary mt-10 inline-flex px-8 py-3.5 text-base">
              Hemen Başvur
            </a>
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
