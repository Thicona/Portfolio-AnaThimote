export function ProjectCard({ project }) {
  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-lg border border-border bg-surface">
      <div>
        {/* Banner visual editorial inspirado na referência Creative Lab */}
        {project.bannerStyle === "terracotta" ? (
          <div className="flex h-48 flex-col justify-between bg-accent p-6 text-text">
            <span className="text-xs font-semibold tracking-widest uppercase opacity-90">
              Projeto 01 • Web & PWA
            </span>
            <p className="font-display text-2xl leading-snug font-medium sm:text-3xl">
              Festival Sabores da Alta Paulista
            </p>
          </div>
        ) : (
          <div className="relative flex h-48 flex-col justify-between bg-[#f5f2eb] p-6 text-[#121010]">
            {/* Detalhe quadriculado inspirado no segundo card da referência */}
            <div
              aria-hidden="true"
              className="absolute top-0 right-0 grid grid-cols-4 gap-0 opacity-90"
            >
              <span className="h-6 w-6 bg-highlight" />
              <span className="h-6 w-6 bg-transparent" />
              <span className="h-6 w-6 bg-highlight" />
              <span className="h-6 w-6 bg-transparent" />
              <span className="h-6 w-6 bg-transparent" />
              <span className="h-6 w-6 bg-highlight" />
              <span className="h-6 w-6 bg-transparent" />
              <span className="h-6 w-6 bg-highlight" />
              <span className="h-6 w-6 bg-highlight" />
              <span className="h-6 w-6 bg-transparent" />
              <span className="h-6 w-6 bg-highlight" />
              <span className="h-6 w-6 bg-transparent" />
            </div>

            <span className="relative z-10 text-xs font-semibold tracking-widest uppercase">
              Projeto 02 • Interface React
            </span>
            <p className="relative z-10 font-display text-2xl leading-snug font-semibold sm:text-3xl">
              Sistema de Notificações
            </p>
          </div>
        )}

        <div className="p-6 sm:p-8">
          <p className="text-xs font-semibold tracking-widest text-muted uppercase">
            {project.category}
          </p>

          <h3 className="mt-1.5 font-display text-2xl font-semibold text-text">
            {project.title}
          </h3>

          <div className="mt-5 space-y-3 text-sm leading-relaxed text-text/90 sm:text-base">
            <p>
              <strong className="font-semibold text-text">O que é: </strong>
              {project.whatIs}
            </p>
            <p>
              <strong className="font-semibold text-text">
                {project.roleLabel}:{" "}
              </strong>
              {project.roleDescription}
            </p>
          </div>

          <div className="mt-6">
            <p className="sr-only">Tecnologias utilizadas</p>
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="border border-border bg-bg px-2.5 py-1 text-xs font-medium text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {(project.liveUrl || project.repoUrl) && (
        <div className="flex flex-wrap gap-3 border-t border-border px-6 py-5 sm:px-8">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-text px-4 py-2 text-xs font-semibold tracking-wider text-bg uppercase transition-colors hover:bg-highlight hover:text-white"
            >
              Ver projeto online
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          )}

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-border bg-bg px-4 py-2 text-xs font-semibold tracking-wider text-text uppercase transition-colors hover:border-text"
            >
              Código no GitHub
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          )}
        </div>
      )}
    </article>
  );
}
