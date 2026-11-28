---
title: "How to Build a Risk-Based PQC Migration Roadmap"
cluster: "05 · PQC Migration & Implementation"
author: "Ashish Janghel, Founder & PQC Security Engineer"
reviewer: "Adrian Hernandez, CTO (Hardware / Semiconductor)"
status: "Editorial Draft Ready for Technical Review Sign-Off"
target_url: "https://www.quantzenpqc.com/knowledge/risk-based-pqc-migration-roadmap"
---

# How to Build a Risk-Based PQC Migration Roadmap

**Summary:** Prioritize PQC upgrades using three objective criteria: data confidentiality lifespan (HNDL), binding regulatory milestones (2026-2031), and operational buffer/custody friction.

## Prioritization Matrix
- **Wave 1 (Immediate):** Hardcoded private keys, weak PRNGs (`CWE-338`), and external APIs carrying 10-20+ year KYC/financial payloads under RBI Q-SAFE or DPDP May 2027.
- **Wave 2 (2027 Gates):** Embedded/OEM firmware signing and TLS endpoints governed by NSA CNSA 2.0 (Jan 2027) and EU CRA (Dec 2027).
- **Wave 3 (2028-2030):** Internal microservices, long-tail legacy archives, and federal high-value transitions ahead of NIST IR 8547 post-2030 RSA/ECC deprecation.

## Primary Sources
- NIST IR 8547 & NCCoE: https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/
- QuantZen™ CBOM Explorer: https://www.quantzenpqc.com/tools/cbom-explorer
