---
title: "Post-Quantum Cryptography vs Traditional Cryptography"
cluster: "01 · Post-Quantum Cryptography Fundamentals"
author: "Ashish Janghel, Founder & PQC Security Engineer"
reviewer: "Adrian Hernandez, CTO (Hardware / Semiconductor)"
status: "Editorial Draft Ready for Technical Review Sign-Off"
target_url: "https://www.quantzenpqc.com/knowledge/pqc-vs-traditional-cryptography"
---

# Post-Quantum Cryptography vs Traditional Cryptography

**Summary:** Traditional public-key cryptography (RSA, Diffie-Hellman, ECC) relies on integer factorization and discrete logarithms that break under Shor's quantum algorithm. Post-Quantum Cryptography (PQC) uses lattice, hash, and code-based math running on classical hardware to resist both classical and quantum attacks.

## Key Architectural Differences

| Dimension | Traditional Public-Key (RSA / ECC) | Post-Quantum Cryptography (ML-KEM / ML-DSA / SLH-DSA) |
|---|---|---|
| Hard Math Problem | Integer factorization (RSA), Discrete Log (ECDH/ECDSA) | Module-LWE / Module-SIS lattices (FIPS 203/204), Cryptographic Hash security (FIPS 205) |
| Quantum Vulnerability | Broken in polynomial time by Shor's algorithm on a CRQC | Resistant to known quantum speedups |
| Key & Artifact Size | Small (ECDSA P-256: 64 B key, 64 B signature) | Larger (ML-KEM-768: 1,184 B pubkey / 1,088 B ciphertext; ML-DSA-65: 3,309 B signature) |
| Hardware Required | Classical CPUs / HSMs | Classical CPUs / updated HSMs & PQC libraries |

## Operational Migration Considerations
1. Fixed-buffer allocations (`char[]`, `uint8_t[]`, `ByteBuffer`) built for 64B–256B RSA/ECC payloads fail when ML-KEM or ML-DSA artifacts exceed 1 KB–3.3 KB.
2. Hybrid cryptography pairs classical (X25519/ECDSA) with PQC (ML-KEM-768) during the transition period.
3. Symmetric algorithms like AES-256 and hashes like SHA-256/SHA-384 remain strong against Grover's quadratic speedup.

## Primary Sources
- NIST PQC Overview: https://www.nist.gov/pqc
- NIST IR 8547: https://csrc.nist.gov/projects/post-quantum-cryptography
- QuantZen™ Crypto-Agility: https://www.quantzenpqc.com/platform/crypto-agility
