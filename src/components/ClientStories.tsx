'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { CASE_STUDIES } from '@/lib/data';
import styles from './ClientStories.module.css';

const TABS = ['All', 'Legal', 'Financial Services', 'Insurance', 'Public Sector'];

const SECTOR_MAP: Record<string, string> = {
  'Legal': 'Professional Services',
  'Financial Services': 'Financial Services',
  'Insurance': 'Insurance',
  'Public Sector': 'Public Sector',
};

export default function ClientStories() {
  const [activeTab, setActiveTab] = useState('All');

  const filtered = activeTab === 'All'
    ? CASE_STUDIES
    : CASE_STUDIES.filter((c) => c.sector.includes(SECTOR_MAP[activeTab] ?? activeTab));

  const featured = filtered.find((c) => c.featured) ?? filtered[0];
  const rest = filtered.filter((c) => c !== featured);

  return (
    <section className={styles.section} id="case-studies">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-label">Client Stories</span>
            <h2 className="section-title">Impact <em>we&apos;ve delivered</em></h2>
          </div>
          <Link href="/thinking#case-studies" className="view-all-link">All case studies</Link>
        </div>

        {/* Tabs */}
        <div className={styles.tabNav}>
          {TABS.map((t) => (
            <button
              key={t}
              className={`${styles.tab} ${activeTab === t ? styles.active : ''}`}
              onClick={() => setActiveTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className={styles.grid}>
          {featured && (
            <div className={styles.featuredCard}>
              <div className={styles.featImg}>
                <Image src={featured.img} alt={featured.title} fill sizes="600px" style={{ objectFit: 'cover' }} />
              </div>
              <div className={styles.featContent}>
                <div className={styles.sector}>{featured.sector}</div>
                <h3 className={styles.featTitle}>{featured.title}</h3>
                <p className={styles.body}>{featured.body}</p>
                <div className={styles.results}>
                  {featured.results.map((r) => (
                    <div key={r.label}>
                      <div className={styles.resultNum}>{r.num}</div>
                      <div className={styles.resultLabel}>{r.label}</div>
                    </div>
                  ))}
                </div>
                <Link href="/thinking#case-studies" className={styles.storyLink}>Read the full story →</Link>
              </div>
            </div>
          )}
          {rest.map((c) => (
            <div key={c.title} className={styles.card}>
              <div className={styles.sector}>{c.sector}</div>
              <h3 className={styles.cardTitle}>{c.title}</h3>
              <p className={styles.body}>{c.body}</p>
              <div className={styles.results}>
                {c.results.map((r) => (
                  <div key={r.label}>
                    <div className={styles.resultNum}>{r.num}</div>
                    <div className={styles.resultLabel}>{r.label}</div>
                  </div>
                ))}
              </div>
              <Link href="/thinking#case-studies" className={styles.storyLink}>Read the case study →</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
