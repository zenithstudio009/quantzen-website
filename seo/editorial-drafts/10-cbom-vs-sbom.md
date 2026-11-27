---
title: "CBOM vs SBOM: Understanding the Difference"
cluster: "03 · Cryptographic Discovery & CBOM"
author: "Ashish Janghel, Founder & PQC Security Engineer"
reviewer: "Adrian Hernandez, CTO (Hardware / Semiconductor)"
status: "Editorial Draft Ready for Technical Review Sign-Off"
target_url: "https://www.quantzenpqc.com/knowledge/cbom-vs-sbom"
---

# CBOM vs SBOM: Understanding the Difference

**Summary:** An SBOM catalogs software packages and CVE exposures; a CBOM catalogs cryptographic algorithms, key sizes, certificates, protocols, and custody boundaries required for PQC readiness.

## Side-by-Side Comparison

| Capability | SBOM | CBOM (CycloneDX 1.6) |
|---|---|---|
| Primary Purpose | Software supply-chain & CVE tracking | Cryptographic inventory & quantum risk management |
| Core Entities | Packages, versions, licenses | Algorithms, OIDs, key lengths, TLS suites, certificates |
| Detects Hardcoded Keys / CWE-338 | No | When paired with AST & provenance analysis (e.g., QuantZen™) |
| Supports EU CRA / RBI Q-SAFE | Partial (component list) | Direct cryptographic compliance evidence |

## Why Enterprises Need Both Inside One CycloneDX Document
CycloneDX 1.6 embeds `cryptoProperties` alongside software `components`, linking a specific third-party `.jar` or `.so` library directly to the vulnerable `RSA-2048` or `ECDSA` call site inside it.

## Primary Sources
- OWASP CycloneDX CBOM: https://cyclonedx.org/capabilities/cbom/
- QuantZen™ CBOM Explorer: https://www.quantzenpqc.com/tools/cbom-explorer
