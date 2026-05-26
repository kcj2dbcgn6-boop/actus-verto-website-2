import Link from 'next/link';
import AVLogo from './AVLogo';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          {/* Brand */}
          <div className={styles.brand}>
            <AVLogo dark />
            <p>Management consulting specialists for professional services firms. Operating from the UK and Spain.</p>
            <div className={styles.socials}>
              <a href="https://www.linkedin.com/company/actusverto" target="_blank" rel="noopener noreferrer" className={styles.social}>in</a>
              <a href="#" className={styles.social}>tw</a>
            </div>
          </div>

          {/* Col 2 */}
          <div className={styles.col}>
            <div className={styles.colTitle}>Services</div>
            <Link href="/services#business-transformation">Business Transformation</Link>
            <Link href="/services#operating-model-design">Operating Model Design</Link>
            <Link href="/services#technology-strategy">Technology Strategy</Link>
            <Link href="/services#change-management">Change Management</Link>
            <Link href="/services#regulatory-compliance">Regulatory &amp; Compliance</Link>
            <Link href="/services#intapp-implementation">Intapp Implementation</Link>
          </div>

          {/* Col 3 */}
          <div className={styles.col}>
            <div className={styles.colTitle}>Sectors</div>
            <Link href="/sectors/legal">Legal &amp; Legal Tech</Link>
            <Link href="/sectors/financial-services">Financial Services</Link>
            <Link href="/sectors/insurance">Insurance</Link>
            <Link href="/sectors/utilities-energy">Utilities &amp; Energy</Link>
            <Link href="/sectors/public-sector">Public Sector</Link>
          </div>

          {/* Col 4 */}
          <div className={styles.col}>
            <div className={styles.colTitle}>Company</div>
            <Link href="/who-we-are">Who We Are</Link>
            <Link href="/who-we-are#team">Leadership Team</Link>
            <Link href="/thinking">Our Thinking</Link>
            <Link href="/thinking#case-studies">Case Studies</Link>
            <Link href="/who-we-are#careers">Careers</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Actus Verto Ltd. All rights reserved.</span>
          <div className={styles.legal}>
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Cookie Policy</Link>
            <Link href="#">Terms of Use</Link>
            <Link href="#">Modern Slavery Act</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
