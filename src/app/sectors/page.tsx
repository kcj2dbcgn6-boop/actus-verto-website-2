import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SECTORS } from '@/lib/data';
import CTASection from '@/components/CTASection';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Sectors – Actus Verto',
  description: 'Deep sector expertise across Legal, Financial Services, Insurance, Utilities & Energy, and Public Sector.',
};

export default function SectorsPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <span className="section-label">Sectors</span>
          <h1>Where <em>we specialise</em></h1>
          <p>We bring deep sector expertise to every engagement — understanding the regulatory context, operating model norms and transformation challenges specific to each industry.</p>
        </div>
      </div>

      <section className={styles.section}>
        <div className="container">
          {SECTORS.map((s) => (
            <div key={s.slug} id={s.slug} className={styles.sectorBlock}>
              <div className={styles.imgWrap}>
                <Image src={s.img} alt={s.name} fill sizes="480px" style={{ objectFit: 'cover' }} />
              </div>
              <div className={styles.content}>
                <span className="section-label">{s.name}</span>
                <h2 className={styles.name}>{s.name}</h2>
                <p className={styles.short}>{s.short}</p>
                <p className={styles.detail}>{s.description}</p>
                <Link href="/contact" className="btn-primary" style={{ display: 'inline-block', marginTop: 24 }}>
                  Talk to our {s.name} team →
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
