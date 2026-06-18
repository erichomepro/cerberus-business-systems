import { brand, nav } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--color-line)] bg-[var(--color-ink-2)]">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <span className="relative grid h-8 w-8 place-items-center">
                <span className="absolute inset-0 rounded-md bg-gradient-to-br from-[var(--color-edge)] to-[var(--color-signal)]" />
                <span className="relative font-display text-sm font-extrabold text-[#04122e]">C</span>
              </span>
              <span className="font-display text-lg font-bold tracking-tight">{brand.name}</span>
            </div>
            <p className="mt-5 text-[var(--color-text-dim)]">{brand.tagline}</p>
          </div>
          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-[var(--color-text-dim)] transition-colors hover:text-[var(--color-edge)]">
                {item.label}
              </a>
            ))}
            <a href="#contact" className="text-sm text-[var(--color-text-dim)] transition-colors hover:text-[var(--color-edge)]">
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--color-line)] pt-6 font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-text-dim)] md:flex-row md:items-center md:justify-between">
          <span>
            &copy; {brand.founded}&ndash;{new Date().getFullYear()} {brand.name}. All rights reserved.
          </span>
          <span>Engineered, not templated.</span>
        </div>
      </div>
    </footer>
  );
}
