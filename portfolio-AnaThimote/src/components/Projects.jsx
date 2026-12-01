import { ProjectCard } from "./ProjectCard";

const projectsData = [
  {
    id: "landing-page-evento",
    bannerStyle: "terracotta",
    category: "Landing Page & Aplicativo",
    title: "Landing page de evento",
    whatIs:
      "Um aplicativo informando o evento de culinário, com informações, como sbore, atrações, perguntas frequentes, a programação juntamente com um formulário de inscrição para o evento.",
    roleLabel: "O que eu fiz",
    roleDescription:
      "Desenvolvi toda a interface e a experiência de navegação do aplicativo utilizando React Native, estruturando as telas de apresentação, atrações, cronograma da programação, seção de dúvidas frequentes (FAQ) e o formulário de inscrição completo.",
    technologies: ["React", "Vite", "Tailwind CSS", "PWA"],
    liveUrl: "https://vercel.app",
    repoUrl: "https://github.com",
  },
  {
    id: "sistema-notificacoes",
    bannerStyle: "checkered",
    category: "Aplicação Web em Grupo",
    title: "Sistema de Notificações (projeto em grupo)",
    whatIs:
      "Um sistema web de gerenciamento de lembretes e notificações, onde os alertas são organizados por canal, título, descrição e horário.",
    roleLabel: "A minha parte",
    roleDescription:
      "Desenvolvi os componentes principais da interface em React, incluindo os cards de exibição de notificações, o sistema de filtros por categoria (Todas, Push e E-mail), botões reutilizáveis e o formulário controlado para criação de novos lembretes.",
    technologies: ["React.js", "JavaScript (JSX)", "Tailwind CSS"],
    liveUrl: null,
    repoUrl: null,
  },
];

export function Projects() {
  return (
    <section
      id="projetos"
      aria-labelledby="titulo-projetos"
      className="border-b border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <h2
            id="titulo-projetos"
            className="font-display text-3xl font-semibold text-text sm:text-4xl"
          >
            Projetos
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Seleção de aplicações e interfaces desenvolvidas com foco em
            componentização, responsividade e experiência do usuário.
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
