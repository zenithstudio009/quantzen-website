import { PlayCircle } from "lucide-react";
import Section from "./Section";
import Wrap from "./Wrap";
import { QuantZenMark } from "./QuantZenMark";

const AWARENESS_VIDEOS = [
  {
    id: "WT83hWhyDgM",
    tag: "Telecom & Network PQC",
    title: "Post-Quantum Security for Telecom Networks",
    iframeTitle: "QuantZen Telecom Post-Quantum Cryptography Awareness Video",
    description:
      "Explore why telecom infrastructure and long-lived network traffic face Harvest Now, Decrypt Later risks and how post-quantum readiness secures critical communications.",
    embedUrl: "https://www.youtube.com/embed/WT83hWhyDgM?si=xGnXM63vczks4tUJ",
  },
  {
    id: "BtnrnJ95gLA",
    tag: "PQC Platform Awareness",
    title: "QuantZen Post-Quantum Readiness Overview",
    iframeTitle: "QuantZen Post-Quantum Cryptography Awareness and Demo Video",
    description:
      "Watch how cryptographic discovery, CBOM intelligence, and sandboxed NIST PQC migration help organizations transition safely from RSA and ECC.",
    embedUrl: "https://www.youtube.com/embed/BtnrnJ95gLA?si=rbs-YGsB0Zeo18ES",
  },
];

export default function PqcAwarenessVideos() {
  return (
    <Section tight className="relative bg-white">
      <Wrap className="relative">
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/70 px-3.5 py-1 mb-4">
            <PlayCircle size={13} className="text-indigo-600 shrink-0" />
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-indigo-700">
              PQC Awareness Videos
            </span>
          </span>

          <h2 className="max-w-[740px] text-[28px] sm:text-[34px] font-bold text-slate-900 leading-tight m-0">
            Understanding{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(135deg, #4f46e5, #0284c7, #0d9488)",
              }}
            >
              Post-Quantum Cryptography
            </span>{" "}
            in Action
          </h2>

          <p className="mt-3.5 max-w-[660px] text-[15.5px] sm:text-[16.5px] leading-relaxed text-slate-600">
            Watch short awareness briefings from <QuantZenMark /> on why quantum-safe
            cryptography matters today and how enterprises prepare for the post-quantum transition.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
          {AWARENESS_VIDEOS.map((video) => (
            <article
              key={video.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_6px_24px_rgba(99,102,241,0.08)] transition-shadow hover:shadow-[0_12px_32px_rgba(99,102,241,0.14)]"
            >
              <div className="relative w-full aspect-video bg-slate-950 overflow-hidden">
                <iframe
                  className="absolute inset-0 h-full w-full border-0"
                  src={video.embedUrl}
                  title={video.iframeTitle}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6 text-left">
                <span className="self-start rounded-full border border-indigo-200/80 bg-indigo-50/70 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-indigo-700 mb-2.5">
                  {video.tag}
                </span>
                <h3 className="text-[18px] sm:text-[19px] font-bold text-slate-900 leading-snug m-0">
                  {video.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-slate-600 m-0">
                  {video.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Wrap>
    </Section>
  );
}
