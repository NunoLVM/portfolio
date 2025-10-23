export default function Section({
  id,
  title,
  eyebrow,
  intro,
  children,
  className = "",
}) {
  return (
    <section
      id={id}
      className={`container mx-auto max-w-5xl px-4 py-16 ${className}`}
    >
      <div className="grid gap-8">
        {(eyebrow || title || intro) && (
          <div className="grid gap-3">
            {eyebrow && (
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-500">
                {eyebrow}
              </span>
            )}
            {title && (
              <h2 className="text-3xl font-semibold text-slate-900">{title}</h2>
            )}
            {intro && (
              <p className="max-w-2xl text-base text-slate-600">
                {intro}
              </p>
            )}
          </div>
        )}
        <div className="grid gap-6 text-slate-600">{children}</div>
      </div>
    </section>
  );
}
