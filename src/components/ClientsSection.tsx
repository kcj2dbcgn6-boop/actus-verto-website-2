import styles from './ClientsSection.module.css';
const CLIENTS = ['Allen & Overy','Barclays','Lloyd\'s','HMRC','National Grid','Freshfields'];
export default function ClientsSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.label}>Trusted by leading organisations</div>
        <div className={styles.grid}>
          {CLIENTS.map((c) => <div key={c} className={styles.item}>{c}</div>)}
        </div>
      </div>
    </section>
  );
}
