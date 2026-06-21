const nav = [
  { href: "#o-que", label: "O que é um CAIO" },
  { href: "#processo", label: "Como funciona" },
  { href: "#areas", label: "Áreas de atuação" },
  { href: "#agentic", label: "Agentic AI" },
  { href: "#sobre", label: "Sobre Alceu" },
];

const ports = [
  { href: "https://strategy.angra.io", label: "Strategy AI & M&A" },
  { href: "https://saude.angra.io", label: "Healthcare Combo" },
  { href: "https://dengo.angra.io", label: "Cockpit Industrial" },
  { href: "https://candidato.angra.io", label: "Cockpit Eleitoral" },
  { href: "https://bpo.angra.io", label: "BPO Simples Nacional" },
];

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <div className="brand">
              <span className="dot" />
              <span style={{ color: "var(--paper)" }}>
                Alceu <b>Passos</b>
              </span>
              <span className="mono-tag">fCAIO</span>
            </div>
            <p>
              Chief AI Officer as a Service. Estratégia, agentes autônomos e
              governança para transformar Inteligência Artificial em vantagem
              competitiva.
            </p>
          </div>
          <div className="foot-col">
            <h5>Navegação</h5>
            {nav.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </div>
          <div className="foot-col">
            <h5>Portfólio</h5>
            {ports.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <div className="foot-bottom">
          <p>© 2026 Alceu Passos — Chief AI Officer as a Service</p>
          <p>
            <a href="mailto:contato@angra.io" className="mail">
              contato@angra.io
            </a>{" "}
            · www.fcaio.angra.io
          </p>
        </div>
      </div>
    </footer>
  );
}
