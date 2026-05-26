import Link from 'next/link';
import styles from './IntappStrip.module.css';
export default function IntappStrip() {
  return (
    <section className={styles.strip}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.badge}>Certified Partner</div>
          <p className={styles.text}>Actus Verto is a certified <strong>Intapp implementation partner</strong>, delivering Intapp Dealcloud, Intake, Walls and Time across law firms and professional services businesses in the US, UK and Europe.</p>
          <Link href="/services#intapp-implementation" className="btn-primary" style={{ fontSize: 13, whiteSpace: 'nowrap' }}>Intapp services →</Link>
        </div>
      </div>
    </section>
  );
}
