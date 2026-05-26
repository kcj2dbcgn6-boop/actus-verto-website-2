import styles from './ClientsSection.module.css';

const CLIENTS = [
  { name: 'Engie', url: 'https://www.engie.com' },
  { name: 'Hargreaves Lansdown', url: 'https://www.hl.co.uk' },
  { name: 'Intapp', url: 'https://www.intapp.com' },
  { name: 'Kaluza', url: 'https://www.kaluza.com' },
  { name: 'South Staffordshire', url: 'https://www.south-staffordshire.com' },
  { name: 'Electricity North West', url: 'https://www.enwl.co.uk' },
];

export default function ClientsSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.label}>Trusted by leading organisations</div>
        <div className={styles.grid}>
          {CLIENTS.map((c) => (
            <a
              key={c.name}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.item}
            >
              {c.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
