import type { Metadata } from 'next';
import Link from 'next/link';
import { INSIGHTS } from '@/lib/data';
import styles from './page.module.css';
import DiagnosticWidget from './DiagnosticWidget';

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
                  <li><a href="/thinking/operating-model-principles-2026">The Operating Model Redesign Imperative</a></li>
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


/* ── Operating Model Article ────────────────────────────────────────────── */
const PRINCIPLES = [
  {
    id: 'p1', num: '01', label: 'Simplicity by Design',
    title: 'Reduce structural complexity before it reduces your performance',
    body: [
      'Complexity accumulates naturally in organisations. A process that was designed to handle one situation gets extended to cover adjacent ones. A technology tool that solved a point problem acquires integrations, dependencies, and workarounds. A governance layer that was added for good reason becomes a permanent feature long after the reason has passed.',
      'The first design principle of resilient operating models is a deliberate, recurring commitment to simplification. Not simplification as cost-cutting — that is a different exercise with different outcomes. Simplification as design: asking, with genuine rigour, whether every structural element of how the firm operates is earning its place. Whether the process step is adding value or adding friction.',
      'Firms that practice this well schedule it. They build formal simplification reviews into their operating calendar — not as a crisis response when things go wrong, but as a regular discipline. They treat complexity as a cost, measure it, and hold people accountable for it in the same way they hold them accountable for financial performance.',
    ],
    insight: 'Firms that conduct annual operating model audits — mapping process steps, technology dependencies, and governance touchpoints — consistently identify 20–35% of activity as low-value overhead. The challenge is not identifying it; it is creating the organisational will to remove it.',
  },
  {
    id: 'p2', num: '02', label: 'Structured Flexibility',
    title: 'Build a model that adapts without losing coherence',
    body: [
      'Flexibility and structure are often positioned as opposites. Firms that want to be agile are told to remove structure; firms that want to be consistent are told to add it. This is a false choice, and acting on it in either direction produces the same outcome: a model that cannot do both things simultaneously.',
      'The operating models that perform best under changing conditions are those that are structured precisely where structure adds value — in how work is defined, how quality is assessed, how knowledge is retained — and flexible everywhere else.',
      'In practice, this principle manifests in the move toward distinct work types with distinct delivery models. A managed service for stable, recurring operational requirements. Structured project packets for defined change initiatives. A clear support function, separated from both, for business-as-usual queries and incidents.',
    ],
    insight: 'The single most common structural failure we observe is change delivery and operational support competing for the same resource pool. When an urgent support request arrives, it displaces the change pipeline. Over time, the backlog grows, confidence erodes, and the firm is trapped in a permanent state of reactive delivery.',
  },
  {
    id: 'p3', num: '03', label: 'Decisive Governance',
    title: 'Govern at the speed your operations require',
    body: [
      "Governance is the connective tissue of an operating model. Done well, it provides the oversight, accountability, and decision-making clarity that lets everything else function at pace. Done poorly — or done at the wrong granularity — it becomes the primary impediment to the firm's ability to act.",
      "Most professional services firms have governance frameworks that were designed for a different operational tempo. Approval cycles built for capital investment decisions are applied unchanged to low-risk software configuration changes. The result is delay, demoralisation, and a gradual erosion of the firm's capacity to respond to anything quickly.",
      'Redesigned operating models distinguish sharply between strategic governance — which should be thorough, deliberative, and appropriately slow — and operational governance, which must be fast, delegated, and calibrated to the actual risk of the decision being made.',
    ],
    insight: 'Firms that implement tiered decision frameworks — categorising changes by risk level and routing each to the appropriate approval authority — report a 60–70% reduction in elapsed time from decision request to authorisation, with no increase in error rates or governance failures.',
  },
  {
    id: 'p4', num: '04', label: 'Knowledge as Asset',
    title: 'Treat contextual knowledge as infrastructure, not incidental',
    body: [
      "Every professional services firm runs on knowledge. The knowledge of its people — their understanding of the firm's processes, systems, client relationships, and institutional history — is not incidental to the firm's value; it is the firm's value. And yet most operating models treat this knowledge as an attribute of individuals rather than as an organisational asset.",
      'The consequences of this are felt most acutely when experienced people leave and when new people join. In both cases, the transfer of contextual knowledge is inefficient, incomplete, and largely unmanaged. Productivity dips. Quality suffers.',
      "Resilient operating models treat knowledge retention as a structural design challenge. They invest in documentation that captures genuine operational knowledge. They structure their partnerships to build and retain contextual knowledge on both sides — recognising that a partner who understands the firm's environment deeply is a fundamentally different asset from one who does not.",
    ],
    insight: 'The firms that manage knowledge as infrastructure are the ones where new resource deployments — internal or external — reach full effectiveness in weeks rather than months. The investment in knowledge transfer is visible; the cost of not making it is invisible until something goes wrong.',
  },
  {
    id: 'p5', num: '05', label: 'Resilient Delivery',
    title: 'Design delivery to absorb disruption, not just avoid it',
    body: [
      'Every operating model will experience disruption. The question is not whether it will happen — it is whether the model is designed to absorb it without cascading failure. Fragile delivery models are those where a single point of dependency can bring the whole system to a halt when it is unavailable or underperforms.',
      'In the context of change delivery specifically, resilience means structuring programmes into discrete, independently deliverable units of work — each with its own defined scope, acceptance criteria, and dependencies mapped. When a unit is disrupted, the others continue.',
      'This principle also addresses quality. Quality failures are not just a quality problem — they are a resilience problem. They consume capacity, erode trust, and compress the margin for managing other disruptions. Investing in quality upstream is an investment in delivery resilience as much as in client satisfaction.',
    ],
    insight: 'Firms that define acceptance criteria before development begins rather than after reduce rework cycles by an average of 45%. The time spent in upfront definition is recovered many times over in reduced retesting and remediation downstream.',
  },
];

function OperatingModelArticle() {
  return (
    <>
      <div className={styles.articleHero}>
        <div className="container">
          <div className={styles.heroMeta}>
            <span className={styles.tag}>Operating Model</span>
            <span className={styles.metaText}>May 2026 &nbsp;·&nbsp; 7 min read</span>
          </div>
          <h1 className={styles.heroTitle}>
            The Operating Model Redesign Imperative:<br />
            <em>Five Principles for 2026</em>
          </h1>
          <p className={styles.heroStandfirst}>
            Complexity is rising while margins are under pressure. We set out the five design principles that separate resilient operating models from fragile ones.
          </p>
        </div>
      </div>

      <section className={styles.layout}>
        <div className="container">
          <div className={styles.layoutInner}>
            <article className={styles.article}>

              <p className={styles.lede}>
                The operating model that carried most professional services firms through the last decade is no longer fit for the one ahead. Complexity has compounded across every dimension. Regulatory obligations have multiplied. Client expectations have been recalibrated. The firms that respond by doing more of the same are making their situation structurally worse. The firms that are pulling ahead are redesigning the underlying model, not patching the existing one.
              </p>

              <p>What follows are five design principles that our work with professional services firms has shown to be the defining characteristics of resilient operating models. They are not a sequential methodology — they are a set of interlocking properties that, taken together, determine whether a firm can sustain performance under pressure.</p>

              {/* Tension grid */}
              <div className={styles.tensionGrid}>
                <div className={`${styles.tensionCell} ${styles.tensionCellPressure}`}>
                  <div className={styles.tensionCellLabel}>Pressures Mounting</div>
                  <ul>
                    {['Regulatory complexity and compliance overhead', 'Compressed fee structures and margin erosion', 'Technology proliferation without integration', 'Rising client expectations for speed and transparency', 'Talent retention and knowledge continuity'].map(i => <li key={i}>{i}</li>)}
                  </ul>
                </div>
                <div className={`${styles.tensionCell} ${styles.tensionCellResponse}`}>
                  <div className={styles.tensionCellLabel}>What Redesign Enables</div>
                  <ul>
                    {['Governance that moves at operational speed', 'Delivery structures that scale without proportional cost', 'Retained context as a competitive asset', 'Flexibility without fragility', 'Measurable client outcomes, not just activity'].map(i => <li key={i}>{i}</li>)}
                  </ul>
                </div>
              </div>

              <div className={styles.pullQuote}>
                <p>Resilience is not built by preparing for specific disruptions. It is built by designing a model that performs well under conditions you have not yet anticipated.</p>
                <cite>— Actus Verto, Operating Model Practice</cite>
              </div>

              {/* Five Principles */}
              {PRINCIPLES.map((p) => (
                <div key={p.id} id={p.id} className={styles.principle}>
                  <div className={styles.principleHeader}>
                    <div className={styles.principleNum}>
                      <span>Principle</span>
                      <strong>{p.num}</strong>
                    </div>
                    <div className={styles.principleTitleWrap}>
                      <div className={styles.principleLabel}>{p.label}</div>
                      <div className={styles.principleTitle}>{p.title}</div>
                    </div>
                  </div>
                  <div className={styles.principleBody}>
                    {p.body.map((para, i) => <p key={i}>{para}</p>)}
                    <div className={styles.principleInsight}>
                      <div className={styles.principleInsightLabel}>What We See in Practice</div>
                      <p>{p.insight}</p>
                    </div>
                  </div>
                </div>
              ))}

              <h2>The Diagnostic: Is Your Operating Model Resilient?</h2>
              <p>The five principles above are assessable. A firm that honestly examines its operating model against each one will quickly identify where the structural vulnerabilities lie.</p>

              <DiagnosticWidget />

              <h2>Where to Begin</h2>
              <p>For most firms, the honest answer to the diagnostic above will surface two or three principles where the gaps are acute. The temptation is to address all of them simultaneously. We would counsel against it — spreading effort too thinly produces incremental progress everywhere and meaningful progress nowhere.</p>
              <p>The more productive approach is to identify the single principle where the gap is widest and the consequences most visible in operational performance — and to begin there, with the ambition of demonstrating a meaningful change within a defined timeframe. Done iteratively, it produces a fundamentally different operating model within two to three years.</p>

              <div className={styles.closingGrid}>
                <div className={styles.closingCard}>
                  <span className={styles.closingCardIcon}>🔍</span>
                  <h4>Start with an honest audit</h4>
                  <p>Map your current operating model against the five principles. Not where you intend to be — where you actually are. The gap between intention and reality is almost always larger than expected.</p>
                </div>
                <div className={styles.closingCard}>
                  <span className={styles.closingCardIcon}>⚡</span>
                  <h4>Pick the highest-leverage intervention</h4>
                  <p>Identify the structural failure pattern causing the most visible operational pain. A structural problem requires a structural response — more resource applied to a fragile model will not make it resilient.</p>
                </div>
              </div>

              <div className={styles.ctaBand}>
                <div>
                  <h3>Ready to assess your operating model?</h3>
                  <p>Our Operating Model Resilience Review gives firms a structured, independent assessment across all five principles — with a prioritised roadmap for where to focus first.</p>
                </div>
                <a href="mailto:info@actusverto.com" className={styles.ctaBtn}>Request a Review</a>
              </div>

            </article>

            {/* Sidebar */}
            <aside className={styles.sidebar}>
              <div className={styles.widget}>
                <div className={styles.widgetTitle}>Five Principles</div>
                <ul className={styles.tocList}>
                  {[
                    { href: '#p1', label: 'Simplicity by Design' },
                    { href: '#p2', label: 'Structured Flexibility' },
                    { href: '#p3', label: 'Decisive Governance' },
                    { href: '#p4', label: 'Knowledge as Asset' },
                    { href: '#p5', label: 'Resilient Delivery' },
                  ].map((t) => (
                    <li key={t.href}><a href={t.href}>{t.label}</a></li>
                  ))}
                </ul>
              </div>
              <div className={styles.widget}>
                <div className={styles.widgetTitle}>About This Article</div>
                <p className={styles.widgetText}>This article draws on Actus Verto&rsquo;s operating model practice and reflects patterns observed across professional services client engagements in legal, accountancy, consulting, and financial services sectors.</p>
                <p className={styles.widgetText}>Published May 2026 · 7 min read</p>
              </div>
              <div className={styles.widget}>
                <div className={styles.widgetTitle}>Written By</div>
                <div className={styles.authorBlock}>
                  <div className={styles.authorAvatar}>AV</div>
                  <div>
                    <span className={styles.authorName}>Actus Verto</span>
                    <span className={styles.authorRole}>Operating Model Practice</span>
                  </div>
                </div>
              </div>
              <div className={styles.widget}>
                <div className={styles.widgetTitle}>Related Reading</div>
                <ul className={styles.tocList}>
                  <li><a href="/thinking/digital-maturity-gap">Why Firms Are Falling Behind on Digital Maturity</a></li>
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
  if (params.slug === 'operating-model-principles-2026') return <OperatingModelArticle />;
  return <GenericArticle slug={params.slug} />;
}
