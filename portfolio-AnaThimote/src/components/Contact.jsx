import { useState } from "react";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "anajuliathimote8@gmail.com";

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="contato"
      aria-labelledby="titulo-contato"
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="rounded-lg border border-border bg-surface p-8 sm:p-12">
          <p className="text-xs font-semibold tracking-widest text-highlight uppercase">
            Vamos conversar
          </p>
          <h2
            id="titulo-contato"
            className="mt-2 font-display text-3xl font-semibold text-text sm:text-4xl"
          >
            Contato
          </h2>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            Disponível para projetos Front-end, colaborações e oportunidades na
            área de desenvolvimento.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              {email}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center justify-center rounded-md border border-border bg-bg px-5 py-3 text-sm font-semibold text-text transition-colors hover:border-text"
            >
              {copied ? "E-mail copiado" : "Copiar e-mail"}
            </button>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-border bg-bg px-5 py-3 text-sm font-semibold text-text transition-colors hover:border-text"
            >
              GitHub (://github.com)
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>

          <p aria-live="polite" className="sr-only">
            {copied ? "Endereço de e-mail copiado para a área de transferência." : ""}
          </p>
        </div>
      </div>
    </section>
  );
}
