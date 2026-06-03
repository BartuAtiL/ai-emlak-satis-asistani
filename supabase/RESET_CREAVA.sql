-- =============================================================================
-- CREAVA — Supabase sıfırlama ve temiz kurulum
-- Supabase Dashboard → SQL Editor → New query → bu dosyanın tamamını çalıştırın
-- =============================================================================

-- 1) Eski AI Emlak tablolarını kaldır
DROP TABLE IF EXISTS public.appointments CASCADE;
DROP TABLE IF EXISTS public.listing_availability CASCADE;
DROP TABLE IF EXISTS public.leads CASCADE;
DROP TABLE IF EXISTS public.messages CASCADE;
DROP TABLE IF EXISTS public.conversations CASCADE;
DROP TABLE IF EXISTS public.listing_agents CASCADE;
DROP TABLE IF EXISTS public.listings CASCADE;
DROP TABLE IF EXISTS public.early_access_applications CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;

-- Eski trigger ve fonksiyonlar
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user();
DROP FUNCTION IF EXISTS public.set_updated_at() CASCADE;

-- =============================================================================
-- 2) CREAVA şeması
-- =============================================================================

CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  is_creava_admin BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.early_access_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  portfolio_link TEXT,
  instagram TEXT,
  design_category TEXT NOT NULL,
  sold_before TEXT NOT NULL CHECK (sold_before IN ('yes', 'no', 'planning')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_early_access_created_at
  ON public.early_access_applications (created_at DESC);

CREATE INDEX idx_early_access_email
  ON public.early_access_applications (email);

-- Yeni kullanıcıda profil oluştur
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1))
  );
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- updated_at
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.early_access_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Public can submit early access applications"
  ON public.early_access_applications
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Creava admins can view applications"
  ON public.early_access_applications
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND is_creava_admin = true
    )
  );

-- =============================================================================
-- 3) İlk admin (e-postanızı güncelleyin, kayıt olduktan sonra çalıştırın)
-- =============================================================================
-- Authentication → Users bölümünden hesap oluşturduktan / kayıt olduktan sonra:
--
-- UPDATE public.profiles
-- SET is_creava_admin = true
-- WHERE id = (
--   SELECT id FROM auth.users WHERE email = 'bartuatilla0948@gmail.com'
-- );
