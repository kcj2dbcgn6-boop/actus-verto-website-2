import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Careers – Actus Verto',
  description:
    'Join the Actus Verto team. We are always looking for talented people who share our passion for transformation.',
};

const WHY_AV = [
  {
    icon: '🧠',
    title: 'Work with the best',
    desc: 'Our team brings senior operational experience from within the sectors we serve — you will learn from people who have genuinely done it.',
  },
  {
    icon: '🌍',
    title: 'Global reach',
    desc: 'With offices in Manchester and Barcelona and clients across the world, you will work on high-impact engagements with an international dimension.',
  },
  {
    icon: '🚀',
    title: 'Real responsibility',
    desc: 'We are a focused team, which means you get meaningful work from day one — not years of support roles before you get near a client.',
  },
  {
    icon: '📈',
    title: 'Grow fast',
    desc: 'We invest in our people with structured development, mentoring from senior practitioners, and a clear path to progression.',
  },
];

export default function CareersPage() {
  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="container">
          <p className="page-hero-eyebrow">Careers</p>
          <h1 className="page-hero-title">
            Build something<br />
            <em>worth building</em>
          </h1>
          <p className="page-hero-sub">
            We are a team of practitioners, strategists and technologists united by a single
            purpose: helping organisations navigate change and emerge stronger.
          </p>
        </div>
      </div>

      {/* Why Actus Verto */}
      <section className={styles.whySection}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Why Actus Verto?</h2>
          <p className={styles.sectionSub}>
            We are not a typical consulting firm. We are small enough to be agile, experienced
            enough to lead, and ambitious enough to keep raising the bar.
          </p>
          <div className={styles.whyGrid}>
            {WHY_AV.map((item) => (
              <div key={item.title} className={styles.whyCard}>
                <div className={styles.whyIcon}>{item.icon}</div>
                <div className={styles.whyBar} />
                <h3 className={styles.whyTitle}>{item.title}</h3>
                <p className={styles.whyDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className={styles.rolesSection}>
        <div className="container">
          <div className={styles.rolesInner}>
            <div className={styles.rolesLeft}>
              <h2 className={styles.sectionTitle}>Open roles</h2>
              <p className={styles.sectionSub}>
                Our current vacancies are listed on our careers portal. Roles span consulting,
                technology, and business services — at analyst through to director level.
              </p>
              <a
                href="https://actusverto.bamboohr.com/careers"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.rolesBtn}
              >
                View all open roles →
              </a>
            </div>
            <div className={styles.rolesRight}>
              <div className={styles.portalCard}>
                <div className={styles.portalIcon}>🔗</div>
                <div className={styles.portalTitle}>Actus Verto Careers Portal</div>
                <div className={styles.portalDesc}>
                  Powered by BambooHR — search and apply for current openings directly.
                </div>
                <a
                  href="https://actusverto.bamboohr.com/careers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.portalLink}
                >
                  actusverto.bamboohr.com/careers
                </a>
                <div className={styles.portalNote}>Opens in a new tab</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Speculative applications */}
      <section className={styles.specSection}>
        <div className="container">
          <div className={styles.specInner}>
            <h2 className={styles.specTitle}>Don&rsquo;t see the right role?</h2>
            <p className={styles.specBody}>
              We are always interested in hearing from exceptional people, even when we do not
              have a live vacancy that matches. If you believe you have something to offer,
              send us a speculative application and we will keep your details on file.
            </p>
            <div className={styles.specActions}>
              <Link href="/contact" className="btn-primary">
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
