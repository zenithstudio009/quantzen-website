export function QuantZenMark({ className = "", tmClassName = "" }) {
  return (
    <span className={`inline-flex items-baseline whitespace-nowrap ${className}`}>
      QuantZen<sup className={`qz-tm ${tmClassName}`}>TM</sup>
    </span>
  );
}

export function formatQuantZen(text) {
  if (typeof text !== "string") return text;
  if (!text.includes("QuantZen™") && !text.includes("QuantNexus™")) return text;

  const parts = text.split(/(QuantZen™|QuantNexus™)/g);
  return parts.map((part, idx) => {
    if (part === "QuantZen™") {
      return <QuantZenMark key={idx} />;
    }
    if (part === "QuantNexus™") {
      return (
        <span key={idx} className="inline-flex items-baseline whitespace-nowrap">
          QuantNexus<sup className="qz-tm">TM</sup>
        </span>
      );
    }
    return part;
  });
}
