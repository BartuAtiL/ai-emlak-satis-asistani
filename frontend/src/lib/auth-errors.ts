import type { AuthError } from "@supabase/supabase-js";

const MESSAGES: Record<string, string> = {
  email_address_invalid:
    "Bu e-posta adresi kabul edilmiyor. Gmail, Outlook vb. gerçek bir adres kullanın (test@example.com çalışmaz).",
  email_address_not_authorized:
    "Supabase varsayılan e-posta servisi yalnızca organizasyon üyelerine mail gönderir. Dashboard → Authentication → Email → «Confirm email» kapatın veya özel SMTP ekleyin.",
  email_exists: "Bu e-posta zaten kayıtlı. Giriş yapmayı deneyin.",
  user_already_exists: "Bu e-posta zaten kayıtlı. Giriş yapmayı deneyin.",
  signup_disabled: "Kayıt kapalı. Supabase → Authentication → Providers → Email bölümünü kontrol edin.",
  weak_password: "Şifre en az 6 karakter olmalı.",
  invalid_credentials: "E-posta veya şifre hatalı.",
  over_request_rate_limit: "Çok fazla deneme. Birkaç dakika bekleyin.",
};

export function formatAuthError(error: AuthError | null): string {
  if (!error) return "Bilinmeyen hata";
  const code = (error as AuthError & { code?: string }).code;
  if (code && MESSAGES[code]) return MESSAGES[code];
  return error.message;
}
