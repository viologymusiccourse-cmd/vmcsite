import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { WhatsAppForm } from "@/components/WhatsAppForm";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactUsPage() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1800&q=70&auto=format&fit=crop')" }}>
        <div className="container reveal">
          <div className="breadcrumb"><Link href="/">Home</Link> / Contact Us</div>
          <p className="eyebrow">Contact Us</p>
          <h1>Contact</h1>
          <p className="lead">Ada pertanyaan atau ingin booking trial class? Hubungi kami.</p>
        </div>
      </section>

      <section>
        <div className="container split reveal" style={{ alignItems: "start" }}>
          <div>
            <div className="gold-line" />
            <h2 className="section-title">Get in Touch</h2>
            <ul className="info-list" style={{ marginTop: 28 }}>
              <li>
                <span className="ic">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" /></svg>
                </span>
                <div><small>Address</small><span>{SITE.address}</span></div>
              </li>
              <li>
                <span className="ic">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
                </span>
                <div><small>Phone / WhatsApp</small><a href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a></div>
              </li>
              {SITE.email && (
                <li>
                  <span className="ic">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z" /></svg>
                  </span>
                  <div><small>Email</small><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
                </li>
              )}
              <li>
                <span className="ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
                </span>
                <div><small>Instagram</small><a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">@{SITE.instagram}</a></div>
              </li>
            </ul>
          </div>

          <WhatsAppForm heading="Pesan dari website Viology (Contact Us)" successText="Thanks for submitting!">
            <div className="row">
              <div><label>First Name</label><input name="First Name" required /></div>
              <div><label>Last Name</label><input name="Last Name" /></div>
            </div>
            <div><label>No. WhatsApp / Email (opsional)</label><input name="Kontak" /></div>
            <div><label>Message</label><textarea name="Message" required /></div>
          </WhatsAppForm>
        </div>
      </section>
    </>
  );
}
