import type { SupabaseClient } from "@supabase/supabase-js";
import { isAdminEmail } from "./admin-emails";

export { getAdminEmailsFromEnv, isAdminEmail } from "./admin-emails";

export async function isCreavaAdmin(
  supabase: SupabaseClient,
  userId: string,
  email: string | undefined | null
): Promise<boolean> {
  if (isAdminEmail(email)) return true;

  const { data: profile } = await supabase
    .from("profiles")
    .select("is_creava_admin")
    .eq("id", userId)
    .maybeSingle();

  return profile?.is_creava_admin === true;
}

export const SOLD_BEFORE_LABELS: Record<string, string> = {
  yes: "Evet",
  no: "Hayır",
  planning: "Yakında planlıyorum",
};
