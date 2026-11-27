---
title: "RSA and ECC to Post-Quantum Cryptography: Migration Considerations"
cluster: "04 · Crypto-Agility"
author: "Ashish Janghel, Founder & PQC Security Engineer"
reviewer: "Adrian Hernandez, CTO (Hardware / Semiconductor)"
status: "Editorial Draft Ready for Technical Review Sign-Off"
target_url: "https://www.quantzenpqc.com/knowledge/rsa-ecc-to-pqc-migration-considerations"
---

# RSA and ECC to Post-Quantum Cryptography: Migration Considerations

**Summary:** Migrating from RSA-2048/4096 and ECC (P-256, X25519) to ML-KEM and ML-DSA requires addressing key/signature byte inflation, hybrid TLS compatibility, HSM firmware updates, and certificate chain limits.

## Key Engineering Considerations
1. **Byte-Size Expansion:** ML-KEM-768 keys (1,184 B) and ML-DSA-65 signatures (3,309 B) dwarf 64 B ECDSA keys/signatures. Run `/cbom/agility` buffer checks first.
2. **Hybrid Modes:** Pair X25519 with ML-KEM-768 during multi-year partner transitions.
3. **HSM & KMS Readiness:** Verify CloudHSM / PKCS#11 firmware support before rotating root signing keys.
4. **Protocol Framing & MTU Limits:** Evaluate TLS handshake fragmentation and 128-byte IoT MTU impacts.

## Primary Sources
- NIST IR 8547: https://csrc.nist.gov/projects/post-quantum-cryptography
- RFC Editor: https://www.rfc-editor.org/
- QuantZen™ PQC Migration: https://www.quantzenpqc.com/platform/pqc-migration
