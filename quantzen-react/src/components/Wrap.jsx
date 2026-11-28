export default function Wrap({ children, className = "" }) {
  return (
    <div className={`mx-auto max-w-(--container-wrap) px-4 sm:px-6 lg:px-7 ${className}`.trim()}>
      {children}
    </div>
  );
}
