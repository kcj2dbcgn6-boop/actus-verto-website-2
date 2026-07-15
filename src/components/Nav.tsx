'use client';
import Link from 'next/link';
import AVLogo from './AVLogo';
import styles from './Nav.module.css';

const NAV_ITEMS = [
  {
    label: 'Who We Are',
    href: '/who-we-are',
    children: [
      { label: 'Our Story', href: '/who-we-are#story' },
      { label: 'Leadership Team', href: '/who-we-are#team' },
      { label: 'Our Values', href: '/who-we-are#values' },
      { label: 'Offices', href: '/who-we-are#offices' },
      { label: 'Careers', href: '/careers' },
    ],
    featured: { label: "Over 5 years of transforming the worlds leading organisations", link: "/who-we-are" },
  },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Business Transformation', href: '/services#business-transformation' },
      { label: 'Operating Model Design', href: '/services#operating-model-design' },
      { label: 'Technology Strategy', href: '/services#technology-strategy' },
      { label: 'Change Management', href: '/services#change-management' },
      { label: 'Regulatory & Compliance', href: '/services#regulatory-compliance' },
      { label: 'Intapp Implementation', href: '/services#intapp-implementation' },
    ],
    featured: { label: 'Why professional services firms are falling behind on digital maturity?', link: '/thinking/digital-maturity-gap' },
  },
  {
    label: 'Sectors',
    href: '/sectors',
    children: [
      { label: 'Professional Services', href: '/sectors/legal' },
      { label: 'Financial Services', href: '/sectors/financial-services' },
      { label: 'Insurance', href: '/sectors/insurance' },
      { label: 'Utilities & Energy', href: '/sectors/utilities-energy' },
      { label: 'Public Sector', href: '/sectors/public-sector' },
    ],
    featured: { label: 'The operating model redesign imperative: five principles for 2026', link: '/thinking/operating-model-principles-2026' },
  },
  {
    label: 'Our Thinking',
    href: '/thinking',
    children: [
      { label: 'Reports & Whitepapers', href: '/thinking#reports' },
      { label: 'Articles & Opinions', href: '/thinking#articles' },
      { label: 'Events', href: '/thinking#events' },
    ],
    featured: { label: 'Why 70% of transformations fail — and what the successful ones have in common', link: '/thinking/transformation-failure' },
  },
  { label: 'Careers', href: '/careers', children: [] },
  { label: 'Support', href: '/support', children: [] },
];

export default function Nav() {
  return (
    <>
      {/* Utility bar */}
      <div className={styles.utilBar}>
        <div className={`container ${styles.utilInner}`}>
          <Link href="#">UK</Link>
          <span className={styles.sep}>|</span>
          <Link href="#">Spain</Link>
          <span className={styles.sep}>|</span>
          <a href="https://app.secfix.com/trust/actusverto/a47588a21e2d494fa6e96340e6c4253f" target="_blank" rel="noopener noreferrer">Trust Centre</a>
          <span className={styles.sep}>|</span>
          <Link href="/thinking">Blog</Link>
          <span className={styles.sep}>|</span>
          <a href="https://www.linkedin.com/company/actusverto" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </div>
      </div>

      {/* Main nav */}
      <nav className={styles.nav}>
        <div className={`container ${styles.inner}`}>
          {/* Logo */}
          <div className={styles.logoWrap}>
            <AVLogo />
          </div>

          {/* Links */}
          <ul className={styles.links}>
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className={styles.navItem}>
                <Link href={item.href} className={styles.navLink}>
                  {item.label}
                  {item.children.length > 0 && <span className={styles.arrow} />}
                </Link>

                {item.children.length > 0 && (
                  <div className={styles.megaMenu}>
                    <div className={styles.megaCol}>
                      <div className={styles.megaColTitle}>
                        {item.label === 'Who We Are' ? 'About' : item.label}
                      </div>
                      {item.children.map((child) => (
                        <Link key={child.label} href={child.href} className={styles.megaLink}>
                          {child.label}
                        </Link>
                      ))}
                    </div>
                    {item.featured && (
                      <div className={styles.megaFeatured}>
                        <div className={styles.featLabel}>Featured</div>
                        <div className={styles.featTitle}>{item.featured.label}</div>
                        <Link href={item.featured.link} className={styles.featLink}>Read more →</Link>
                      </div>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Right */}
          <div className={styles.navRight}>
            <button className={styles.searchBtn} aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </button>
            <a href="mailto:info@actusverto.com" className={styles.navCta}>Let&apos;s Connect</a>
          </div>
        </div>
      </nav>
    </>
  );
}
