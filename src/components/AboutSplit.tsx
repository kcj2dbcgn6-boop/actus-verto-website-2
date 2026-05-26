import Image from 'next/image';
import Link from 'next/link';
import styles from './AboutSplit.module.css';

export default function AboutSplit() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.imgWrap}>
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&auto=format&fit=crop&q=80"
            alt="Actus Verto team"
            fill
            sizes="50vw"
            style={{ objectFit: 'cover' }}
          />
        </div>
        <div className={styles.content}>
          <span className="section-label">Who We Are</span>
          <h2 className={styles.headline}>Practitioners first. <em>Consultants second.</em></h2>
          <p className={styles.body}>Actus Verto was founded on a simple belief: that the best transformation advice comes from people who have lived the challenge themselves. Our team brings senior operating experience from within the sectors we serve, not just advisory backgrounds.</p>
          <p className={styles.body}>That difference shows in how we work — shoulder-to-shoulder with your people, building capability that remains long after we leave.</p>
          <div className={styles.stats}>
            {[
              { num: '20+', label: 'Years experience' },
              { num: '100+', label: 'Engagements' },
              { num: 'UK & Spain', label: 'Offices' },
            ].map((s) => (
              <div key={s.label}>
                <div className={styles.statNum}>{s.num}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
          <Link href="/who-we-are" className="btn-white">Meet the team</Link>
        </div>
      </div>
    </section>
  );
}
