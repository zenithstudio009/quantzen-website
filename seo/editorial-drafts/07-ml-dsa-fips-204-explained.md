---
title: "ML-DSA and FIPS 204 Explained"
cluster: "02 · NIST PQC Standards"
author: "Ashish Janghel, Founder & PQC Security Engineer"
reviewer: "Adrian Hernandez, CTO (Hardware / Semiconductor)"
status: "Editorial Draft Ready for Technical Review Sign-Off"
target_url: "https://www.quantzenpqc.com/knowledge/ml-dsa-and-fips-204-explained"
---

# ML-DSA and FIPS 204 Explained

**Summary:** NIST FIPS 204 standardizes the Module-Lattice-Based Digital Signature Algorithm (ML-DSA, derived from CRYSTALS-Dilithium) for authentication, X.509 certificates, API tokens, and code signing.

## Parameter Sets (FIPS 204)
- **ML-DSA-44** (Category 2): 1,312 B public key, 2,560 B secret key, 2,420 B signature.
- **ML-DSA-65** (Category 3): 1,952 B public key, 4,032 B secret key, 3,309 B signature.
- **ML-DSA-87** (Category 5): 2,592 B public key, 4,896 B secret key, 4,627 B signature.

## Why Fixed Buffers Fail Under ML-DSA
Classical ECDSA P-256 signatures fit inside 64 bytes (`uint8_t sig[64]`). Upgrading to ML-DSA-65 expands signatures more than 50× to `3,309` bytes, overflowing fixed stack/heap buffers, JWT headers, or database `VARCHAR(256)` columns unless caught beforehand by `/cbom/agility` analysis.

## Primary Sources
- NIST FIPS 204: https://csrc.nist.gov/pubs/fips/204/final
- QuantZen™ Crypto-Agility: https://www.quantzenpqc.com/platform/crypto-agility
