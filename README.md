# Hybrid PQC Migration

## 1. What It Is

An interactive lab for **hybrid post-quantum cryptography** — the practice of combining classical and post-quantum algorithms with the aim of preserving a specified security property when *at least one* component remains secure. That resilience depends on the combiner, protocol, and attacker model. It compares three approaches side by side, for both key exchange and signatures, using real primitives in the browser: **X25519** and **Ed25519** (classical), **ML-KEM-768** (FIPS 203) and **ML-DSA-65** (FIPS 204) (post-quantum), and hybrids that pair them — X25519 + ML-KEM-768 behind an **HKDF-SHA256 KEM combiner**, and an Ed25519 + ML-DSA-65 composite signature verified with AND. The security model is asymmetric-/post-quantum-asymmetric: the displayed hybrid session-key recovery and **new-message forgery** attempts succeed when both component secrets are disclosed. This does not promise strong unforgeability for already-signed messages. The primitives run in the browser; an algorithm compromise is modeled by disclosing its component secret, not by executing a cryptanalytic break. A break hands the attacker that family's genuine component secret and nothing else; everything they do with it is real code. A failed attempt is an observation about this attack, not a proof that every attack fails. The badges are what the attack returned: "key recovered" means the bytes the attacker derived through the real combiner equalled the session key, and "forgery accepted" means the honest verifier accepted a signature the attacker really built over a message the honest key never signed.

**Security scope:** The break scenarios illustrate a **new-message forgery** goal with modeled component disclosure. An EUF-CMA security claim requires analysis beyond these individual scenarios. Strong unforgeability (SUF-CMA) also forbids a different valid signature for a message already signed. These independently verified component signatures do not preserve that stronger guarantee when a component is compromised: an attacker can reuse the intact signature and replace the compromised component on the same message. This does not authorize a different message. See [RFC 10073 §9.2.2](https://www.rfc-editor.org/rfc/rfc10073.html#section-9.2.2) (Composite ML-DSA for X.509; November 2026, Proposed Standard, reviewed 15 November 2026 — formerly draft-ietf-lamps-pq-composite-sigs-16) and the [CFRG chairs' discussion of 14 October 2026](https://mailarchive.ietf.org/arch/msg/cfrg/HaPTmTOFZSBSjw1vbhXCeya0tH8/). That discussion is not an adoption call or a final standard. Applications requiring SUF-CMA should not use Composite ML-DSA. This lab’s hybrid signature is a plain Ed25519 ‖ ML-DSA-65 concatenation verified with AND, a teaching construction; it does not implement the RFC 10073 encoding and does not claim RFC conformance.

The key-share chart counts public component bytes. X25519 adds 32 bytes on each side; ML-KEM-768 contributes a 1,184-byte public key and a 1,088-byte ciphertext. That makes 1,216 bytes from the first party and 1,120 from the second, or 2,336 bytes total. TLS framing, certificates and transport overhead are outside that sum. The lab passes the X25519 secret followed by the ML-KEM secret to HKDF and includes both component ciphertexts in its context.

## 2. When to Use It

- **Teaching why hybrid exists** — the break-a-half switches disclose one component secret; compare the successful pure-scheme attack with the failed hybrid attempt using the real combiner.
- **Comparing sizes and costs honestly** — it surfaces the real wire sizes (a 32-byte X25519 ciphertext vs. a 1088-byte ML-KEM-768 one; a 64-byte Ed25519 signature vs. a 3309-byte ML-DSA-65 one) and live timings, so the bandwidth trade-off is concrete, not hand-waved.
- **Explaining "harvest now, decrypt later"** — it motivates why long-lived secrets need post-quantum protection today even though the PQ algorithms are young.
- **Introducing crypto-agility** — it frames hybrid as a transition state with an exit ramp, not a permanent destination.
- **When NOT to use it** — this is an educational comparison, not a protocol or a library. Do not lift its combiner or composite-signature encoding into production; use a vetted implementation of the relevant IETF/NIST construction instead.

## 3. Live Demo

**https://systemslibrarian.github.io/crypto-lab-hybrid-pqc/**

Establish a real session key three ways (classical / post-quantum / hybrid) and sign a message you type three ways, then flip the two threat switches — "Q-Day scenario" and "lattices fall" — to watch every column recolor in real time. The attacker runs on every repaint whether or not anything is broken: they reconstruct a session key with the real combiner from whatever secrets they hold and a guess for the rest, and they forge a signature over a message of their choosing. When an approach is fully broken you see the reconstructed key match and the forgery pass verification; when only one half of a hybrid falls you see the same attack produce a key that does not match and a signature the verifier rejects, with the per-half rows showing which verifier said what. The "who survives which break" table under the switches is twelve of those runs, not a lookup table. Controls include per-approach and all-at-once buttons for key exchange and signing, an editable message for the signatures, and a trade-off matrix summarizing security, maturity, speed, bandwidth, and complexity.

## 4. How to Run Locally

```bash
git clone https://github.com/systemslibrarian/crypto-lab-hybrid-pqc
cd crypto-lab-hybrid-pqc
npm install
npm run dev
```

No environment variables are needed — everything runs client-side with no backend. Run the test suite with `npm test`.

## 5. Part of the Crypto-Lab Suite

> One of the live browser demos at
> [systemslibrarian.github.io/crypto-lab](https://systemslibrarian.github.io/crypto-lab/)
> — spanning Atbash (600 BCE) through NIST FIPS 203/204/205 (2024).

---

*"Whether you eat or drink, or whatever you do, do all to the glory of God." — 1 Corinthians 10:31*

## Further reading

<!-- BEGIN GENERATED FURTHER READING -->

The research papers and specifications behind this lab: where each construction comes from, the attacks and analyses that test it, and the standards it follows. Each note says what that source adds to this lab.

- **X25519 key agreement.** A. Langley, M. Hamburg, S. Turner. Elliptic Curves for Security. 2016. [doi:10.17487/RFC7748](https://doi.org/10.17487/RFC7748). Defining RFC for the X25519 component.
- **ML-KEM encapsulation.** National Institute of Standards and Technology (US). Module-lattice-based key-encapsulation mechanism standard. 2024. [doi:10.6028/NIST.FIPS.203](https://doi.org/10.6028/NIST.FIPS.203). Defining standard for the ML-KEM component.
- **ML-DSA signatures.** National Institute of Standards and Technology (US). Module-lattice-based digital signature standard. 2024. [doi:10.6028/NIST.FIPS.204](https://doi.org/10.6028/NIST.FIPS.204). Defining standard for the ML-DSA component.
- **Ed25519 signatures.** S. Josefsson, I. Liusvaara. Edwards-Curve Digital Signature Algorithm (EdDSA). 2017. [doi:10.17487/RFC8032](https://doi.org/10.17487/RFC8032). Defining RFC for the Ed25519 component.
- **HKDF key derivation.** H. Krawczyk, P. Eronen. HMAC-based Extract-and-Expand Key Derivation Function (HKDF). 2010. [doi:10.17487/RFC5869](https://doi.org/10.17487/RFC5869). Reference for the HKDF step used by the lab’s teaching combiner; this link does not certify the custom composition.
- **Original KEM combiner paper.** F. Giacon, F. Heuer, B. Poettering. KEM Combiners. Public-Key Cryptography – PKC 2018, Springer, 2018, pp. 190–218. [doi:10.1007/978-3-319-76578-5_7](https://doi.org/10.1007/978-3-319-76578-5_7). Asks how to join several KEMs, any of which may prove insecure, into one KEM that stays secure while at least one of them does; the lab’s HKDF combiner, which feeds both shared secrets and both ciphertexts into the key derivation, is a teaching instance of that idea.
- **Hybrid signature combiners.** N. Bindel, U. Herath, M. McKague, D. Stebila. Transitioning to a Quantum-Resistant Public Key Infrastructure. Post-Quantum Cryptography – PQCrypto 2017, Springer, 2017, pp. 384–405. [doi:10.1007/978-3-319-59879-6_22](https://doi.org/10.1007/978-3-319-59879-6_22). Proposes combiners that join a classical and a post-quantum signature into one hybrid signature for a public key infrastructure moving to post-quantum keys; the lab’s Ed25519 + ML-DSA-65 signature, a plain concatenation accepted only when both halves verify, is the simplest such hybrid.
- **Quantum attack behind the Q-Day switch.** P. W. Shor. Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer. SIAM Journal on Computing 26(5), 1997, pp. 1484–1509. [doi:10.1137/s0097539795293172](https://doi.org/10.1137/s0097539795293172). Gives polynomial-time algorithms for factoring and discrete logarithms on a hypothetical quantum computer; the Q-Day switch assumes a machine that can run this attack on the X25519 and Ed25519 halves, which the trade-off table marks as broken by Shor.
- **Classical break of a post-quantum KEM.** W. Castryck, T. Decru. An Efficient Key Recovery Attack on SIDH. Advances in Cryptology – EUROCRYPT 2023, Springer, 2023, pp. 423–447. [doi:10.1007/978-3-031-30589-4_15](https://doi.org/10.1007/978-3-031-30589-4_15). Recovers SIDH secret keys on a classical computer, the attack that broke the post-quantum KEM SIKE: not a lattice scheme, but the real precedent for the Lattices fall switch, a young post-quantum component failing while a classical half paired with it would still hold.

<!-- END GENERATED FURTHER READING -->

The page and this list share `src/reading.json`. Run `npm run reading:write` in the application directory after editing it; the build runs `npm run reading:check`. [The verification record](docs/doi-verification.json) records bibliographic metadata and editions. Existing cryptographic code and dated research claims are unchanged.

## Related demos

<!-- BEGIN GENERATED RELATED DEMOS -->

- [Hybrid Wire](https://systemslibrarian.github.io/crypto-lab-hybrid-wire/)
- [Hybrid Sign](https://systemslibrarian.github.io/crypto-lab-hybrid-sign/)
- [PQ TLS Handshake](https://systemslibrarian.github.io/crypto-lab-pq-tls-handshake/)
- [Hybrid Guide](https://systemslibrarian.github.io/crypto-lab-hybrid-guide/)
- [Harvest Vault](https://systemslibrarian.github.io/crypto-lab-harvest-vault/)
- [Kyber Vault](https://systemslibrarian.github.io/crypto-lab-kyber-vault/)

<!-- END GENERATED RELATED DEMOS -->
