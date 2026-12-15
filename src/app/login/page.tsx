"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { SITE } from "@/lib/site";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const configured = isSupabaseConfigured();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!configured) return;
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { error: err } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (err) {
      setError(err.message);
      return;
    }
    router.push("/portal");
    router.refresh();
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <Link href="/">
          <img className="logo-img" src={SITE.logoSrc} alt={SITE.name} />
        </Link>
        <h2 style={{ fontSize: "1.5rem", textAlign: "center", marginBottom: 6 }}>Portal Login</h2>
        <p style={{ textAlign: "center", color: "var(--gray)", fontSize: 14, marginBottom: 24 }}>
          Super Admin · Admin · Student &amp; Parent
        </p>

        {!configured && (
          <div className="alert-warn">
            <strong>Supabase belum dihubungkan.</strong> Salin <code>.env.example</code> menjadi{" "}
            <code>.env.local</code>, isi URL &amp; Anon Key Supabase, lalu jalankan{" "}
            <code>supabase/schema.sql</code>.
          </div>
        )}

        {error && <div className="alert-err">{error}</div>}

        <form className="form" onSubmit={onSubmit}>
          <div>
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              required
              disabled={!configured}
            />
          </div>
          <div>
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              disabled={!configured}
            />
          </div>
          <button className="btn btn-gold" type="submit" disabled={!configured || loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: 22, fontSize: 14, color: "var(--gray)" }}>
          <Link href="/" style={{ color: "var(--gold)" }}>← Kembali ke Website</Link>
        </p>
      </div>
    </div>
  );
}
