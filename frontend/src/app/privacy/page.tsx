import Link from "next/link";
import { Logo } from "@/components/creava/Logo";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-zinc-200">
        <div className="mx-auto flex max-w-3xl items-center px-4 py-4">
          <Link href="/">
            <Logo variant="header" href={undefined} />
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-10 prose prose-zinc">
        <h1>Gizlilik Politikası</h1>
        <p className="text-sm text-zinc-500">Son güncelleme: Haziran 2026</p>

        <p>
          CREAVA (&quot;Platform&quot;), bağımsız tasarımcıların erken erişim başvurusu yapmasını
          sağlar. Bu politika, site ziyaretçileri ve başvuru sahipleri için geçerlidir.
        </p>

        <h2>Toplanan bilgiler</h2>
        <ul>
          <li>Erken erişim formu: ad, e-posta, portföy linki, Instagram, tasarım kategorisi</li>
          <li>Admin hesapları: Supabase Auth ile e-posta ve oturum bilgileri</li>
        </ul>

        <h2>Kullanım amacı</h2>
        <p>
          Veriler yalnızca başvuruları değerlendirmek, sizinle iletişime geçmek ve platformu
          geliştirmek için kullanılır.
        </p>

        <h2>İletişim</h2>
        <p>
          Sorularınız için:{" "}
          <a href="mailto:hello@creava.com">hello@creava.com</a>
        </p>

        <p>
          <Link href="/" className="text-zinc-950">
            ← Ana sayfaya dön
          </Link>
        </p>
      </main>
    </div>
  );
}
