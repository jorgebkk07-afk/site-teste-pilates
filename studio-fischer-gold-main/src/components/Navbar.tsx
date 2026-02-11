import { useState } from "react";

const navLinks = [
  { label: "Sobre", href: "#sobre" },
  { label: "Modalidades", href: "#modalidades" },
  { label: "Estrutura", href: "#estrutura" },
  { label: "Investimento", href: "#investimento" },
  { label: "Contato", href: "#footer" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#" className="font-serif text-xl font-bold text-primary tracking-widest">
          STUDIO FISCHER
        </a>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-xs font-sans font-medium tracking-[3px] text-muted-foreground hover:text-primary transition-colors duration-300 uppercase"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#footer"
          className="hidden md:inline-block px-5 py-2 text-[10px] font-sans font-semibold tracking-[3px] bg-primary text-primary-foreground hover:bg-accent transition-colors duration-300 uppercase"
        >
          AGENDAR
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-primary text-xl"
          aria-label="Menu"
        >
          <i className={`fas ${open ? "fa-times" : "fa-bars"}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-background border-t border-border px-6 py-6 space-y-4">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-sm font-sans tracking-[2px] text-muted-foreground hover:text-primary transition-colors uppercase"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#footer"
            onClick={() => setOpen(false)}
            className="block text-center py-3 text-xs font-semibold tracking-[3px] bg-primary text-primary-foreground uppercase"
          >
            AGENDAR AVALIAÇÃO
          </a>
        </div>
      )}
    </nav>
  );
}
