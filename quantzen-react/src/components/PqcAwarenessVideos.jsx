import { PlayCircle } from "lucide-react";
import Section from "./Section";
import Wrap from "./Wrap";
import { QuantZenMark } from "./QuantZenMark";

const AWARENESS_VIDEOS = [
  {
    id: "WT83hWhyDgM",
    iframeTitle: "QuantZen Telecom Post-Quantum Cryptography Awareness Video",
    embedUrl: "https://www.youtube.com/embed/WT83hWhyDgM?si=xGnXM63vczks4tUJ",
  },
  {
    id: "BtnrnJ95gLA",
    iframeTitle: "QuantZen Post-Quantum Cryptography Awareness and Demo Video",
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
            <div
              key={video.id}
              className="relative w-full aspect-video overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-950 shadow-[0_6px_24px_rgba(99,102,241,0.08)] transition-shadow hover:shadow-[0_12px_32px_rgba(99,102,241,0.14)]"
            >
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
          ))}
        </div>
      </Wrap>
    </Section>
  );
}
