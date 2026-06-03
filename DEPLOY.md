# CREAVA — Canlıya deploy

## Ön koşullar

- `supabase/RESET_CREAVA.sql` Supabase'de çalıştırıldı
- `npm run build` (frontend) geçiyor
- Admin e-postası `.env` ve Supabase `is_creava_admin` ayarlı

---

## Frontend — Vercel (önerilen)

1. [vercel.com](https://vercel.com) → Import GitHub repo
2. **Root Directory:** `frontend`
3. **Environment Variables:**

| Değişken | Değer |
|----------|--------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Anon key |
| `NEXT_PUBLIC_APP_URL` | `https://your-domain.vercel.app` |
| `NEXT_PUBLIC_SITE_URL` | Aynı domain |
| `CREAVA_ADMIN_EMAILS` | Admin e-postaları |
| `NEXT_PUBLIC_CREAVA_ADMIN_EMAILS` | Aynı liste |

4. Deploy → `https://your-domain.vercel.app/admin/applications`

---

## Supabase Auth

Authentication → Email:
- Geliştirmede **Confirm email** kapalı olabilir
- Production'da SMTP (Resend vb.) önerilir

---

## Backend (opsiyonel)

Yalnızca health endpoint gerekirse Railway:

- Root: `backend`
- Env: `CORS_ORIGINS`, `ENVIRONMENT=production`
- Test: `GET /health` → `{"status":"ok","service":"creava"}`

CREAVA landing şu an doğrudan Supabase kullanır; backend zorunlu değildir.

---

## Kontrol listesi

- [ ] Form başvurusu Supabase `early_access_applications` tablosuna düşüyor
- [ ] Admin girişi `/admin/applications` listesini gösteriyor
- [ ] `CREAVA_ADMIN_EMAILS` production'da set
