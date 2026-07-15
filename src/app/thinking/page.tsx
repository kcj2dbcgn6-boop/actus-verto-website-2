import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { INSIGHTS, CASE_STUDIES } from '@/lib/data';
import CTASection from '@/components/CTASection';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Our Thinking – Actus Verto',
  description: 'Reports, articles, case studies and insights from the Actus Verto team.',
};

export default function ThinkingPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <span className="section-label">Our Thinking</span>
          <h1>Insights &amp; <em>perspectives</em></h1>
          <p>Reports, articles, case studies and perspectives from our practitioners — drawn from decades of experience in the sectors we serve.</p>
        </div>
      </div>

      {/* Insights grid */}
      <section className={styles.section} id="reports">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">Latest</span>
              <h2 className="section-title">Reports &amp; <em>articles</em></h2>
            </div>
          </div>
          <div className={styles.insightsGrid}>
            {INSIGHTS.map((item) => (
              <article key={item.slug} className={styles.card}>
                <div className={styles.cardImg}>
                  <Image src={item.img} alt={item.title} fill sizes="400px" style={{ objectFit: 'cover' }} />
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.cardMeta}>
                    <span className={styles.tag}>{item.tag}</span>
                    <span className={styles.type}>{item.type}</span>
                  </div>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDesc}>{item.desc}</p>
                  <Link href={`/thinking/${item.slug}`} className={styles.cardLink}>Read {item.type.toLowerCase()} →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section className={styles.csSection} id="case-studies" style={{ display: "none" }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">Evidence</span>
              <h2 className="section-title">Case <em>studies</em></h2>
            </div>
          </div>
          <div className={styles.csGrid}>
            {CASE_STUDIES.map((c) => (
              <div key={c.title} className={styles.csCard}>
                <div className={styles.csImg}>
                  <Image src={c.img} alt={c.title} fill sizes="400px" style={{ objectFit: 'cover' }} />
                </div>
                <div className={styles.csBody}>
                  <div className={styles.tag}>{c.sector}</div>
                  <h3 className={styles.csTitle}>{c.title}</h3>
                  <p className={styles.csText}>{c.body}</p>
                  <div className={styles.csResults}>
                    {c.results.map((r) => (
                      <div key={r.label}>
                        <div className={styles.resultNum}>{r.num}</div>
                        <div className={styles.resultLabel}>{r.label}</div>
                      </div>
                    ))}
                  </div>
                  <Link href="#" className={styles.cardLink}>Read the full story →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
