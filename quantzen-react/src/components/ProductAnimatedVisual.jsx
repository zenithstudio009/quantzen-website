import { useEffect, useState } from "react";
import {
  Lock,
  Cpu,
  Cloud,
  KeyRound,
  Activity,
  Terminal,
  Sparkles,
  Link2,
  Bot,
  Wrench,
  LayoutDashboard,
  MessageSquareCode,
} from "lucide-react";

const CHIP_BASE =
  "rounded-xl border border-indigo-400/25 bg-[#0c1430]/90 px-3 py-2 font-mono text-[11px] text-slate-200";

function ScanningRail({ labels, colors }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setActive((a) => (a + 1) % labels.length), 1400);
    return () => window.clearInterval(id);
  }, [labels.length]);
  return (
    <div className="space-y-2">
      {labels.map((item, idx) => {
        const isLit = idx === active;
        return (
          <div
            key={item.title}
            className={`flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5 transition-all duration-300 ${
              isLit
                ? "border-sky-400/70 bg-indigo-500/20 shadow-[0_0_24px_rgba(56,189,248,0.18)]"
                : "border-indigo-400/20 bg-[#0b132b]/80"
            }`}
          >
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-sky-300 m-0">
                {item.code}
              </p>
              <p className="text-[12.5px] font-semibold text-white m-0 truncate">{item.title}</p>
            </div>
            <span
              className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[9.5px] font-semibold ${
                isLit ? colors[0] : colors[1]
              }`}
            >
              {isLit ? item.activeTag : item.idleTag}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function ProductAnimatedVisual({ visualType }) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => (t + 1) % 4), 1500);
    return () => window.clearInterval(id);
  }, []);

  // Common animated visual shell matching QuantZen dark security hero cards
  const headerMap = {
    "cbom-scanner": { title: "CYCLONEDX 1.6 ENGINE", badge: "AST + BINARY SCAN", icon: Terminal },
    "agility-provenance": { title: "BUFFER & CUSTODY ANALYZER", badge: "/CBOM/AGILITY ACTIVE", icon: KeyRound },
    "pqc-migration": { title: "BUBBLEWRAP SANDBOX", badge: "OPENSSL 3.5+ VERIFIED", icon: Lock },
    "ebpf-probe": { title: "LINUX EBPF UPROBE", badge: "LIBSSL TELEMETRY", icon: Activity },
    "qiskit-lab": { title: "IBM QISKIT CIRCUIT LAB", badge: "GIDNEY-EKERA MODEL", icon: Sparkles },
    "cloud-discovery": { title: "MULTI-CLOUD CBOM", badge: "ZERO SECRET READS", icon: Cloud },
    "hardware-hsm": { title: "HARDWARE · HSM · OEM", badge: "CUSTODY + ELF + PILOT", icon: Cpu },
    "audit-vault": { title: "SHA-256 AUDIT VAULT", badge: "19-FRAMEWORK PACK", icon: Link2 },
    "red-agent": { title: "24/7 AUTONOMOUS RED AGENT", badge: "SSRF ALLOWLIST LOCK", icon: Bot },
    "green-agent": { title: "GREEN AGENT AUTO-FIX", badge: "SANDBOX DIFF GATE", icon: Wrench },
    "ciso-control-plane": { title: "UNIFIED CISO COCKPIT", badge: "VERIFY -> ROUTE -> PROVE", icon: LayoutDashboard },
    "ai-copilot": { title: "QUANTZENAI COPILOT", badge: "24/7 GROUNDED SUPPORT", icon: MessageSquareCode },
  };

  const hdr = headerMap[visualType] || headerMap["cbom-scanner"];
  const HdrIcon = hdr.icon;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-indigo-400/30 bg-[#080f26]/95 p-4 sm:p-5 shadow-[0_18px_50px_rgba(2,6,23,0.45)]">
      {/* Subtle Ambient Animated Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-indigo-500/25 blur-2xl animate-pulse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 -bottom-10 h-36 w-36 rounded-full bg-sky-500/20 blur-2xl animate-pulse"
      />

      {/* Top Status Strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-3 mb-3.5 border-b border-indigo-400/20">
        <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-bold tracking-[0.1em] uppercase text-sky-200">
          <HdrIcon size={14} className="text-[#13BCE5] shrink-0" />
          {hdr.title}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-emerald-300 whitespace-nowrap">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
          {hdr.badge}
        </span>
      </div>

      {/* Product-Specific Animated Scene */}
      <div className="relative z-10">
        {visualType === "cbom-scanner" && (
          <ScanningRail
            labels={[
              { code: "TREE-SITTER AST", title: "6 Languages · C/C++, Java, Go, Python, JS", activeTag: "PARSING", idleTag: "SCANNED" },
              { code: "OFFLINE BINARIES", title: ".jar / .so / .dll / .exe / ELF OIDs", activeTag: "EXTRACTING", idleTag: "VERIFIED" },
              { code: "CYCLONEDX 1.6", title: "RSA-2048 & ECDSA -> ML-KEM/ML-DSA Map", activeTag: "EMITTING", idleTag: "EXPORTED" },
            ]}
            colors={["bg-sky-400/25 text-sky-200 border border-sky-400/40", "bg-white/5 text-slate-400"]}
          />
        )}

        {visualType === "agility-provenance" && (
          <div className="space-y-2.5">
            <div className={CHIP_BASE}>
              <div className="flex items-center justify-between text-[10px] text-rose-300 mb-1">
                <span>OLD: uint8_t sig_buf[64] (ECC P-256)</span>
                <span>OVERFLOW RISK</span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full bg-rose-500 rounded-full transition-all duration-700" style={{ width: tick % 2 === 0 ? "18%" : "100%" }} />
              </div>
            </div>
            <div className={CHIP_BASE}>
              <div className="flex items-center justify-between text-[10px] text-emerald-300 mb-1">
                <span>TARGET: ML-DSA-65 Signature (3,309 B)</span>
                <span>51.7x LARGER</span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-indigo-500 to-sky-400 rounded-full animate-pulse" style={{ width: "92%" }} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[10.5px] font-mono">
              <div className="rounded-lg border border-amber-400/35 bg-amber-500/10 px-2.5 py-2 text-amber-200">
                CWE-338 Weak PRNG
              </div>
              <div className="rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-2 text-emerald-200">
                0 Secrets Printed
              </div>
            </div>
          </div>
        )}

        {visualType === "pqc-migration" && (
          <ScanningRail
            labels={[
              { code: "ISOLATION GATE", title: "bubblewrap --unshare-net --ro-bind /src", activeTag: "MOUNTED", idleTag: "LOCKED" },
              { code: "HYBRID ML-KEM", title: "X25519+ML-KEM-768 OpenSSL 3.5+ Test", activeTag: "ROUNDTRIP", idleTag: "PASS" },
              { code: "ML-DSA / SLH-DSA", title: "Sign/Verify Suite + SHA-256 Receipt", activeTag: "VERIFYING", idleTag: "PR READY" },
            ]}
            colors={["bg-emerald-400/25 text-emerald-200 border border-emerald-400/40", "bg-white/5 text-slate-400"]}
          />
        )}

        {visualType === "ebpf-probe" && (
          <div className="space-y-2.5">
            <div className={`${CHIP_BASE} flex items-center justify-between`}>
              <span>Static CBOM: TLS 1.3 + ML-KEM</span>
              <span className="text-sky-300">DECLARED</span>
            </div>
            <div className="flex items-center justify-center gap-2 py-0.5 font-mono text-[10px] text-sky-300">
              <span className="h-2 w-2 rounded-full bg-sky-400 animate-ping" />
              <span>BCC libssl uprobe · passive correlation</span>
            </div>
            <div className={`${CHIP_BASE} flex items-center justify-between border-amber-400/40`}>
              <span>Live Wire: TLS 1.2 ECDHE-RSA</span>
              <span className="text-amber-300 animate-pulse">DRIFT FOUND</span>
            </div>
          </div>
        )}

        {visualType === "qiskit-lab" && (
          <div className="space-y-2.5 font-mono text-[10.5px]">
            <div className="rounded-xl border border-indigo-400/30 bg-[#0b132b] p-3 space-y-2">
              {["q[0] ─[ H ]───■──────[ QFT† ]─ M", "q[1] ─[ H ]───┼──■───[ QFT† ]─ M", "q[2] ─[ H ]───┼──┼─■─[ QFT† ]─ M"].map(
                (wire, idx) => (
                  <div
                    key={wire}
                    className={`flex items-center justify-between rounded px-2 py-1 transition-colors ${
                      tick % 3 === idx ? "bg-indigo-500/25 text-sky-200" : "text-slate-300"
                    }`}
                  >
                    <span>{wire}</span>
                    <span className="text-[9px] text-emerald-300">QISKIT</span>
                  </div>
                )
              )}
            </div>
            <div className="flex items-center justify-between text-[10px] text-sky-200 px-1">
              <span>StatevectorSampler · Shor &amp; Grover</span>
              <span className="text-emerald-300">Gidney-Ekera 2021</span>
            </div>
          </div>
        )}

        {visualType === "cloud-discovery" && (
          <div className="space-y-2.5">
            <div className="grid grid-cols-3 gap-2 font-mono text-[10px] text-center">
              <div className="rounded-xl border border-emerald-400/40 bg-emerald-500/15 p-2.5 text-emerald-200">
                <p className="font-bold m-0">AWS</p>
                <p className="text-[9px] mt-0.5 m-0">11 Services Live</p>
              </div>
              <div className="rounded-xl border border-sky-400/35 bg-sky-500/15 p-2.5 text-sky-200">
                <p className="font-bold m-0">GCP</p>
                <p className="text-[9px] mt-0.5 m-0">KMS Intake</p>
              </div>
              <div className="rounded-xl border border-indigo-400/35 bg-indigo-500/15 p-2.5 text-indigo-200">
                <p className="font-bold m-0">Azure</p>
                <p className="text-[9px] mt-0.5 m-0">Key Vault Intake</p>
              </div>
            </div>
            <div className={`${CHIP_BASE} flex items-center justify-between`}>
              <span>get_secret_value / Decrypt calls</span>
              <span className="text-emerald-300 font-bold">BLOCKED BY POLICY</span>
            </div>
          </div>
        )}

        {visualType === "hardware-hsm" && (
          <ScanningRail
            labels={[
              { code: "CLOUDHSM + PKCS#11", title: "AWS CloudHSM Live · On-Prem Intake", activeTag: "AUDITING", idleTag: "MAPPED" },
              { code: "FIRMWARE + ELF", title: "C/C++ Bootloader Buffers & ODM Blobs", activeTag: "SCANNING", idleTag: "LOGGED" },
              { code: "DEVICE ROUTE V1", title: "Cortex-M · 128B MTU · Silicon Advisory", activeTag: "PILOT", idleTag: "SCOPED" },
            ]}
            colors={["bg-indigo-400/30 text-indigo-100 border border-indigo-400/50", "bg-white/5 text-slate-400"]}
          />
        )}

        {visualType === "audit-vault" && (
          <div className="space-y-2">
            {[
              { blk: "BLK 01", hash: "sha256:64ae...16b67", pack: "NIST FIPS 203/204/205" },
              { blk: "BLK 02", hash: "sha256:a92e...f0fdd", pack: "RBI Q-SAFE & DPDP 2027" },
              { blk: "BLK 03", hash: "sha256:0664...cb05c", pack: "EU CRA & NSA CNSA 2.0" },
            ].map((b, i) => (
              <div
                key={b.blk}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 font-mono text-[10px] transition-all ${
                  tick % 3 === i
                    ? "border-emerald-400/60 bg-emerald-500/15 text-emerald-100"
                    : "border-indigo-400/20 bg-[#0b132b] text-slate-300"
                }`}
              >
                <span>{b.blk} · {b.pack}</span>
                <span className="text-sky-300">{b.hash}</span>
              </div>
            ))}
          </div>
        )}

        {visualType === "red-agent" && (
          <ScanningRail
            labels={[
              { code: "TURN 01 · ALLOWLIST", title: "Verify target DNS & block 169.254.x SSRF", activeTag: "ALLOWED", idleTag: "LOCKED" },
              { code: "TURN 02 · TLS PROBE", title: "Test downgrade ciphers, HSTS & API auth", activeTag: "PROBING", idleTag: "CHECKED" },
              { code: "TURN 03 · DETERMINISTIC", title: "Offline fallback assertion + SHA-256 hash", activeTag: "PROVED", idleTag: "CHAINED" },
            ]}
            colors={["bg-rose-400/25 text-rose-200 border border-rose-400/40", "bg-white/5 text-slate-400"]}
          />
        )}

        {visualType === "green-agent" && (
          <div className="space-y-2 font-mono text-[10.5px]">
            <div className="rounded-xl border border-indigo-400/30 bg-[#0b132b] p-3 leading-relaxed">
              <div className="text-rose-300">- uint8_t sig_buf[64]; // Overflow blocker</div>
              <div className="text-emerald-300">+ uint8_t sig_buf[QZ_ML_DSA_65_SIG_BYTES];</div>
              <div className="text-sky-300 mt-1">
                {tick % 2 === 0 ? "Running bubblewrap --unshare-net..." : "✓ OpenSSL 3.5+ Passed · Ready for PR"}
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-300 px-1">
              <span>Zero Autonomous Production Edits</span>
              <span className="text-emerald-300 font-semibold">Human Sign-Off Required</span>
            </div>
          </div>
        )}

        {visualType === "ciso-control-plane" && (
          <div className="space-y-2.5">
            <div className="grid grid-cols-3 gap-2 font-mono text-center">
              <div className="rounded-xl border border-indigo-400/35 bg-indigo-500/20 p-2">
                <p className="text-[9px] text-sky-300 m-0">VERIFY</p>
                <p className="text-[13px] font-bold text-white m-0">CBOM</p>
              </div>
              <div className="rounded-xl border border-sky-400/35 bg-sky-500/20 p-2">
                <p className="text-[9px] text-sky-300 m-0">ROUTE</p>
                <p className="text-[13px] font-bold text-white m-0">Sandbox</p>
              </div>
              <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/20 p-2">
                <p className="text-[9px] text-emerald-300 m-0">PROVE</p>
                <p className="text-[13px] font-bold text-white m-0">SHA-256</p>
              </div>
            </div>
            <div className={`${CHIP_BASE} flex items-center justify-between`}>
              <span>Mode: Live + 1-Click Sandbox Hub</span>
              <span className="text-emerald-300">9 Modules Synced</span>
            </div>
          </div>
        )}

        {visualType === "ai-copilot" && (
          <div className="space-y-2 font-mono text-[10.5px]">
            <div className="rounded-xl border border-indigo-400/25 bg-indigo-500/15 px-3 py-2 text-sky-100">
              Q: &ldquo;Why did ota/verify.c flag /cbom/agility?&rdquo;
            </div>
            <div className="rounded-xl border border-emerald-400/30 bg-[#0b132b] px-3 py-2 text-emerald-200 leading-relaxed">
              Copilot: Line 89 uses fixed 64B buffer; ML-DSA-65 requires 3,309 B. Run /code-simulate diff?
            </div>
            <div className="flex items-center justify-between text-[9.5px] text-slate-300 px-1">
              <span>Grounded in CBOM + NIST FIPS 204</span>
              <span className="text-sky-300">Deterministic Offline Fallback</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
