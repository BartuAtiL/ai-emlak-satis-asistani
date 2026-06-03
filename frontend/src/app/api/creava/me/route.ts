import { NextResponse } from "next/server";
import { isCreavaAdmin } from "@/lib/creava/admin";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ admin: false });
  }

  const admin = await isCreavaAdmin(supabase, user.id, user.email);
  return NextResponse.json({ admin });
}
