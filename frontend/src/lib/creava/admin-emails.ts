/** Edge middleware için hafif admin kontrolü (yalnızca env). */

export function getAdminEmailsFromEnv(): string[] {
  // Edge middleware yalnızca NEXT_PUBLIC_* okuyabilir; sunucu her ikisini de kullanır.
  const raw =
    process.env.CREAVA_ADMIN_EMAILS ??
    process.env.NEXT_PUBLIC_CREAVA_ADMIN_EMAILS ??
    "";
  return raw
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email: string | undefined | null): boolean {
  if (!email) return false;
  return getAdminEmailsFromEnv().includes(email.trim().toLowerCase());
}
