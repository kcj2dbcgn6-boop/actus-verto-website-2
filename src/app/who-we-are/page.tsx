import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { TEAM } from '@/lib/data';
import CTASection from '@/components/CTASection';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Who We Are – Actus Verto',
  description: 'Practitioners first, consultants second. Learn about Actus Verto\'s story, values and leadership team.',
};

const VALUES = [
  { title: 'Practitioners first', desc: 'Our consultants are drawn from senior operational roles within the sectors we serve. We know the challenge because we have lived it.' },
  { title: 'Outcomes over outputs', desc: 'We measure success by the lasting impact on your organisation, not by the quality of our reports. If it doesn\'t stick, it doesn\'t count.' },
  { title: 'Honest challenge', desc: 'We tell our clients what they need to hear, not what they want to hear. Constructive challenge is central to how we build trust.' },
  { title: 'Knowledge transfer', desc: 'We build capability in your people at every stage so that the change outlasts our engagement. Dependency is not our goal.' },
];

export default function WhoWeArePage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <span className="section-label">Who We Are</span>
          <h1>Practitioners first. <em>Consultants second.</em></h1>
          <p>Actus Verto was founded on the belief that the best transformation advice comes from people who have lived the challenge. We combine sector experience with consulting rigour to drive lasting change.</p>
        </div>
      </div>

      {/* Story */}
      <section className={styles.storySection} id="story">
        <div className="container">
          <div className={styles.storyGrid}>
            <div className={styles.storyImg}>
              <Image src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=80" alt="Our story" fill sizes="600px" style={{ objectFit: 'cover' }} />
            </div>
            <div className={styles.storyContent}>
              <span className="section-label">Our Story</span>
              <h2 className={styles.storyTitle}>Built by people <em>who have been in your seat</em></h2>
              <p>Actus Verto was founded over two decades ago by practitioners who had led major transformation programmes from within professional services firms and regulated businesses. Frustrated by the gap between strategic advice and practical delivery, we set out to build a different kind of consulting firm.</p>
              <p>Today, we operate from offices in the UK and Spain, serving clients across Legal, Financial Services, Insurance, Utilities &amp; Energy and Public Sector. Our team of consultants all bring deep operational experience from within the sectors we serve.</p>
              <p>The name Actus Verto — Latin for &#39;act and transform&#39; — reflects our founding conviction: that real transformation only happens through action, not analysis.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={styles.valuesSection} id="values">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">What Drives Us</span>
              <h2 className="section-title">Our <em>values</em></h2>
            </div>
          </div>
          <div className={styles.valuesGrid}>
            {VALUES.map((v) => (
              <div key={v.title} className={styles.valueCard}>
                <div className={styles.valueBar} />
                <h3 className={styles.valueTitle}>{v.title}</h3>
                <p className={styles.valueDesc}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className={styles.teamSection} id="team">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">Leadership</span>
              <h2 className="section-title">Meet <em>the team</em></h2>
            </div>
          </div>
          <div className={styles.teamGrid}>
            {TEAM.map((m) => (
              <div key={m.name} className={styles.teamCard}>
                <div className={styles.teamPhoto}>
                  <Image src={m.img} alt={m.name} fill sizes="280px" style={{ objectFit: 'cover' }} />
                  <div className={styles.teamReveal} />
                </div>
                <div className={styles.teamInfo}>
                  <div className={styles.teamName}>{m.name}</div>
                  <div className={styles.teamRole}>{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className={styles.officesSection} id="offices">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">Where We Are</span>
              <h2 className="section-title">Our <em>offices</em></h2>
            </div>
          </div>
          <div className={styles.officesGrid}>
            {[
              { city: 'London', country: 'United Kingdom', address: '20 Fenchurch Street, London, EC3M 3AZ', flag: '🇬🇧' },
              { city: 'Madrid', country: 'Spain', address: 'Paseo de la Castellana 89, 28046 Madrid', flag: '🇪🇸' },
            ].map((o) => (
              <div key={o.city} className={styles.officeCard}>
                <div className={styles.officeFlag}>{o.flag}</div>
                <h3 className={styles.officeCity}>{o.city}</h3>
                <div className={styles.officeCountry}>{o.country}</div>
                <p className={styles.officeAddress}>{o.address}</p>
                <Link href="/contact" className={styles.officeLink}>Get in touch →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
