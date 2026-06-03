"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function SignOutButton({ className = "" }: { className?: string }) {
  const router = useRouter();

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/auth/login?next=/admin/applications");
    router.refresh();
  }

  return (
    <button type="button" onClick={signOut} className={className}>
      Çıkış yap ve başka hesapla dene
    </button>
  );
}
