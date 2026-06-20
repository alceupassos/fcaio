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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
        <nav className="nav-links">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a href="#contato" className="nav-cta">
            Agendar conversa
          </a>
        </nav>
        <a
          href="#contato"
          className="burger"
          aria-label="Ir para contato"
        >
          <span />
          <span />
          <span />
        </a>
      </div>
    </header>
  );
}
