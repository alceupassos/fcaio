import Reveal from "@/components/Reveal";
import { portfolio } from "@/lib/content";

export default function Portfolio() {
  return (
    <section className="port sec">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Portfólio</span>
          <h2>
            Um <em>ecossistema</em> de plataformas em operação.
          </h2>
          <p>
            Produtos e frentes verticais construídos sob a mesma lógica:
            inteligência aplicada a um problema real de gestão.
          </p>
        </Reveal>
        <div className="port-list">
          {portfolio.map((p) => (
            <Reveal key={p.idx}>
              <a
                className="port-row"
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="pr-idx">{p.idx}</span>
                <span className="pr-name">
                  {p.name}
                  <span className="url">{p.url}</span>
                </span>
                <span className="pr-desc">{p.desc}</span>
                <span className="pr-go">→</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
