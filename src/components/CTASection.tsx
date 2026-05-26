'use client';
import Link from 'next/link';
import styles from './CTASection.module.css';
export default function CTASection() {
  return (
    <section className={styles.section} id="contact">
      <div className="container">
        <div className={styles.inner}>
          <div>
            <h2 className={styles.headline}>Ready to <em>transform</em><br />what&apos;s possible?</h2>
            <p className={styles.sub}>Speak with one of our practitioners to explore how Actus Verto can help your organisation navigate its most complex challenges.</p>
          </div>
          <div className={styles.right}>
            <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
              <input type="email" className={styles.input} placeholder="Enter your work email" />
              <button type="submit" className={styles.submit}>Get in touch</button>
            </form>
            <div className={styles.divider}>— OR —</div>
            <Link href="/contact" className="btn-orange-outline" style={{ display: 'block', textAlign: 'center' }}>Schedule a conversation</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
