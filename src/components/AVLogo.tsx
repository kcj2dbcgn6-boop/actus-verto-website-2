import Link from 'next/link';
import styles from './AVLogo.module.css';

export default function AVLogo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className={styles.logo}>
      <span className={styles.text}>
        <span className={styles.actus}>actus</span><span className={styles.verto}>verto</span>
      </span>
    </Link>
  );
}
