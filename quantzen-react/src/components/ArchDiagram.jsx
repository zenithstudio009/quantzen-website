import { Fragment, useEffect, useRef } from "react";
import { Award, Code2, Laptop, Search, Server, Shield } from "lucide-react";

const ICON_MAP = {
  "ti-device-laptop": Laptop,
  "ti-search": Search,
  "ti-shield-lock": Shield,
  "ti-certificate": Award,
  "ti-code": Code2,
  "ti-server": Server,
};

function DiagramNodeIcon({ name, highlight }) {
  const Icon = ICON_MAP[name] || Shield;
  return <Icon size={20} strokeWidth={2} color={highlight ? "#4B4FDB" : "#475569"} aria-hidden="true" />;
}

const defaultNodes = [
  { id: "assets", title: "Source, Binaries, Cloud & Firmware", detail: "6-lang AST · .so/.jar/.exe · AWS", label: "Inside your perimeter", icon: "ti-device-laptop", highlight: false },
  { id: "verify", title: "QuantZen™ Verify", detail: "CycloneDX CBOM · /cbom/agility · /cbom/provenance", label: "Cryptographic intelligence", icon: "ti-search", highlight: true },
  { id: "route", title: "QuantZen™ Route", detail: "bubblewrap sandbox · ML-KEM / ML-DSA / SLH-DSA", label: "Crypto-agile migration", icon: "ti-shield-lock", highlight: true },
  { id: "prove", title: "QuantZen™ Prove", detail: "24/7 Red Agent · Qiskit · SHA-256 audit chain", label: "Continuous evidence", icon: "ti-certificate", highlight: false },
];

export default function ArchDiagram({ nodes: nodesProp, eyebrow = "Platform architecture flow" }) {
  const nodes = nodesProp || defaultNodes;
  const nodeRefs = useRef([]);
  const lineRefs = useRef([]);
  const dotRefs = useRef([]);

  useEffect(() => {
    const HOLD = 550, TRAVEL = 500, PAUSE = 900;
    const last = nodes.length - 1;
    let cancelled = false;
    const timers = [];

    function schedule(fn, ms) {
      const id = setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timers.push(id);
      return id;
    }

    function clearAll() {
      nodeRefs.current.forEach((n) => n?.classList.remove("lit"));
      lineRefs.current.forEach((l) => l?.classList.remove("lit"));
      dotRefs.current.forEach((d) => d?.classList.remove("run"));
    }

    function step(i) {
      nodeRefs.current[i]?.classList.add("lit");
      if (i < last) {
        schedule(() => {
          lineRefs.current[i]?.classList.add("lit");
          dotRefs.current[i]?.classList.add("run");
          schedule(() => step(i + 1), TRAVEL);
        }, HOLD);
      } else {
        schedule(() => {
          clearAll();
          schedule(() => step(0), 200);
        }, PAUSE);
      }
    }

    schedule(() => step(0), 500);
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [nodes]);

  return (
    <>
      <style>{`
        @keyframes archBlob { 0%,100%{transform:scale(1)} 50%{transform:scale(1.12);opacity:.65} }
        @keyframes archDotV { 0%{ top:4%; opacity:0; } 8%{ opacity:1; } 92%{ opacity:1; } 100%{ top:94%; opacity:0; } }
        @keyframes archRing { 0%,100%{ box-shadow:0 0 0 0 rgba(109,94,245,0.28), 0 0 0 4px rgba(109,94,245,0.10); } 50%{ box-shadow:0 0 0 5px rgba(109,94,245,0.14), 0 0 0 9px rgba(34,211,238,0.08); } }

        .arch-wrap {
          position: relative;
          overflow: hidden;
          border-radius: 26px;
          margin-top: 1.5rem;
          background: linear-gradient(160deg,#f7f8fc 0%,#fbfbfe 55%,#ffffff 100%);
          border: 1px solid #E9EAF3;
          padding: clamp(28px, 6vw, 44px) clamp(18px, 5vw, 36px) clamp(24px, 4vw, 36px);
          box-sizing: border-box;
          font-family: inherit;
          width: 100%;
        }

        .arch-eyebrow {
          position: relative;
          z-index: 10;
          margin-bottom: clamp(24px, 5vw, 36px);
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.16em;
          color: #6D5EF5;
        }
        .arch-eyebrow::after {
          content: "";
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, rgba(109,94,245,0.35), transparent);
        }

        .arch-row {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: stretch;
          width: 100%;
          max-width: 460px;
          margin: 0 auto;
        }

        .arch-item {
          display: flex;
          flex-direction: column;
        }

        .arch-node-box {
          position: relative;
          width: 100%;
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: flex-start;
          gap: 14px;
          padding: clamp(14px, 3vw, 18px) clamp(16px, 3.4vw, 20px);
          border-radius: 18px;
          text-align: left;
          background: #ffffff;
          border: 1.5px solid #E9EAF3;
          box-shadow: 0 1px 2px rgba(23,24,60,0.03);
          box-sizing: border-box;
          transition: transform .35s ease, box-shadow .35s ease, border-color .35s ease;
        }
        .arch-node-box.highlight {
          border-color: rgba(109,94,245,0.28);
          background: linear-gradient(165deg, rgba(109,94,245,0.05), rgba(34,211,238,0.04) 60%, #ffffff 100%);
        }
        .arch-node-box.lit {
          transform: translateX(4px);
          box-shadow: 0 10px 30px rgba(109,94,245,0.16);
        }
        .arch-node-box.highlight.lit {
          animation: archRing 1.8s ease-in-out infinite;
          border-color: rgba(109,94,245,0.55);
        }

        .arch-index {
          position: absolute;
          top: 10px;
          left: 14px;
          font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 9.5px;
          font-weight: 600;
          letter-spacing: 0.04em;
          color: #94A3B8;
        }
        .arch-node-box.highlight .arch-index { color: rgba(109,94,245,0.7); }

        .arch-badge {
          position: absolute;
          top: 9px;
          right: 10px;
          font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 8px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          border-radius: 999px;
          padding: 3px 7px;
          color: #ffffff;
          background: linear-gradient(120deg,#6D5EF5,#0EA5E9);
          white-space: nowrap;
        }

        .arch-icon {
          width: clamp(38px, 8vw, 44px);
          height: clamp(38px, 8vw, 44px);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: clamp(16px, 3.4vw, 19px);
          line-height: 1;
          background: #F1F2F9;
          border: 1px solid #E9EAF3;
          flex-shrink: 0;
          transition: background .35s ease, border-color .35s ease;
        }
        .arch-node-box.highlight .arch-icon {
          background: linear-gradient(135deg, rgba(109,94,245,0.14), rgba(34,211,238,0.12));
          border-color: rgba(109,94,245,0.25);
        }
        .arch-icon i { color: #4B4FDB; }
        .arch-node-box:not(.highlight) .arch-icon i { color: #475569; }

        .arch-text-col {
          flex: 1;
          min-width: 0;
          padding-top: 12px;
        }

        .arch-name {
          width: 100%;
          font-size: clamp(13px, 2.6vw, 14.5px);
          font-weight: 700;
          color: #161B33;
          letter-spacing: -0.01em;
          line-height: 1.32;
          overflow-wrap: break-word;
        }

        .arch-mono {
          width: 100%;
          font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
          font-size: clamp(10px, 2vw, 11px);
          color: #64748B;
          margin-top: 4px;
          line-height: 1.45;
          overflow-wrap: break-word;
        }

        .arch-caption {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          padding-left: clamp(66px, 12vw, 78px);
          margin-top: 8px;
        }
        .arch-caption span {
          font-size: 10.5px;
          font-weight: 600;
          line-height: 1.35;
          padding: 5px 10px;
          border-radius: 999px;
          max-width: 100%;
          box-sizing: border-box;
        }
        .arch-caption.neutral span {
          color: #64748B;
          background: #F1F2F7;
        }
        .arch-caption.highlight span {
          color: #4338CA;
          background: linear-gradient(120deg, rgba(109,94,245,0.10), rgba(34,211,238,0.10));
        }

        .arch-arrow-cell {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 34px;
          padding-left: clamp(24px, 6vw, 30px);
        }
        .arch-arrow-line {
          position: relative;
          width: 2px;
          height: 100%;
          border-radius: 2px;
          background: repeating-linear-gradient(180deg, #D9DCEA 0 6px, transparent 6px 11px);
          transition: background .3s ease;
        }
        .arch-arrow-line.lit {
          background: linear-gradient(180deg, #6D5EF5, #22D3EE);
        }
        .arch-arrow-dot {
          position: absolute;
          left: 50%;
          top: 4%;
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: #22D3EE;
          box-shadow: 0 0 8px 2px rgba(34,211,238,0.7);
          transform: translate(-50%, -50%);
          opacity: 0;
        }
        .arch-arrow-dot.run { animation: archDotV 0.5s ease forwards; }
      `}</style>

      <div className="arch-wrap">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full"
          style={{
            background: "radial-gradient(circle,rgba(109,94,245,0.10) 0%,transparent 70%)",
            animation: "archBlob 4.5s ease-in-out infinite",
          }}
        />
        <div
          className="pointer-events-none absolute -left-12 -bottom-12 h-44 w-44 rounded-full"
          style={{
            background: "radial-gradient(circle,rgba(34,211,238,0.08) 0%,transparent 70%)",
            animation: "archBlob 5.5s ease-in-out infinite reverse",
          }}
        />

        <p className="arch-eyebrow">{eyebrow}</p>

        <div className="arch-row">
          {nodes.map((node, i) => (
            <Fragment key={node.id || node.title}>
              <div className="arch-item">
                <div
                  ref={(el) => (nodeRefs.current[i] = el)}
                  className={`arch-node-box${node.highlight ? " highlight" : ""}`}
                >
                  <span className="arch-index">{String(i + 1).padStart(2, "0")}</span>
                  {node.highlight && <span className="arch-badge">QuantZen™</span>}
                  <div className="arch-icon">
                    <DiagramNodeIcon name={node.icon} highlight={node.highlight} />
                  </div>
                  <div className="arch-text-col">
                    <div className="arch-name" title={node.title}>
                      {node.title}
                    </div>
                    <div className="arch-mono" title={node.detail}>
                      {node.detail}
                    </div>
                  </div>
                </div>

                {node.label && (
                  <div className={`arch-caption ${node.highlight ? "highlight" : "neutral"}`}>
                    <span title={node.label}>{node.label}</span>
                  </div>
                )}
              </div>

              {i < nodes.length - 1 && (
                <div className="arch-arrow-cell">
                  <div ref={(el) => (lineRefs.current[i] = el)} className="arch-arrow-line" />
                  <div ref={(el) => (dotRefs.current[i] = el)} className="arch-arrow-dot" />
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </>
  );
}
