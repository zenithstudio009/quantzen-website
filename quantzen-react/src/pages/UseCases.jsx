// import PageMeta from "../components/PageMeta";
// import Eyebrow from "../components/Eyebrow";
// import Wrap from "../components/Wrap";
// import Section from "../components/Section";
// import { useCases } from "../data/useCases";

// export default function UseCases() {
//   const isOdd = useCases.length % 2 !== 0;

//   return (
//     <>
//       <PageMeta title="Use Cases" />

//       <Section className="bg-white">
//         <Wrap>
//           <div className="flex flex-col items-center text-center">
//             <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-indigo-500">
//               Where QuantZen applies
//             </span>
//             <h2 className="mt-3.5 max-w-[760px] text-[34px] text-slate-900 max-[860px]:text-[27px]">
//               Built for the{" "}
//                <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)", backgroundSize: "200% auto", animation: "shimmer 3s linear infinite" }}>
//                 infrastructure
//                </span>{" "}
//               the economy depends on.
//             </h2>
//             <p className="mt-4.5 max-w-[680px] text-lg text-muted">
//               Anywhere critical data crosses an API, QuantZen protects it
//               against tampering today and quantum decryption tomorrow. Each
//               environment, the same drop in model.
//             </p>
//           </div>

//           <div className="mt-10 grid grid-cols-2 gap-5 max-[860px]:grid-cols-1">
//             {useCases.map((u, i) => {
//               const isLastOdd = isOdd && i === useCases.length - 1;

//               const card = (
//                 <div
//                   className="group relative rounded-2xl p-[1px] transition-transform duration-300 hover:-translate-y-1"
//                   style={{
//                     background:
//                       "linear-gradient(135deg, rgba(99,102,241,0.42), rgba(186,230,253,0.9))",
//                   }}
//                 >
//                   <div className="relative h-full rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-shadow duration-300 group-hover:shadow-[0_12px_30px_-12px_rgba(99,102,241,0.35)]">
//                     <div
//                       className="pointer-events-none absolute inset-x-0 top-0 h-24 rounded-t-2xl opacity-60"
//                       style={{
//                         background:
//                           "linear-gradient(180deg, rgba(186,230,253,0.35), rgba(255,255,255,0))",
//                       }}
//                     />

//                     <div className="relative">
//                       <h3 className="mb-4 flex items-center gap-2.5 text-lg font-semibold text-slate-900">
//                         {u.title}
//                         <span
//                           className="rounded-[5px] px-[7px] py-0.5 font-mono text-[11px] font-medium"
//                           style={{
//                             color: "rgb(79,70,229)",
//                             background: "rgba(99,102,241,0.08)",
//                             border: "1px solid rgba(99,102,241,0.3)",
//                           }}
//                         >
//                           {u.tag}
//                         </span>
//                       </h3>

//                       <div className="flex flex-col gap-3.5">
//                         <div>
//                           <div className="mb-1 font-mono text-[11px] tracking-[0.1em] text-faint uppercase">
//                             The problem
//                           </div>
//                           <p className="text-[13.8px] leading-relaxed text-muted">
//                             {u.problem}
//                           </p>
//                         </div>

//                         <div>
//                           <div className="mb-1 font-mono text-[11px] tracking-[0.1em] text-faint uppercase">
//                             Why quantum matters
//                           </div>
//                           <p className="text-[13.8px] leading-relaxed text-muted">
//                             {u.whyQuantum}
//                           </p>
//                         </div>

//                         <div
//                           className="rounded-xl p-3.5"
//                           style={{
//                             background:
//                               "linear-gradient(135deg, rgba(99,102,241,0.06), rgba(186,230,253,0.15))",
//                             border: "1px solid rgba(99,102,241,0.15)",
//                           }}
//                         >
//                           <div className="mb-1 font-mono text-[11px] tracking-[0.1em] text-faint uppercase">
//                             How QuantZen helps
//                           </div>
//                           <p className="text-[13.8px] leading-relaxed text-slate-700">
//                             {u.howWeHelp}
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );

//               if (isLastOdd) {
//                 return (
//                   <div
//                     key={u.title}
//                     className="col-span-2 flex justify-center max-[860px]:col-span-1"
//                   >
//                     <div className="w-full max-w-[calc(50%-10px)] max-[860px]:max-w-full">
//                       {card}
//                     </div>
//                   </div>
//                 );
//               }

//               return <div key={u.title}>{card}</div>;
//             })}
//           </div>
//         </Wrap>
//       </Section>
//     </>
//   );
// }




















import { useEffect, useRef, useState } from "react";
import PageMeta from "../components/PageMeta";
import Eyebrow from "../components/Eyebrow";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import { useCases } from "../data/useCases";
import {
  Landmark,
  CreditCard,
  RadioTower,
  Network,
  ShieldCheck,
  Briefcase,
  Cloud,
  Fingerprint,
  Boxes,
  ArrowRight,
} from "lucide-react";

// Purely decorative — maps each existing tag to an icon + accent tint.
// Does not touch card content, only how the category is visually badged.
const TAG_STYLE = {
  BFSI: { Icon: Landmark, accent: "#6366f1" },
  PAYMENTS: { Icon: CreditCard, accent: "#4f46e5" },
  TELECOM: { Icon: RadioTower, accent: "#0ea5e9" },
  "OPEN GATEWAY": { Icon: Network, accent: "#6366f1" },
  GOVERNMENT: { Icon: ShieldCheck, accent: "#4f46e5" },
  ENTERPRISE: { Icon: Briefcase, accent: "#0ea5e9" },
  CLOUD: { Icon: Cloud, accent: "#6366f1" },
  IDENTITY: { Icon: Fingerprint, accent: "#4f46e5" },
  INFRASTRUCTURE: { Icon: Boxes, accent: "#0ea5e9" },
};
const DEFAULT_STYLE = { Icon: Boxes, accent: "#6366f1" };

function UseCaseCard({ u, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const { Icon, accent } = TAG_STYLE[u.tag] || DEFAULT_STYLE;

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="use-case-card group relative rounded-2xl p-[1px] transition-all duration-500 ease-out hover:-translate-y-1.5"
      style={{
        background:
          "linear-gradient(135deg, rgba(99,102,241,0.25), rgba(186,230,253,0.55))",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(18px)",
        transitionProperty: "opacity, transform, box-shadow",
        transitionDelay: visible ? `${(index % 2) * 90}ms` : "0ms",
      }}
    >
      {/* animated border glow on hover */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 blur-[2px] transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(135deg, rgba(99,102,241,0.55), rgba(125,211,252,0.55))",
        }}
      />

      <div className="relative h-full overflow-hidden rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-shadow duration-500 group-hover:shadow-[0_20px_45px_-18px_rgba(99,102,241,0.45)]">
        {/* soft blurred blob, like the reference cards' ambient glow */}
        <div
          className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-70"
          style={{ background: accent }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-24 rounded-t-2xl opacity-60"
          style={{
            background:
              "linear-gradient(180deg, rgba(186,230,253,0.35), rgba(255,255,255,0))",
          }}
        />

        <div className="relative">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-sm transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                style={{
                  background: `linear-gradient(135deg, ${accent}, rgba(125,211,252,0.9))`,
                }}
              >
                <Icon className="h-5 w-5 text-white" strokeWidth={2} />
              </div>
              <h3 className="text-lg font-semibold leading-tight text-slate-900">
                {u.title}
              </h3>
            </div>

            <span
              className="shrink-0 rounded-[5px] px-[7px] py-0.5 font-mono text-[11px] font-medium"
              style={{
                color: "rgb(79,70,229)",
                background: "rgba(99,102,241,0.08)",
                border: "1px solid rgba(99,102,241,0.3)",
              }}
            >
              {u.tag}
            </span>
          </div>

          {/* connected timeline: problem -> why quantum -> how we help */}
          <div className="relative flex flex-col gap-3.5 pl-5">
            <div
              className="absolute bottom-3 left-[5px] top-1.5 w-px"
              style={{
                background:
                  "linear-gradient(180deg, rgba(99,102,241,0.35), rgba(125,211,252,0.35))",
              }}
            />

            <div className="relative">
              <span
                className="absolute -left-5 top-1 h-2.5 w-2.5 rounded-full border-2 border-white shadow-sm"
                style={{ background: "#94a3b8" }}
              />
              <div className="mb-1 font-mono text-[11px] tracking-[0.1em] text-faint uppercase">
                The problem
              </div>
              <p className="text-[13.8px] leading-relaxed text-muted">
                {u.problem}
              </p>
            </div>

            <div className="relative">
              <span
                className="absolute -left-5 top-1 h-2.5 w-2.5 rounded-full border-2 border-white shadow-sm"
                style={{ background: "#38bdf8" }}
              />
              <div className="mb-1 font-mono text-[11px] tracking-[0.1em] text-faint uppercase">
                Why quantum matters
              </div>
              <p className="text-[13.8px] leading-relaxed text-muted">
                {u.whyQuantum}
              </p>
            </div>

            <div className="relative">
              <span
                className="absolute -left-5 top-1 h-2.5 w-2.5 rounded-full border-2 border-white shadow-sm"
                style={{ background: "#6366f1" }}
              />
              <div
                className="rounded-xl p-3.5 transition-colors duration-500 group-hover:bg-indigo-50/60"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(99,102,241,0.06), rgba(186,230,253,0.15))",
                  border: "1px solid rgba(99,102,241,0.15)",
                }}
              >
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] tracking-[0.1em] text-faint uppercase">
                    How QuantZen helps
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 -translate-x-1 text-indigo-400 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </div>
                <p className="text-[13.8px] leading-relaxed text-slate-700">
                  {u.howWeHelp}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function UseCases() {
  const isOdd = useCases.length % 2 !== 0;

  return (
    <>
      <PageMeta title="Use Cases" />

      <Section className="bg-white">
        <Wrap>
          <div className="flex flex-col items-center text-center">
            <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-indigo-500">
              Where QuantZen applies
            </span>
            <h2 className="mt-3.5 max-w-[760px] text-[34px] text-slate-900 max-[860px]:text-[27px]">
              Built for the{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)",
                  backgroundSize: "200% auto",
                  animation: "shimmer 3s linear infinite",
                }}
              >
                infrastructure
              </span>{" "}
              the economy depends on.
            </h2>
            <p className="mt-4.5 max-w-[680px] text-lg text-muted">
              Anywhere critical data crosses an API, QuantZen protects it
              against tampering today and quantum decryption tomorrow. Each
              environment, the same drop in model.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-5 max-[860px]:grid-cols-1">
            {useCases.map((u, i) => {
              const isLastOdd = isOdd && i === useCases.length - 1;

              if (isLastOdd) {
                return (
                  <div
                    key={u.title}
                    className="col-span-2 flex justify-center max-[860px]:col-span-1"
                  >
                    <div className="w-full max-w-[calc(50%-10px)] max-[860px]:max-w-full">
                      <UseCaseCard u={u} index={i} />
                    </div>
                  </div>
                );
              }

              return <UseCaseCard key={u.title} u={u} index={i} />;
            })}
          </div>
        </Wrap>
      </Section>
    </>
  );
}