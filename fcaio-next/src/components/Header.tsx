"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#o-que", label: "O CAIO" },
  { href: "#processo", label: "Processo" },
  { href: "#areas", label: "Atuação" },
  { href: "#agentic", label: "Agentic AI" },
  { href: "#sobre", label: "Sobre" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // fechar o menu mobile com ESC ou ao voltar para desktop
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 880) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <header className={scrolled ? "scrolled" : undefined}>
      <div className="wrap nav">
        <a href="#top" className="brand">
          <span className="dot" />
          <span>
            Alceu <b>Passos</b>
          </span>
          <span className="mono-tag">fCAIO</span>
        </a>
        <nav className="nav-links" aria-label="Navegação principal">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a href="#contato" className="nav-cta">
            Agendar conversa
          </a>
        </nav>
        <button
          type="button"
          className="burger"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav
        id="mobile-menu"
        className={`mobile-menu wrap${menuOpen ? " open" : ""}`}
        aria-label="Navegação principal"
        aria-hidden={!menuOpen}
        inert={!menuOpen ? true : undefined}
      >
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
            {l.label}
          </a>
        ))}
        <a
          href="#contato"
          className="nav-cta"
          onClick={() => setMenuOpen(false)}
        >
          Agendar conversa
        </a>
      </nav>
    </header>
  );
}
