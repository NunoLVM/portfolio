import Section from "./components/Section";
import Card from "./components/Card";
import projects from "./data/projects";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b bg-white">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <a href="#home" className="font-semibold">
            Nuno Antonio
          </a>
          <ul className="flex gap-4 text-sm">
            <li>
              <a href="#projects" className="hover:underline">
                Projetos
              </a>
            </li>
            <li>
              <a href="#cv" className="hover:underline">
                CV
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:underline">
                Contacto
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main id="home" className="container mx-auto px-4 py-10 grid gap-16">
        <section className="grid gap-3">
          <h1 className="text-3xl font-bold">Olá! Eu sou o Nuno 👋</h1>
          <p>Dev web em formação. Este é o meu portfolio.</p>
          <div className="flex gap-3">
            <a
              href="#projects"
              className="px-4 py-2 rounded-xl bg-gray-900 text-white"
            >
              Ver Projetos
            </a>
            <a href="#cv" className="px-4 py-2 rounded-xl border">
              Ver CV
            </a>
          </div>
        </section>

        <section id="projects" className="grid gap-4">
          <h2 className="text-2xl font-semibold">Projetos</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <Card key={p.slug}>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm opacity-80">{p.description}</p>
                <div className="text-xs opacity-70 mt-1">
                  {p.stack.join(" · ")}
                </div>
                <div className="flex gap-3 pt-2">
                  {p.repo && (
                    <a
                      className="inline-block px-3 py-2 rounded-lg border text-sm hover:bg-gray-100 transition"
                      href={p.repo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Código
                    </a>
                  )}
                  {p.demo && (
                    <a
                      className="inline-block px-3 py-2 rounded-lg bg-gray-900 text-white text-sm hover:opacity-90 transition"
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Demo
                    </a>
                  )}
                </div>


              </Card>
            ))}
          </div>
        </section>

        <section id="cv" className="grid gap-4">
          <h2 className="text-2xl font-semibold">CV</h2>
          <p>Breve resumo… (vamos preencher depois)</p>
        </section>

        <section id="contact" className="grid gap-4">
          <h2 className="text-2xl font-semibold">Contacto</h2>
          <a className="underline" href="mailto:nuno@example.com">
            nuno@example.com
          </a>
        </section>
      </main>

      <footer className="border-t bg-white">
        <div className="container mx-auto px-4 py-6 text-sm">
          © {new Date().getFullYear()} Nuno Antonio
        </div>
      </footer>
    </div>
  );
}

export default App;
