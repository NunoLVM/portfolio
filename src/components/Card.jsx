export default function Card({ children, className = "" }) {
  return (
    <article className={`rounded-2xl border bg-white p-4 shadow-sm ${className}`}>
      {children}
    </article>
  );
}
