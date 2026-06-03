-- CREAVA — referans şeması (yeni proje için RESET_CREAVA.sql kullanın)
-- Mevcut AI Emlak veritabanını sıfırlamak için: supabase/RESET_CREAVA.sql

CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  is_creava_admin BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.early_access_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  portfolio_link TEXT,
  instagram TEXT,
  design_category TEXT NOT NULL,
  sold_before TEXT NOT NULL CHECK (sold_before IN ('yes', 'no', 'planning')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_early_access_created_at
  ON public.early_access_applications (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_early_access_email
  ON public.early_access_applications (email);
