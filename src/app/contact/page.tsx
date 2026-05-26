'use client';
import styles from './page.module.css';

export default function ContactPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <span className="section-label">Get In Touch</span>
          <h1>Let&apos;s <em>connect</em></h1>
          <p>Tell us about your challenge and one of our practitioners will be in touch within one business day.</p>
        </div>
      </div>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.grid}>
            {/* Form */}
            <div className={styles.formWrap}>
              <h2 className={styles.formTitle}>Send us a message</h2>
              <form className={styles.form}>
                <div className={styles.row2}>
                  <div className={styles.field}>
                    <label className={styles.label}>First name</label>
                    <input type="text" className={styles.input} placeholder="Jane" />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Last name</label>
                    <input type="text" className={styles.input} placeholder="Smith" />
                  </div>
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Work email</label>
                  <input type="email" className={styles.input} placeholder="jane@organisation.com" />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Organisation</label>
                  <input type="text" className={styles.input} placeholder="Your organisation" />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>How can we help?</label>
                  <textarea className={styles.textarea} rows={5} placeholder="Tell us about your challenge or what you would like to discuss..." />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Area of interest</label>
                  <select className={styles.select}>
                    <option value="">Select a service or sector</option>
                    <optgroup label="Services">
                      <option>Business Transformation</option>
                      <option>Operating Model Design</option>
                      <option>Technology Strategy</option>
                      <option>Change Management</option>
                      <option>Regulatory &amp; Compliance</option>
                      <option>Intapp Implementation</option>
                    </optgroup>
                    <optgroup label="Sectors">
                      <option>Legal &amp; Legal Tech</option>
                      <option>Financial Services</option>
                      <option>Insurance</option>
                      <option>Utilities &amp; Energy</option>
                      <option>Public Sector</option>
                    </optgroup>
                  </select>
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', textAlign: 'center' }}>
                  Send message
                </button>
              </form>
            </div>

            {/* Sidebar */}
            <div className={styles.sidebar}>
              <div className={styles.sideCard}>
                <div className={styles.sideIcon}>📍</div>
                <h3 className={styles.sideTitle}>Manchester</h3>
                <p className={styles.sideText}>1 Spinningfields Square<br />Manchester, M2 3AE<br />United Kingdom</p>
              </div>
              <div className={styles.sideCard}>
                <div className={styles.sideIcon}>📍</div>
                <h3 className={styles.sideTitle}>Barcelona</h3>
                <p className={styles.sideText}>Carrer de Provença 123<br />08008 Barcelona<br />Spain</p>
              </div>
              <div className={styles.sideCard}>
                <div className={styles.sideIcon}>✉️</div>
                <h3 className={styles.sideTitle}>Email us directly</h3>
                <p className={styles.sideText}><a href="mailto:hello@actusverto.com" className={styles.sideLink}>hello@actusverto.com</a></p>
              </div>
              <div className={styles.sideCard}>
                <div className={styles.sideIcon}>💼</div>
                <h3 className={styles.sideTitle}>Follow us</h3>
                <p className={styles.sideText}><a href="https://www.linkedin.com/company/actusverto" target="_blank" rel="noopener noreferrer" className={styles.sideLink}>LinkedIn ↗</a></p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
