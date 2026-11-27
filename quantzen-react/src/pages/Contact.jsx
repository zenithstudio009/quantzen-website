
// // import { useState } from "react";
// // import PageMeta from "../components/PageMeta";
// // import Eyebrow from "../components/Eyebrow";
// // import Button from "../components/Button";
// // import Wrap from "../components/Wrap";
// // import Section from "../components/Section";

// // const contactItems = [
// //   {
// //     title: "Product demonstrations",
// //     body: "See interception, post quantum protection, verification, and audit on a live request.",
// //   },
// //   {
// //     title: "Partnership inquiries",
// //     body: "Integrate QuantZen with gateways, platforms, and security ecosystems.",
// //   },
// //   {
// //     title: "Pilot programs",
// //     body: "Run a ring fenced proof of concept against your own traffic and SLAs.",
// //   },
// //   {
// //     title: "Technical workshops",
// //     body: "Deep dive sessions on post quantum migration and cryptographic agility with your engineers.",
// //   },
// //   {
// //     title: "Enterprise deployments",
// //     body: "Plan a phased rollout across on premise, cloud, and hybrid environments.",
// //   },
// // ];

// // const fieldInputClass =
// //   "w-full rounded-[9px] border border-slate-200 bg-white px-[13px] py-2.75 font-body text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-indigo-500 focus:shadow-[0_0_0_3px_rgba(99,102,241,0.12)]";

// // // Same faint lattice-point field used on the About page, so the two pages
// // // read as one system rather than two different themes.
// // function LatticeFieldLight() {
// //   return (
// //     <div
// //       aria-hidden="true"
// //       className="pointer-events-none absolute inset-0"
// //       style={{
// //         backgroundImage:
// //           "radial-gradient(circle at 1px 1px, rgba(79,70,229,0.14) 1px, transparent 0)",
// //         backgroundSize: "28px 28px",
// //         WebkitMaskImage:
// //           "radial-gradient(55% 55% at 30% 10%, black 0%, transparent 75%)",
// //         maskImage:
// //           "radial-gradient(55% 55% at 30% 10%, black 0%, transparent 75%)",
// //       }}
// //     />
// //   );
// // }

// // // Centered success modal shown after submitting the form. Uses the same
// // // indigo → lavender → sky gradient already used on this page's headline,
// // // so it reads as part of the same system rather than a generic alert box.
// // function ThankYouModal({ open, onClose }) {
// //   if (!open) return null;

// //   return (
// //     <>
// //       <style>{`
// //         @keyframes contactModalIn {
// //           from { opacity: 0; transform: translateY(10px) scale(0.96); }
// //           to   { opacity: 1; transform: translateY(0) scale(1); }
// //         }
// //         @keyframes contactOverlayIn {
// //           from { opacity: 0; }
// //           to   { opacity: 1; }
// //         }
// //         @keyframes contactRingPulse {
// //           0%, 100% { box-shadow: 0 0 0 0 rgba(99,102,241,0.22), 0 0 0 6px rgba(99,102,241,0.08); }
// //           50%      { box-shadow: 0 0 0 4px rgba(99,102,241,0.14), 0 0 0 12px rgba(125,211,252,0.10); }
// //         }
// //         @keyframes contactCheckDraw {
// //           from { stroke-dashoffset: 24; }
// //           to   { stroke-dashoffset: 0; }
// //         }

// //         .contact-modal-overlay {
// //           position: fixed;
// //           inset: 0;
// //           z-index: 100;
// //           display: flex;
// //           align-items: center;
// //           justify-content: center;
// //           padding: 20px;
// //           background: rgba(15, 23, 42, 0.45);
// //           backdrop-filter: blur(4px);
// //           animation: contactOverlayIn 0.2s ease;
// //         }

// //         .contact-modal-card {
// //           position: relative;
// //           width: 100%;
// //           max-width: 380px;
// //           background: #ffffff;
// //           border: 1px solid #e2e8f0;
// //           border-radius: 20px;
// //           padding: 40px 32px 32px;
// //           text-align: center;
// //           box-shadow: 0 24px 60px rgba(30, 27, 75, 0.22);
// //           animation: contactModalIn 0.32s cubic-bezier(0.2, 0.8, 0.2, 1);
// //         }

// //         .contact-modal-close {
// //           position: absolute;
// //           top: 14px;
// //           right: 14px;
// //           width: 28px;
// //           height: 28px;
// //           display: inline-flex;
// //           align-items: center;
// //           justify-content: center;
// //           border-radius: 999px;
// //           border: 1px solid #e2e8f0;
// //           background: #ffffff;
// //           color: #94a3b8;
// //           font-size: 14px;
// //           line-height: 1;
// //           cursor: pointer;
// //           transition: border-color 0.15s ease, color 0.15s ease;
// //         }
// //         .contact-modal-close:hover {
// //           border-color: #6366f1;
// //           color: #6366f1;
// //         }

// //         .contact-modal-icon {
// //           width: 60px;
// //           height: 60px;
// //           margin: 0 auto 20px;
// //           border-radius: 999px;
// //           display: flex;
// //           align-items: center;
// //           justify-content: center;
// //           background: linear-gradient(135deg, #6366f1, #a5b4fc, #7dd3fc);
// //           animation: contactRingPulse 2.2s ease-in-out infinite;
// //         }
// //         .contact-modal-icon svg path {
// //           stroke-dasharray: 24;
// //           stroke-dashoffset: 24;
// //           animation: contactCheckDraw 0.5s ease 0.25s forwards;
// //         }
// //       `}</style>

// //       <div
// //         className="contact-modal-overlay"
// //         onClick={onClose}
// //         role="presentation"
// //       >
// //         <div
// //           className="contact-modal-card"
// //           role="dialog"
// //           aria-modal="true"
// //           aria-labelledby="contact-modal-title"
// //           onClick={(e) => e.stopPropagation()}
// //         >
// //           <button
// //             type="button"
// //             className="contact-modal-close"
// //             onClick={onClose}
// //             aria-label="Close"
// //           >
// //             ✕
// //           </button>

// //           <div className="contact-modal-icon">
// //             <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
// //               <path
// //                 d="M5 12.5L10 17.5L19 7.5"
// //                 stroke="#ffffff"
// //                 strokeWidth="2.5"
// //                 strokeLinecap="round"
// //                 strokeLinejoin="round"
// //               />
// //             </svg>
// //           </div>

// //           <h3
// //             id="contact-modal-title"
// //             className="text-[19px] font-semibold text-slate-900"
// //           >
// //             Thank You
// //           </h3>
// //           <p className="mt-2 text-sm text-slate-500">
// //             will get back to you soon
// //           </p>

// //           <Button
// //             onClick={onClose}
// //             className="mt-6 w-full justify-center text-white"
// //           >
// //             Got it
// //           </Button>
// //         </div>
// //       </div>
// //     </>
// //   );
// // }

// // export default function Contact() {
// //   const [form, setForm] = useState({
// //     organization: "",
// //     email: "",
// //     interest: "A product demonstration",
// //     context: "",
// //   });
// //   const [submitted, setSubmitted] = useState(false);
// //   const [showThankYou, setShowThankYou] = useState(false);

// //   const handleChange = (field) => (e) =>
// //     setForm((f) => ({ ...f, [field]: e.target.value }));

// // const data = await res.json();

// //   const handleSubmit = () => {
   

// //     setSubmitted(true);
// //     setShowThankYou(true);
// //   };

// //   const closeThankYou = () => setShowThankYou(false);

// //   return (
// //     <>
// //       <PageMeta title="Contact" />

// //       <Section className="bg-white">
// //         <Wrap>
// //           <div className="relative overflow-hidden px-6 py-20 sm:px-10">
// //             <LatticeFieldLight />

// //             <div className="relative">
// //               <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-indigo-500">
// //                 Contact
// //               </span>
// //               <h2 className="mt-3.5 max-w-[760px] text-[34px] font-semibold leading-[1.2] tracking-tight text-slate-900 max-[860px]:text-[27px]">
// //                 Let&rsquo;s protect your API traffic before the{" "}
// //                 <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)", backgroundSize: "200% auto", animation: "shimmer 3s linear infinite" }}>
// //                 purpose
// //                </span>{" "}
// //                 clock runs out.
// //               </h2>
// //               <p className="mt-4.5 max-w-[680px] text-lg text-slate-500">
// //                 Whether you&rsquo;re securing a payment network, a telecom
// //                 gateway, or an enterprise API estate, our team will meet you
// //                 where your architecture is.
// //               </p>

// //               <div className="mt-7.5 grid grid-cols-[1.1fr_1fr] gap-10 max-[860px]:grid-cols-1">
// //                 <div>
// //                   {contactItems.map((item) => (
// //                     <div
// //                       className="group border-b border-slate-200 py-4.5 transition-colors"
// //                       key={item.title}
// //                     >
// //                       <h4 className="mb-1 flex items-center gap-2 text-base font-semibold text-slate-900">
// //                         <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 transition-colors group-hover:bg-indigo-500" />
// //                         {item.title}
// //                       </h4>
// //                       <p className="pl-3.5 text-sm text-slate-500">
// //                         {item.body}
// //                       </p>
// //                     </div>
// //                   ))}
// //                 </div>

// //                 <div className="rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-7.5 shadow-sm">
// //                   <h3 className="mb-1.5 text-[19px] font-semibold text-slate-900">
// //                     Start a conversation
// //                   </h3>
// //                   <p className="mb-5 text-sm text-slate-500">
// //                     For banks, telecom operators, enterprises, and technology
// //                     partners.
// //                   </p>

// //                   <div className="mb-3.5">
// //                     <label className="mb-1.5 block font-mono text-[12.5px] text-slate-500">
// //                       Organization
// //                     </label>
// //                     <input
// //                       type="text"
// //                       placeholder="Company name"
// //                       value={form.organization}
// //                       onChange={handleChange("organization")}
// //                       className={fieldInputClass}
// //                     />
// //                   </div>
// //                   <div className="mb-3.5">
// //                     <label className="mb-1.5 block font-mono text-[12.5px] text-slate-500">
// //                       Work email
// //                     </label>
// //                     <input
// //                       type="email"
// //                       placeholder="you@organization.com"
// //                       value={form.email}
// //                       onChange={handleChange("email")}
// //                       className={fieldInputClass}
// //                     />
// //                   </div>
// //                   <div className="mb-3.5">
// //                     <label className="mb-1.5 block font-mono text-[12.5px] text-slate-500">
// //                       I&rsquo;m interested in
// //                     </label>
// //                     <select
// //                       value={form.interest}
// //                       onChange={handleChange("interest")}
// //                       className={fieldInputClass}
// //                     >
// //                       <option>A product demonstration</option>
// //                       <option>A pilot program</option>
// //                       <option>A partnership</option>
// //                       <option>A technical workshop</option>
// //                       <option>An enterprise deployment</option>
// //                     </select>
// //                   </div>
// //                   <div className="mb-3.5">
// //                     <label className="mb-1.5 block font-mono text-[12.5px] text-slate-500">
// //                       Context
// //                     </label>
// //                     <textarea
// //                       rows={3}
// //                       placeholder="Your gateway, protocols, and what you'd like to protect"
// //                       value={form.context}
// //                       onChange={handleChange("context")}
// //                       className={fieldInputClass}
// //                     />
// //                   </div>

// //                   <Button
// //                     onClick={handleSubmit}
// //                     className="w-full justify-center text-white"
// //                   >
// //                     Request engagement →
// //                   </Button>

// //                   {submitted && (
// //                     <p className="mt-4 font-mono text-xs text-emerald-600">
// //                       Thank you. Connect this form to your CRM or email to
// //                       receive submissions.
// //                     </p>
// //                   )}

// //                   <p className="mt-4 font-mono text-xs text-slate-400">
// //                     Prefer email? Reach the team at support@quantzenpqc.com
// //                   </p>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </Wrap>
// //       </Section>

// //       <ThankYouModal open={showThankYou} onClose={closeThankYou} />
// //     </>
// //   );
// // }



















// import { useState } from "react";
// import PageMeta from "../components/PageMeta";
// import Eyebrow from "../components/Eyebrow";
// import Button from "../components/Button";
// import Wrap from "../components/Wrap";
// import Section from "../components/Section";

// const contactItems = [
//   {
//     title: "Product demonstrations",
//     body: "See interception, post quantum protection, verification, and audit on a live request.",
//   },
//   {
//     title: "Partnership inquiries",
//     body: "Integrate QuantZen with gateways, platforms, and security ecosystems.",
//   },
//   {
//     title: "Pilot programs",
//     body: "Run a ring fenced proof of concept against your own traffic and SLAs.",
//   },
//   {
//     title: "Technical workshops",
//     body: "Deep dive sessions on post quantum migration and cryptographic agility with your engineers.",
//   },
//   {
//     title: "Enterprise deployments",
//     body: "Plan a phased rollout across on premise, cloud, and hybrid environments.",
//   },
// ];

// const fieldInputClass =
//   "w-full rounded-[9px] border border-slate-200 bg-white px-[13px] py-2.75 font-body text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-indigo-500 focus:shadow-[0_0_0_3px_rgba(99,102,241,0.12)]";

// // Same faint lattice-point field used on the About page, so the two pages
// // read as one system rather than two different themes.
// function LatticeFieldLight() {
//   return (
//     <div
//       aria-hidden="true"
//       className="pointer-events-none absolute inset-0"
//       style={{
//         backgroundImage:
//           "radial-gradient(circle at 1px 1px, rgba(79,70,229,0.14) 1px, transparent 0)",
//         backgroundSize: "28px 28px",
//         WebkitMaskImage:
//           "radial-gradient(55% 55% at 30% 10%, black 0%, transparent 75%)",
//         maskImage:
//           "radial-gradient(55% 55% at 30% 10%, black 0%, transparent 75%)",
//       }}
//     />
//   );
// }

// // Centered success modal shown after submitting the form. Uses the same
// // indigo → lavender → sky gradient already used on this page's headline,
// // so it reads as part of the same system rather than a generic alert box.
// function ThankYouModal({ open, onClose }) {
//   if (!open) return null;

//   return (
//     <>
//       <style>{`
//         @keyframes contactModalIn {
//           from { opacity: 0; transform: translateY(10px) scale(0.96); }
//           to   { opacity: 1; transform: translateY(0) scale(1); }
//         }
//         @keyframes contactOverlayIn {
//           from { opacity: 0; }
//           to   { opacity: 1; }
//         }
//         @keyframes contactRingPulse {
//           0%, 100% { box-shadow: 0 0 0 0 rgba(99,102,241,0.22), 0 0 0 6px rgba(99,102,241,0.08); }
//           50%      { box-shadow: 0 0 0 4px rgba(99,102,241,0.14), 0 0 0 12px rgba(125,211,252,0.10); }
//         }
//         @keyframes contactCheckDraw {
//           from { stroke-dashoffset: 24; }
//           to   { stroke-dashoffset: 0; }
//         }

//         .contact-modal-overlay {
//           position: fixed;
//           inset: 0;
//           z-index: 100;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           padding: 20px;
//           background: rgba(15, 23, 42, 0.45);
//           backdrop-filter: blur(4px);
//           animation: contactOverlayIn 0.2s ease;
//         }

//         .contact-modal-card {
//           position: relative;
//           width: 100%;
//           max-width: 380px;
//           background: #ffffff;
//           border: 1px solid #e2e8f0;
//           border-radius: 20px;
//           padding: 40px 32px 32px;
//           text-align: center;
//           box-shadow: 0 24px 60px rgba(30, 27, 75, 0.22);
//           animation: contactModalIn 0.32s cubic-bezier(0.2, 0.8, 0.2, 1);
//         }

//         .contact-modal-close {
//           position: absolute;
//           top: 14px;
//           right: 14px;
//           width: 28px;
//           height: 28px;
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           border-radius: 999px;
//           border: 1px solid #e2e8f0;
//           background: #ffffff;
//           color: #94a3b8;
//           font-size: 14px;
//           line-height: 1;
//           cursor: pointer;
//           transition: border-color 0.15s ease, color 0.15s ease;
//         }
//         .contact-modal-close:hover {
//           border-color: #6366f1;
//           color: #6366f1;
//         }

//         .contact-modal-icon {
//           width: 60px;
//           height: 60px;
//           margin: 0 auto 20px;
//           border-radius: 999px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           background: linear-gradient(135deg, #6366f1, #a5b4fc, #7dd3fc);
//           animation: contactRingPulse 2.2s ease-in-out infinite;
//         }
//         .contact-modal-icon svg path {
//           stroke-dasharray: 24;
//           stroke-dashoffset: 24;
//           animation: contactCheckDraw 0.5s ease 0.25s forwards;
//         }
//       `}</style>

//       <div
//         className="contact-modal-overlay"
//         onClick={onClose}
//         role="presentation"
//       >
//         <div
//           className="contact-modal-card"
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="contact-modal-title"
//           onClick={(e) => e.stopPropagation()}
//         >
//           <button
//             type="button"
//             className="contact-modal-close"
//             onClick={onClose}
//             aria-label="Close"
//           >
//             ✕
//           </button>

//           <div className="contact-modal-icon">
//             <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
//               <path
//                 d="M5 12.5L10 17.5L19 7.5"
//                 stroke="#ffffff"
//                 strokeWidth="2.5"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />
//             </svg>
//           </div>

//           <h3
//             id="contact-modal-title"
//             className="text-[19px] font-semibold text-slate-900"
//           >
//             Thank You
//           </h3>
//           <p className="mt-2 text-sm text-slate-500">
//             will get back to you soon
//           </p>

//           <Button
//             onClick={onClose}
//             className="mt-6 w-full justify-center text-white"
//           >
//             Got it
//           </Button>
//         </div>
//       </div>
//     </>
//   );
// }

// export default function Contact() {
//   const [form, setForm] = useState({
//     organization: "",
//     email: "",
//     interest: "A product demonstration",
//     context: "",
//   });
//   const [submitted, setSubmitted] = useState(false);
//   const [showThankYou, setShowThankYou] = useState(false);

//   const handleChange = (field) => (e) =>
//     setForm((f) => ({ ...f, [field]: e.target.value }));

//   const handleSubmit = async () => {
//     if (!form.organization || !form.email) return;

//     try {
//       const res = await fetch(`${import.meta.env.VITE_API_URL || ""}/api/contact`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });

//       const data = await res.json();

//       if (!res.ok || !data.success) {
//         throw new Error(data.message || "Submission failed");
//       }

//       setSubmitted(true);
//       setShowThankYou(true);
//       setForm({
//         organization: "",
//         email: "",
//         interest: "A product demonstration",
//         context: "",
//       });
//     } catch (err) {
//       console.error("Contact submit error:", err);
//     }
//   };

//   const closeThankYou = () => setShowThankYou(false);

//   return (
//     <>
//       <PageMeta title="Contact" />

//       <Section className="bg-white">
//         <Wrap>
//           <div className="relative overflow-hidden px-6 py-20 sm:px-10">
//             <LatticeFieldLight />

//             <div className="relative">
//               <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-indigo-500">
//                 Contact
//               </span>
//               <h2 className="mt-3.5 max-w-[760px] text-[34px] font-semibold leading-[1.2] tracking-tight text-slate-900 max-[860px]:text-[27px]">
//                 Let&rsquo;s protect your API traffic before the{" "}
//                 <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)", backgroundSize: "200% auto", animation: "shimmer 3s linear infinite" }}>
//                 purpose
//                </span>{" "}
//                 clock runs out.
//               </h2>
//               <p className="mt-4.5 max-w-[680px] text-lg text-slate-500">
//                 Whether you&rsquo;re securing a payment network, a telecom
//                 gateway, or an enterprise API estate, our team will meet you
//                 where your architecture is.
//               </p>

//               <div className="mt-7.5 grid grid-cols-[1.1fr_1fr] gap-10 max-[860px]:grid-cols-1">
//                 <div>
//                   {contactItems.map((item) => (
//                     <div
//                       className="group border-b border-slate-200 py-4.5 transition-colors"
//                       key={item.title}
//                     >
//                       <h4 className="mb-1 flex items-center gap-2 text-base font-semibold text-slate-900">
//                         <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 transition-colors group-hover:bg-indigo-500" />
//                         {item.title}
//                       </h4>
//                       <p className="pl-3.5 text-sm text-slate-500">
//                         {item.body}
//                       </p>
//                     </div>
//                   ))}
//                 </div>

//                 <div className="rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-7.5 shadow-sm">
//                   <h3 className="mb-1.5 text-[19px] font-semibold text-slate-900">
//                     Start a conversation
//                   </h3>
//                   <p className="mb-5 text-sm text-slate-500">
//                     For banks, telecom operators, enterprises, and technology
//                     partners.
//                   </p>

//                   <div className="mb-3.5">
//                     <label className="mb-1.5 block font-mono text-[12.5px] text-slate-500">
//                       Organization
//                     </label>
//                     <input
//                       type="text"
//                       placeholder="Company name"
//                       value={form.organization}
//                       onChange={handleChange("organization")}
//                       className={fieldInputClass}
//                     />
//                   </div>
//                   <div className="mb-3.5">
//                     <label className="mb-1.5 block font-mono text-[12.5px] text-slate-500">
//                       Work email
//                     </label>
//                     <input
//                       type="email"
//                       placeholder="you@organization.com"
//                       value={form.email}
//                       onChange={handleChange("email")}
//                       className={fieldInputClass}
//                     />
//                   </div>
//                   <div className="mb-3.5">
//                     <label className="mb-1.5 block font-mono text-[12.5px] text-slate-500">
//                       I&rsquo;m interested in
//                     </label>
//                     <select
//                       value={form.interest}
//                       onChange={handleChange("interest")}
//                       className={fieldInputClass}
//                     >
//                       <option>A product demonstration</option>
//                       <option>A pilot program</option>
//                       <option>A partnership</option>
//                       <option>A technical workshop</option>
//                       <option>An enterprise deployment</option>
//                     </select>
//                   </div>
//                   <div className="mb-3.5">
//                     <label className="mb-1.5 block font-mono text-[12.5px] text-slate-500">
//                       Context
//                     </label>
//                     <textarea
//                       rows={3}
//                       placeholder="Your gateway, protocols, and what you'd like to protect"
//                       value={form.context}
//                       onChange={handleChange("context")}
//                       className={fieldInputClass}
//                     />
//                   </div>

//                   <Button
//                     onClick={handleSubmit}
//                     className="w-full justify-center text-white"
//                   >
//                     Request engagement →
//                   </Button>

//                   {submitted && (
//                     <p className="mt-4 font-mono text-xs text-emerald-600">
//                       Thank you. Connect this form to your CRM or email to
//                       receive submissions.
//                     </p>
//                   )}

//                   <p className="mt-4 font-mono text-xs text-slate-400">
//                     Prefer email? Reach the team at support@quantzenpqc.com
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </Wrap>
//       </Section>

//       <ThankYouModal open={showThankYou} onClose={closeThankYou} />
//     </>
//   );
// }

































import { useState } from "react";
import PageMeta from "../components/PageMeta";
import Eyebrow from "../components/Eyebrow";
import Button from "../components/Button";
import Wrap from "../components/Wrap";
import Section from "../components/Section";

const contactItems = [
  {
    title: "Product demonstrations",
    body: "See interception, post quantum protection, verification, and audit on a live request.",
    icon: (
      <path
        d="M4 12c2.4-4.2 5.2-6.3 8-6.3s5.6 2.1 8 6.3c-2.4 4.2-5.2 6.3-8 6.3s-5.6-2.1-8-6.3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Partnership inquiries",
    body: "Integrate QuantZen with gateways, platforms, and security ecosystems.",
    icon: (
      <path
        d="M8.5 15.5 5.8 12.8a2.5 2.5 0 1 1 3.5-3.5l.7.7M15.5 8.5l2.7 2.7a2.5 2.5 0 1 1-3.5 3.5l-.7-.7M9.5 14.5l5-5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Pilot programs",
    body: "Run a ring fenced proof of concept against your own traffic and SLAs.",
    icon: (
      <path
        d="M12 4.5v3M12 16.5v3M4.5 12h3M16.5 12h3M7 7l2 2M17 17l-2-2M17 7l-2 2M7 17l2-2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    ),
  },
  {
    title: "Technical workshops",
    body: "Deep dive sessions on post quantum migration and cryptographic agility with your engineers.",
    icon: (
      <path
        d="M5 5.5h14a1 1 0 0 1 1 1V15a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1ZM9 20h6M12 16v4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Enterprise deployments",
    body: "Plan a phased rollout across on premise, cloud, and hybrid environments.",
    icon: (
      <path
        d="M4 19V9.5l8-4.5 8 4.5V19M4 19h16M9 19v-5h6v5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
];

const fieldInputClass =
  "w-full rounded-[10px] border border-slate-200 bg-white px-[13px] py-3 font-body text-sm text-slate-900 placeholder-slate-400 outline-none transition-all duration-150 focus:border-indigo-500 focus:shadow-[0_0_0_3px_rgba(99,102,241,0.12)] hover:border-slate-300";

const fieldLabelClass =
  "mb-1.5 block font-mono text-[11.5px] font-medium uppercase tracking-[0.08em] text-slate-500";

// Same faint lattice-point field used on the About page, so the two pages
// read as one system rather than two different themes.
function LatticeFieldLight() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundImage:
          "radial-gradient(circle at 1px 1px, rgba(79,70,229,0.14) 1px, transparent 0)",
        backgroundSize: "28px 28px",
        WebkitMaskImage:
          "radial-gradient(55% 55% at 30% 10%, black 0%, transparent 75%)",
        maskImage:
          "radial-gradient(55% 55% at 30% 10%, black 0%, transparent 75%)",
      }}
    />
  );
}

// Centered success modal shown after submitting the form. Uses the same
// indigo → lavender → sky gradient already used on this page's headline,
// so it reads as part of the same system rather than a generic alert box.
function ThankYouModal({ open, onClose }) {
  if (!open) return null;

  return (
    <>
      <style>{`
        @keyframes contactModalIn {
          from { opacity: 0; transform: translateY(10px) scale(0.96); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes contactOverlayIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes contactRingPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(99,102,241,0.22), 0 0 0 6px rgba(99,102,241,0.08); }
          50%      { box-shadow: 0 0 0 4px rgba(99,102,241,0.14), 0 0 0 12px rgba(125,211,252,0.10); }
        }
        @keyframes contactCheckDraw {
          from { stroke-dashoffset: 24; }
          to   { stroke-dashoffset: 0; }
        }

        .contact-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(15, 23, 42, 0.45);
          backdrop-filter: blur(4px);
          animation: contactOverlayIn 0.2s ease;
        }

        .contact-modal-card {
          position: relative;
          width: 100%;
          max-width: 380px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 20px;
          padding: 40px 32px 32px;
          text-align: center;
          box-shadow: 0 24px 60px rgba(30, 27, 75, 0.22);
          animation: contactModalIn 0.32s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .contact-modal-close {
          position: absolute;
          top: 14px;
          right: 14px;
          width: 28px;
          height: 28px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          color: #94a3b8;
          font-size: 14px;
          line-height: 1;
          cursor: pointer;
          transition: border-color 0.15s ease, color 0.15s ease;
        }
        .contact-modal-close:hover {
          border-color: #6366f1;
          color: #6366f1;
        }

        .contact-modal-icon {
          width: 60px;
          height: 60px;
          margin: 0 auto 20px;
          border-radius: 999px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #6366f1, #a5b4fc, #7dd3fc);
          animation: contactRingPulse 2.2s ease-in-out infinite;
        }
        .contact-modal-icon svg path {
          stroke-dasharray: 24;
          stroke-dashoffset: 24;
          animation: contactCheckDraw 0.5s ease 0.25s forwards;
        }
      `}</style>

      <div
        className="contact-modal-overlay"
        onClick={onClose}
        role="presentation"
      >
        <div
          className="contact-modal-card"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className="contact-modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            ✕
          </button>

          <div className="contact-modal-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12.5L10 17.5L19 7.5"
                stroke="#ffffff"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <h3
            id="contact-modal-title"
            className="text-[19px] font-semibold text-slate-900"
          >
            Thank You
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            will get back to you soon
          </p>

          <Button
            onClick={onClose}
            className="mt-6 w-full justify-center text-white"
          >
            Got it
          </Button>
        </div>
      </div>
    </>
  );
}

export default function Contact() {
  const [form, setForm] = useState({
    organization: "",
    email: "",
    interest: "A product demonstration",
    context: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);

  const handleChange = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.organization || !form.email) return;

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || ""}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Submission failed");
      }

      setSubmitted(true);
      setShowThankYou(true);
      setForm({
        organization: "",
        email: "",
        interest: "A product demonstration",
        context: "",
      });
    } catch (err) {
      console.error("Contact submit error:", err);
    }
  };

  const closeThankYou = () => setShowThankYou(false);

  return (
    <>
      <PageMeta title="Contact" />

      <Section className="bg-white">
        <Wrap>
          <div className="relative overflow-hidden px-6 py-20 sm:px-10">
            <LatticeFieldLight />

            <div className="relative">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-indigo-500">
               
                Contact
              </span>
              <h2 className="mt-3.5 max-w-[760px] text-[34px] font-semibold leading-[1.2] tracking-tight text-slate-900 max-[860px]:text-[27px]">
                Let&rsquo;s protect your API traffic before the{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)",
                    backgroundSize: "200% auto",
                    animation: "shimmer 3s linear infinite",
                  }}
                >
                  purpose
                </span>{" "}
                clock runs out.
              </h2>
              <p className="mt-4.5 max-w-[680px] text-lg text-slate-500">
                Whether you&rsquo;re securing a payment network, a telecom
                gateway, or an enterprise API estate, our team will meet you
                where your architecture is.
              </p>

              <div className="mt-10 grid grid-cols-[1.1fr_1fr] gap-10 max-[860px]:grid-cols-1">
                <div className="flex flex-col gap-3">
                  {contactItems.map((item) => (
                    <div
                      className="group flex gap-4 rounded-2xl border border-transparent px-3 py-4 transition-all duration-200 hover:border-slate-200 hover:bg-slate-50/70"
                      key={item.title}
                    >
                      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-indigo-50 text-indigo-500 transition-colors duration-200 group-hover:bg-indigo-500 group-hover:text-white">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          {item.icon}
                        </svg>
                      </span>
                      <div>
                        <h4 className="text-base font-semibold text-slate-900">
                          {item.title}
                        </h4>
                        <p className="mt-0.5 text-sm leading-relaxed text-slate-500">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-7.5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_16px_40px_-24px_rgba(30,27,75,0.35)]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full opacity-[0.14] blur-2xl"
                    style={{
                      background:
                        "linear-gradient(135deg,#6366f1,#a5b4fc,#7dd3fc)",
                    }}
                  />

                  <h3 className="mb-1.5 text-[19px] font-semibold text-slate-900">
                    Start a conversation
                  </h3>
                  <p className="mb-6 text-sm text-slate-500">
                    For banks, telecom operators, enterprises, and technology
                    partners.
                  </p>

                  <div className="mb-4">
                    <label className={fieldLabelClass}>Organization</label>
                    <input
                      type="text"
                      placeholder="Company name"
                      value={form.organization}
                      onChange={handleChange("organization")}
                      className={fieldInputClass}
                    />
                  </div>
                  <div className="mb-4">
                    <label className={fieldLabelClass}>Work email</label>
                    <input
                      type="email"
                      placeholder="you@organization.com"
                      value={form.email}
                      onChange={handleChange("email")}
                      className={fieldInputClass}
                    />
                  </div>
                  <div className="mb-4">
                    <label className={fieldLabelClass}>
                      I&rsquo;m interested in
                    </label>
                    <select
                      value={form.interest}
                      onChange={handleChange("interest")}
                      className={`${fieldInputClass} cursor-pointer appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2394a3b8%22 stroke-width=%222%22><polyline points=%226 9 12 15 18 9%22/></svg>')] bg-[length:16px] bg-[right_14px_center] bg-no-repeat pr-9`}
                    >
                      <option>A product demonstration</option>
                      <option>A pilot program</option>
                      <option>A partnership</option>
                      <option>A technical workshop</option>
                      <option>An enterprise deployment</option>
                    </select>
                  </div>
                  <div className="mb-5">
                    <label className={fieldLabelClass}>Context</label>
                    <textarea
                      rows={3}
                      placeholder="Your gateway, protocols, and what you'd like to protect"
                      value={form.context}
                      onChange={handleChange("context")}
                      className={`${fieldInputClass} resize-none`}
                    />
                  </div>

                  <Button
                    onClick={handleSubmit}
                    className="w-full justify-center text-white shadow-[0_10px_30px_-10px_rgba(99,102,241,0.65)] transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    Request engagement →
                  </Button>

                  {submitted && (
                    <p className="mt-4 flex items-center gap-1.5 font-mono text-xs text-emerald-600">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M5 12.5L10 17.5L19 7.5"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Thank you. Connect this form to your CRM or email to
                      receive submissions.
                    </p>
                  )}

                  <p className="mt-4 border-t border-slate-100 pt-4 font-mono text-xs text-slate-400">
                    Prefer email? Reach the team at{" "}
                    <span className="text-slate-500">
                      support@quantzenpqc.com
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Wrap>
      </Section>

      <ThankYouModal open={showThankYou} onClose={closeThankYou} />
    </>
  );
}