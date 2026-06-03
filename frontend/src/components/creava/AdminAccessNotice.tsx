"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function Notice() {
  const searchParams = useSearchParams();
  if (searchParams.get("error") !== "admin_required") return null;

  return (
    <div className="border-b border-amber-200 bg-amber-50 px-4 py-3 text-center text-sm text-amber-950">
      <p>Admin paneline erişim reddedildi.</p>
      <Link
        href="/access-denied"
        className="mt-1 inline-block font-medium underline underline-offset-2"
      >
        Detayları gör ve tekrar dene
      </Link>
    </div>
  );
}

export function AdminAccessNotice() {
  return (
    <Suspense fallback={null}>
      <Notice />
    </Suspense>
  );
}
