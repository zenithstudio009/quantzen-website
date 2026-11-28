---
title: "Post-Quantum Cryptography for IoT and Embedded Devices"
cluster: "07 · Industry-Specific Quantum Readiness"
author: "Ashish Janghel, Founder & PQC Security Engineer"
reviewer: "Adrian Hernandez, CTO (Hardware / Semiconductor)"
status: "Editorial Draft Ready for Technical Review Sign-Off"
target_url: "https://www.quantzenpqc.com/knowledge/pqc-for-iot-and-embedded-devices"
---

# Post-Quantum Cryptography for IoT and Embedded Devices

**Summary:** Connected industrial, medical, and automotive devices remain deployed for 10-15 years. Preparing firmware today for EU CRA (Dec 11, 2027) and CNSA 2.0 (Jan 1, 2027) requires C/C++ AST discovery, fixed-buffer checks, and entropy auditing.

## Built Software Today vs. Partner-Scoped Extensions
- **Built Today:** C/C++ Tree-sitter AST, offline `.so/.dll/.exe` binary inspection, fixed-buffer overflow scoring (`/cbom/agility`), weak PRNG (`CWE-338`) detection, and Linux eBPF `libssl` probing.
- **Partner-Triggered Extensions:** `Device Route v1` (ARM Cortex-M / RISC-V RAM, flash, DTLS, and 128B IEEE 802.15.4 MTU sizing mapped to partner PQC libraries + NIST SP 800-90B entropy checks) and 5-stage semiconductor co-design advisory.

## Primary Sources
- NIST CSRC PQC: https://csrc.nist.gov/projects/post-quantum-cryptography
- QuantZen™ Embedded & IoT Solutions: https://www.quantzenpqc.com/solutions/embedded-iot-telecom
