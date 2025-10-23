import Section from "./components/Section";
import Card from "./components/Card";
import projects from "./data/projects";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <nav className="container mx-auto flex max-w-5xl items-center justify-between px-4 py-5">
          <a href="#home" className="text-sm font-semibold tracking-[0.2em] text-slate-700">
            Nuno António
          </a>
          <ul className="flex items-center gap-6 text-sm font-medium text-slate-600">
            <li>
              <a className="transition hover:text-slate-900" href="#projects">
                Projetos
              </a>
            </li>
            <li>
              <a className="transition hover:text-slate-900" href="#cv">
                CV
              </a>
            </li>
            <li>
              <a className="transition hover:text-slate-900" href="#contact">
                Contacto
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        <Section
          id="home"
          className="pt-24"
          eyebrow="PORTFÓLIO"
          title="Olá! Eu sou o Nuno 👋"
          intro="Desenvolvedor web em formação que gosta de interfaces simples, acessíveis e com personalidade. Aqui você encontra meus principais projetos e um pouco sobre o meu percurso."
        >
          <Card className="bg-white/90">
            <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
              <div className="grid gap-4">
                <p className="max-w-xl text-lg text-slate-600">
                  Adoro transformar ideias em experiências digitais claras e objetivas. Busco desafios que unam tecnologia,
                  colaboração e impacto positivo para quem usa.
                </p>
                <div className="flex flex-wrap gap-3 text-sm sm:text-base">
                  <a
                    href="#projects"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-500 px-6 py-3 font-semibold text-white transition hover:bg-sky-600"
                  >
                    Ver projetos
                  </a>
                  <a
                    href="#cv"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 px-6 py-3 font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
                  >
                    Ver CV
                  </a>
                </div>
              </div>
              <div className="hidden h-full w-px bg-slate-200 md:block" aria-hidden />
              <ul className="grid gap-4 text-sm text-slate-500">
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-sky-500" aria-hidden />
                  <span>Focado em React, Node.js e boas práticas de acessibilidade.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-sky-500" aria-hidden />
                  <span>Experiência com prototipagem rápida e colaboração em equipe.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-sky-500" aria-hidden />
                  <span>Curioso por design systems, animações sutis e UX inclusiva.</span>
                </li>
              </ul>
            </div>
          </Card>
        </Section>

        <Section
          id="projects"
          eyebrow="EM DESTAQUE"
          title="Projetos recentes"
          intro="Algumas criações desenvolvidas durante a minha jornada de estudos e freelas."
        >
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <Card key={p.slug}>
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <h3 className="text-lg font-semibold text-slate-900">{p.title}</h3>
                    <p className="text-sm text-slate-600">{p.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-[0.75rem] font-medium text-slate-500">
                    {p.stack.map((tech, index) => (
                      <span
                        key={`${p.slug}-${tech}-${index}`}
                        className="rounded-full bg-slate-100 px-3 py-1"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    {p.repo && (
                      <a
                        className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-sky-400 hover:text-slate-900"
                        href={p.repo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Código
                      </a>
                    )}
                    {p.demo && (
                      <a
                        className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600"
                        href={p.demo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Demo
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Section>

        <Section
          id="cv"
          eyebrow="CAMINHO"
          title="Resumo do CV"
          intro="Enquanto finalizo a versão completa, aqui está um panorama do que venho aprendendo e praticando."
        >
          <div className="grid gap-4 text-base text-slate-600">
            <p>
              • Formação em desenvolvimento web com foco em JavaScript moderno, Node.js e padrões de acessibilidade.
            </p>
            <p>
              • Vivência com interfaces responsivas, consumo de APIs e organização de projetos colaborativos.
            </p>
            <p>
              • Interesse especial em UX, motion design e ferramentas que facilitem o dia a dia das pessoas.
            </p>
          </div>
        </Section>

        <Section
          id="contact"
          eyebrow="VAMOS CONVERSAR"
          title="Contacto"
          intro="Curioso sobre algum projeto ou quer trocar uma ideia? Será um prazer conversar."
        >
          <Card className="max-w-lg">
            <div className="grid gap-4 text-base text-slate-600">
              <p>
                Envie um e-mail e falamos sobre código, design ou aquela ideia que ainda está no papel.
              </p>
              <a
                className="inline-flex items-center justify-start gap-2 text-base font-semibold text-slate-900 underline-offset-4 transition hover:text-sky-600 hover:underline"
                href="mailto:nuno@example.com"
              >
                nuno@example.com
              </a>
            </div>
          </Card>
        </Section>
      </main>

      <footer className="border-t border-slate-200 bg-white/90">
        <div className="container mx-auto max-w-5xl px-4 py-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Nuno António
        </div>
      </footer>
    </div>
  );
}

export default App;
