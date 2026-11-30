import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";
import ArchDiagram from "../components/ArchDiagram";
import CtaBand from "../components/CtaBand";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import AtomDivider from "../components/AtomDivider";
import { QuantZenMark } from "../components/QuantZenMark";
import { PRODUCTS_LIST } from "../data/productsData";

const productArchNodes = [
  { id: "source", title: "Source, Binaries & Cloud Estates", detail: "6-language AST · .jar/.so/.dll/.exe · 11 AWS adapters", label: "Verify · Local & private", icon: "ti-code", highlight: false },
  { id: "cbom", title: "CycloneDX CBOM & Agility Analysis", detail: "/cbom/agility fixed buffers · /cbom/provenance · CWE-338", label: "Verify · Risk & custody", icon: "ti-search", highlight: true },
  { id: "sandbox", title: "Sandboxed PQC Migration Engine", detail: "bubblewrap · /code-simulate · ML-KEM / ML-DSA / SLH-DSA", label: "Route · Human-approved diffs", icon: "ti-shield-lock", highlight: true },
  { id: "prove", title: "Autonomous AI & Audit Assurance", detail: "24/7 Red Agent · Qiskit CRQC model · SHA-256 chain", label: "Prove · 19-framework catalog", icon: "ti-certificate", highlight: true },
];

const builtSubsystems = [
  {
    num: "01",
    status: "Built & Tested",
    title: "Deep Multi-Language CBOM & AST Engine",
    body: "Tree-sitter AST parsing across 6 languages (C/C++, Java, Kotlin, Go, Python, JS/TS), lockfile and transitive checks, JS/TS call graphs, offline binary inspection (.jar, .war, .class, .so, .dll, .exe), and CycloneDX CBOM export.",
  },
  {
    num: "02",
    status: "Built & Tested",
    title: "Crypto-Agility & Fixed-Buffer Friction (/cbom/agility)",
    body: "Detects hardcoded fixed-size byte buffers (char[], uint8_t[], ByteBuffer, Buffer.alloc) across codebases that would overflow or break when migrating to larger post-quantum keys and signatures.",
  },
  {
    num: "03",
    status: "Built & Tested",
    title: "Key Custody & Secret Provenance (/cbom/provenance)",
    body: "Classifies private key storage locations (hardcoded in code, PEM, config vs. Cloud KMS/HSM) without ever printing raw secret values, while flagging weak PRNGs (CWE-338) and non-constant-time comparisons.",
  },
  {
    num: "04",
    status: "Built & Tested",
    title: "AWS 11-Service Read-Only Cloud Discovery",
    body: "Audits KMS, ACM, ACM-PCA, CloudHSM, EC2/EBS, ELB/ALB, IAM, S3, RDS, Lambda, and Secrets Manager metadata strictly read-only (never calling get_secret_value), plus EBS/EC2 PQC simulation.",
  },
  {
    num: "05",
    status: "Built & Tested",
    title: "Linux eBPF Wire Probe & OpenSSL 3.5+ Provider",
    body: "Opt-in read-only Linux BCC uprobe on libssl correlates live TLS ciphers against static CBOM inventories, paired with OpenSSL 3.5+ ML-KEM-768 and ML-DSA-65 roundtrip self-tests.",
  },
  {
    num: "06",
    status: "Built & Tested",
    title: "Sandboxed PQC Migration & Compliance (/code-simulate)",
    body: "Fail-closed safety policies, bubblewrap build and regression sandboxes, live diff previews, SHA-256 hash-chained audit records, and a 19-framework catalog with active regulatory packs.",
  },
  {
    num: "07",
    status: "Built & Tested",
    title: "IBM Qiskit Quantum Risk Simulator",
    body: "Executes IBM Qiskit StatevectorSampler Shor and Grover circuits alongside Gidney-Ekera 2021 fault-tolerant resource estimation, separating regulatory gates from CRQC hardware forecasts.",
  },
  {
    num: "08",
    status: "Built & Tested",
    title: "24/7 Autonomous Red Agent & Encrypted Hub",
    body: "SSRF-safe multi-turn autonomous HTTP security testing agent paired with deterministic checks, a Fernet AES-HMAC encrypted credential vault, and Live + Sandbox dual-mode integration workflows.",
  },
];

const roadmapExtensions = [
  {
    tag: "Partner-Triggered Extension",
    title: "Device Route v1 (Constrained Firmware Sizing)",
    body: "RTOS and ELF RAM, flash, DTLS, and 128-byte IEEE 802.15.4 MTU sizing for ARM Cortex-M and RISC-V targets mapped to partner PQC libraries, plus NIST SP 800-90B entropy validation, scoped only alongside active OEM pilots.",
  },
  {
    tag: "Advisory Lifecycle",
    title: "5-Stage Semiconductor Co-Design Advisory",
    body: "Architecture review across Chip Concept & Blueprint, Security Architecture, RTL/IP Guidance, Verification & Validation, and Silicon Readiness for future PQC-ready silicon.",
  },
  {
    tag: "2028-2029 Ecosystem Horizon",
    title: "SI Migration Workbench & Supplier Attestation",
    body: "Multi-client system-integrator migration workbench and two-sided supplier compliance attestation portals building atop the core QuantZen™ Verify → Route → Prove engine.",
  },
];

const notePalette = [
  {
    bg: "linear-gradient(160deg,#fff3e6 0%,#ffe1c2 100%)",
    ring: "rgba(251,146,60,0.35)",
    num: "#c2410c",
  },
  {
    bg: "linear-gradient(160deg,#eef2ff 0%,#dbe4ff 100%)",
    ring: "rgba(99,102,241,0.35)",
    num: "#3730a3",
  },
  {
    bg: "linear-gradient(160deg,#ecfeff 0%,#cffafe 100%)",
    ring: "rgba(6,182,212,0.32)",
    num: "#0e7490",
  },
];

export default function Product() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, nodes = [], animId = null, atomAngle = 0;
    const INDIGO = "rgba(99,102,241,";
    const SKY = "rgba(186,230,253,";

    function init() {
      nodes = [];
      for (let i = 0; i < 28; i++) {
        nodes.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: Math.random() * 1.8 + 0.8,
          color: Math.random() > 0.5 ? "indigo" : "sky",
          pulse: Math.random() * Math.PI * 2,
        });
      }
    }

    function resize() {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W * devicePixelRatio;
      canvas.height = H * devicePixelRatio;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      init();
    }

    function drawAtom(cx, cy, rx, ry, color, angle) {
      const col = color === "indigo" ? INDIGO : SKY;
      [0, 60, 120].forEach((deg) => {
        const a = ((deg + angle) * Math.PI) / 180;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(a);
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = col + "0.3)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
        const ex = rx * Math.cos((angle * Math.PI) / 180);
        const ey = ry * Math.sin((angle * Math.PI) / 180);
        ctx.beginPath();
        ctx.arc(ex, ey, 2, 0, Math.PI * 2);
        ctx.fillStyle = col + "0.8)";
        ctx.fill();
        ctx.restore();
      });
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fillStyle = col + "0.7)";
      ctx.fill();
    }

    function frame() {
      ctx.clearRect(0, 0, W, H);
      atomAngle += 0.3;

      ctx.strokeStyle = "rgba(99,102,241,0.045)";
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 44) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 0; y < H; y += 44) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        n.pulse += 0.02;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      });

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            const alpha = (1 - dist / 110) * 0.18;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle =
              nodes[i].color === "indigo" && nodes[j].color === "indigo"
                ? INDIGO + alpha + ")"
                : SKY + alpha + ")";
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      nodes.forEach((n) => {
        const col = n.color === "indigo" ? INDIGO : SKY;
        const pulse = 0.5 + 0.5 * Math.sin(n.pulse);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = col + (0.5 + pulse * 0.3) + ")";
        ctx.fill();
      });

      drawAtom(W * 0.1, H * 0.48, 36, 16, "indigo", atomAngle);
      drawAtom(W * 0.9, H * 0.52, 40, 18, "sky", -atomAngle * 0.8);

      animId = requestAnimationFrame(frame);
    }

    const onResize = () => resize();
    resize();
    window.addEventListener("resize", onResize);
    frame();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <PageMeta
        path="/product"
        title="QuantZen Platform: Verify, Route & Prove Architecture"
        exactTitle={true}
        description="Explore QuantZen subsystems: 6-language CycloneDX CBOM discovery, fixed-buffer agility scoring, bubblewrap PQC migration, IBM Qiskit modeling, and 24/7 Autonomous Red Agent."
        breadcrumbs={[{ name: "Platform", path: "/product" }]}
        schemaType="SoftwareApplication"
      />

      <div className="relative overflow-hidden bg-[#07071a] py-16 px-6">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
        <div
          className="pointer-events-none absolute -top-24 -left-24 w-[360px] h-[360px] rounded-full"
          style={{ background: "radial-gradient(circle,rgba(99,102,241,0.35) 0%,rgba(99,102,241,0.08) 45%,transparent 70%)" }}
        />
        <div
          className="pointer-events-none absolute -bottom-20 -right-20 w-[300px] h-[300px] rounded-full"
          style={{ background: "radial-gradient(circle,rgba(186,230,253,0.28) 0%,rgba(186,230,253,0.06) 45%,transparent 70%)" }}
        />

        <div className="relative z-10 mx-auto max-w-[820px] flex flex-col items-center text-center">
          <span className="mb-4 inline-flex items-center gap-[6px] rounded-full border border-indigo-500/30 bg-indigo-500/15 px-4 py-[5px] text-[11px] font-semibold uppercase tracking-widest text-indigo-200">
            The <QuantZenMark /> Platform
          </span>
          <h1 className="text-[32px] sm:text-[40px] font-bold text-white leading-tight">
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(135deg,#38bdf8,#a5b4fc,#7dd3fc)",
                backgroundSize: "200% auto",
                animation: "shimmer 3s linear infinite",
              }}
            >
              <QuantZenMark tmClassName="text-sky-300" />
            </span>{" "}
            Post-Quantum &amp; Autonomous AI Intelligence Platform
          </h1>
          <p className="mt-4 max-w-[660px] text-base sm:text-lg leading-relaxed text-slate-300">
            One unified Verify → Route → Prove control plane for multi-language CBOM
            discovery, crypto-agility analysis, sandboxed NIST PQC migration, and
            continuous compliance verification inside your private perimeter.
          </p>
        </div>
      </div>

      <AtomDivider from="#ffffff" to="#ffffff" />

      <Section className="relative overflow-hidden bg-white">
        <Wrap>
          <div className="mx-auto max-w-[820px]">
            <ArchDiagram nodes={productArchNodes} eyebrow="End-to-End Platform Pipeline" />
          </div>
        </Wrap>
      </Section>

      <AtomDivider from="#ffffff" to="#ffffff" />

      <Section className="bg-white relative overflow-hidden">
        <div
          className="absolute -top-[200px] -right-[200px] w-[600px] h-[600px] rounded-full blur-[120px] opacity-60 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(186,230,253,0.9) 0%, rgba(99,102,241,0.42) 55%, transparent 75%)",
          }}
        />
        <Wrap className="relative">
          <div className="mb-14 flex flex-col items-center text-center">
            <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-indigo-500">
              Built &amp; Tested Today
            </span>
            <h2 className="mt-3.5 max-w-[780px] text-[34px] font-bold text-slate-900 max-[860px]:text-[27px]">
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)",
                  backgroundSize: "200% auto",
                  animation: "shimmer 3s linear infinite",
                }}
              >
                Eight implemented subsystems
              </span>{" "}
              in one unified engine
            </h2>
            <p className="mt-3 max-w-[660px] text-[15.5px] leading-relaxed text-slate-600">
              Every module below is implemented and tested in software within <QuantZenMark />-operating
              locally without transmitting source code or private secrets outside your environment.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 max-[860px]:grid-cols-1">
            {builtSubsystems.map((c, i) => {
              const palette = notePalette[i % 3];
              return (
                <div
                  key={c.num}
                  className="group relative rounded-[20px] p-7 transition-transform duration-300 hover:-translate-y-1"
                  style={{
                    background: palette.bg,
                    boxShadow: "0 14px 28px -18px rgba(15,23,42,0.22)",
                    border: `1px solid ${palette.ring}`,
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-sm font-extrabold tracking-wide" style={{ color: palette.num }}>
                      {c.num}
                    </span>
                    <span className="rounded-full bg-white/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 border border-emerald-200">
                      {c.status}
                    </span>
                  </div>
                  <h3 className="text-[17px] font-bold text-gray-950 mb-2 leading-snug">{c.title}</h3>
                  <p className="text-[13.5px] text-slate-700 leading-[1.68]">{c.body}</p>
                </div>
              );
            })}
          </div>

          {/* Dedicated 12 QuantZen Products Directory */}
          <div className="mt-20">
            <div className="mb-8 flex flex-col items-center text-center">
              <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-indigo-500">
                Complete Product Suite
              </span>
              <h2 className="mt-2.5 text-[28px] sm:text-[32px] font-bold text-slate-900">
                Explore All 12 QuantZen Products
              </h2>
            </div>
            <div className="grid grid-cols-3 gap-4 max-[960px]:grid-cols-2 max-[640px]:grid-cols-1">
              {PRODUCTS_LIST.map((prod) => (
                <Link
                  key={prod.slug}
                  to={prod.path}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 no-underline hover:border-indigo-400 hover:shadow-[0_10px_28px_rgba(79,70,229,0.10)] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[11px] font-bold text-indigo-600">
                        {prod.number}
                      </span>
                      <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-700">
                        {prod.statusBadge}
                      </span>
                    </div>
                    <h3 className="text-[15.5px] font-bold text-slate-950 group-hover:text-indigo-700 leading-snug m-0">
                      {prod.name}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600 m-0">
                      {prod.shortDesc}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-indigo-600">
                    Explore product →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Wrap>
      </Section>

      <AtomDivider from="#ffffff" to="#ffffff" />

      <Section className="bg-white">
        <Wrap>
          <div className="mb-12 flex flex-col items-center text-center">
            <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-indigo-500">
              Research, Advisory &amp; Planned 2027+ Extensions
            </span>
            <h2 className="mt-3.5 max-w-[780px] text-[32px] font-bold text-slate-900 max-[860px]:text-[26px]">
              Hardware &amp; ecosystem{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)",
                  backgroundSize: "200% auto",
                  animation: "shimmer 3s linear infinite",
                }}
              >
                expansion roadmap
              </span>
            </h2>
            <p className="mt-3 max-w-[660px] text-[15.5px] leading-relaxed text-slate-600">
              Clearly distinguished from shipped software: these capabilities are scoped as
              advisory services or partner-triggered engineering extensions for 2027 and beyond.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-5 max-[900px]:grid-cols-1 mb-16">
            {roadmapExtensions.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 flex flex-col"
              >
                <span className="mb-3 inline-flex w-fit rounded-full border border-indigo-200 bg-white px-3 py-1 font-mono text-[10px] font-semibold text-indigo-700 uppercase">
                  {item.tag}
                </span>
                <h3 className="text-[16px] font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-[13.5px] leading-relaxed text-slate-600">{item.body}</p>
              </div>
            ))}
          </div>

          <CtaBand
            eyebrow="Technical Briefing"
            heading="Map QuantZen™ to your codebase, cloud, or firmware."
            body="Walk through live CycloneDX CBOM discovery, fixed-buffer agility analysis, sandboxed PQC migration, and Red Agent validation with our engineering team."
            ctaLabel="Talk to our engineers →"
          />
        </Wrap>
      </Section>
    </>
  );
}
