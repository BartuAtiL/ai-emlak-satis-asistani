import { FadeIn } from "./FadeIn";
import { HeroIllustration } from "./HeroIllustration";
import { Logo } from "./Logo";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,0.02))]" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-10 flex justify-center sm:mb-12 lg:mb-14">
            <Logo variant="hero" className="object-center" />
          </div>
        </FadeIn>

        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <FadeIn>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-950" />
              Bağımsız tasarımcılar için erken erişim
            </p>
          </FadeIn>

          <FadeIn delay={80}>
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              Tasarımlarınızı Gerçek Ürünlere Dönüştürün
            </h1>
          </FadeIn>

          <FadeIn delay={160}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-500">
              Tasarımlarınızı yükleyin, talebi doğrulayın ve üretim, stok veya kargo
              endişesi olmadan her satıştan kazanın.
            </p>
          </FadeIn>

          <FadeIn delay={240}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#apply" className="creava-btn-primary px-8 py-3.5 text-base">
                Erken Erişime Katıl
              </a>
              <a href="#solution" className="creava-btn-secondary px-8 py-3.5 text-base">
                Daha Fazla Bilgi
              </a>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={120} direction="none">
          <HeroIllustration />
        </FadeIn>
        </div>
      </div>
    </section>
  );
}
