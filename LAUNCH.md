# CREAVA — Siteyi yayınlama rehberi

Backend **gerekmez**. Frontend (Vercel) + Supabase yeterli.

---

## Adım 1 — Supabase (veritabanı)

1. [supabase.com](https://supabase.com) → projeniz (`yqxzoxundnzmtasomhow` veya yeni proje)
2. **SQL Editor** → `supabase/RESET_CREAVA.sql` dosyasının tamamını çalıştırın (henüz yapılmadıysa)
3. **Settings → API** → kopyalayın:
   - Project URL
   - `anon` `public` key

### Auth ayarları (önemli)

**Authentication → URL Configuration:**

| Alan | Örnek |
|------|--------|
| Site URL | `https://creava.vercel.app` (canlı domaininiz) |
| Redirect URLs | `https://creava.vercel.app/**` |
| | `http://localhost:3000/**` (geliştirme için) |

**Authentication → Providers → Email:**
- İlk lansmanda **Confirm email** kapalı olabilir (kayıt hemen giriş)
- Canlıda SMTP (Resend, SendGrid) önerilir

### Admin hesabı

Kayıt olduktan sonra SQL Editor:

```sql
UPDATE public.profiles
SET is_creava_admin = true
WHERE id = (
  SELECT id FROM auth.users WHERE email = 'bartuatilla0948@gmail.com'
);
```

---

## Adım 2 — GitHub

Kodu GitHub’a push edin (repo zaten varsa `git push`).

```bash
git add .
git commit -m "CREAVA landing ve admin panel"
git push origin main
```

---

## Adım 3 — Vercel (site yayını)

1. [vercel.com](https://vercel.com) → **Add New Project**
2. GitHub repo’yu seçin
3. **Root Directory:** `frontend` ← zorunlu
4. Framework: Next.js (otomatik)

### Environment Variables (Production)

| Name | Value |
|------|--------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `NEXT_PUBLIC_APP_URL` | `https://SIZIN-DOMAIN.vercel.app` |
| `NEXT_PUBLIC_SITE_URL` | Aynı URL |
| `CREAVA_ADMIN_EMAILS` | `bartuatilla0948@gmail.com` |
| `NEXT_PUBLIC_CREAVA_ADMIN_EMAILS` | Aynı e-posta |

5. **Deploy** → 2–3 dakika bekleyin
6. Domain: Vercel → Settings → Domains → `creava.com` bağlayabilirsiniz

Deploy sonrası `NEXT_PUBLIC_APP_URL` ve `NEXT_PUBLIC_SITE_URL` değerlerini **gerçek domain** ile güncelleyip **Redeploy** yapın.

---

## Adım 4 — Canlı test

- [ ] `https://domaininiz.com` — landing açılıyor
- [ ] Form gönder → Supabase **Table Editor** → `early_access_applications` satır eklendi mi?
- [ ] `https://domaininiz.com/auth/login` → admin girişi
- [ ] `https://domaininiz.com/admin/applications` — başvurular listeleniyor

---

## Opsiyonel: Özel domain

Vercel → Project → **Domains** → `www.creava.com` ekleyin → DNS’te Vercel’in verdiği kayıtları domain sağlayıcınıza girin.

---

## Sorun giderme

| Sorun | Çözüm |
|-------|--------|
| Başvuru kaydedilmiyor | `RESET_CREAVA.sql` çalıştı mı? RLS politikaları var mı? |
| Admin erişim yok | `CREAVA_ADMIN_EMAILS` + `is_creava_admin` + aynı giriş e-postası |
| Giriş redirect hatası | Supabase → Redirect URLs’e canlı domain eklendi mi? |
| 500 / bozuk sayfa | Vercel’de Redeploy; local’de `.next` silip tekrar build |

---

## Özet maliyet

- **Vercel:** Hobby plan ücretsiz (küçük trafik için yeterli)
- **Supabase:** Free tier (başvuru + auth için yeterli)

Backend (Railway) bu proje için **zorunlu değil**.
