export default function Card({ children, className = "" }) {
  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${className}`}
    >
      {children}
    </article>
  );
}
