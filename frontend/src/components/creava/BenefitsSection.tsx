import { BENEFITS } from "@/lib/creava/data";
import { FadeIn } from "./FadeIn";
import { Section } from "./Section";

export function BenefitsSection() {
  return (
    <Section id="benefits" className="bg-zinc-950 text-white">
      <FadeIn>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Tasarımcılar Neden CREAVA&apos;ya Katılıyor
          </h2>
          <p className="mt-4 text-zinc-400">
            Yaratıcılığa odaklanın. Moda markası kurmanın maliyet, risk ve karmaşıklığını biz kaldırıyoruz.
          </p>
        </div>
      </FadeIn>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {BENEFITS.map((benefit, i) => (
          <FadeIn key={benefit.title} delay={i * 60}>
            <article className="group relative h-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors duration-300 hover:border-zinc-600 sm:p-7">
              {"badge" in benefit && benefit.badge && (
                <span className="absolute right-4 top-4 rounded-full border border-zinc-700 bg-zinc-800 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-zinc-300">
                  {benefit.badge}
                </span>
              )}
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-white text-zinc-950">
                <span className="text-sm font-bold">{i + 1}</span>
              </div>
              <h3 className="text-lg font-semibold text-white">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{benefit.description}</p>
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
