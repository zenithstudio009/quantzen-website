import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { QuantZenMark } from "./QuantZenMark";

const PI2 = Math.PI * 2;

const ORBITS = [
  { rx: 200, ry: 66, tilt: 0, spd: 0.0105, col: [56, 189, 248], label: "VERIFY" },
  { rx: 240, ry: 80, tilt: 58, spd: 0.0078, col: [129, 140, 248], label: "ROUTE" },
  { rx: 274, ry: 92, tilt: 116, spd: 0.0058, col: [52, 211, 153], label: "PROVE" },
];

const SHIELD_R = 46;

function rgba(c, a) {
  return `rgba(${c[0]},${c[1]},${c[2]},${a})`;
}

function pt(rx, ry, deg, a) {
  const t = (deg * Math.PI) / 180;
  const lx = rx * Math.cos(a);
  const ly = ry * Math.sin(a);
  return [lx * Math.cos(t) - ly * Math.sin(t), lx * Math.sin(t) + ly * Math.cos(t)];
}

const FEATURE_CARDS = [
  {
    title: "Verify · Cryptographic Intelligence",
    desc: "6-language Tree-sitter AST, offline binary scanning, 11-service read-only AWS discovery, and eBPF wire probing exported to CycloneDX CBOM.",
  },
  {
    title: "Route · Crypto-Agile Migration",
    desc: "Fixed-buffer agility checks, secret provenance, and fail-closed bubblewrap sandboxed hybrid PQC updates (ML-KEM, ML-DSA, SLH-DSA).",
  },
  {
    title: "Prove · Autonomous AI Assurance",
    desc: "24/7 SSRF-safe Red Agent validation, IBM Qiskit CRQC risk modeling, SHA-256 chained audit trails, and 19-framework compliance mapping.",
  },
];

const CREDENTIALS = [
  {
    title: "ISO 9001:2015 Certified",
    sub: "Cert. No. E20260852167",
  },
  {
    title: "ISO 27001 Aligned",
    sub: "Information Security Controls",
  },
  {
    title: "DPIIT Startup Recognition",
    sub: "Govt. of India Recognized",
  },
  {
    title: "National Quantum Mission Aligned",
    sub: "Sovereign PQC Research",
  },
];

function Iso9001Badge() {
  return (
    <div className="inline-flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-50 border border-indigo-200/80 shadow-xs">
      <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="18" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="1.8" />
        <circle cx="20" cy="20" r="14" stroke="#6366F1" strokeWidth="1" strokeDasharray="2 2" />
        <text x="20" y="17.5" textAnchor="middle" fill="#312E81" fontSize="6.5" fontWeight="800" fontFamily="system-ui, sans-serif">
          ISO
        </text>
        <text x="20" y="25" textAnchor="middle" fill="#4F46E5" fontSize="6.5" fontWeight="800" fontFamily="system-ui, sans-serif">
          9001
        </text>
        <path d="M15 29.5L18.5 32.5L25.5 27" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="text-left leading-tight">
        <p className="text-[11px] font-bold text-slate-900 m-0">ISO 9001:2015 Certified</p>
        <p className="text-[10px] font-mono text-indigo-700 m-0">No. E20260852167</p>
      </div>
    </div>
  );
}

function Iso27001Badge() {
  return (
    <div className="inline-flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-50 border border-teal-200/80 shadow-xs">
      <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M20 3L33 8V19C33 27.5 27.2 34.2 20 37C12.8 34.2 7 27.5 7 19V8L20 3Z"
          fill="#F0FDFA"
          stroke="#0D9488"
          strokeWidth="1.8"
        />
        <text x="20" y="17.5" textAnchor="middle" fill="#134E4A" fontSize="6.2" fontWeight="800" fontFamily="system-ui, sans-serif">
          ISO
        </text>
        <text x="20" y="24.5" textAnchor="middle" fill="#0D9488" fontSize="6.2" fontWeight="800" fontFamily="system-ui, sans-serif">
          27001
        </text>
        <path d="M15.5 28.5L18.5 31L24.5 26" stroke="#0D9488" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="text-left leading-tight">
        <p className="text-[11px] font-bold text-slate-900 m-0">ISO 27001 Aligned</p>
        <p className="text-[10px] font-mono text-teal-700 m-0">ISMS Security</p>
      </div>
    </div>
  );
}

function PatentPendingBadge() {
  return (
    <div className="inline-flex items-center gap-2.5 px-3 py-2 rounded-xl bg-amber-50/70 border border-amber-300/80 shadow-xs">
      <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="18" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.8" />
        <circle cx="20" cy="20" r="14" stroke="#F59E0B" strokeWidth="1" strokeDasharray="2 2" />
        <path d="M20 9.5L22.2 14L27 14.7L23.5 18.1L24.3 22.9L20 20.6L15.7 22.9L16.5 18.1L13 14.7L17.8 14L20 9.5Z" fill="#F59E0B" />
        <text x="20" y="31" textAnchor="middle" fill="#92400E" fontSize="5.5" fontWeight="800" fontFamily="system-ui, sans-serif">
          PATENT
        </text>
      </svg>
      <div className="text-left leading-tight">
        <p className="text-[11px] font-bold text-slate-900 m-0">Patent Pending</p>
        <p className="text-[10px] font-mono text-amber-800 m-0">App. No. 202641078837</p>
      </div>
    </div>
  );
}

function ShieldCheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function CpuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="11" width="16" height="9" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function StatusCard() {
  return (
    <div style={styles.statusCard} className="hero-card hero-fade" data-delay="3">
      <div style={styles.scTopRow}>
        <span style={styles.scTopLabel}>Platform Engine</span>
        <span style={styles.scPill}>
          <span style={styles.scPillDot} />
          Verify → Route → Prove
        </span>
      </div>

      <div style={styles.scStatsRow}>
        <div style={styles.scStatBox}>
          <p style={styles.scStatLabel}>DISCOVERY</p>
          <p style={styles.scStatValue}>6-Lang CBOM</p>
        </div>
        <div style={styles.scStatBox}>
          <p style={styles.scStatLabel}>CLOUD</p>
          <p style={styles.scStatValue}>11 AWS Svcs</p>
        </div>
        <div style={styles.scStatBox}>
          <p style={styles.scStatLabel}>STANDARDS</p>
          <p style={styles.scStatValue}>NIST PQC</p>
        </div>
      </div>

      <div style={styles.scGateway}>
        <div style={styles.scGatewayGlow} />
        <p style={styles.scGatewayLabel}>SOVEREIGN CONTROL PLANE</p>
        <p style={styles.scGatewayTitle}>
          <span style={styles.scLiveDot} />
          Private Perimeter Ready
        </p>
        <p style={styles.scGatewayDesc}>
          Operates locally inside air-gapped and private cloud environments—code, firmware binaries, and keys never leave your trust boundary.
        </p>
      </div>

      <div style={styles.scFeatureRow} className="hero-feature-row">
        <CpuIcon />
        <span style={styles.scFeatureText}>AST, offline binary &amp; eBPF libssl discovery</span>
      </div>
      <div style={styles.scFeatureRow} className="hero-feature-row">
        <LockIcon />
        <span style={styles.scFeatureText}>Sandboxed ML-KEM, ML-DSA &amp; SLH-DSA migration</span>
      </div>
      <div style={styles.scFeatureRow} className="hero-feature-row">
        <ShieldCheckIcon />
        <span style={styles.scFeatureText}>24/7 Agentic Red Team &amp; SHA-256 audit chain</span>
      </div>
    </div>
  );
}

export default function AnimatedHero() {
  const canvasRef = useRef(null);
  const stateRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const state = {
      W: 0,
      H: 0,
      T: 0,
      lanes: ORBITS.map(() => ({
        packets: [
          { a: Math.random() * PI2, trail: [] },
          { a: Math.random() * PI2 + Math.PI, trail: [] },
        ],
      })),
      pulses: [],
      dust: Array.from({ length: 55 }, () => ({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.00016,
        vy: (Math.random() - 0.5) * 0.00016,
        r: Math.random() * 0.85 + 0.25,
        a: Math.random() * 0.13 + 0.04,
        ph: Math.random() * PI2,
        c: Math.random() < 0.5 ? [56, 189, 248] : [129, 140, 248],
      })),
    };
    stateRef.current = state;

    function resize() {
      const el = canvas.parentElement;
      state.W = canvas.width = el ? el.offsetWidth : window.innerWidth;
      state.H = canvas.height = el ? el.offsetHeight : window.innerHeight;
      state.lanes.forEach((l) => l.packets.forEach((pk) => (pk.trail = [])));
    }
    resize();

    const cx = () => state.W * 0.5;
    const cy = () => state.H * 0.36;

    function drawBg() {
      ctx.fillStyle = "#030712";
      ctx.fillRect(0, 0, state.W, state.H);
      const g = ctx.createRadialGradient(
        cx(),
        cy(),
        0,
        cx(),
        cy(),
        Math.min(state.W, state.H) * 0.6
      );
      g.addColorStop(0, "rgba(14,24,70,0.9)");
      g.addColorStop(0.5, "rgba(7,14,40,0.5)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, state.W, state.H);
    }

    function drawDust() {
      state.dust.forEach((p) => {
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;
        const f = 0.5 + 0.5 * Math.sin(state.T * 0.014 + p.ph);
        ctx.save();
        ctx.globalAlpha = p.a * f;
        ctx.fillStyle = rgba(p.c, 1);
        ctx.beginPath();
        ctx.arc(p.x * state.W, p.y * state.H, p.r, 0, PI2);
        ctx.fill();
        ctx.restore();
      });
    }

    function drawShield(x, y) {
      const r = SHIELD_R + Math.sin(state.T * 0.02) * 2;
      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = "rgba(186,230,253,0.28)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        const a0 = (i / 6) * PI2 + state.T * 0.0015;
        const a1 = ((i + 1) / 6) * PI2 + state.T * 0.0015;
        ctx.beginPath();
        ctx.moveTo(r * Math.cos(a0), r * Math.sin(a0));
        ctx.lineTo(r * Math.cos(a1), r * Math.sin(a1));
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(56,189,248,0.14)";
      ctx.beginPath();
      for (let i = 0; i <= 6; i++) {
        const a = (i / 6) * PI2 - state.T * 0.001;
        const px = r * 0.7 * Math.cos(a);
        const py = r * 0.7 * Math.sin(a);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }

    function drawPulses(x, y) {
      const pulses = state.pulses;
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        const age = state.T - p.startT;
        const life = 46;
        if (age > life) {
          pulses.splice(i, 1);
          continue;
        }
        const f = age / life;
        const r = SHIELD_R + f * 60;
        ctx.save();
        ctx.globalAlpha = (1 - f) * 0.55;
        ctx.strokeStyle = rgba(p.col, 1);
        ctx.lineWidth = 1.4 * (1 - f * 0.6);
        ctx.beginPath();
        ctx.arc(x, y, r, 0, PI2);
        ctx.stroke();
        ctx.restore();
      }
    }

    function drawOrbits() {
      const x = cx(),
        y = cy();
      ORBITS.forEach((o, i) => {
        const lane = state.lanes[i];

        ctx.save();
        ctx.strokeStyle = rgba(o.col, 0.1);
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        for (let j = 0; j <= 240; j++) {
          const a = (j / 240) * PI2;
          const [dx, dy] = pt(o.rx, o.ry, o.tilt, a);
          if (j === 0) ctx.moveTo(x + dx, y + dy);
          else ctx.lineTo(x + dx, y + dy);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.restore();

        lane.packets.forEach((pk) => {
          const prevA = pk.a;
          pk.a += o.spd;

          const crossedTop = prevA % PI2 < Math.PI && pk.a % PI2 >= Math.PI;
          if (crossedTop) state.pulses.push({ startT: state.T, col: o.col });

          const [dx, dy] = pt(o.rx, o.ry, o.tilt, pk.a);
          const ex = x + dx,
            ey = y + dy;
          pk.trail.push({ x: ex, y: ey });
          if (pk.trail.length > 34) pk.trail.shift();

          const len = pk.trail.length;
          for (let j = 2; j < len; j++) {
            const f = j / len;
            ctx.save();
            ctx.globalAlpha = f * f * 0.8;
            ctx.strokeStyle = rgba(o.col, 1);
            ctx.lineWidth = f * f * 2.6;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(pk.trail[j - 1].x, pk.trail[j - 1].y);
            ctx.lineTo(pk.trail[j].x, pk.trail[j].y);
            ctx.stroke();
            ctx.restore();
          }

          const hg = ctx.createRadialGradient(ex, ey, 0, ex, ey, 13);
          hg.addColorStop(0, rgba(o.col, 0.5));
          hg.addColorStop(1, "rgba(0,0,0,0)");
          ctx.save();
          ctx.fillStyle = hg;
          ctx.beginPath();
          ctx.arc(ex, ey, 13, 0, PI2);
          ctx.fill();
          ctx.restore();

          ctx.save();
          ctx.translate(ex, ey);
          ctx.rotate(pk.a * 1.4);
          const sg = ctx.createRadialGradient(-0.6, -0.6, 0, 0, 0, 4.5);
          sg.addColorStop(0, "rgba(255,255,255,1)");
          sg.addColorStop(0.55, rgba(o.col, 0.9));
          sg.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = sg;
          ctx.fillRect(-3.1, -3.1, 6.2, 6.2);
          ctx.restore();
        });
      });
    }

    function drawNucleus() {
      const x = cx(),
        y = cy();
      const p = 1 + 0.04 * Math.sin(state.T * 0.03);

      [
        [160, 0.012],
        [110, 0.022],
        [70, 0.045],
        [38, 0.1],
        [18, 0.22],
      ].forEach(([r, a]) => {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r * p);
        g.addColorStop(0, `rgba(56,189,248,${a * 2})`);
        g.addColorStop(0.5, `rgba(99,102,241,${a})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.save();
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r * p, 0, PI2);
        ctx.fill();
        ctx.restore();
      });

      drawPulses(x, y);
      drawShield(x, y);

      const cg = ctx.createRadialGradient(x - 3, y - 3, 0, x, y, 12 * p);
      cg.addColorStop(0, "rgba(255,255,255,1)");
      cg.addColorStop(0.3, "rgba(186,230,253,1)");
      cg.addColorStop(0.7, "rgba(56,189,248,0.9)");
      cg.addColorStop(1, "rgba(14,116,144,0.4)");
      ctx.save();
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(x, y, 12 * p, 0, PI2);
      ctx.fill();
      ctx.strokeStyle = "rgba(186,230,253,0.22)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(x, y, 20 * p, 0, PI2);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.strokeStyle = "rgba(56,189,248,0.09)";
      ctx.lineWidth = 0.5;
      ctx.setLineDash([6, 20]);
      ctx.lineDashOffset = -((state.T * 0.2) % 100);
      ctx.beginPath();
      ctx.arc(x, y, 310, 0, PI2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    function frame() {
      state.T++;
      drawBg();
      drawDust();
      drawOrbits();
      drawNucleus();
      rafRef.current = requestAnimationFrame(frame);
    }

    if (reduced) {
      drawBg();
      drawDust();
      drawOrbits();
      drawNucleus();
    } else {
      rafRef.current = requestAnimationFrame(frame);
    }

    const handleResize = () => resize();
    window.addEventListener("resize", handleResize);

    let ro;
    if (window.ResizeObserver && canvas.parentElement) {
      ro = new ResizeObserver(() => resize());
      ro.observe(canvas.parentElement);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      if (ro) ro.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div style={styles.wrapper}>
      <canvas ref={canvasRef} style={styles.canvas} />

      <div style={styles.ui} className="hero-ui">
        <div style={styles.heroGrid} className="hero-grid">
          <div style={styles.leftCol} className="hero-left-col">
            <div style={styles.patent} className="hero-fade" data-delay="0">
              <span style={styles.pdot} className="pdot-anim" />
              <span style={styles.pt}>
                Indian Patent Application No.: 202641078837 — Patent Pending
              </span>
            </div>

            <h1 style={styles.h1} className="hero-fade" data-delay="1">
              The Post-Quantum Cryptography and{" "}
              <span
                className="inline-block bg-clip-text text-transparent shimmer-text"
                style={styles.gradientText}
              >
                Autonomous AI Intelligence
              </span>{" "}
              Cybersecurity Platform
            </h1>

            <p style={styles.sub} className="hero-fade hero-sub" data-delay="2">
              Developed by <strong style={{ color: "#e2e8f0" }}>QuantNexus Technology Private Limited</strong>,{" "}
              <strong style={{ color: "#e2e8f0" }}><QuantZenMark /></strong> unifies cryptographic discovery (CBOM),
              fixed-buffer crypto-agility analysis, sandboxed NIST PQC migration, and 24/7 autonomous AI security verification across applications, cloud infrastructure, and embedded firmware-without replacing existing systems.
            </p>

            <div style={styles.btns} className="hero-fade hero-btns" data-delay="3">
              <Link to="/contact" style={styles.bp} className="hero-btn no-underline">
                Request a Demo <span className="hero-btn-arrow">→</span>
              </Link>
              <Link to="/product" style={styles.bs} className="hero-btn-ghost no-underline">
                Explore Platform Architecture
              </Link>
            </div>
          </div>

          <div style={styles.rightCol}>
            <StatusCard />
          </div>
        </div>

        <div
          className="hero-fade mb-6 rounded-2xl bg-white/95 border border-slate-200/80 shadow-[0_14px_40px_rgba(0,0,0,0.28)] p-5 text-left"
          data-delay="4"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-4 border-b border-slate-200/90">
            <div className="flex items-center gap-3.5">
              <img
                src="/quantnexus-logo.png"
                alt="QuantNexus Technology Private Limited"
                className="h-10 w-auto object-contain shrink-0"
              />
              <div>
                <p className="text-sm font-bold text-slate-900 m-0 leading-snug">
                  QuantNexus Technology Private Limited
                </p>
                <p className="text-[11px] font-mono text-slate-500 m-0 mt-0.5">
                  CIN: U63999KA2026PTC222762 · Sovereign PQC &amp; Agentic AI
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Iso9001Badge />
              <Iso27001Badge />
              <PatentPendingBadge />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4">
            {CREDENTIALS.map((cred) => (
              <div
                key={cred.title}
                className="flex flex-col justify-center rounded-xl bg-indigo-50/70 border border-indigo-200/60 px-3.5 py-2.5"
              >
                <span className="text-[12px] font-bold text-slate-900 leading-tight">
                  {cred.title}
                </span>
                <span className="text-[11px] font-mono text-indigo-700 mt-0.5">
                  {cred.sub}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div style={styles.cards} className="hero-cards">
          {FEATURE_CARDS.map((card, i) => (
            <div
              key={card.title}
              style={styles.card}
              className="hero-card hero-fade"
              data-delay={5 + i}
            >
              <p style={styles.cardTitle}>{card.title}</p>
              <p style={styles.cardDesc}>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.25; }
        }
        @keyframes shimmer {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseDot {
          0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(255,255,255,0.5); }
          50% { opacity: 0.6; box-shadow: 0 0 0 4px rgba(255,255,255,0); }
        }

        .hero-fade {
          opacity: 0;
          animation: fadeUp 0.7s cubic-bezier(.22,1,.36,1) forwards;
        }
        .hero-fade[data-delay="0"] { animation-delay: .05s; }
        .hero-fade[data-delay="1"] { animation-delay: .16s; }
        .hero-fade[data-delay="2"] { animation-delay: .28s; }
        .hero-fade[data-delay="3"] { animation-delay: .4s; }
        .hero-fade[data-delay="4"] { animation-delay: .52s; }
        .hero-fade[data-delay="5"] { animation-delay: .62s; }
        .hero-fade[data-delay="6"] { animation-delay: .7s; }
        .hero-fade[data-delay="7"] { animation-delay: .78s; }

        .shimmer-text {
          background-size: 200% 100%;
          animation: shimmer 3s linear infinite;
        }

        .hero-btn {
          position: relative;
          overflow: hidden;
        }
        .hero-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 40px rgba(91,33,182,0.34), inset 0 1px 0 rgba(255,255,255,0.22);
        }
        .hero-btn-ghost:hover {
          transform: translateY(-2px);
          border-color: rgba(125,211,252,0.55) !important;
          background: rgba(15,23,42,0.75) !important;
        }
        .hero-btn-arrow {
          display: inline-block;
          transition: transform .25s ease;
        }
        .hero-btn:hover .hero-btn-arrow {
          transform: translateX(4px);
        }

        .hero-card {
          transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
        }
        .hero-card:hover {
          transform: translateY(-4px);
          border-color: rgba(56,189,248,0.35) !important;
          box-shadow: 0 16px 40px rgba(56,189,248,0.12) !important;
        }

        .hero-feature-row {
          transition: border-color .2s ease, background .2s ease;
        }
        .hero-feature-row:hover {
          border-color: rgba(13,148,136,0.35);
          background: rgba(13,148,136,0.04);
        }

        @media (prefers-reduced-motion: reduce) {
          .pdot-anim { animation: none !important; opacity: 1 !important; }
          .hero-fade { animation: none !important; opacity: 1 !important; transform: none !important; }
          .shimmer-text { animation: none !important; }
        }

        @media (max-width: 860px) {
          .hero-grid {
            flex-direction: column !important;
            text-align: center !important;
            gap: 32px !important;
          }
          .hero-left-col {
            text-align: center !important;
          }
          .hero-btns {
            justify-content: center !important;
          }
          .hero-sub {
            margin-left: auto !important;
            margin-right: auto !important;
          }
        }
      `}</style>
    </div>
  );
}

const styles = {
  wrapper: {
    width: "100%",
    minHeight: "clamp(580px, 84vh, 780px)",
    background: "#030712",
    position: "relative",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Inter', sans-serif",
    paddingBottom: "clamp(48px, 7vw, 76px)",
  },
  canvas: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    pointerEvents: "none",
  },
  ui: {
    position: "relative",
    zIndex: 3,
    textAlign: "center",
    padding: "clamp(36px, 5vw, 58px) clamp(16px, 4vw, 24px) 0",
    maxWidth: "1180px",
    width: "100%",
  },
  heroGrid: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "48px",
    flexWrap: "wrap",
    textAlign: "left",
    marginBottom: "38px",
  },
  leftCol: {
    flex: "1 1 500px",
    minWidth: "min(300px, 100%)",
    textAlign: "left",
  },
  rightCol: {
    flex: "0 1 430px",
    minWidth: "min(280px, 100%)",
    display: "flex",
    justifyContent: "center",
  },
  patent: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "6px 14px",
    border: "1px solid rgba(251,191,36,0.35)",
    borderRadius: "100px",
    marginBottom: "22px",
    background: "rgba(245,158,11,0.12)",
  },
  pdot: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    background: "#fbbf24",
    display: "inline-block",
    animation: "blink 2s ease-in-out infinite",
  },
  pt: {
    fontSize: "10.5px",
    fontWeight: 700,
    letterSpacing: "0.09em",
    textTransform: "uppercase",
    color: "#fde68a",
  },
  h1: {
    fontSize: "clamp(28px, 4.1vw, 46px)",
    fontWeight: 800,
    lineHeight: 1.12,
    letterSpacing: "-0.03em",
    color: "#f8fafc",
    margin: "0 0 20px 0",
  },
  gradientText: {
    backgroundImage: "linear-gradient(135deg,#38bdf8,#818cf8,#34d399,#38bdf8)",
    backgroundSize: "200% 100%",
  },
  sub: {
    fontSize: "clamp(14.5px, 1.6vw, 16px)",
    color: "rgba(203,213,225,0.88)",
    lineHeight: 1.75,
    margin: "0 0 30px",
    maxWidth: "570px",
  },
  btns: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    gap: "12px",
    flexWrap: "wrap",
  },
  bp: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "13px 26px",
    borderRadius: "10px",
    background: "linear-gradient(135deg,#0ea5e9,#4f46e5)",
    color: "#fff",
    fontSize: "14px",
    fontWeight: 700,
    letterSpacing: "0.01em",
    cursor: "pointer",
    border: "none",
    boxShadow: "0 8px 28px rgba(79,70,229,0.34),inset 0 1px 0 rgba(255,255,255,0.18)",
    transition: "transform .2s ease,box-shadow .2s ease",
  },
  bs: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "12px 22px",
    borderRadius: "10px",
    background: "rgba(15,23,42,0.55)",
    border: "1px solid rgba(148,163,184,0.32)",
    color: "#e2e8f0",
    fontSize: "13.5px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "transform .2s ease,border-color .2s ease,background .2s ease",
  },
  credBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "16px",
    flexWrap: "wrap",
    padding: "14px 20px",
    marginBottom: "22px",
    borderRadius: "16px",
    background: "rgba(255,255,255,0.96)",
    border: "1px solid rgba(148,163,184,0.22)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
  },
  credBrand: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  credLogo: {
    height: "36px",
    width: "auto",
    objectFit: "contain",
  },
  credPills: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    alignItems: "center",
  },
  credPill: {
    fontSize: "11.5px",
    fontWeight: 600,
    color: "#1e293b",
    background: "#eef2ff",
    border: "1px solid rgba(99,102,241,0.22)",
    padding: "5px 11px",
    borderRadius: "999px",
    whiteSpace: "nowrap",
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "14px",
  },
  card: {
    borderRadius: "16px",
    padding: "20px 22px",
    textAlign: "left",
    background: "rgba(15,23,42,0.7)",
    border: "1px solid rgba(148,163,184,0.2)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
    cursor: "default",
  },
  cardTitle: {
    fontSize: "15.5px",
    fontWeight: 700,
    color: "#f1f5f9",
    margin: "0 0 8px",
    padding: 0,
    letterSpacing: "-0.01em",
    lineHeight: 1.3,
  },
  cardDesc: {
    fontSize: "13px",
    color: "rgba(203,213,225,0.82)",
    lineHeight: 1.6,
    margin: 0,
    padding: 0,
  },
  statusCard: {
    width: "100%",
    maxWidth: "430px",
    background: "#ffffff",
    border: "1px solid rgba(91,33,182,0.12)",
    borderRadius: "24px",
    padding: "20px",
    textAlign: "left",
    boxShadow: "0 20px 60px rgba(60,40,110,0.18)",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  scTopRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "8px",
    border: "1px solid rgba(91,33,182,0.14)",
    borderRadius: "14px",
    padding: "13px 16px",
  },
  scTopLabel: {
    fontSize: "13.5px",
    color: "#4b4560",
    fontWeight: 600,
  },
  scPill: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    background: "#ccfbf1",
    color: "#115e59",
    fontSize: "11.5px",
    fontWeight: 700,
    padding: "5px 12px",
    borderRadius: "100px",
    whiteSpace: "nowrap",
  },
  scPillDot: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    background: "#0d9488",
    display: "inline-block",
  },
  scStatsRow: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "8px",
  },
  scStatBox: {
    border: "1px solid rgba(91,33,182,0.14)",
    borderRadius: "14px",
    padding: "11px 6px",
    textAlign: "center",
  },
  scStatLabel: {
    fontSize: "9px",
    fontWeight: 700,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#64748b",
    margin: "0 0 4px",
  },
  scStatValue: {
    fontSize: "12.5px",
    fontWeight: 700,
    color: "#312e81",
    margin: 0,
  },
  scGateway: {
    position: "relative",
    background: "linear-gradient(135deg,#312e81,#0f766e)",
    borderRadius: "16px",
    padding: "16px 18px",
    color: "#fff",
    overflow: "hidden",
  },
  scGatewayGlow: {
    position: "absolute",
    top: "-40%",
    right: "-20%",
    width: "60%",
    height: "160%",
    background: "radial-gradient(circle, rgba(255,255,255,0.18), transparent 70%)",
    pointerEvents: "none",
  },
  scGatewayLabel: {
    fontSize: "10px",
    fontWeight: 700,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "rgba(255,255,255,0.78)",
    margin: "0 0 5px",
    position: "relative",
  },
  scGatewayTitle: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "19px",
    fontWeight: 800,
    margin: "0 0 6px",
    position: "relative",
  },
  scLiveDot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: "#34d399",
    display: "inline-block",
    animation: "pulseDot 1.8s ease-in-out infinite",
  },
  scGatewayDesc: {
    fontSize: "12.5px",
    lineHeight: 1.5,
    color: "rgba(255,255,255,0.9)",
    margin: 0,
    position: "relative",
  },
  scFeatureRow: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    border: "1px solid rgba(91,33,182,0.12)",
    borderRadius: "12px",
    padding: "11px 14px",
  },
  scFeatureText: {
    fontSize: "13px",
    fontWeight: 500,
    color: "#1e293b",
  },
};
