import PageMeta from "../components/PageMeta";
import Card from "../components/Card";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import AnimatedHero from "../components/AnimatedHero";
import AtomDivider from "../components/AtomDivider";
import QtoZSection from "../components/QtoZSection";
import GlobeSection from "../components/GlobeSection";
import PressRelease from "../components/PressRelease";
import QuantZenSection from "../components/QuantZenSection";
import { QuantZenMark } from "../components/QuantZenMark";
import ThreeLayerSection from "../components/ThreeLayerSection";
import NewsletterSection from "../components/NewsletterSection";
import CustomerJourney from "../components/CustomerJourney";
import ActivePilots from "../components/ActivePilots";
import {
  Lock,
  ShieldAlert,
  Database,
  Landmark,
  ShieldCheck,
  Radio,
  Cpu,
  Server,
  Building2,
  GitBranch,
} from "lucide-react";

const challengePoints = [
  {
    icon: <Database size={17} />,
    title: "Harvest Now, Decrypt Later",
    body: "Adversaries intercept encrypted banking, payment, and API traffic today and archive it for decryption once quantum hardware matures.",
  },
  {
    icon: <Lock size={17} />,
    title: "Long-Term Confidentiality",
    body: "Financial records, government identity registries, healthcare archives, and long-life IoT devices require multi-decade secrecy.",
  },
  {
    icon: <ShieldAlert size={17} />,
    title: "RSA & ECC Vulnerability",
    body: "Widely deployed public-key cryptography across TLS, PKI, code signing, and APIs is exposed to Shor's algorithm.",
  },
  {
    icon: <ShieldCheck size={17} />,
    title: "Regulatory & Standards Mandates",
    body: "RBI Q-SAFE, DPDP Rules (May 2027), NSA CNSA 2.0 (Jan 2027), EU CRA (Dec 2027), and NIST IR 8547 enforce concrete deadlines.",
  },
  {
    icon: <GitBranch size={17} />,
    title: "Migration & Buffer Friction",
    body: "Upgrading PKI, HSMs, and fixed-size byte buffers across legacy applications and firmware takes years without automated CBOM intelligence.",
  },
];

const targetSectors = [
  { icon: <Landmark size={16} />, label: "Banking & Fintech Platforms" },
  { icon: <Cpu size={16} />, label: "Embedded Systems & IoT OEMs" },
  { icon: <Server size={16} />, label: "PQC & Engineering Partners" },
  { icon: <Radio size={16} />, label: "Telecom & Programmable Networks" },
  { icon: <Building2 size={16} />, label: "Critical Infrastructure & Semiconductor Advisory" },
];

export default function Home() {
  return (
    <>
      <PageMeta
        path="/"
        title="Post Quantum Cryptography & Agentic AI Platform | QuantZen"
        exactTitle={true}
        description="Discover cryptographic risks, assess quantum readiness and plan PQC migration with QuantZen's agentic AI cybersecurity and cryptographic intelligence platform."
        schemaType="SoftwareApplication"
      />

      <AnimatedHero />

      <AtomDivider from="#ffffff" to="#ffffff" />

      <Section className="relative overflow-hidden bg-white">
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/3 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side, rgba(99,102,241,0.16), rgba(186,230,253,0.22), transparent)",
          }}
        />
        <Wrap className="relative">
          <div className="mb-14 flex flex-col items-center text-center">
            <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-indigo-500">
              Evidence-Based Quantum &amp; Cyber Risk
            </span>
            <h2 className="mt-3.5 max-w-[780px] text-[34px] font-bold text-slate-900 max-[860px]:text-[27px]">
              Legacy{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)",
                  backgroundSize: "200% auto",
                  animation: "shimmer 3s linear infinite",
                }}
              >
                cryptography
              </span>{" "}
              faces both present-day exploits and quantum transition gates
            </h2>
            <p className="mt-4.5 max-w-[700px] text-lg leading-relaxed text-gray-600">
              Modern enterprise systems rely on RSA and ECC foundations alongside custom
              cryptographic buffers and key stores. <QuantZenMark /> bridges immediate cybersecurity
              assurance with verifiable post-quantum readiness across five core risk drivers.
            </p>
          </div>

          <div className="mb-6 flex items-center gap-3 max-[860px]:justify-center">
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-indigo-500">
              Five Core Drivers
            </span>
            <span className="h-px flex-1 bg-slate-200 max-[860px]:hidden" />
          </div>

          <div className="relative grid grid-cols-3 gap-5 max-[860px]:grid-cols-1">
            {challengePoints.slice(0, 3).map((c) => (
              <Card
                key={c.title}
                title={c.title}
                icon={c.icon}
                className="border-slate-200/80 bg-white shadow-[0_4px_18px_rgba(99,102,241,0.08)] transition-shadow hover:shadow-[0_8px_28px_rgba(99,102,241,0.14)]"
              >
                <p>{c.body}</p>
              </Card>
            ))}
          </div>
          <div className="relative mt-5 grid grid-cols-2 gap-5 max-[860px]:grid-cols-1">
            {challengePoints.slice(3).map((c) => (
              <Card
                key={c.title}
                title={c.title}
                icon={c.icon}
                className="border-slate-200/80 bg-white shadow-[0_4px_18px_rgba(99,102,241,0.08)] transition-shadow hover:shadow-[0_8px_28px_rgba(99,102,241,0.14)]"
              >
                <p>{c.body}</p>
              </Card>
            ))}
          </div>

          <div className="mb-6 mt-16 flex items-center gap-3 max-[860px]:justify-center">
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-indigo-500">
              Where <QuantZenMark /> Applies
            </span>
            <span className="h-px flex-1 bg-slate-200 max-[860px]:hidden" />
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {targetSectors.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 rounded-full border border-[#eaeaf2] bg-white px-4 py-2 text-[13px] font-medium text-slate-700 transition-all hover:border-indigo-200 hover:shadow-[0_2px_20px_rgba(99,102,241,.07)]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-50 text-indigo-500">
                  {item.icon}
                </span>
                {item.label}
              </div>
            ))}
          </div>

          <p className="mx-auto mt-14 max-w-[680px] text-center text-[15px] leading-relaxed text-slate-600">
            Post-quantum readiness starts with knowing what cryptography runs inside your code,
            binaries, cloud, and devices—and proving every upgrade safely inside your own perimeter.
          </p>
        </Wrap>
      </Section>

      <AtomDivider from="#ffffff" to="#ffffff" />
      <PressRelease />
      <AtomDivider from="#ffffff" to="#ffffff" />
      <CustomerJourney />
      <AtomDivider from="#ffffff" to="#ffffff" />
      <ActivePilots />
      <AtomDivider from="#ffffff" to="#ffffff" />
      <QuantZenSection />
      <AtomDivider from="#ffffff" to="#ffffff" />
      <ThreeLayerSection />
      <AtomDivider from="#ffffff" to="#ffffff" />

      <Section className="bg-white">
        <Wrap>
          <QtoZSection />
          <AtomDivider from="#ffffff" to="#ffffff" />
          <NewsletterSection />
          <AtomDivider from="#ffffff" to="#ffffff" />
          <GlobeSection />
          <AtomDivider from="#ffffff" to="#ffffff" />
        </Wrap>
      </Section>
    </>
  );
}
