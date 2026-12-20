// The narrative sections that frame the interactive panels: why hybrids exist,
// the trade-off matrix, real-world deployments, standards, and crypto-agility.

import { el, dotMeter } from './dom.ts';
import {
  WHY_HYBRID,
  TRADEOFFS,
  DEPLOYMENTS,
  STANDARDS,
  CRYPTO_AGILITY,
  PROTOCOL_FIDELITY,
  CAVEATS,
} from '../data.ts';

export function buildHero(): HTMLElement {
  return el('header', { class: 'cl-hero' }, [
    el('div', { class: 'cl-hero-main' }, [
      el('h1', { class: 'cl-hero-title' }, 'Hybrid PQC'),
      el('p', { class: 'cl-hero-sub' }, 'X25519 + ML-KEM-768 · Ed25519 + ML-DSA-65 · KEM combiner'),
      el('p', { class: 'cl-hero-desc' },
        'Combine classical and post-quantum algorithms, disclose either component secret, then inspect the key-recovery and forgery attempts — with real X25519, ML-KEM-768, Ed25519, and ML-DSA-65 running in your browser.',
      ),
    ]),
    el('aside', { class: 'cl-hero-why', 'aria-label': 'Why it matters' }, [
      el('span', { class: 'cl-hero-why-label' }, 'WHY IT MATTERS'),
      el('p', { class: 'cl-hero-why-text' },
        'Quantum computers already exist. Fault tolerance controls errors. The Q-Day switch assumes the machine also has the scale and speed to break the classical component at real key sizes. A carefully constructed hybrid can hedge against failure of either component; protocol design and implementation still matter.',
      ),
    ]),
  ]);
}

export function buildWhy(): HTMLElement {
  return el('section', { class: 'section', 'aria-labelledby': 'sec-why' }, [
    el('h2', { id: 'sec-why' }, '🧭 Why Hybrid Cryptography?'),
    el(
      'div',
      { class: 'why-grid' },
      WHY_HYBRID.map((p) =>
        el('div', { class: 'why-card' }, [el('h3', {}, p.heading), el('p', {}, p.body)]),
      ),
    ),
  ]);
}

export function buildTradeoffs(): HTMLElement {
  const cols = ['Approach', 'Quantum-safe', 'Classical maturity', 'Speed', 'Bandwidth', 'Complexity'];
  const head = el('tr', {}, cols.map((c, i) => el('th', { scope: 'col', class: i === 0 ? 'rowhead' : '' }, c)));

  const rows = TRADEOFFS.map((r) =>
    el('tr', { class: `tr-${r.approach}` }, [
      el('th', { scope: 'row', class: 'rowhead' }, r.label),
      el('td', {}, dotMeter(r.quantumSafe.level, r.quantumSafe.text)),
      el('td', {}, dotMeter(r.classicalMaturity.level, r.classicalMaturity.text)),
      el('td', {}, dotMeter(r.speed.level, r.speed.text)),
      el('td', {}, dotMeter(r.bandwidth.level, r.bandwidth.text)),
      el('td', {}, dotMeter(r.complexity.level, r.complexity.text)),
    ]),
  );

  return el('section', { class: 'section', 'aria-labelledby': 'sec-trade' }, [
    el('h2', { id: 'sec-trade' }, '⚖️ Trade-offs at a Glance'),
    el('p', { class: 'lede' }, 'More dots = better on that axis. Hybrid wins on security by giving up bandwidth and simplicity — the bet that the safety margin is worth the cost during the transition.'),
    el('div', { class: 'table-scroll', tabindex: '0' }, [
      el('table', { class: 'tradeoff' }, [el('thead', {}, head), el('tbody', {}, rows)]),
    ]),
  ]);
}

export function buildRealWorld(): HTMLElement {
  const refLink = (href: string, label: string) =>
    // The arrow is drawn from CSS and the name opens with the word the link
    // shows. axe 4.14 compares the accessible name against everything a
    // SIGHTED user sees (label-content-name-mismatch, WCAG 2.5.3 Label in
    // Name) while excluding aria-hidden content from the NAME, so the arrow
    // could not stay in the DOM and "source" had to be in the name.
    el('a', { class: 'ref-link', href, target: '_blank', rel: 'noopener', 'aria-label': `source: ${label}, opens in a new tab` }, [
      'source',
    ]);

  const badges = (kind: string, statusLabel: string, verified: string) =>
    el('div', { class: 'prov' }, [
      el('span', { class: 'prov-kind' }, kind),
      el('span', { class: 'prov-status' }, statusLabel),
      el('span', { class: 'prov-date', title: 'Last verified' }, `verified ${verified}`),
    ]);

  const deployments = el(
    'div',
    { class: 'deploy-grid' },
    DEPLOYMENTS.map((d) =>
      el('div', { class: 'deploy-card' }, [
        el('h4', {}, d.system),
        el('code', { class: 'deploy-scheme' }, d.scheme),
        el('p', {}, d.note),
        badges(d.kind, d.status, d.verified),
        refLink(d.ref, d.system),
      ]),
    ),
  );

  const standards = el(
    'ul',
    { class: 'standards' },
    STANDARDS.map((s) =>
      el('li', {}, [
        el('span', { class: 'std-id' }, s.id),
        el('span', { class: 'std-title' }, s.title),
        el('span', { class: 'std-status' }, s.status),
        refLink(s.ref, s.id),
      ]),
    ),
  );

  const agility = el(
    'div',
    { class: 'why-grid' },
    CRYPTO_AGILITY.map((p) => el('div', { class: 'why-card' }, [el('h3', {}, p.heading), el('p', {}, p.body)])),
  );

  return el('section', { class: 'section', 'aria-labelledby': 'sec-real' }, [
    el('h2', { id: 'sec-real' }, '🌐 Real-World Context'),
    el('p', { class: 'lede' }, 'Hybrid is not theoretical — standardized constructions are deployed in current TLS, SSH and messaging systems. Whether a particular connection negotiated one must be measured rather than assumed.'),
    el('h3', { class: 'subhead' }, 'Deployed today'),
    deployments,
    el('h3', { class: 'subhead' }, 'Standards'),
    standards,
    el('h3', { class: 'subhead' }, 'Crypto-agility — why hybrid is a transition, not a destination'),
    agility,
  ]);
}

export function buildProtocolFidelity(): HTMLElement {
  const head = el('tr', {}, [
    el('th', { scope: 'col' }, 'Construction'),
    el('th', { scope: 'col' }, 'How the two secrets combine'),
    el('th', { scope: 'col' }, 'Notes'),
  ]);
  const rows = PROTOCOL_FIDELITY.map((r) =>
    el('tr', { class: r.lab ? 'pf-lab' : '' }, [
      el('th', { scope: 'row' }, [r.system, r.lab ? el('span', { class: 'pf-tag' }, ' this lab') : null]),
      el('td', {}, el('code', {}, r.combine)),
      el('td', {}, r.note),
    ]),
  );
  return el('section', { class: 'section', 'aria-labelledby': 'sec-fidelity' }, [
    el('h2', { id: 'sec-fidelity' }, '🔬 Lab vs. Real Protocols'),
    el('p', { class: 'lede' }, 'This is a teaching model, not a wire format. Compare its combiner with the constructions below. Each construction has its own security assumptions and protocol context; a successful or failed attempt here does not establish the security of those deployments.'),
    el('div', { class: 'table-scroll', tabindex: '0' }, [
      el('table', { class: 'fidelity' }, [el('thead', {}, head), el('tbody', {}, rows)]),
    ]),
  ]);
}

export function buildCaveats(): HTMLElement {
  return el('section', { class: 'section', 'aria-labelledby': 'sec-scope' }, [
    el('h2', { id: 'sec-scope' }, '⚠️ Scope & Honest Caveats'),
    el('p', { class: 'lede' }, 'What this lab deliberately does not model — stated so its claims aren’t over-read.'),
    el(
      'ul',
      { class: 'caveats' },
      CAVEATS.map((c) => el('li', {}, [el('span', { class: 'cav-mark', 'aria-hidden': 'true' }, '•'), c])),
    ),
  ]);
}
