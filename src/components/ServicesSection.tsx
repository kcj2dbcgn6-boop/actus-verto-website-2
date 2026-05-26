import Link from 'next/link';
import { SERVICES } from '@/lib/data';
import styles from './ServicesSection.module.css';

export default function ServicesSection() {
  return (
    <section className={styles.section} id="services">
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.intro}>
            <span className="section-label">What We Do</span>
            <h2 className="section-title" style={{ marginBottom: 20 }}>Our <em>capabilities</em></h2>
            <p>We work across the full transformation lifecycle — from strategy and design through to implementation and embedding — bringing the right expertise at every stage.</p>
            <Link href="/services" className="btn-primary" style={{ marginTop: 28, display: 'inline-block' }}>All services</Link>
          </div>
          <div className={styles.list}>
            {SERVICES.map((s) => (
              <Link href={`/services#${s.slug}`} key={s.slug} className={styles.row}>
                <div>
                  <div className={styles.num}>{s.num}</div>
                  <div className={styles.name}>{s.name}</div>
                </div>
                <div className={styles.desc}>{s.short}</div>
                <div className={styles.arrow}>→</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
