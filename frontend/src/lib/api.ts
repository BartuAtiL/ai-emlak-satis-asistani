const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export type Listing = {
  id: string;
  agent_id: string;
  external_url: string | null;
  title: string;
  price: number | null;
  currency: string;
  city: string | null;
  district: string | null;
  rooms: string | null;
  sqm: number | null;
  property_type: string | null;
  description: string | null;
  status: string;
  slug: string;
  created_at: string;
  is_ready: boolean;
};

export type SetupQuestion = {
  id: string;
  question: string;
  field_hint?: string;
};

export type Lead = {
  id: string;
  phone: string;
  name: string | null;
  budget_min: number | null;
  budget_max: number | null;
  preferred_regions: string[];
  credit_status: string | null;
  interested_listing_ids: string[];
  summary: string | null;
  created_at: string;
  listing_title: string | null;
};

export type PublicAgent = {
  slug: string;
  title: string;
  price: number | null;
  currency: string;
  city: string | null;
  district: string | null;
  rooms: string | null;
  property_type: string | null;
  agent_name: string | null;
};

async function apiFetch<T>(
  path: string,
  options: RequestInit & { token?: string } = {}
): Promise<T> {
  const { token, ...init } = options;
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(init.headers as Record<string, string>),
  };
  if (token) {
    (headers as Record<string, string>)["Authorization"] = `Bearer ${token}`;
  }
  const res = await fetch(`${API_URL}${path}`, { ...init, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail || "API error");
  }
  return res.json();
}

export const api = {
  listings: {
    list: (token: string) =>
      apiFetch<Listing[]>("/api/listings", { token }),
    get: (token: string, id: string) =>
      apiFetch<Listing>(`/api/listings/${id}`, { token }),
    create: (token: string, data: Record<string, unknown>) =>
      apiFetch<Listing>("/api/listings", {
        method: "POST",
        body: JSON.stringify(data),
        token,
      }),
    update: (token: string, id: string, data: Record<string, unknown>) =>
      apiFetch<Listing>(`/api/listings/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
        token,
      }),
  },
  setup: {
    start: (token: string, listingId: string) =>
      apiFetch<{ questions: SetupQuestion[] }>(
        `/api/listings/${listingId}/setup/start`,
        { method: "POST", token }
      ),
    complete: (
      token: string,
      listingId: string,
      answers: { question_id: string; answer: string }[],
      tone: string
    ) =>
      apiFetch<{ ok: boolean; slug: string }>(
        `/api/listings/${listingId}/setup/complete`,
        {
          method: "POST",
          body: JSON.stringify({ answers, tone }),
          token,
        }
      ),
  },
  leads: {
    list: (token: string) => apiFetch<Lead[]>("/api/leads", { token }),
  },
  public: {
    getAgent: (slug: string) =>
      apiFetch<PublicAgent>(`/api/public/agents/${slug}`),
    chat: (slug: string, body: { message: string; conversation_id?: string; visitor_id: string }) =>
      apiFetch<{ conversation_id: string; reply: string }>(
        `/api/public/agents/${slug}/chat`,
        { method: "POST", body: JSON.stringify(body) }
      ),
    lead: (
      slug: string,
      body: {
        conversation_id: string;
        visitor_id: string;
        phone: string;
        name?: string;
        consent: boolean;
      }
    ) =>
      apiFetch<Lead>(`/api/public/agents/${slug}/lead`, {
        method: "POST",
        body: JSON.stringify(body),
      }),
  },
};

export function getAppUrl() {
  return process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
}
