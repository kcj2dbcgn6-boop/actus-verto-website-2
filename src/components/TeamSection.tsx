import Image from 'next/image';
import Link from 'next/link';
import { TEAM } from '@/lib/data';
import styles from './TeamSection.module.css';

export default function TeamSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-label">Leadership</span>
            <h2 className="section-title">Meet <em>our team</em></h2>
          </div>
          <Link href="/who-we-are#team" className="view-all-link">All team</Link>
        </div>
        <div className={styles.grid}>
          {TEAM.map((m) => (
            <div key={m.name} className={styles.card}>
              <div className={styles.photo}>
                <Image src={m.img} alt={m.name} fill sizes="220px" style={{ objectFit: 'cover' }} />
                <div className={styles.reveal} />
              </div>
              <div className={styles.info}>
                <div className={styles.name}>{m.name}</div>
                <div className={styles.role}>{m.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
