import type { Metadata } from "next";
import { Unbounded, Inter, Comfortaa } from "next/font/google";
import { SITE } from "@/lib/site";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-unbounded",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
});

const comfortaa = Comfortaa({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-comfortaa",
});

export const metadata: Metadata = {
  title: {
    default: `Home | ${SITE.name}`,
    template: `%s | ${SITE.name}`,
  },
  description: `${SITE.name} — ${SITE.tagline}. Kursus musik dengan kurikulum terstruktur di Parongpong, Bandung Barat.`,
  icons: {
    icon: SITE.logoSrc,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${unbounded.variable} ${inter.variable} ${comfortaa.variable}`}>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
