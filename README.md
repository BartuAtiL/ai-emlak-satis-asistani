# AI Emlak Satış Asistanı

Emlak ilanlarını yapay zekâ destekli dijital satış temsilcilerine dönüştüren MVP platformu.

## Stack

- **Backend:** FastAPI (Python)
- **Frontend:** Next.js 15 (React, TypeScript, Tailwind)
- **Veritabanı & Auth:** Supabase (PostgreSQL + Auth)

## Kurulum

### 1. Supabase

1. [supabase.com](https://supabase.com) üzerinde proje oluşturun.
2. SQL Editor'de [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql) dosyasını çalıştırın.
3. **Settings → API** bölümünden URL, `anon` key ve `service_role` key alın.
4. **Settings → API → JWT Settings** altından JWT secret'ı alın (backend auth için).

### 2. Backend

```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
# .env dosyasını doldurun
uvicorn app.main:app --reload --port 8000
```

### 3. Frontend

```bash
cd frontend
copy .env.local.example .env.local
# NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, NEXT_PUBLIC_API_URL
npm install
npm run dev
```

Uygulama: http://localhost:3000  
API: http://localhost:8000  
API docs: http://localhost:8000/docs

## Kullanım akışı

1. Emlakçı kayıt olur / giriş yapar.
2. **Yeni ilan** → link + manuel bilgiler.
3. **AI kurulum** → eksik detay soruları → asistan aktif.
4. **Paylaş** → müşteri linki veya iframe embed kodu.
5. Müşteri sohbet eder → iletişim bilgisi bırakır.
6. Emlakçı **Özet** panelinde lead görür (telefon, bütçe, özet).

## Ortam değişkenleri

| Backend `.env` | Açıklama |
|----------------|----------|
| `SUPABASE_URL` | Supabase proje URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role (sunucu tarafı DB) |
| `SUPABASE_JWT_SECRET` | JWT doğrulama |
| `OPENAI_API_KEY` | OpenAI API anahtarı |
| `CORS_ORIGINS` | Frontend origin (ör. `http://localhost:3000`) |
| `FRONTEND_URL` | Paylaşım linkleri için |

| Frontend `.env.local` | Açıklama |
|-----------------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Anon key |
| `NEXT_PUBLIC_API_URL` | FastAPI URL |
| `NEXT_PUBLIC_APP_URL` | Public chat link base URL |

## Proje yapısı

```
├── backend/app/       # FastAPI API + AI servisleri
├── frontend/src/      # Next.js uygulaması
├── supabase/migrations/
└── README.md
```

## Notlar

- İlan scraping yapılmaz; Sahibinden linki yalnızca referans olarak saklanır.
- Public sohbet backend service role ile çalışır; OpenAI anahtarı istemciye gitmez.
- Supabase Auth'ta e-posta onayı açıksa kayıt sonrası onay gerekir (geliştirmede kapatabilirsiniz).
