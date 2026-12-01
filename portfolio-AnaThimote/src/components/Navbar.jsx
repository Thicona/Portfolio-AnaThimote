import { SunLogo } from "./SunLogo";

export function Navbar() {
  const navLinks = [
    { href: "#sobre", label: "Sobre" },
    { href: "#projetos", label: "Projetos" },
    { href: "#habilidades", label: "Habilidades" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
      >
        Pular para o conteúdo principal
      </a>

      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
        <a
          href="#"
          className="inline-flex items-center gap-3 rounded-md border border-border bg-surface px-3 py-1.5 text-text transition-colors hover:border-text"
        >
          <SunLogo className="h-7 w-7 text-text" />
          <span className="text-xs font-semibold tracking-widest uppercase">
            Ana Thimote
          </span>
        </a>

        <nav aria-label="Navegação principal" className="flex items-center gap-5 sm:gap-8">
          <ul className="flex items-center gap-5 sm:gap-7">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs font-medium tracking-wider text-muted uppercase transition-colors hover:text-text"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contato"
            className="rounded-md border border-text px-4 py-2 text-xs font-semibold tracking-wider text-text uppercase transition-colors hover:bg-text hover:text-bg"
          >
            Contato
          </a>
        </nav>
      </div>
    </header>
  );
}
