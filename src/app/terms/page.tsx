import type { Metadata } from 'next';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Terms of Service – Actus Verto',
  description: 'Terms of Service for Actus Verto Limited.',
};

export default function TermsPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="page-hero-eyebrow">Legal</p>
          <h1 className="page-hero-title">Terms of Service</h1>
          <p className="page-hero-sub">Last updated: May 2026</p>
        </div>
      </div>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.inner}>

            <h2>1. Introduction</h2>
            <p>These Terms of Service (&ldquo;Terms&rdquo;) govern your use of the Actus Verto website at <strong>actusverto.com</strong> (the &ldquo;Site&rdquo;) and any services provided by Actus Verto Limited (&ldquo;Actus Verto&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;). By accessing or using our Site, you agree to be bound by these Terms. If you do not agree, please do not use our Site.</p>

            <h2>2. About Us</h2>
            <p>Actus Verto Limited is a company incorporated in England and Wales. Our registered office is at 23 Farnworth Street, Widnes, WA8 9LH, United Kingdom. We provide technology and management consulting services to organisations across the UK and internationally.</p>

            <h2>3. Use of the Site</h2>
            <p>You may use the Site for lawful purposes only. You must not use the Site in any way that breaches any applicable local, national or international law or regulation, or in any way that is unlawful or fraudulent. You agree not to:</p>
            <ul>
              <li>Reproduce, duplicate, copy or re-sell any part of our Site in contravention of these Terms.</li>
              <li>Access without authority, interfere with, damage or disrupt any part of our Site or any network or equipment used in the provision of our Site.</li>
              <li>Transmit any unsolicited or unauthorised advertising or promotional material.</li>
              <li>Knowingly transmit any data, send or upload any material that contains viruses, Trojan horses, or any other harmful programs.</li>
            </ul>

            <h2>4. Intellectual Property</h2>
            <p>All content on this Site, including but not limited to text, graphics, logos, icons, images and software, is the property of Actus Verto Limited or its content suppliers and is protected by applicable intellectual property laws. You may not reproduce, distribute or create derivative works from any content on this Site without our prior written permission.</p>

            <h2>5. Disclaimer of Warranties</h2>
            <p>The Site and its content are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without any warranties of any kind, either express or implied. We do not warrant that the Site will be uninterrupted, error-free or free of viruses or other harmful components. The information published on our Site is provided for general information purposes only and does not constitute professional advice.</p>

            <h2>6. Limitation of Liability</h2>
            <p>To the fullest extent permitted by law, Actus Verto Limited shall not be liable for any indirect, incidental, special, consequential or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses, resulting from your access to or use of (or inability to access or use) the Site.</p>

            <h2>7. Third-Party Links</h2>
            <p>Our Site may contain links to third-party websites or services that are not owned or controlled by Actus Verto. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party websites. We encourage you to review the terms and privacy policies of any third-party sites you visit.</p>

            <h2>8. Privacy</h2>
            <p>Your use of the Site is also governed by our Privacy Policy, which is incorporated into these Terms by reference. Please review our Privacy Policy to understand our practices regarding the collection and use of your personal information.</p>

            <h2>9. Changes to These Terms</h2>
            <p>We reserve the right to amend these Terms at any time. We will notify users of any material changes by updating the &ldquo;Last updated&rdquo; date at the top of this page. Your continued use of the Site following any changes constitutes your acceptance of the revised Terms.</p>

            <h2>10. Governing Law</h2>
            <p>These Terms shall be governed by and construed in accordance with the laws of England and Wales. Any disputes arising under or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts of England and Wales.</p>

            <h2>11. Contact Us</h2>
            <p>If you have any questions about these Terms, please contact us at <a href="mailto:info@actusverto.com">info@actusverto.com</a>.</p>

          </div>
        </div>
      </section>
    </>
  );
}
