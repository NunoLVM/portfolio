export default function Section({ id, title, children }) {
  return (
    <section id={id} className="container mx-auto px-4 py-10 grid gap-4">
      {title && <h2 className="text-2xl font-semibold">{title}</h2>}
      {children}
    </section>
  );
}
