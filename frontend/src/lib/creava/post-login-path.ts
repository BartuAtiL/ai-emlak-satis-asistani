export async function resolvePostLoginPath(next: string | null): Promise<string> {
  if (next?.startsWith("/")) return next;

  try {
    const res = await fetch("/api/creava/me");
    if (res.ok) {
      const { admin } = (await res.json()) as { admin?: boolean };
      if (admin) return "/admin/applications";
    }
  } catch {
    // fallback
  }

  return "/";
}
