import './style.css';
import { Store } from './ui/store.ts';
import { applyUrl, initUrlSync } from './ui/urlState.ts';
import { buildHero, buildWhy, buildTradeoffs, buildRealWorld, buildProtocolFidelity, buildCaveats } from './ui/content.ts';
import { buildStepper } from './ui/stepper.ts';
import { buildKemPanel } from './ui/kemPanel.ts';
import { buildSigPanel } from './ui/sigPanel.ts';
import { buildSecurityModel } from './ui/securityModel.ts';
import { buildExhibitStrip, trackCurrentExhibit } from './ui/exhibitStrip.ts';

const app = document.getElementById('app');
if (!app) throw new Error('#app mount point missing');

const store = new Store();
applyUrl(store); // hydrate shared state from the query string before building
initUrlSync(store); // keep the URL in sync as state changes

// Order: hero → exhibit strip → optional guided tour → motivate (why) → see the
// cost (KEM) → flip the switches (security model, sandwiched between the two
// live panels) → see it again for signatures → weigh it (trade-offs) →
// lab-vs-real → ground it (real world) → honest scope. The strip jumps to every
// section but the closing scope note; each section gets its own id as a target.
const exhibits = [
  { id: 'tour', title: 'Guided tour', node: buildStepper(store) },
  { id: 'why-hybrid', title: 'Why Hybrid Cryptography?', node: buildWhy() },
  { id: 'key-exchange', title: 'Interactive Key Exchange', node: buildKemPanel(store) },
  { id: 'security-model', title: 'The Security Model — break a half', node: buildSecurityModel(store) },
  { id: 'signatures', title: 'Hybrid Digital Signatures', node: buildSigPanel(store) },
  { id: 'trade-offs', title: 'Trade-offs at a Glance', node: buildTradeoffs() },
  { id: 'lab-vs-real', title: 'Lab vs. Real Protocols', node: buildProtocolFidelity() },
  { id: 'real-world', title: 'Real-World Context', node: buildRealWorld() },
];
for (const exhibit of exhibits) exhibit.node.id = exhibit.id;
const strip = buildExhibitStrip(exhibits);

app.append(
  buildHero(),
  strip,
  ...exhibits.map((exhibit) => exhibit.node),
  buildCaveats(),
);
trackCurrentExhibit(strip);
