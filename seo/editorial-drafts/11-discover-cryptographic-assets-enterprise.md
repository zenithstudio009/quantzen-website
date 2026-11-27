---
title: "How to Discover Cryptographic Assets in Enterprise Software"
cluster: "03 · Cryptographic Discovery & CBOM"
author: "Ashish Janghel, Founder & PQC Security Engineer"
reviewer: "Adrian Hernandez, CTO (Hardware / Semiconductor)"
status: "Editorial Draft Ready for Technical Review Sign-Off"
target_url: "https://www.quantzenpqc.com/knowledge/discover-cryptographic-assets-enterprise-software"
---

# How to Discover Cryptographic Assets in Enterprise Software

**Summary:** Accurate enterprise cryptographic discovery combines syntax-tree source analysis (AST), dependency lockfile traversal, offline binary inspection, cloud metadata adapters, and live kernel wire probes.

## Five Discovery Planes
1. **Multi-Language Tree-sitter AST:** Eliminates regex comment false positives across C/C++, Java, Kotlin, Go, Python, and JS/TS.
2. **Transitive Lockfiles:** Inspects `package-lock.json`, `pom.xml`/`build.gradle`, `go.mod`, and `requirements.txt`.
3. **Offline Binary Scanning:** Audits `.jar`, `.war`, `.class`, `.so`, `.dll`, and `.exe` packages where source code is unavailable.
4. **Read-Only Cloud Discovery:** Inspects KMS, ACM, CloudHSM, ELB/ALB, RDS, S3, Lambda, and Secrets Manager metadata without invoking `get_secret_value`.
5. **Opt-In Linux eBPF `libssl` Telemetry:** Observes real negotiated ciphers over the wire to flag runtime drift.

## Primary Sources
- NIST NCCoE Cryptographic Discovery: https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/
- QuantZen™ CBOM Discovery: https://www.quantzenpqc.com/platform/cbom-cryptographic-discovery
