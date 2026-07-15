import Link from 'next/link';
import Image from 'next/image';

export default function AVLogo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" style={{ display: 'inline-block', lineHeight: 0 }}>
      <Image
        src={dark ? '/logo.png' : '/logo-dark.png'}
        alt="Actus Verto"
        width={160}
        height={63}
        priority
        style={{ width: '160px', height: 'auto' }}
      />
    </Link>
  );
}
