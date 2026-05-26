import styles from './StatsBand.module.css';
const STATS = [
  { num: '150+', label: 'Engagements delivered' },
  { num: '£200m+', label: 'Client value generated' },
  { num: '98%', label: 'Client satisfaction score' },
  { num: '5', label: 'Sectors served' },
];
export default function StatsBand() {
  return (
    <section className={styles.band}>
      <div className="container">
        <div className={styles.grid}>
          {STATS.map((s) => (
            <div key={s.label} className={styles.item}>
              <div className={styles.num}>{s.num}</div>
              <div className={styles.label}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
