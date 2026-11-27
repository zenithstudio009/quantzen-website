---
title: "ML-KEM and FIPS 203 Explained"
cluster: "02 · NIST PQC Standards"
author: "Ashish Janghel, Founder & PQC Security Engineer"
reviewer: "Adrian Hernandez, CTO (Hardware / Semiconductor)"
status: "Editorial Draft Ready for Technical Review Sign-Off"
target_url: "https://www.quantzenpqc.com/knowledge/ml-kem-and-fips-203-explained"
---

# ML-KEM and FIPS 203 Explained

**Summary:** NIST FIPS 203 standardizes the Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM, derived from CRYSTALS-Kyber) to replace RSA key transport and ECDH/X25519 key establishment.

## Parameter Sets (FIPS 203)
- **ML-KEM-512** (Category 1): 800 B public key, 1,632 B secret key, 768 B ciphertext, 32 B shared secret.
- **ML-KEM-768** (Category 3 — recommended baseline): 1,184 B public key, 2,400 B secret key, 1,088 B ciphertext, 32 B shared secret.
- **ML-KEM-1024** (Category 5): 1,568 B public key, 3,168 B secret key, 1,568 B ciphertext, 32 B shared secret.

## Engineering Integration Notes
- In TLS 1.3 and HTTPS gateways, `X25519MLKEM768` pairs classical X25519 with ML-KEM-768 so traffic remains protected even if either primitive has a future implementation or mathematical flaw.
- Constrained links (such as 128-byte IEEE 802.15.4 frames) require fragmentation planning when transporting 1,184 B public keys and 1,088 B ciphertexts.

## Primary Sources
- NIST FIPS 203: https://csrc.nist.gov/pubs/fips/203/final
- RFC Editor (Hybrid TLS specs): https://www.rfc-editor.org/
- QuantZen™ PQC Comparator: https://www.quantzenpqc.com/tools/pqc-algorithm-comparator
