import type { Metadata } from 'next';
import Link from 'next/link';
import { SERVICES } from '@/lib/data';
import CTASection from '@/components/CTASection';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Services – Actus Verto',
  description: 'Our capabilities span the full transformation lifecycle — from strategy and design through to implementation and embedding.',
};

export default function ServicesPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <span className="section-label">What We Do</span>
          <h1>Our <em>capabilities</em></h1>
          <p>We work across the full transformation lifecycle — from strategy and design through to implementation and embedding — bringing the right expertise at every stage.</p>
        </div>
      </div>

      <section className={styles.section}>
        <div className="container">
          {SERVICES.map((s, i) => (
            <div key={s.slug} id={s.slug} className={styles.serviceBlock}>
              <div className={styles.serviceHeader}>
                <div className={styles.num}>{s.num}</div>
                <h2 className={styles.name}>{s.name}</h2>
              </div>
              <div className={styles.serviceBody}>
                <p className={styles.lead}>{s.short}</p>
                <p className={styles.detail}>{s.long}</p>
                <Link href="/contact" className="btn-primary" style={{ display: 'inline-block', marginTop: 20 }}>
                  Discuss this service →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
