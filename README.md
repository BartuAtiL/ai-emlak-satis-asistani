# CREAVA

Bağımsız tasarımcılar için erken erişim landing page ve başvuru yönetim paneli.

## Stack

- **Frontend:** Next.js 15, React, TypeScript, Tailwind
- **Veritabanı & Auth:** Supabase
- **Backend (opsiyonel):** FastAPI — yalnızca health check

## Kurulum

### 1. Supabase

SQL Editor'da [`supabase/RESET_CREAVA.sql`](supabase/RESET_CREAVA.sql) dosyasını çalıştırın.

Detaylar: [`supabase/README.md`](supabase/README.md)

### 2. Frontend

```bash
cd frontend
copy .env.local.example .env.local
# Supabase URL, anon key ve CREAVA_ADMIN_EMAILS doldurun
npm install
npm run dev
```

- Ana sayfa: http://localhost:3000
- Admin panel: http://localhost:3000/admin/applications
- Giriş: http://localhost:3000/auth/login

Kayıt sonrası admin yetkisi:

```sql
UPDATE public.profiles SET is_creava_admin = true
WHERE id = (SELECT id FROM auth.users WHERE email = 'sizin@email.com');
```

### 3. Backend (isteğe bağlı)

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload --port 8000
```

## Ortam değişkenleri (frontend)

| Değişken | Açıklama |
|----------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase proje URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Anon key |
| `CREAVA_ADMIN_EMAILS` | Admin e-postaları (virgülle) |
| `NEXT_PUBLIC_CREAVA_ADMIN_EMAILS` | Middleware için aynı liste |

## Proje yapısı

```
├── frontend/src/
│   ├── app/                 # Sayfalar (/, /admin, /auth)
│   └── components/creava/   # Landing + admin UI
├── supabase/
│   └── RESET_CREAVA.sql     # Veritabanı kurulumu
└── backend/                 # Opsiyonel health API
```
