import { redirect } from "next/navigation";
import { AdminNav } from "@/components/creava/admin/AdminNav";
import { isCreavaAdmin } from "@/lib/creava/admin";
import { createClient } from "@/lib/supabase/server";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login?next=/admin/applications");
  }

  const admin = await isCreavaAdmin(supabase, user.id, user.email);
  if (!admin) {
    redirect("/access-denied");
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <AdminNav />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
