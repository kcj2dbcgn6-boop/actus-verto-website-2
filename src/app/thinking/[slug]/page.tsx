import type { Metadata } from 'next';
import Link from 'next/link';
import { INSIGHTS } from '@/lib/data';
import styles from './page.module.css';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const insight = INSIGHTS.find((i) => i.slug === params.slug);
  return {
    title: insight ? `${insight.title} – Actus Verto` : 'Insight – Actus Verto',
    description: insight?.desc ?? '',
  };
}

export function generateStaticParams() {
  return INSIGHTS.map((i) => ({ slug: i.slug }));
}

/* ── Digital Maturity Gap Article ──────────────────────────────────────── */
function DigitalMaturityArticle() {
  return (
    <>
      {/* Hero */}
      <div className={styles.articleHero}>
        <div className="container">
          <div className={styles.heroMeta}>
            <span className={styles.tag}>Digital Maturity</span>
            <span className={styles.metaText}>May 2026 &nbsp;·&nbsp; 8 min read &nbsp;·&nbsp; Based on analysis of 120 firms</span>
          </div>
          <h1 className={styles.heroTitle}>
            Why Professional Services Firms Are <em>Falling Behind</em> on Digital Maturity
          </h1>
          <p className={styles.heroStandfirst}>
            Our analysis of 120 firms reveals a widening gap between digital ambition and operational reality — and what the leaders are doing differently.
          </p>
          <div className={styles.heroStats}>
            {[
              { num: '120', label: 'Firms analysed' },
              { num: '67%', label: 'Report digital ambition exceeds execution' },
              { num: '3×', label: 'Leaders outperform laggards on efficiency' },
              { num: '4', label: 'Core failure patterns identified' },
            ].map((s) => (
              <div key={s.label} className={styles.stat}>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Body */}
      <section className={styles.layout}>
        <div className="container">
          <div className={styles.layoutInner}>
            <article className={styles.article}>

              <p className={styles.introGraf}>
                There is no shortage of ambition in professional services. From law firms to accountancies, consultancies to financial advisors, every leadership conversation touches technology. Transformation roadmaps are drawn. Budgets are allocated. Announcements are made. And yet, when you look at what has actually changed in how these firms operate, the picture is far less impressive.
              </p>

              <p>Over the past twelve months, we undertook a structured analysis of 120 professional services firms spanning legal, accountancy, consulting, and financial services sectors. We assessed each across five dimensions of digital maturity: process automation, data intelligence, client experience, operational integration, and change capability. What we found was not a story of failure, exactly — it was something more instructive than that. It was a story of <strong>structural gaps between ambition and execution</strong>, and the specific patterns that explain why the gap persists.</p>

              <div className={styles.dataBox}>
                <div className={styles.dataBoxTitle}>Key Findings at a Glance</div>
                <div className={styles.dataGrid}>
                  <div>
                    <span className={styles.dataNum}>67%</span>
                    <span className={styles.dataDesc}>of firms report their digital strategy outpaces their actual capability</span>
                  </div>
                  <div>
                    <span className={styles.dataNum}>41%</span>
                    <span className={styles.dataDesc}>have invested in platforms they describe as underutilised</span>
                  </div>
                  <div>
                    <span className={styles.dataNum}>22%</span>
                    <span className={styles.dataDesc}>score as digitally mature across all five dimensions</span>
                  </div>
                </div>
              </div>

              <h2 id="ambition-gap">The Ambition Gap Is Real — and Growing</h2>

              <p>Two-thirds of the firms in our sample acknowledged that their stated digital strategy was more advanced than their operational reality. This is not simply a matter of timing — roadmaps taking longer than expected. In the majority of cases, the gap has been stable or growing for two or more years. Ambition is outpacing execution structurally, not temporarily.</p>

              <p>The reasons vary, but certain patterns emerge with striking consistency. The first is the <strong>technology-first trap</strong>: firms that invested in platforms before defining the processes those platforms were meant to serve. A document management system, a CRM, a practice management tool — each can be transformational or merely expensive, depending entirely on how clearly the underlying workflow is understood and redesigned before implementation begins. We found that firms with strong process definition before platform deployment were 2.4 times more likely to report high utilisation of their tools.</p>

              <div className={styles.pullQuote}>
                <p>The firms that fell furthest behind were not the ones that invested too little. They were the ones that invested in technology without first investing in clarity.</p>
                <cite>— Actus Verto Digital Maturity Report, 2026</cite>
              </div>

              <h2 id="four-patterns">The Four Failure Patterns We Keep Seeing</h2>

              <p>Across the 120 firms, four structural patterns account for the majority of digital maturity stagnation. They are distinct in their cause but compound each other in their effect.</p>

              <ul className={styles.findingsList}>
                {[
                  {
                    n: '1', title: 'Platform proliferation without integration',
                    body: 'Firms acquire tools to solve point problems — a contract management system here, a business development tracker there — without a governing architecture. Over time, data becomes siloed, duplication grows, and the cumulative overhead of managing disconnected systems erodes the productivity gains those tools were meant to deliver. We found the average firm in our sample was running 11 separate digital tools with fewer than 30% connected via any form of integration.',
                  },
                  {
                    n: '2', title: 'Change managed as project, not capability',
                    body: 'Digital transformation is treated as a finite initiative with a start date and an end date, rather than as a continuous organisational capability. When the project concludes, the team disbands, the momentum dissipates, and the next cycle starts from near-zero. Mature firms build internal change capability that persists beyond individual initiatives.',
                  },
                  {
                    n: '3', title: 'Governance that cannot move at digital speed',
                    body: 'In many firms, change approval processes designed for building refurbishment or major financial commitments are applied unchanged to software configuration and workflow adjustments. The result is that small, low-risk changes take weeks or months to clear governance, teams lose momentum, and vendors lose confidence.',
                  },
                  {
                    n: '4', title: 'The context problem in resourcing',
                    body: 'Firms often attempt to accelerate delivery by adding resource — either internal headcount or external consultants — without accounting for the context gap. In complex, integrated environments like Intapp or similar practice management platforms, a skilled consultant who does not know the specific configuration and data model can slow delivery as much as accelerate it during the ramp period.',
                  },
                ].map((f) => (
                  <li key={f.n} className={styles.findingItem}>
                    <span className={styles.findingNum}>{f.n}</span>
                    <span className={styles.findingText}>
                      <strong>{f.title}</strong>
                      {f.body}
                    </span>
                  </li>
                ))}
              </ul>

              <div className={styles.sectionRule}>Analysis</div>

              <h2 id="sector-differences">Where the Sectors Diverge</h2>

              <p>Maturity is not evenly distributed across professional services subsectors. Legal firms score highest on data security and compliance-related digital capability — driven by regulatory pressure — but lowest on process automation and client-facing digital experience. Accountancy and financial services firms tend to lead on data integration and reporting but lag on change velocity. Consulting firms show the widest variance: the most digitally sophisticated firms in our sample were consultancies, as were some of the least.</p>

              <div className={styles.dataBox}>
                <div className={styles.dataBoxTitle}>Digital Maturity by Sector — Average Score (0–100)</div>
                {[
                  { label: 'Financial Services', score: 68 },
                  { label: 'Consulting', score: 61 },
                  { label: 'Accountancy', score: 54 },
                  { label: 'Legal', score: 47 },
                ].map((s) => (
                  <div key={s.label} className={styles.maturityWrap}>
                    <div className={styles.maturityLabel}><span>{s.label}</span><span>{s.score}</span></div>
                    <div className={styles.maturityBar}>
                      <div className={styles.maturityFill} style={{ width: `${s.score}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <h2 id="what-leaders-do">What the Leaders Are Doing Differently</h2>

              <p>The 22% of firms that score as digitally mature across all five dimensions are not operating with more budget, more headcount, or more favourable technology options. The differences are structural and behavioural. We identified five consistent characteristics that distinguish leaders from the pack.</p>

              {[
                {
                  title: '1. They define outcomes before they select technology',
                  body: 'Leaders start every initiative with a clear definition of the operational outcome they are trying to achieve and the metrics that will confirm they have achieved it. Technology selection follows from that, not the other way around. This sounds obvious but remains the exception rather than the rule.',
                },
                {
                  title: '2. They structure work in discrete, deliverable packets',
                  body: 'Rather than large-scale transformations with distant end-states, leaders break delivery into clearly scoped work packets with explicit acceptance criteria. Each packet is a self-contained unit of value. This gives stakeholders visibility, creates natural review points, and allows priorities to be adjusted without derailing the programme.',
                },
                {
                  title: '3. They build and retain contextual knowledge',
                  body: 'The most mature firms treat contextual knowledge — deep understanding of their specific systems, configurations, data structures and workflows — as a strategic asset. They invest in maintaining it, whether through a trained internal team, a long-term managed service, or structured knowledge transfer processes.',
                },
                {
                  title: '4. They separate change delivery from business-as-usual support',
                  body: 'Leaders maintain a clear architectural separation between the pipeline for change and the support function for operational issues. When these are conflated, reactive support invariably cannibalises the change pipeline, and delivery velocity drops.',
                },
                {
                  title: '5. They treat digital maturity as a commercial advantage, not a compliance exercise',
                  body: 'Perhaps the sharpest distinction: leaders connect their digital capability to client outcomes and competitive positioning. They can articulate the commercial value of their investments — in speed, in quality, in client experience. Laggards tend to frame digital investment primarily in terms of cost reduction or risk mitigation.',
                },
              ].map((c) => (
                <div key={c.title} className={styles.leaderCard}>
                  <h4>{c.title}</h4>
                  <p>{c.body}</p>
                </div>
              ))}

              <div className={styles.sectionRule}>Implications</div>

              <h2 id="path-forward">The Path Forward: Practical Steps for Firms at Any Stage</h2>

              <p>Digital maturity is not a destination with a fixed arrival date — it is a capability that compounds over time. Firms that begin building that capability now, even modestly, will be structurally better positioned in three years than those that continue to invest in technology without investing in the surrounding conditions for that technology to succeed.</p>

              <p>For firms that recognise themselves in the failure patterns above, we would suggest three immediate priorities. First, audit your existing platform estate for integration gaps — the value locked in disconnected systems is often significant and recoverable without major new investment. Second, review how your change governance is calibrated — if low-risk configuration changes require the same approval cycle as capital expenditure, this is costing you velocity. Third, examine your resourcing model for change delivery — if you are relying on individuals rather than teams with embedded context, you have a single point of failure that compounds every other constraint.</p>

              <p>The firms that are pulling ahead are not extraordinary. They have simply made a series of structural decisions — about how they define work, how they resource it, how they govern it, and how they sustain the knowledge that makes it possible — that compound into a meaningful and growing advantage.</p>

              <div className={styles.ctaBlock}>
                <h3>Where does your firm stand?</h3>
                <p>Our Digital Maturity Assessment gives professional services firms a clear, benchmarked view of where they sit across all five dimensions — and a prioritised roadmap to close the gap.</p>
                <a href="mailto:info@actusverto.com" className={styles.ctaBtn}>Request Your Assessment</a>
              </div>

            </article>

            {/* Sidebar */}
            <aside className={styles.sidebar}>
              <div className={styles.widget}>
                <div className={styles.widgetTitle}>In This Article</div>
                <ul className={styles.tocList}>
                  {[
                    { href: '#ambition-gap', label: 'The Ambition Gap' },
                    { href: '#four-patterns', label: 'Four Failure Patterns' },
                    { href: '#sector-differences', label: 'Where Sectors Diverge' },
                    { href: '#what-leaders-do', label: 'What Leaders Do Differently' },
                    { href: '#path-forward', label: 'The Path Forward' },
                  ].map((t) => (
                    <li key={t.href}><a href={t.href}>{t.label}</a></li>
                  ))}
                </ul>
              </div>
              <div className={styles.widget}>
                <div className={styles.widgetTitle}>About the Research</div>
                <p className={styles.widgetText}>This analysis draws on structured interviews and operational data from 120 professional services firms across legal, accountancy, consulting, and financial services sectors, conducted between Q3 2025 and Q1 2026.</p>
                <p className={styles.widgetText}>Firms were assessed across five digital maturity dimensions: process automation, data intelligence, client experience, operational integration, and change capability.</p>
              </div>
              <div className={styles.widget}>
                <div className={styles.widgetTitle}>Written By</div>
                <div className={styles.authorBlock}>
                  <div className={styles.authorAvatar}>AV</div>
                  <div>
                    <span className={styles.authorName}>Actus Verto</span>
                    <span className={styles.authorRole}>Digital Transformation Practice</span>
                  </div>
                </div>
              </div>
              <div className={styles.widget}>
                <div className={styles.widgetTitle}>Related Reading</div>
                <ul className={styles.tocList}>
                  <li><a href="/thinking/operating-model-principles-2025">The Operating Model Redesign Imperative</a></li>
                  <li><a href="/thinking/transformation-failure">Why 70% of Transformations Fail</a></li>
                  <li><a href="/thinking/economics-of-law">The New Economics of Law</a></li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

/* ── Generic fallback for other slugs ─────────────────────────────────── */
function GenericArticle({ slug }: { slug: string }) {
  const insight = INSIGHTS.find((i) => i.slug === slug);
  if (!insight) return (
    <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
      <h1>Article not found</h1>
      <Link href="/thinking">← Back to Our Thinking</Link>
    </div>
  );
  return (
    <>
      <div className={styles.articleHero}>
        <div className="container">
          <div className={styles.heroMeta}>
            <span className={styles.tag}>{insight.tag}</span>
            <span className={styles.metaText}>{insight.type}</span>
          </div>
          <h1 className={styles.heroTitle}>{insight.title}</h1>
          <p className={styles.heroStandfirst}>{insight.desc}</p>
        </div>
      </div>
      <section className={styles.layout}>
        <div className="container">
          <p style={{ color: '#555', lineHeight: 1.8 }}>{insight.desc}</p>
          <Link href="/thinking" style={{ color: 'var(--orange)', fontWeight: 700 }}>← Back to Our Thinking</Link>
        </div>
      </section>
    </>
  );
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  if (params.slug === 'digital-maturity-gap') return <DigitalMaturityArticle />;
  return <GenericArticle slug={params.slug} />;
}
