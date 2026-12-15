"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { SITE } from "@/lib/site";
import { createClient } from "@/lib/supabase/client";

export function PortalShell({
  roleLabel,
  userEmail,
  children,
}: {
  roleLabel: string;
  userEmail: string;
  children: React.ReactNode;
}) {
  const router = useRouter();

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="portal-wrap">
      <header className="portal-nav">
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Link href="/">
            <img className="logo-img" src={SITE.logoSrc} alt={SITE.name} />
          </Link>
          <span className="badge">{roleLabel}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontSize: 14, color: "var(--gray)" }}>{userEmail}</span>
          <button
            type="button"
            className="btn btn-outline"
            style={{ padding: "8px 16px", fontSize: 14 }}
            onClick={signOut}
          >
            Sign Out
          </button>
        </div>
      </header>
      <div className="portal-main">
        <div className="container">{children}</div>
      </div>
    </div>
  );
}
