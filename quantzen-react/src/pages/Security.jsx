import { useEffect, useRef, useState } from "react";
import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import { QuantZenMark } from "../components/QuantZenMark";

const INDIGO = "rgba(99,102,241,0.42)";
const SKY = "rgba(186,230,253,0.9)";
const INDIGO_SOLID = "rgba(99,102,241,1)";
const SKY_SOLID = "rgba(56,131,217,1)";

const modelCards = [
  {
    title: "Harvest Now, Decrypt Later",
    body: "Encrypted banking, identity, and API traffic captured today can be stored and decrypted later, making data with 10-20+ year confidentiality lifetimes vulnerable now.",
  },
  {
    title: "Shor's, Grover's & Buffer Friction",
    body: "Shor's algorithm breaks RSA and ECC while Grover's weakens symmetric margins. Even before PQC rollout, fixed byte buffers (char[], uint8_t[]) can break under larger PQC keys.",
  },
  {
    title: "NIST FIPS 203 / 204 / 205 Hybrid PQC",
    body: "QuantZen™ validates and migrates toward ML-KEM, ML-DSA, and SLH-DSA alongside hybrid cryptography using OpenSSL 3.5+ roundtrip self-tests and fail-closed policies.",
  },
  {
    title: "Zero Secret Exposure by Design",
    body: "Secret provenance (/cbom/provenance) classifies key custody without printing raw secrets, and AWS discovery runs read-only without ever calling get_secret_value.",
  },
];

const protections = [
  {
    title: "6-Language AST, Binary & eBPF Discovery",
    body: "Inspects C/C++, Java, Kotlin, Go, Python, JS/TS source, compiled binaries (.jar, .so, .dll, .exe), 11 AWS services, and Linux libssl traffic into a CycloneDX CBOM.",
  },
  {
    title: "Fixed-Buffer Agility & Key Custody Provenance",
    body: "Identifies fixed buffers that overflow under PQC keys (/cbom/agility), hardcoded keys, non-constant-time comparisons, and weak PRNGs (CWE-338).",
  },
  {
    title: "Fail-Closed Sandboxed Migration (bubblewrap)",
    body: "Tests hybrid PQC patches inside isolated build/regression sandboxes (/code-simulate) with mandatory human-in-the-loop approval before merging changes.",
  },
  {
    title: "24/7 Autonomous AI Red Agent",
    body: "SSRF-safe multi-turn HTTP security agent pairs deterministic checks with AI-driven endpoint testing to uncover live API and transport vulnerabilities continuously.",
  },
  {
    title: "SHA-256 Chained Immutable Audit Trail",
    body: "Records cryptographic evidence across 19 regulatory catalogs (active packs for NIST PQC FIPS, RBI IT Governance, UAE Encryption Policy, and CNSA 2.0).",
  },
];

function ProtectionIcon({ index, color }) {
  switch (index) {
    case 0:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="10.5" cy="10.5" r="6.5" stroke={color} strokeWidth="2" />
          <path d="M20 20l-5-5" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 1:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <path d="M9 12l2 2 4-4" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 2:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <rect x="4" y="10" width="16" height="10" rx="2" stroke={color} strokeWidth="2" />
          <path d="M8 10V7a4 4 0 018 0v3" stroke={color} strokeWidth="2" />
        </svg>
      );
    case 3:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M12 3v3M5.6 5.6l2.1 2.1M3 12h3M18 12h3M16.3 7.7l2.1-2.1" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="14" r="5" stroke={color} strokeWidth="2" />
        </svg>
      );
    case 4:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M7 3h7l4 4v14H7V3z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <path d="M14 3v4h4" stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <path d="M9.5 12h5M9.5 15h5M9.5 18h3" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

const protectionThemes = [
  "linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)",
  "linear-gradient(135deg, #38BFE3 0%, #3B82F6 100%)",
  "linear-gradient(135deg, #818CF8 0%, #6366F1 100%)",
  "linear-gradient(135deg, #60D5F5 0%, #6366F1 100%)",
  "linear-gradient(135deg, #A78BFA 0%, #4F46E5 100%)",
];

const protectionLayout = [
  { width: "92%", align: "self-start" },
  { width: "78%", align: "self-end" },
  { width: "100%", align: "self-start" },
  { width: "82%", align: "self-end" },
  { width: "95%", align: "self-start" },
];

function useRevealList(count) {
  const refs = useRef([]);
  const [visible, setVisible] = useState(() => Array(count).fill(false));
  useEffect(() => {
    const observers = refs.current.map((el, i) => {
      if (!el) return null;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible((prev) => {
              const next = [...prev];
              next[i] = true;
              return next;
            });
            io.disconnect();
          }
        },
        { threshold: 0.25, rootMargin: "0px 0px -60px 0px" }
      );
      io.observe(el);
      return io;
    });
    return () => observers.forEach((io) => io && io.disconnect());
  }, [count]);
  return [refs, visible];
}

const scenarioKindStyles = {
  normal: {
    ring: "rgba(99,102,241,0.18)",
    badge: "linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)",
    chipBg: "rgba(99,102,241,0.08)",
    chipText: "#4338CA",
    cardBorder: "rgba(99,102,241,0.14)",
  },
  threat: {
    ring: "rgba(244,63,94,0.18)",
    badge: "linear-gradient(135deg, #FB7185 0%, #E11D48 100%)",
    chipBg: "rgba(244,63,94,0.08)",
    chipText: "#BE123C",
    cardBorder: "rgba(244,63,94,0.18)",
  },
  block: {
    ring: "rgba(16,185,129,0.18)",
    badge: "linear-gradient(135deg, #34D399 0%, #059669 100%)",
    chipBg: "rgba(16,185,129,0.08)",
    chipText: "#047857",
    cardBorder: "rgba(16,185,129,0.18)",
  },
};

function ScenarioStepIcon({ kind }) {
  if (kind === "threat") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M12 3l9 16H3L12 3z" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
        <path d="M12 10v4" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="17" r="0.9" fill="#fff" />
      </svg>
    );
  }
  if (kind === "block") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="8" stroke="#fff" strokeWidth="2" />
      <path d="M12 8v4l3 2" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ScenarioStep({ innerRef, visible, number, kind = "normal", title, verdict, children }) {
  const theme = scenarioKindStyles[kind] || scenarioKindStyles.normal;
  return (
    <div
      ref={innerRef}
      className="relative flex gap-5 pb-10 last:pb-0"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateX(0)" : "translateX(-28px)",
        transition: "opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      <div
        className="relative z-10 shrink-0 w-11 h-11 rounded-full flex items-center justify-center text-[13px] font-bold text-white"
        style={{
          background: theme.badge,
          boxShadow: visible ? `0 0 0 6px ${theme.ring}` : `0 0 0 0px ${theme.ring}`,
          transition: "box-shadow 0.5s ease-out 0.15s",
        }}
      >
        <ScenarioStepIcon kind={kind} />
      </div>

      <div
        className="flex-1 min-w-0 rounded-2xl bg-white p-5"
        style={{
          border: `1px solid ${theme.cardBorder}`,
          boxShadow: "0 1px 2px rgba(15,23,42,0.04), 0 8px 22px rgba(15,23,42,0.05)",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-1.5">
          <h3 className="text-[15px] font-bold text-gray-950 leading-snug">
            <span className="text-gray-400 font-semibold mr-1.5">{number.padStart(2, "0")}</span>
            {title}
          </h3>
          {verdict && (
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-[5px] text-[11px] font-semibold whitespace-nowrap"
              style={{ background: theme.chipBg, color: theme.chipText }}
            >
              {verdict}
            </span>
          )}
        </div>
        <p className="text-[13.5px] text-gray-600 leading-[1.65]">{children}</p>
      </div>
    </div>
  );
}

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, visible];
}

const eyebrowStyle = {
  color: INDIGO_SOLID,
  background: "rgba(99,102,241,0.07)",
  border: "1px solid rgba(99,102,241,0.18)",
};

function SectionLabel({ children }) {
  return (
    <span
      className="inline-flex items-center gap-[7px] text-[11px] font-semibold uppercase tracking-[.14em] rounded-full px-4 py-[6px] mb-5"
      style={eyebrowStyle}
    >
      <span className="w-[5px] h-[5px] rounded-full" style={{ background: INDIGO_SOLID }} />
      {children}
    </span>
  );
}

export default function Security() {
  const [introRef, introVisible] = useReveal();
  const [protRef, protVisible] = useReveal();
  const [scenarioRef, scenarioVisible] = useReveal();
  const [stepRefs, stepsVisible] = useRevealList(5);
  const cardThemes = [
    { bg: "#EAF1FF", chip: "#D7E4FF", text: "#1E3A8A" },
    { bg: "#F1ECFF", chip: "#E2D7FF", text: "#4338CA" },
    { bg: "#E7FBF6", chip: "#D2F5EA", text: "#0F766E" },
    { bg: "#EFF6FF", chip: "#DCEBFF", text: "#1D4ED8" },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <>
      <PageMeta
        path="/security"
        title="Security Architecture: CBOM, Sandbox & Red Agent | QuantZen"
        exactTitle={true}
        description="QuantZen security model: CycloneDX CBOM, key custody & CWE-338 detection, fail-closed bubblewrap PQC migration, Autonomous Red Agent, and SHA-256 audit chains."
        breadcrumbs={[{ name: "Security", path: "/security" }]}
      />

      <Section className="!bg-white relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-[160px] left-1/2 -translate-x-1/2 w-[680px] h-[400px] rounded-full blur-[100px]"
          style={{ background: `radial-gradient(circle, ${SKY} 0%, ${INDIGO} 55%, transparent 75%)` }}
        />
        <Wrap className="relative">
          <div
            ref={introRef}
            className="flex flex-col items-center text-center mx-auto"
            style={{
              opacity: introVisible ? 1 : 0,
              transform: introVisible ? "translateY(0)" : "translateY(14px)",
              transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
            }}
          >
            <SectionLabel>Security Architecture</SectionLabel>
            <h1 className="max-w-[760px] text-[34px] max-[860px]:text-[27px] font-bold text-gray-950 leading-snug">
              Cryptographic{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)",
                  backgroundSize: "200% auto",
                  animation: "shimmer 3s linear infinite",
                }}
              >
                assurance
              </span>{" "}
              from source &amp; firmware to live traffic.
            </h1>
            <p className="mt-4.5 max-w-[700px] text-lg text-slate-600 leading-relaxed">
              True quantum resilience requires more than swapping TLS ciphers. <QuantZenMark />
              {" "}secures{" "}
              <span className="font-semibold text-gray-900">
                cryptographic discovery, key custody provenance, buffer agility, and live AI verification
              </span>{" "}
              inside client-controlled environments without exposing sensitive secrets.
            </p>
          </div>
        </Wrap>
      </Section>

      <Section tight className="!bg-white">
        <Wrap>
          <div className="max-w-[820px] mx-auto grid grid-cols-2 gap-7 max-[860px]:grid-cols-1">
            {modelCards.map((c, i) => {
              const theme = cardThemes[i % cardThemes.length];
              const isOpen = openIndex === i;
              return (
                <div
                  key={c.title}
                  className="rounded-[20px] p-6 flex flex-col transition-transform duration-300 hover:-translate-y-[2px]"
                  style={{ background: theme.bg }}
                >
                  <h2 className="text-[18px] font-bold text-gray-950 mb-2 leading-snug">{c.title}</h2>
                  <p
                    className="text-[13.5px] leading-[1.65] text-gray-700"
                    style={
                      isOpen
                        ? undefined
                        : {
                            display: "-webkit-box",
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                          }
                    }
                  >
                    {c.body}
                  </p>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="mt-4 inline-flex items-center gap-1.5 self-start rounded-full px-3.5 py-[6px] text-[12px] font-semibold transition-colors duration-200 cursor-pointer border-0"
                    style={{ background: theme.chip, color: theme.text }}
                  >
                    {isOpen ? "Show less" : "Read more"}
                    <span
                      className="inline-block transition-transform duration-300"
                      style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                    >
                      ↓
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </Wrap>
      </Section>

      <Section className="!bg-white relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(100deg, #ffffff 0%, #ffffff 55%, ${SKY} 82%, ${INDIGO} 100%)`,
          }}
        />

        <Wrap className="relative">
          <div className="flex flex-col items-center text-center mb-12">
            <SectionLabel>Defense Layers</SectionLabel>
            <h2 className="max-w-[760px] text-[34px] max-[860px]:text-[27px] font-bold text-gray-950 leading-snug">
              Five built-in{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)",
                  backgroundSize: "200% auto",
                  animation: "shimmer 3s linear infinite",
                }}
              >
                safeguards
              </span>{" "}
              protecting your transition.
            </h2>
          </div>

          <div ref={protRef} className="max-w-[680px] mx-auto flex flex-col gap-5">
            {protections.map((f, i) => {
              const iconGradient = protectionThemes[i % protectionThemes.length];
              const layout = protectionLayout[i % protectionLayout.length];
              const fromLeft = i % 2 === 0;
              const offsetX = fromLeft ? -120 : 120;
              return (
                <div
                  key={f.title}
                  className={`group relative rounded-[22px] bg-white p-5 flex items-center gap-5 hover:-translate-y-[3px] hover:shadow-lg max-[640px]:!w-full ${layout.align}`}
                  style={{
                    width: layout.width,
                    boxShadow: "0 1px 3px rgba(15,23,42,0.06), 0 10px 28px rgba(99,102,241,0.12)",
                    border: "1px solid rgba(255,255,255,0.7)",
                    opacity: protVisible ? 1 : 0,
                    transform: protVisible ? "translateX(0px)" : `translateX(${offsetX}px)`,
                    transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 0.12}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 0.12}s`,
                  }}
                >
                  <div
                    className="shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                    style={{ background: iconGradient, boxShadow: "0 4px 14px rgba(99,102,241,0.3)" }}
                  >
                    <ProtectionIcon index={i} color="#ffffff" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[15px] font-bold text-gray-950 leading-snug mb-1">{f.title}</h3>
                    <p className="text-[13px] text-gray-600 leading-[1.6]">{f.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Wrap>
      </Section>

      <Section className="!bg-white relative overflow-hidden">
        <div
          className="pointer-events-none absolute top-[5%] right-[-140px] w-[400px] h-[400px] rounded-full blur-[110px]"
          style={{ background: `radial-gradient(circle, ${INDIGO} 0%, transparent 70%)` }}
        />
        <div
          className="pointer-events-none absolute bottom-[0%] left-[-160px] w-[360px] h-[360px] rounded-full blur-[110px]"
          style={{ background: `radial-gradient(circle, ${SKY} 0%, transparent 70%)` }}
        />
        <Wrap className="relative">
          <div className="flex flex-col items-center text-center mb-12">
            <SectionLabel>Verification Walkthrough</SectionLabel>
            <h2 className="max-w-[760px] text-[34px] max-[860px]:text-[27px] font-bold text-gray-950 leading-snug">
              From vulnerable{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)",
                  backgroundSize: "200% auto",
                  animation: "shimmer 3s linear infinite",
                }}
              >
                key &amp; buffer flaw
              </span>{" "}
              to verified PQC proof.
            </h2>
            <p className="mt-4.5 max-w-[680px] text-lg text-slate-600 leading-relaxed">
              See how QuantZen™ detects cryptographic debt, validates attack exposure with the
              Autonomous Red Agent, and verifies a safe upgrade inside a sandbox.
            </p>
          </div>

          <div
            ref={scenarioRef}
            className="relative max-w-[720px] mx-auto rounded-[28px] p-8 max-[640px]:p-5"
            style={{
              border: "1px solid rgba(99,102,241,0.12)",
              background: "linear-gradient(165deg, rgba(186,230,253,0.12) 0%, #ffffff 35%)",
              boxShadow: "0 1px 2px rgba(15,23,42,0.04), 0 24px 60px rgba(99,102,241,0.1)",
              opacity: scenarioVisible ? 1 : 0,
              transform: scenarioVisible ? "translateY(0)" : "translateY(16px)",
              transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
            }}
          >
            <div
              className="absolute left-[49px] top-[40px] bottom-[40px] w-px overflow-hidden max-[640px]:left-[39px]"
              style={{ background: "rgba(99,102,241,0.12)" }}
            >
              <div
                className="w-full"
                style={{
                  height: scenarioVisible ? "100%" : "0%",
                  background: `linear-gradient(180deg, ${INDIGO_SOLID}, #E11D48 38%, #059669 70%, ${SKY_SOLID})`,
                  transition: "height 1.4s cubic-bezier(0.16,1,0.3,1) 0.2s",
                }}
              />
            </div>

            <div className="relative">
              <ScenarioStep
                innerRef={(el) => (stepRefs.current[0] = el)}
                visible={stepsVisible[0]}
                number="1"
                title="AST, Binary & eBPF Discovery Runs Locally"
              >
                QuantZen™ scans a payment service repository and live{" "}
                <span className="font-mono text-[12.5px] bg-gray-100 px-1.5 py-0.5 rounded">libssl</span>{" "}
                probe inside the client perimeter, producing a CycloneDX CBOM.
              </ScenarioStep>

              <ScenarioStep
                innerRef={(el) => (stepRefs.current[1] = el)}
                visible={stepsVisible[1]}
                number="2"
                kind="threat"
                title="Fixed Buffer & Key Custody Risk Flagged"
                verdict="⚠ /cbom/agility + CWE-338"
              >
                Analysis uncovers a hardcoded RSA signing key reference and a fixed-size{" "}
                <span className="font-mono text-[12.5px] bg-gray-100 px-1.5 py-0.5 rounded">uint8_t[256]</span>{" "}
                buffer that would overflow under ML-DSA signatures.
              </ScenarioStep>

              <ScenarioStep
                innerRef={(el) => (stepRefs.current[2] = el)}
                visible={stepsVisible[2]}
                number="3"
                kind="threat"
                title="Autonomous Red Agent Probes Endpoint"
                verdict="⚠ weak cipher path verified"
              >
                The SSRF-safe 24/7 Red Agent validates downgrade and legacy TLS exposure against
                the target API while keeping raw secrets unprinted.
              </ScenarioStep>

              <ScenarioStep
                innerRef={(el) => (stepRefs.current[3] = el)}
                visible={stepsVisible[3]}
                number="4"
                kind="block"
                title="Sandboxed Hybrid PQC Migration Passes Tests"
                verdict="✓ verified in bubblewrap"
              >
                <span className="font-mono text-[12.5px] bg-gray-100 px-1.5 py-0.5 rounded">/code-simulate</span>{" "}
                generates buffer-safe hybrid ML-KEM-768 / ML-DSA-65 code diffs and passes
                regression checks inside the fail-closed sandbox for engineer review.
              </ScenarioStep>

              <ScenarioStep
                innerRef={(el) => (stepRefs.current[4] = el)}
                visible={stepsVisible[4]}
                number="5"
                kind="block"
                title="Immutable Compliance Pack Exported"
                verdict="✓ SHA-256 chain logged"
              >
                A cryptographically chained SHA-256 audit log and compliance report mapped to
                RBI IT Governance, DPDP, CNSA 2.0, and NIST PQC FIPS is produced for examiners.
              </ScenarioStep>
            </div>
          </div>
        </Wrap>
      </Section>
    </>
  );
}
