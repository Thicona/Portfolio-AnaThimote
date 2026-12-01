import { SunLogo } from "./SunLogo";

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-xs tracking-wider text-muted uppercase sm:flex-row">
        <div className="flex items-center gap-3">
          <SunLogo className="h-6 w-6 text-text" />
          <span>© 2026 Ana Julia Thimote</span>
        </div>
        <p>Osvaldo Cruz, SP</p>
      </div>
    </footer>
  );
}
