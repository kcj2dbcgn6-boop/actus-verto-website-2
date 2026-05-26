import Link from 'next/link';
import styles from './AVLogo.module.css';

export default function AVLogo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className={styles.logo}>
      <svg viewBox="0 0 340 282" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.mark}>
        <polygon points="5,259 45,277 158,21 118,3" fill="#ef6c10" />
        <polygon points="158,2 118,22 162,112 202,92" fill="#ef6c10" />
        <polygon points="159,74 118,90 190,273 231,257" fill="#4580bf" />
        <polygon points="190,257 230,273 335,20 295,4" fill="#4580bf" />
      </svg>
      <span className={styles.text} style={{ color: dark ? '#fff' : 'var(--dark)' }}>
        actus<span>verto</span>
      </span>
    </Link>
  );
}
