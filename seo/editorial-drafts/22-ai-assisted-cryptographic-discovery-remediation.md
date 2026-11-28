---
title: "AI-Assisted Cryptographic Discovery and Remediation"
cluster: "06 · Autonomous Agentic AI Cybersecurity"
author: "Ashish Janghel, Founder & PQC Security Engineer"
reviewer: "Adrian Hernandez, CTO (Hardware / Semiconductor)"
status: "Editorial Draft Ready for Technical Review Sign-Off"
target_url: "https://www.quantzenpqc.com/knowledge/ai-assisted-cryptographic-discovery-remediation"
---

# AI-Assisted Cryptographic Discovery and Remediation

**Summary:** Combining deterministic Tree-sitter AST parsing with bounded AI-assisted patch simulation accelerates cryptographic remediation while enforcing fail-closed human approval.

## Why Determinism + Sandboxing Are Non-Negotiable
1. Discovery relies on deterministic ASTs and binary symbol inspection (never LLM hallucination), so zero false cryptographic inventories enter your CBOM.
2. Candidate hybrid PQC patches (`/code-simulate`) execute inside an unprivileged `bubblewrap` sandbox (`--unshare-net`) with OpenSSL 3.5+ roundtrip checks and regression suites before engineer sign-off.
3. All verification steps write to a sequential SHA-256 hash-chained evidence ledger.

## Primary Sources
- NIST NCCoE PQC Migration: https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/
- QuantZen™ Security Architecture: https://www.quantzenpqc.com/security
