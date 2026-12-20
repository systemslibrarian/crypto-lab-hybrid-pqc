// Static educational content: the "why", real-world deployments, and the
// trade-off matrix. Kept as data (not markup) so the UI owns presentation and
// the facts live in one auditable place.

import type { Approach } from './crypto/types.ts';

export interface WhyPoint {
  heading: string;
  body: string;
}

export const WHY_HYBRID: WhyPoint[] = [
  {
    heading: 'We are mid-migration',
    body: 'Quantum computers already exist. Fault tolerance limits errors. Q-Day requires a cryptographically relevant quantum computer (CRQC) with enough capacity and speed to break a deployed public-key system. No one has publicly demonstrated that capability. Traffic recorded today could still be sensitive then, which is why migration matters now.',
  },
  {
    heading: 'Pure PQ is a young bet',
    body: 'ML-KEM and ML-DSA were standardized in 2024 (FIPS 203/204). Lattice cryptanalysis is active research, and implementation bugs in new code are common. Betting a connection entirely on an algorithm with a decade of scrutiny instead of four decades is a real risk.',
  },
  {
    heading: 'Pure classical is a known-dead bet',
    body: 'X25519 and Ed25519 are battle-tested but fall completely to Shor’s algorithm on a CRQC. Against a quantum adversary they offer no asymptotic security at all.',
  },
  {
    heading: 'Hybrid hedges both ways',
    body: 'A robust hybrid aims to retain its specified security property when at least one component remains secure. That can hedge against a classical or post-quantum component failure, subject to the combiner and protocol assumptions. It does not remove implementation, authentication, or key-management risks.',
  },
];

// Provenance metadata: PQC deployment facts move fast, so each claim carries a
// source kind, a status, and the date it was last verified — so the section
// reads as maintained and auditable, not a static snapshot.
const VERIFIED = '2026-06-28';

export interface Deployment {
  system: string;
  scheme: string;
  note: string;
  /** Authoritative source so every claim here is verifiable. */
  ref: string;
  kind: string;
  status: string;
  verified: string;
}

export const DEPLOYMENTS: Deployment[] = [
  {
    system: 'TLS 1.3 (modern browsers and Cloudflare)',
    scheme: 'X25519MLKEM768',
    note: 'Current Chrome and Firefox releases enable the hybrid group by default, and Cloudflare deploys it. An individual connection still depends on both endpoints and their configuration. RFC 10024 assigns IANA codepoint 0x11EC and defines the 64-byte shared secret as ml_kem_ss ‖ x25519_ss.',
    ref: 'https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-support/',
    kind: 'Cloudflare deployment docs',
    status: 'Supported; negotiate to confirm',
    verified: '2026-11-25',
  },
  {
    system: 'OpenSSH',
    scheme: 'mlkem768x25519-sha256, sntrup761x25519-sha512',
    note: 'Post-quantum hybrid KEX has been the SSH default since 9.0 (sntrup761); the ML-KEM hybrid arrived in 9.9 and became the default in 10.0 (2025).',
    ref: 'https://www.openssh.com/pq.html',
    kind: 'Vendor docs',
    status: 'Default-on',
    verified: VERIFIED,
  },
  {
    system: 'Signal',
    scheme: 'PQXDH (X25519 + CRYSTALS-Kyber-1024)',
    note: 'The Signal protocol’s initial key agreement (X3DH) was upgraded to the hybrid PQXDH and deployed in late 2023. The specification (Revision 3, last updated 2024-01-23) defines its pqkem with the example “Crystals-Kyber-1024” and never names ML-KEM.',
    ref: 'https://signal.org/docs/specifications/pqxdh/',
    kind: 'Protocol spec',
    status: 'Deployed',
    verified: '2026-11-15',
  },
  {
    system: 'Apple iMessage',
    scheme: 'PQ3 (ECDH + Kyber-1024, PQ ratchet)',
    note: 'Combines classical P-256 ECDH with a Kyber-1024 KEM for the initial key and re-establishes PQ keys continuously, the ratchet KEM instantiated with Kyber-768. Announced 21 February 2024, before FIPS 203 existed; rolled out in iOS 17.4.',
    ref: 'https://security.apple.com/blog/imessage-pq3/',
    kind: 'Vendor research',
    status: 'Deployed',
    verified: '2026-11-15',
  },
];

export interface Standard {
  id: string;
  title: string;
  ref: string;
  kind: string;
  status: string;
  verified: string;
}

export const STANDARDS: Standard[] = [
  {
    id: 'FIPS 203',
    title: 'ML-KEM (Module-Lattice KEM, the standardized Kyber)',
    ref: 'https://csrc.nist.gov/pubs/fips/203/final',
    kind: 'NIST',
    status: 'Final',
    verified: VERIFIED,
  },
  {
    id: 'FIPS 204',
    title: 'ML-DSA (Module-Lattice signatures, the standardized Dilithium)',
    ref: 'https://csrc.nist.gov/pubs/fips/204/final',
    kind: 'NIST',
    status: 'Final',
    verified: VERIFIED,
  },
  {
    id: 'FIPS 205',
    title: 'SLH-DSA (stateless hash-based signatures, the standardized SPHINCS+)',
    ref: 'https://csrc.nist.gov/pubs/fips/205/final',
    kind: 'NIST',
    status: 'Final',
    verified: VERIFIED,
  },
  {
    id: 'NIST SP 800-227',
    title: 'Recommendations for Key-Encapsulation Mechanisms',
    ref: 'https://csrc.nist.gov/pubs/sp/800/227/final',
    kind: 'NIST',
    status: 'Final NIST (2025-09-18)',
    verified: '2026-10-12',
  },
  {
    id: 'RFC 10024',
    title: 'PQ/T hybrid key agreement for TLS 1.3, including X25519MLKEM768',
    ref: 'https://www.rfc-editor.org/rfc/rfc10024.html',
    kind: 'IETF',
    status: 'Standards Track RFC (August 2026)',
    verified: '2026-10-12',
  },
  {
    id: 'RFC 9954',
    title: 'Hybrid key exchange in TLS 1.3',
    ref: 'https://www.rfc-editor.org/rfc/rfc9954.html',
    kind: 'IETF',
    status: 'Informational RFC (July 2026)',
    verified: '2026-10-12',
  },
];

/** How the two halves are actually combined across the lab and real protocols. */
export interface FidelityRow {
  system: string;
  combine: string;
  note: string;
  lab?: boolean;
}

export const PROTOCOL_FIDELITY: FidelityRow[] = [
  {
    system: 'This lab',
    combine: 'HKDF-SHA256(ss_x ‖ ss_mlkem), binding both ciphertexts',
    note: 'Robustness-oriented teaching construction — not a wire format.',
    lab: true,
  },
  {
    system: 'TLS 1.3 · X25519MLKEM768',
    combine: 'ml_kem_ss ‖ x25519_ss → TLS key schedule',
    note: 'RFC 10024 §4.3 fixes the two-secret order; RFC 9846 §7.1 then processes that asymmetric shared secret in the TLS key schedule.',
  },
  {
    system: 'OpenSSH · mlkem768x25519-sha256',
    combine: 'SHA-256(K_mlkem ‖ K_x25519)',
    note: 'Hashed concatenation, per the SSH kex algorithm.',
  },
  {
    system: 'Signal PQXDH / iMessage PQ3',
    combine: 'PQ KEM secret mixed into the protocol KDF beside the DH secrets',
    note: 'Hybrid agreement embedded in a larger ratchet design.',
  },
];

/** What the lab deliberately does NOT model — stated so trust isn't overclaimed. */
export const CAVEATS: string[] = [
  'It simulates the event of an algorithm being broken — it does not (and cannot, in a browser) actually break X25519, Ed25519, ML-KEM, or ML-DSA.',
  'Out of scope: side-channel and timing attacks, RNG/seed failure, and downgrade or negotiation attacks.',
  'Out of scope: authentication, certificates, PKI, identity binding, and transcript binding beyond this educational model.',
  'The KEM combiner and composite-signature layout are teaching constructions, not production-safe wire formats.',
  'Malformed ciphertexts/signatures are rejected, but exhaustive parsing-attack handling is not modeled.',
];

/** One qualitative rating cell in the trade-off matrix. */
export interface Rating {
  /** 1 (worst) .. 3 (best) for the dot meter; meaning depends on the column. */
  level: 1 | 2 | 3;
  text: string;
}

export interface TradeoffRow {
  approach: Approach;
  label: string;
  quantumSafe: Rating;
  classicalMaturity: Rating;
  speed: Rating;
  bandwidth: Rating;
  complexity: Rating;
}

// Bandwidth = public key + ciphertext (KEM) bytes the approach puts on the
// wire, summarized qualitatively; exact bytes are shown live in the KEM panel.
export const TRADEOFFS: TradeoffRow[] = [
  {
    approach: 'classical',
    label: 'Classical only (X25519 / Ed25519)',
    quantumSafe: { level: 1, text: 'No — broken by Shor' },
    classicalMaturity: { level: 3, text: 'Decades of scrutiny' },
    speed: { level: 3, text: 'Fastest' },
    bandwidth: { level: 3, text: 'Tiny (32–64 B)' },
    complexity: { level: 3, text: 'Ubiquitous, simple' },
  },
  {
    approach: 'pq',
    label: 'Post-quantum only (ML-KEM / ML-DSA)',
    quantumSafe: { level: 3, text: 'Yes — lattice-based' },
    classicalMaturity: { level: 1, text: 'Standardized 2024' },
    speed: { level: 2, text: 'Fast, larger ops' },
    bandwidth: { level: 1, text: 'Large (KB-scale)' },
    complexity: { level: 2, text: 'Newer code paths' },
  },
  {
    approach: 'hybrid',
    label: 'Hybrid (both)',
    quantumSafe: { level: 3, text: 'Yes — PQ half' },
    classicalMaturity: { level: 3, text: 'Classical half hedges' },
    speed: { level: 2, text: 'Both, run in parallel' },
    bandwidth: { level: 1, text: 'Largest (sum of both)' },
    complexity: { level: 1, text: 'Combiner + two stacks' },
  },
];

export interface AgilityPoint {
  heading: string;
  body: string;
}

export const CRYPTO_AGILITY: AgilityPoint[] = [
  {
    heading: 'What it is',
    body: 'Crypto-agility is the ability to swap algorithms without redesigning the system — negotiated identifiers, versioned formats, and no algorithm hard-coded into wire structures or storage.',
  },
  {
    heading: 'Why hybrids demand it',
    body: 'A hybrid is two algorithms plus a combiner, encoded as one unit. If your protocol cannot already name and negotiate algorithm suites, you cannot add (or later drop) the classical half cleanly.',
  },
  {
    heading: 'The exit ramp',
    body: 'Hybrid is a transition state, not a destination. Once PQ algorithms have earned trust, agile systems can retire the classical half and its bandwidth cost — with no new migration project.',
  },
];
