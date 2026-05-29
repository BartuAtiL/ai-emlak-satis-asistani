-- AI Emlak Satış Asistanı - Initial Schema

-- Profiles (extends auth.users)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  phone TEXT,
  agency_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Listings (agent portfolio)
CREATE TABLE public.listings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  external_url TEXT,
  title TEXT NOT NULL,
  price NUMERIC,
  currency TEXT DEFAULT 'TRY',
  city TEXT,
  district TEXT,
  rooms TEXT,
  sqm NUMERIC,
  property_type TEXT,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'archived')),
  slug TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_listings_agent_id ON public.listings(agent_id);
CREATE INDEX idx_listings_slug ON public.listings(slug);
CREATE INDEX idx_listings_status ON public.listings(status);

-- AI sales agent per listing (1:1)
CREATE TABLE public.listing_agents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id UUID NOT NULL UNIQUE REFERENCES public.listings(id) ON DELETE CASCADE,
  system_prompt TEXT,
  setup_answers JSONB DEFAULT '{}',
  tone TEXT DEFAULT 'professional',
  is_ready BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Customer conversations
CREATE TABLE public.conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_agent_id UUID NOT NULL REFERENCES public.listing_agents(id) ON DELETE CASCADE,
  visitor_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'abandoned')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_conversations_listing_agent ON public.conversations(listing_agent_id);
CREATE INDEX idx_conversations_visitor ON public.conversations(visitor_id);

-- Chat messages
CREATE TABLE public.messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_messages_conversation ON public.messages(conversation_id);

-- Leads
CREATE TABLE public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
  agent_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  phone TEXT NOT NULL,
  name TEXT,
  budget_min NUMERIC,
  budget_max NUMERIC,
  preferred_regions JSONB DEFAULT '[]',
  credit_status TEXT,
  interested_listing_ids JSONB DEFAULT '[]',
  summary TEXT,
  raw_extract JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_leads_agent_id ON public.leads(agent_id);
CREATE INDEX idx_leads_created_at ON public.leads(created_at DESC);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', ''));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Updated_at trigger
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER listings_updated_at BEFORE UPDATE ON public.listings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER listing_agents_updated_at BEFORE UPDATE ON public.listing_agents
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER conversations_updated_at BEFORE UPDATE ON public.conversations
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listing_agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Listings policies
CREATE POLICY "Agents can view own listings" ON public.listings
  FOR SELECT USING (auth.uid() = agent_id);
CREATE POLICY "Agents can insert own listings" ON public.listings
  FOR INSERT WITH CHECK (auth.uid() = agent_id);
CREATE POLICY "Agents can update own listings" ON public.listings
  FOR UPDATE USING (auth.uid() = agent_id);
CREATE POLICY "Agents can delete own listings" ON public.listings
  FOR DELETE USING (auth.uid() = agent_id);

-- Listing agents (via listing ownership)
CREATE POLICY "Agents can view own listing agents" ON public.listing_agents
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.listings l WHERE l.id = listing_id AND l.agent_id = auth.uid())
  );
CREATE POLICY "Agents can insert own listing agents" ON public.listing_agents
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM public.listings l WHERE l.id = listing_id AND l.agent_id = auth.uid())
  );
CREATE POLICY "Agents can update own listing agents" ON public.listing_agents
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM public.listings l WHERE l.id = listing_id AND l.agent_id = auth.uid())
  );

-- Leads policies
CREATE POLICY "Agents can view own leads" ON public.leads
  FOR SELECT USING (auth.uid() = agent_id);

-- Conversations/messages: backend uses service role; no direct client access for public chat
CREATE POLICY "Agents can view conversations for own listings" ON public.conversations
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.listing_agents la
      JOIN public.listings l ON l.id = la.listing_id
      WHERE la.id = listing_agent_id AND l.agent_id = auth.uid()
    )
  );

CREATE POLICY "Agents can view messages for own conversations" ON public.messages
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.conversations c
      JOIN public.listing_agents la ON la.id = c.listing_agent_id
      JOIN public.listings l ON l.id = la.listing_id
      WHERE c.id = conversation_id AND l.agent_id = auth.uid()
    )
  );
