import type { Metadata } from 'next';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Modern Slavery Act Statement – Actus Verto',
  description: 'Actus Verto Limited Modern Slavery Act transparency statement.',
};

export default function ModernSlaveryPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="page-hero-eyebrow">Legal</p>
          <h1 className="page-hero-title">Modern Slavery Act Statement</h1>
          <p className="page-hero-sub">Financial year ending December 2025</p>
        </div>
      </div>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.inner}>

            <h2>1. Introduction</h2>
            <p>This statement is made pursuant to section 54 of the Modern Slavery Act 2015 and sets out the steps that Actus Verto Limited (&ldquo;Actus Verto&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) has taken during the financial year ending December 2025 to ensure that modern slavery and human trafficking are not taking place in our business or supply chains.</p>

            <h2>2. Our Business</h2>
            <p>Actus Verto Limited is a technology and management consulting firm incorporated in England and Wales, with offices in Manchester, UK and Barcelona, Spain. We provide advisory, transformation and technology consulting services to organisations across regulated industries including financial services, insurance, legal, utilities, and the public sector.</p>
            <p>Our workforce consists of experienced consultants and business services professionals. We do not operate in sectors typically associated with high modern slavery risk, and our business model does not rely on low-skilled or seasonal labour.</p>

            <h2>3. Our Supply Chains</h2>
            <p>Our supply chains are relatively limited and primarily consist of:</p>
            <ul>
              <li>Professional services providers (legal, accounting, insurance).</li>
              <li>Technology and software vendors.</li>
              <li>Office facilities and business services suppliers.</li>
              <li>Recruitment and staffing agencies.</li>
            </ul>
            <p>The majority of our suppliers are based in the UK or other developed economies with robust legal frameworks protecting against forced labour and human trafficking.</p>

            <h2>4. Policies in Relation to Slavery and Human Trafficking</h2>
            <p>Actus Verto is committed to acting ethically and with integrity in all our business relationships. We have implemented and maintain the following policies that support our commitment to combating modern slavery:</p>
            <ul>
              <li><strong>Code of Conduct:</strong> sets out the standards of behaviour we expect from all employees and contractors, including zero tolerance for modern slavery.</li>
              <li><strong>Recruitment Policy:</strong> ensures all recruitment is conducted ethically, with right-to-work checks carried out for all employees in compliance with UK law.</li>
              <li><strong>Whistleblowing Policy:</strong> provides a safe and confidential mechanism for employees and third parties to raise concerns about unethical behaviour, including suspected modern slavery.</li>
              <li><strong>Supplier Code of Conduct:</strong> sets out our expectations of suppliers in relation to labour rights, fair wages and working conditions.</li>
            </ul>

            <h2>5. Due Diligence</h2>
            <p>We take the following steps to identify and address the risk of modern slavery in our operations and supply chains:</p>
            <ul>
              <li>Conducting right-to-work checks for all employees prior to commencement of employment.</li>
              <li>Screening new suppliers against our Supplier Code of Conduct and assessing their risk profile before engagement.</li>
              <li>Including anti-slavery and anti-trafficking provisions in our standard supplier contracts.</li>
              <li>Maintaining visibility of our first-tier supply chain and seeking transparency from suppliers on their own supply chains where appropriate.</li>
            </ul>

            <h2>6. Risk Assessment</h2>
            <p>We have assessed the risk of modern slavery in our business as low, given the nature of our professional services operations, the highly skilled profile of our workforce, and the predominantly UK and Western European composition of our supply chain. We continue to monitor this assessment as our business grows and evolves.</p>

            <h2>7. Training and Awareness</h2>
            <p>We provide awareness training to employees on modern slavery and human trafficking, including how to identify warning signs and how to report concerns. Our senior leadership team takes responsibility for ensuring compliance with this statement and the Modern Slavery Act 2015.</p>

            <h2>8. Key Performance Indicators</h2>
            <p>We measure the effectiveness of our approach through the following indicators:</p>
            <ul>
              <li>100% completion of right-to-work checks for new hires.</li>
              <li>All new supplier engagements subject to our Supplier Code of Conduct review.</li>
              <li>Zero substantiated reports of modern slavery in our business or supply chains.</li>
            </ul>

            <h2>9. Approval</h2>
            <p>This statement has been approved by the Board of Directors of Actus Verto Limited and is reviewed annually. It is signed on behalf of the Board by:</p>
            <div className={styles.signature}>
              <p><strong>Darren Ingles</strong><br />CEO/COO, Actus Verto Limited<br />May 2026</p>
            </div>

            <h2>10. Contact</h2>
            <p>If you have any questions about this statement or wish to report a concern, please contact us at <a href="mailto:info@actusverto.com">info@actusverto.com</a>.</p>

          </div>
        </div>
      </section>
    </>
  );
}
