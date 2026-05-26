import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Support – Actus Verto',
  description:
    'Access the Actus Verto client support portal, raise a ticket, or get in touch with our team.',
};

const SUPPORT_OPTIONS = [
  {
    icon: '🎫',
    title: 'Raise a ticket',
    desc: 'Log a new support request via our portal. Our team will triage and respond within one business day.',
    href: 'https://www.hubspot.actusverto.com/tickets-view?status=all&view=my_tickets&offset=0',
    cta: 'Open portal',
    external: true,
  },
  {
    icon: '📋',
    title: 'View your tickets',
    desc: 'Check the status of existing requests, add updates, and track resolution progress in real time.',
    href: 'https://www.hubspot.actusverto.com/tickets-view?status=all&view=my_tickets&offset=0',
    cta: 'View my tickets',
    external: true,
  },
  {
    icon: '💬',
    title: 'Contact us directly',
    desc: 'For urgent matters or general enquiries, reach out to our team through the contact page.',
    href: 'mailto:support@actusverto.com',
    cta: 'Get in touch',
    external: true,
  },
];

export default function SupportPage() {
  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="container">
          <p className="page-hero-eyebrow">Client Support</p>
          <h1 className="page-hero-title">
            We&rsquo;re here<br />
            <em>when you need us</em>
          </h1>
          <p className="page-hero-sub">
            Access your support portal, raise a new ticket, or track an existing request.
            Our team is committed to fast, transparent, and effective resolution.
          </p>
        </div>
      </div>

      {/* Support options */}
      <section className={styles.optionsSection}>
        <div className="container">
          <div className={styles.optionsGrid}>
            {SUPPORT_OPTIONS.map((opt) =>
              opt.external ? (
                <a
                  key={opt.title}
                  href={opt.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.optionCard}
                >
                  <div className={styles.optionIcon}>{opt.icon}</div>
                  <div className={styles.optionBar} />
                  <h2 className={styles.optionTitle}>{opt.title}</h2>
                  <p className={styles.optionDesc}>{opt.desc}</p>
                  <span className={styles.optionCta}>{opt.cta} →</span>
                </a>
              ) : (
                <Link key={opt.title} href={opt.href} className={styles.optionCard}>
                  <div className={styles.optionIcon}>{opt.icon}</div>
                  <div className={styles.optionBar} />
                  <h2 className={styles.optionTitle}>{opt.title}</h2>
                  <p className={styles.optionDesc}>{opt.desc}</p>
                  <span className={styles.optionCta}>{opt.cta} →</span>
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      {/* Portal CTA */}
      <section className={styles.portalSection}>
        <div className="container">
          <div className={styles.portalInner}>
            <div className={styles.portalLeft}>
              <h2 className={styles.portalTitle}>Support portal</h2>
              <p className={styles.portalBody}>
                Our client support portal is powered by HubSpot. All your tickets, history and
                correspondence are accessible in one place — available 24/7.
              </p>
              <a
                href="https://www.hubspot.actusverto.com/tickets-view?status=all&view=my_tickets&offset=0"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.portalBtn}
              >
                Go to support portal →
              </a>
            </div>
            <div className={styles.portalRight}>
              <div className={styles.portalCard}>
                <div className={styles.portalCardIcon}>🔗</div>
                <div className={styles.portalCardTitle}>Actus Verto Support Portal</div>
                <div className={styles.portalCardDesc}>
                  Powered by HubSpot — manage all your support requests in one place.
                </div>
                <a
                  href="https://www.hubspot.actusverto.com/tickets-view?status=all&view=my_tickets&offset=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.portalCardLink}
                >
                  hubspot.actusverto.com
                </a>
                <div className={styles.portalCardNote}>Opens in a new tab</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLA info band */}
      <section className={styles.slaSection}>
        <div className="container">
          <div className={styles.slaGrid}>
            {[
              { label: 'P1 – Critical', time: '2 hours', desc: 'Service down / data loss risk' },
              { label: 'P2 – High', time: '4 hours', desc: 'Major function impaired' },
              { label: 'P3 – Medium', time: '1 business day', desc: 'Partial impact, workaround available' },
              { label: 'P4 – Low', time: '3 business days', desc: 'General query or enhancement' },
            ].map((s) => (
              <div key={s.label} className={styles.slaCard}>
                <div className={styles.slaLabel}>{s.label}</div>
                <div className={styles.slaTime}>{s.time}</div>
                <div className={styles.slaDesc}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
