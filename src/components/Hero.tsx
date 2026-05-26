import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.img} />
      <div className={styles.overlay} />
      <div className="container">
        <div className={styles.content}>
          <div className={styles.eyebrow}>Global Technology Consulting</div>
          <h1 className={styles.headline}>
            We navigate complexity.<br />
            <em>So you can</em> build what matters most.
          </h1>
          <p className={styles.sub}>
            Specialists in business transformation for leading organisations across the world. We combine deep sector knowledge with pragmatic delivery to drive lasting change.
          </p>
          <div className={styles.actions}>
            <Link href="/contact" className="btn-primary">Work with us</Link>
            <Link href="/thinking" className="btn-ghost">Our thinking</Link>
          </div>
        </div>
      </div>
      <div className={styles.strip}>
        <div className="container">
          <div className={styles.stripInner}>
            {[
              { num: '20+', label: 'Years of expertise' },
              { num: '100+', label: 'Engagements delivered' },
              { num: '5', label: 'Sectors served' },
              { num: '98%', label: 'Client satisfaction' },
            ].map((s) => (
              <div key={s.label} className={styles.stat}>
                <div className={styles.statNum}>{s.num}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
