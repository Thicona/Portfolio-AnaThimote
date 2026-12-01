import { SunLogo } from "./SunLogo";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border px-5 py-20 sm:py-28">
      {/* Rede geométrica decorativa inspirada na referência */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        viewBox="0 0 1200 600"
        fill="none"
      >
        <g stroke="#b0a99f" strokeWidth="0.8">
          <line x1="80" y1="120" x2="240" y2="90" />
          <line x1="240" y1="90" x2="310" y2="230" />
          <line x1="80" y1="120" x2="160" y2="290" />
          <line x1="160" y1="290" x2="310" y2="230" />
          <line x1="160" y1="290" x2="90" y2="470" />
          <line x1="310" y1="230" x2="250" y2="450" />
          <line x1="90" y1="470" x2="250" y2="450" />

          <line x1="920" y1="110" x2="1110" y2="160" />
          <line x1="920" y1="110" x2="880" y2="280" />
          <line x1="1110" y1="160" x2="1040" y2="330" />
          <line x1="880" y1="280" x2="1040" y2="330" />
          <line x1="880" y1="280" x2="950" y2="490" />
          <line x1="1040" y1="330" x2="1130" y2="480" />
          <line x1="950" y1="490" x2="1130" y2="480" />
        </g>
        <g fill="#f5f2eb">
          <circle cx="80" cy="120" r="2.5" />
          <circle cx="240" cy="90" r="2.5" />
          <circle cx="310" cy="230" r="2.5" />
          <circle cx="160" cy="290" r="2.5" />
          <circle cx="90" cy="470" r="2.5" />
          <circle cx="250" cy="450" r="2.5" />
          <circle cx="920" cy="110" r="2.5" />
          <circle cx="1110" cy="160" r="2.5" />
          <circle cx="880" cy="280" r="2.5" />
          <circle cx="1040" cy="330" r="2.5" />
          <circle cx="950" cy="490" r="2.5" />
          <circle cx="1130" cy="480" r="2.5" />
        </g>
      </svg>

      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <div className="mb-6 inline-flex items-center gap-2.5 border border-border bg-surface px-3.5 py-1.5 text-xs font-medium tracking-widest text-muted uppercase">
          <span>2026</span>
          <span aria-hidden="true">•</span>
          <span>Portfólio Front-end</span>
        </div>

        <SunLogo className="mb-6 h-16 w-16 text-text" />

        <h1 className="font-display text-4xl font-semibold tracking-tight text-text sm:text-6xl">
          Ana Julia Thimote
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          Desenvolvimento Front-end, interfaces modernas, landing pages e
          aplicativos mobile com React e React Native.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a
            href="#projetos"
            className="rounded-md bg-accent px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-accent-hover"
          >
            Explorar projetos
          </a>
          <a
            href="#sobre"
            className="rounded-md border border-border bg-surface px-6 py-3 text-xs font-semibold tracking-wider text-text uppercase transition-colors hover:border-text"
          >
            Sobre mim
          </a>
        </div>
      </div>
    </section>
  );
}
