# CREAVA — Supabase

## Sıfırdan kurulum (AI Emlak kalıntılarını silmek)

### 1. Auth kullanıcılarını temizleyin (isteğe bağlı)

Supabase Dashboard → **Authentication** → **Users** → eski test hesaplarını silin.

### 2. Veritabanını sıfırlayın

**SQL Editor** → **New query** → [`RESET_CREAVA.sql`](./RESET_CREAVA.sql) dosyasının **tümünü** yapıştırıp **Run**.

Bu işlem şunları yapar:

- AI Emlak tablolarını siler (`listings`, `leads`, `appointments`, vb.)
- Yalnızca CREAVA tablolarını oluşturur:
  - `profiles` (admin bayrağı ile)
  - `early_access_applications` (başvuru formu)

### 3. Admin hesabı

1. Uygulamada `/auth/register` ile yeni hesap açın **veya** Dashboard’dan kullanıcı ekleyin.
2. SQL Editor’da (e-postanızı yazın):

```sql
UPDATE public.profiles
SET is_creava_admin = true
WHERE id = (
  SELECT id FROM auth.users WHERE email = 'sizin@email.com'
);
```

3. `.env.local` içinde aynı e-posta:

```env
CREAVA_ADMIN_EMAILS=sizin@email.com
NEXT_PUBLIC_CREAVA_ADMIN_EMAILS=sizin@email.com
```

### 4. Frontend

```bash
cd frontend
npm run dev
```

- Ana sayfa: `http://localhost:3000`
- Admin: `http://localhost:3000/admin/applications`

---

## Eski migration dosyaları

`001_initial_schema.sql`, `002_appointments.sql`, `003_early_access_applications.sql` — **AI Emlak** dönemine ait. Yeni kurulumda yalnızca **`RESET_CREAVA.sql`** kullanın.
