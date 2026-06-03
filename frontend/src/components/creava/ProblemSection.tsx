import { PAIN_POINTS } from "@/lib/creava/data";
import { FadeIn } from "./FadeIn";
import { PainPointIcon } from "./icons";
import { Section } from "./Section";

export function ProblemSection() {
  return (
    <Section id="problem" className="bg-zinc-50">
      <FadeIn>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
            Moda Markası Kurmak Pahalı
          </h2>
          <p className="mt-4 text-zinc-500">
            Çoğu tasarımcı hiç yayınlamaz; operasyonel yük, yaratıcı ödülün önüne geçer.
          </p>
        </div>
      </FadeIn>

      <div className="mt-14 grid gap-5 sm:grid-cols-2">
        {PAIN_POINTS.map((point, i) => (
          <FadeIn key={point.title} delay={i * 80}>
            <article className="group h-full rounded-2xl border border-zinc-200 bg-white p-6 transition-shadow duration-300 hover:shadow-lg hover:shadow-zinc-200/50 sm:p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 transition-colors group-hover:border-zinc-950 group-hover:bg-zinc-950 group-hover:text-white">
                <PainPointIcon name={point.icon} className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-zinc-950">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">{point.description}</p>
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
