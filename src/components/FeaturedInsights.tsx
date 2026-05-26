import Link from 'next/link';
import Image from 'next/image';
import { INSIGHTS } from '@/lib/data';
import styles from './FeaturedInsights.module.css';

export default function FeaturedInsights() {
  const featured = INSIGHTS.slice(0, 3);
  return (
    <section className={styles.section} id="thinking">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-label">Our Thinking</span>
            <h2 className="section-title">Featured <em>insights</em></h2>
          </div>
          <Link href="/thinking" className="view-all-link">All insights</Link>
        </div>
        <div className="card-grid-3">
          {featured.map((item) => (
            <article key={item.slug} className={styles.card}>
              <div className={styles.imgWrap}>
                <Image src={item.img} alt={item.title} fill sizes="420px" style={{ objectFit: 'cover' }} />
              </div>
              <div className={styles.body}>
                <div className={styles.tag}>{item.tag}</div>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.desc}>{item.desc}</p>
                <Link href={`/thinking/${item.slug}`} className={styles.cardLink}>
                  Read the {item.type.toLowerCase()} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
