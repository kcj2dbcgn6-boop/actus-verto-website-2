'use client';
import { useState } from 'react';
import styles from './page.module.css';

const ITEMS = [
  'We have a formal, recurring process for reviewing and removing structural complexity from our operations.',
  'Our change delivery pipeline is structurally separated from our operational support function, with distinct resources for each.',
  'We have a tiered decision framework that routes different types of changes to the appropriate approval level, proportionate to risk.',
  'New team members — internal or external — reach full effectiveness in our environment within six weeks.',
  'All change initiatives are structured into discrete, independently deliverable work packets with defined acceptance criteria.',
  'We can resequence our change backlog in response to shifting priorities without disrupting in-flight delivery.',
  'Our operational knowledge is documented in a form that survives individual departures without significant productivity loss.',
  'We measure the cost of complexity — process overhead, governance friction, rework — as explicitly as we measure financial performance.',
];

const SCORE_LABELS: Record<number, string> = {
  0: 'Significant structural vulnerabilities likely — a full operating model review is recommended.',
  1: 'Significant structural vulnerabilities likely — a full operating model review is recommended.',
  2: 'Some foundations in place, but meaningful gaps remain across key principles.',
  3: 'Some foundations in place, but meaningful gaps remain across key principles.',
  4: 'A developing model — targeted interventions in the weakest areas will accelerate progress.',
  5: 'A developing model — targeted interventions in the weakest areas will accelerate progress.',
  6: 'Strong foundations — focus on the remaining gaps to reach full resilience.',
  7: 'Strong foundations — focus on the remaining gaps to reach full resilience.',
  8: 'Excellent — your operating model reflects all five resilience principles.',
};

export default function DiagnosticWidget() {
  const [checked, setChecked] = useState<boolean[]>(Array(ITEMS.length).fill(false));

  const toggle = (i: number) => {
    const next = [...checked];
    next[i] = !next[i];
    setChecked(next);
  };

  const score = checked.filter(Boolean).length;

  return (
    <div className={styles.diagnostic}>
      <div className={styles.diagnosticHeader}>
        <h3>Operating Model Resilience Diagnostic</h3>
        <span>Select all that apply to your firm</span>
      </div>
      <div className={styles.diagnosticBody}>
        {ITEMS.map((item, i) => (
          <div
            key={i}
            className={`${styles.checkItem} ${checked[i] ? styles.checkItemActive : ''}`}
            onClick={() => toggle(i)}
          >
            <div className={`${styles.checkBox} ${checked[i] ? styles.checkBoxChecked : ''}`}>
              {checked[i] && <span>✓</span>}
            </div>
            <span>{item}</span>
          </div>
        ))}
      </div>
      <div className={styles.checkScore}>
        <strong>Score: {score} of {ITEMS.length}</strong> — {SCORE_LABELS[score]}
      </div>
    </div>
  );
}
