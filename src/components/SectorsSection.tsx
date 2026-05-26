import Image from 'next/image';
import Link from 'next/link';
import { SECTORS } from '@/lib/data';
import styles from './SectorsSection.module.css';

export default function SectorsSection() {
  return (
    <section className={styles.section} id="sectors">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-label">Sectors</span>
            <h2 className="section-title">Where <em>we specialise</em></h2>
          </div>
          <Link href="/sectors" className="view-all-link">All sectors</Link>
        </div>
        <div className={styles.grid}>
          {SECTORS.map((s) => (
            <Link key={s.slug} href={`/sectors/${s.slug}`} className={styles.card}>
              <div className={styles.imgWrap}>
                <Image src={s.img} alt={s.name} fill sizes="260px" style={{ objectFit: 'cover' }} />
                <div className={styles.imgOverlay} />
                <div className={styles.imgLabel}>{s.name}</div>
              </div>
              <div className={styles.body}>
                <p className={styles.desc}>{s.short}</p>
                <span className={styles.link}>Explore</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
