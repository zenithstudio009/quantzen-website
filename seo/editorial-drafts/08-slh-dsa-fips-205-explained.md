---
title: "SLH-DSA and FIPS 205 Explained"
cluster: "02 · NIST PQC Standards"
author: "Ashish Janghel, Founder & PQC Security Engineer"
reviewer: "Adrian Hernandez, CTO (Hardware / Semiconductor)"
status: "Editorial Draft Ready for Technical Review Sign-Off"
target_url: "https://www.quantzenpqc.com/knowledge/slh-dsa-and-fips-205-explained"
---

# SLH-DSA and FIPS 205 Explained

**Summary:** NIST FIPS 205 standardizes Stateless Hash-Based Digital Signatures (SLH-DSA, derived from SPHINCS+), providing algorithmic diversity independent of structured lattice assumptions.

## Trade-offs: Tiny Keys vs. Larger Signatures
- **SLH-DSA-SHA2-128s**: 32 B public key, 64 B secret key, 7,856 B signature (smaller signature, slower signing).
- **SLH-DSA-SHA2-128f**: 32 B public key, 64 B secret key, 17,088 B signature (faster signing, larger payload).

## Enterprise & Firmware Fit
Because security rests strictly on collision/preimage resistance of SHA-2 or SHAKE, SLH-DSA excels for infrequent, ultra-long-lived root-of-trust and firmware boot signing where lattice diversification is desired and 8-17 KB signature payloads are acceptable.

## Primary Sources
- NIST FIPS 205: https://csrc.nist.gov/pubs/fips/205/final
- QuantZen™ NIST Reference Centre: https://www.quantzenpqc.com/tools/nist-pqc-reference
