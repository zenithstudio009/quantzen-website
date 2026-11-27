import Button from "./Button";

export default function CtaBand({ eyebrow = "Live Architecture Review", heading, body, ctaLabel, className = "" }) {
  return (
    <div className={`relative overflow-hidden rounded-[22px] border border-indigo-900/30 bg-[#07071a] px-8 sm:px-12 py-[56px] text-center ${className}`}>
      <div className="pointer-events-none absolute -top-20 -left-20 w-[280px] h-[280px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,.55)_0%,rgba(99,102,241,.12)_45%,transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 w-[280px] h-[280px] rounded-full bg-[radial-gradient(circle,rgba(186,230,253,.45)_0%,rgba(186,230,253,.1)_45%,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-16 -right-10 w-[180px] h-[180px] rounded-full bg-[radial-gradient(circle,rgba(186,230,253,.2)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-10 -left-8 w-[140px] h-[140px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,.25)_0%,transparent_70%)]" />

      <div className="relative z-10">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/15 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-indigo-300">
          <span className="h-[5px] w-[5px] rounded-full bg-indigo-400" />
          {eyebrow}
        </span>
        <h2 className="mx-auto mb-2.5 max-w-[540px] text-[25px] font-bold leading-snug text-white">{heading}</h2>
        <p className="mx-auto mb-8 max-w-[480px] text-sm leading-relaxed text-slate-300">{body}</p>
        <Button to="/contact">{ctaLabel}</Button>
      </div>
    </div>
  );
}
