import { FadeIn } from "./FadeIn";
import { Section } from "./Section";
import { Timeline } from "./Timeline";

export function SolutionSection() {
  return (
    <Section id="solution">
      <FadeIn>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
            Siz Tasarlayın. Gerisini Biz Halledelim.
          </h2>
          <p className="mt-4 text-zinc-500">
            Yüklemeden ödemeye — piksellerden ürünlere, ek yük olmadan net bir yol.
          </p>
        </div>
      </FadeIn>
      <Timeline />
    </Section>
  );
}
