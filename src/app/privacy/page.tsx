import type { Metadata } from 'next';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Privacy Policy – Actus Verto',
  description: 'Privacy Policy for Actus Verto Limited — how we collect, use and protect your personal data.',
};

export default function PrivacyPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="page-hero-eyebrow">Legal</p>
          <h1 className="page-hero-title">Privacy Policy</h1>
          <p className="page-hero-sub">Last updated: May 2026</p>
        </div>
      </div>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.inner}>

            <h2>1. Who We Are</h2>
            <p>Actus Verto Limited (&ldquo;Actus Verto&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is a company incorporated in England and Wales. Our registered office is at 23 Farnworth Street, Widnes, WA8 9LH, United Kingdom. We are the data controller responsible for your personal data collected through this website.</p>
            <p>If you have any questions about this Privacy Policy or our data practices, please contact us at <a href="mailto:info@actusverto.com">info@actusverto.com</a>.</p>

            <h2>2. What Data We Collect</h2>
            <p>We may collect and process the following categories of personal data:</p>
            <ul>
              <li><strong>Identity data:</strong> first name, last name, job title, company name.</li>
              <li><strong>Contact data:</strong> email address, telephone number, postal address.</li>
              <li><strong>Technical data:</strong> IP address, browser type and version, time zone setting, browser plug-in types and versions, operating system and platform, and other technology on the devices you use to access this Site.</li>
              <li><strong>Usage data:</strong> information about how you use our Site, products and services.</li>
              <li><strong>Communications data:</strong> your preferences in receiving communications from us and your communication preferences.</li>
            </ul>

            <h2>3. How We Collect Your Data</h2>
            <p>We collect personal data through the following means:</p>
            <ul>
              <li><strong>Direct interactions:</strong> when you complete a contact form, send us an email, or correspond with us by phone or in writing.</li>
              <li><strong>Automated technologies:</strong> as you interact with our Site, we may automatically collect technical and usage data. We collect this data using cookies and similar technologies.</li>
              <li><strong>Third parties:</strong> we may receive personal data about you from analytics providers, advertising networks, and search information providers.</li>
            </ul>

            <h2>4. How We Use Your Data</h2>
            <p>We use your personal data for the following purposes:</p>
            <ul>
              <li>To respond to enquiries and provide information about our services.</li>
              <li>To manage our relationship with you, including notifying you about changes to our terms or privacy policy.</li>
              <li>To administer and protect our business and this Site.</li>
              <li>To deliver relevant website content to you and measure the effectiveness of our communications.</li>
              <li>To comply with a legal or regulatory obligation.</li>
            </ul>

            <h2>5. Legal Basis for Processing</h2>
            <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
            <ul>
              <li><strong>Legitimate interests:</strong> where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
              <li><strong>Contractual necessity:</strong> where we need to perform a contract we are about to enter into or have entered into with you.</li>
              <li><strong>Legal obligation:</strong> where we need to comply with a legal obligation.</li>
              <li><strong>Consent:</strong> where you have given us consent to process your data for a specific purpose.</li>
            </ul>

            <h2>6. Data Sharing</h2>
            <p>We do not sell your personal data to third parties. We may share your personal data with:</p>
            <ul>
              <li>Service providers who provide IT and system administration services.</li>
              <li>Professional advisers including lawyers, bankers, auditors and insurers.</li>
              <li>Regulators and other authorities who require reporting of processing activities in certain circumstances.</li>
            </ul>
            <p>We require all third parties to respect the security of your personal data and to treat it in accordance with the law.</p>

            <h2>7. International Transfers</h2>
            <p>We do not routinely transfer your personal data outside the UK or European Economic Area. Where such transfers are necessary, we ensure appropriate safeguards are in place in accordance with UK GDPR requirements.</p>

            <h2>8. Data Retention</h2>
            <p>We will only retain your personal data for as long as necessary to fulfil the purposes we collected it for, including for the purposes of satisfying any legal, accounting, or reporting requirements. To determine the appropriate retention period, we consider the amount, nature and sensitivity of the personal data, the potential risk of harm from unauthorised use or disclosure, and applicable legal requirements.</p>

            <h2>9. Your Rights</h2>
            <p>Under UK data protection law, you have rights including:</p>
            <ul>
              <li><strong>Right of access:</strong> the right to request a copy of the personal data we hold about you.</li>
              <li><strong>Right to rectification:</strong> the right to ask us to correct inaccurate or incomplete personal data.</li>
              <li><strong>Right to erasure:</strong> the right to ask us to delete your personal data in certain circumstances.</li>
              <li><strong>Right to restrict processing:</strong> the right to ask us to restrict the processing of your personal data in certain circumstances.</li>
              <li><strong>Right to data portability:</strong> the right to receive your personal data in a structured, commonly used and machine-readable format.</li>
              <li><strong>Right to object:</strong> the right to object to the processing of your personal data where we rely on legitimate interests.</li>
            </ul>
            <p>To exercise any of these rights, please contact us at <a href="mailto:info@actusverto.com">info@actusverto.com</a>. You also have the right to lodge a complaint with the Information Commissioner&rsquo;s Office (ICO) at <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">ico.org.uk</a>.</p>

            <h2>10. Cookies</h2>
            <p>Our Site uses cookies and similar tracking technologies to distinguish you from other users. This helps us to provide you with a good experience when you browse our Site and allows us to improve it. For detailed information on the cookies we use and the purposes for which we use them, please see our Cookie Policy.</p>

            <h2>11. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. We will notify you of any significant changes by updating the &ldquo;Last updated&rdquo; date at the top of this page. We encourage you to review this policy periodically.</p>

            <h2>12. Contact Us</h2>
            <p>For any questions, concerns or requests regarding this Privacy Policy or your personal data, please contact us at <a href="mailto:info@actusverto.com">info@actusverto.com</a> or by post at: Actus Verto Limited, 23 Farnworth Street, Widnes, WA8 9LH, United Kingdom.</p>

          </div>
        </div>
      </section>
    </>
  );
}
