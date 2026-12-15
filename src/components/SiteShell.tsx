"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE, waLink, type NavItem } from "@/lib/site";

function Logo() {
  return (
    <span className="logo">
      <img className="logo-img" src={SITE.logoSrc} alt={SITE.name} />
    </span>
  );
}

const Icons = {
  phone: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z" />
    </svg>
  ),
  ig: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  ),
  wa: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.3-.5.1-1 .1-1.7-.1a15 15 0 0 1-1.5-.6 12 12 0 0 1-4.6-4c-.3-.5-1-1.5-1-2.8s.7-2 1-2.3a1 1 0 0 1 .7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6a9 9 0 0 0 1.6 2 8 8 0 0 0 2.4 1.5c.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.4.2.5.3a2 2 0 0 1-.1 1.2z" />
    </svg>
  ),
};

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPortal = pathname.startsWith("/portal") || pathname.startsWith("/login");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSubs, setOpenSubs] = useState<Record<string, boolean>>({});
  const [scrolled, setScrolled] = useState(false);
  const [splashState, setSplashState] = useState<"show" | "hide" | "gone">("show");

  // Splash screen (once per session on public pages)
  useEffect(() => {
    if (isPortal) {
      setSplashState("gone");
      return;
    }
    const seen = sessionStorage.getItem("splashSeen");
    const duration = seen ? 250 : 1400;
    const t1 = setTimeout(() => {
      setSplashState("hide");
      sessionStorage.setItem("splashSeen", "1");
    }, duration);
    const t2 = setTimeout(() => setSplashState("gone"), duration + 650);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [isPortal]);

  // Header scroll state & Escape key
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.classList.toggle("no-scroll", menuOpen);
    return () => document.body.classList.remove("no-scroll");
  }, [menuOpen]);

  // Close menu on route change & re-trigger scroll reveal observer
  useEffect(() => {
    setMenuOpen(false);
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  if (isPortal) {
    return <>{children}</>;
  }

  const isActive = (item: NavItem) =>
    item.href === pathname || (item.children || []).some((c) => c.href === pathname);

  const toggleSub = (label: string) =>
    setOpenSubs((prev) => ({ ...prev, [label]: !prev[label] }));

  return (
    <>
      {splashState !== "gone" && (
        <div id="splash" className={splashState === "hide" ? "hide" : ""}>
          <Logo />
          <div className="bars">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      )}

      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <div className="inner">
          <Link href="/" aria-label={SITE.name}>
            <Logo />
          </Link>
          <nav className="main-nav">
            <ul>
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={isActive(item) ? "active" : ""}>
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="dropdown">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className={c.href === pathname ? "active" : ""}>
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <button
            className={`burger${menuOpen ? " open" : ""}`}
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <nav className={`mobile-menu${menuOpen ? " open" : ""}`}>
        <ul>
          {NAV.map((item) =>
            item.children ? (
              <li key={item.href}>
                <button
                  type="button"
                  className={`sub-toggle${isActive(item) ? " active" : ""}${openSubs[item.label] ? " open" : ""}`}
                  onClick={() => toggleSub(item.label)}
                >
                  {item.label}
                </button>
                <ul
                  className="sub"
                  style={{ maxHeight: openSubs[item.label] ? "400px" : "0px" }}
                >
                  <li>
                    <Link href={item.href}>{item.label} Overview</Link>
                  </li>
                  {item.children
                    .filter((c) => c.href !== item.href)
                    .map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className={c.href === pathname ? "active" : ""}>
                          {c.label}
                        </Link>
                      </li>
                    ))}
                </ul>
              </li>
            ) : (
              <li key={item.href}>
                <Link href={item.href} className={isActive(item) ? "active" : ""}>
                  {item.label}
                </Link>
              </li>
            )
          )}
        </ul>
      </nav>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Logo />
              <p className="footer-tagline">{SITE.tagline}</p>
              <div className="socials">
                <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  {Icons.ig}
                </a>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  {Icons.phone}
                </a>
                {SITE.email && (
                  <a href={`mailto:${SITE.email}`} aria-label="Email">
                    {Icons.mail}
                  </a>
                )}
              </div>
            </div>
            <div>
              <h4>Explore</h4>
              <ul>
                <li><Link href="/about-us">About Us</Link></li>
                <li><Link href="/education-system">Education System</Link></li>
                <li><Link href="/experience">Viology Experience</Link></li>
                <li><Link href="/the-gift-of-music">The Gift of Music</Link></li>
                <li><Link href="/career-business">Career &amp; Business</Link></li>
                <li><Link href="/login">Portal Login</Link></li>
              </ul>
            </div>
            <div>
              <h4>Programs</h4>
              <ul>
                <li><Link href="/regular">Regular</Link></li>
                <li><Link href="/fun-class">Fun Class</Link></li>
                <li><Link href="/diploma">Diploma</Link></li>
                <li><Link href="/children-with-special-needs">Special Needs</Link></li>
                <li><Link href="/baby-class">Baby Class</Link></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                <li><p>{SITE.address}</p></li>
                <li><a href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a></li>
                {SITE.email && (
                  <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
                )}
                <li>
                  <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
                    @{SITE.instagram}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>&copy; {SITE.year} {SITE.name}. All rights reserved.</span>
            <span>{SITE.tagline}</span>
          </div>
        </div>
      </footer>

      <div className="contact-bar">
        <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          {Icons.ig}
        </a>
        {SITE.email ? (
          <a href={`mailto:${SITE.email}`} aria-label="Email">
            {Icons.mail}
          </a>
        ) : (
          <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            {Icons.wa}
          </a>
        )}
      </div>

      <a
        className="wa-float"
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
      >
        {Icons.wa}
      </a>
    </>
  );
}
