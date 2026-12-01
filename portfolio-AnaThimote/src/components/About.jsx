import { SunLogo } from "./SunLogo";

export function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="titulo-sobre"
      className="border-b border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8">
            <p className="text-xs font-semibold tracking-widest text-highlight uppercase">
              Apresentação
            </p>
            <h2
              id="titulo-sobre"
              className="mt-2 font-display text-3xl font-semibold text-text sm:text-4xl"
            >
              Sobre mim
            </h2>

            <p className="mt-6 text-base leading-relaxed text-text/90 sm:text-lg">
              Oii!. Meu nome é Ana Julia Thimote, eu sou da cidade de Osvaldo Cruz, estou no 3º ano do Ensino Médio, cursando o 3º semestre do Técnico em Desenvolvimento de Sistemas no SENAI. Desenvolvedor Front-end especializado em transformar ideias em interfaces modernas, com foco na criação de landing pages de alta conversão e aplicativos mobile com React Native.
            </p>
          </div>

          <aside
            aria-label="Marca autoral"
            className="flex flex-col items-center justify-center rounded-lg border border-border bg-surface p-8 text-center md:col-span-4"
          >
            <div className="flex h-36 w-36 items-center justify-center rounded-full border border-border bg-bg p-6">
              <SunLogo className="h-24 w-24 text-text" />
            </div>
            <p className="mt-5 font-display text-lg text-text">
              Osvaldo Cruz, SP
            </p>
            <p className="mt-1 text-xs tracking-wider text-muted uppercase">
              SENAI • Desenvolvimento de Sistemas
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
