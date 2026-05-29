import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <span className="text-lg font-semibold text-emerald-800">AI Emlak</span>
          <div className="flex gap-4">
            <Link href="/auth/login" className="text-sm text-slate-600 hover:text-emerald-700">
              Giriş
            </Link>
            <Link href="/auth/register" className="btn-primary text-sm">
              Ücretsiz başla
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          İlanlarınızı dijital satış temsilcilerine dönüştürün
        </h1>
        <p className="mt-6 text-lg text-slate-600">
          Sahibinden ve sosyal medyadan gelen ziyaretçileri yapay zekâ ile nitelikli müşterilere
          dönüştürün. Portföyünüzde daha uzun süre tutun, daha fazla satış fırsatı yakalayın.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Link href="/auth/register" className="btn-primary px-8 py-3 text-base">
            Hemen başla
          </Link>
          <Link href="/auth/login" className="btn-secondary px-8 py-3 text-base">
            Giriş yap
          </Link>
        </div>

        <div className="mt-20 grid gap-8 text-left sm:grid-cols-3">
          {[
            {
              title: "İlan linki yapıştırın",
              desc: "Temel bilgileri girin, AI eksik detayları sizden öğrensin.",
            },
            {
              title: "Özel link paylaşın",
              desc: "Sahibinden, Instagram veya embed kodu ile müşterilere ulaşın.",
            },
            {
              title: "Nitelikli lead alın",
              desc: "Bütçe, bölge, kredi durumu ve özet — hazır müşteri profili.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-semibold text-emerald-800">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
