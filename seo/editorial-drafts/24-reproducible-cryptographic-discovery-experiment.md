---
title: "A Reproducible Cryptographic Discovery Experiment Using QuantZen"
cluster: "08 · Original Research & Engineering"
author: "Ashish Janghel, Founder & PQC Security Engineer"
reviewer: "Adrian Hernandez, CTO (Hardware / Semiconductor)"
status: "Editorial Draft Ready for Technical Review Sign-Off (Pending Reproducible Benchmark Execution on Public Repo Fixture)"
target_url: "https://www.quantzenpqc.com/knowledge/reproducible-cryptographic-discovery-experiment"
---

# A Reproducible Cryptographic Discovery Experiment Using QuantZen

**Summary:** Experiment protocol for reproducibly benchmarking Tree-sitter 6-language AST discovery, `/cbom/agility` buffer detection, and `/cbom/provenance` secret-custody classification against synthetic multi-language test fixtures.

> **Editorial Verification Gate:** Publish only after executing the synthetic fixture benchmark suite against the production QuantZen engine build and recording exact measured precision, recall, runtime, and false-positive counts (no estimated or placeholder benchmark metrics permitted).

## Reproducible Protocol Outline
1. **Synthetic Multi-Language Corpus:** Fixed public fixture containing planted RSA-2048, ECDSA P-256, `uint8_t sig[64]`, `ByteBuffer.allocate(256)`, `CWE-338` `Math.random()`, and redacted secret custody markers across C, Java, Python, Go, and JS/TS.
2. **Baseline Comparison:** Compare naive regex pattern scanning (comment false positives) vs. QuantZen™ Tree-sitter AST + binary scanner.
3. **Artifacts to Publish Alongside Results:** Exact CycloneDX 1.6 JSON output, SHA-256 verification receipt, and OpenSSL 3.5+ ML-KEM-768 / ML-DSA-65 sandbox roundtrip timing.

## Primary Sources
- OWASP CycloneDX CBOM: https://cyclonedx.org/capabilities/cbom/
- Interactive Sample CBOM Explorer: https://www.quantzenpqc.com/tools/cbom-explorer
