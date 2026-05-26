import Link from 'next/link';
import styles from './Statement.module.css';

export default function Statement() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.inner}>
          <h2 className={styles.headline}>
            Transformation that sticks. <em>Not just strategy on a slide.</em>
          </h2>
          <div className={styles.right}>
            <p className={styles.body}>
              At Actus Verto, we believe that <strong>genuine transformation is built in the room, not delivered in a report.</strong> We work alongside your teams, transferring knowledge and capability at every step so that the change outlasts our engagement.
            </p>
            <p className={styles.body}>
              Our practitioners bring deep sector experience — drawn from senior operational roles — and the rigour to translate insight into sustainable action.
            </p>
            <Link href="/who-we-are" className="btn-white">How we work</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
