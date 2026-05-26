import Link from 'next/link';
import styles from './AVLogo.module.css';

export default function AVLogo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className={styles.logo}>
      <span className={styles.text} style={{ color: dark ? '#fff' : 'var(--dark)' }}>
        actus<span>verto</span>
      </span>
    </Link>
  );
}
