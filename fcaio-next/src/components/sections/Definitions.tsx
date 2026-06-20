import Reveal from "@/components/Reveal";

export default function Definitions() {
  return (
    <section className="sec" id="o-que" style={{ paddingBottom: 120 }}>
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Definições</span>
          <h2>
            Dois conceitos que <em>separam</em> quem lidera de quem reage.
          </h2>
        </Reveal>
        <Reveal className="def-grid" delay={1}>
          <div className="def">
            <span className="big">01</span>
            <span className="k">O cargo</span>
            <h3>
              O que é um <span className="ab">CAIO</span>
            </h3>
            <p>
              Chief AI Officer é o executivo responsável por conectar
              Inteligência Artificial aos objetivos estratégicos da empresa. Não
              escolhe apenas ferramentas: cria uma visão de futuro, define
              prioridades, reduz riscos e acelera resultados — garantindo
              evolução segura onde a IA está reescrevendo as regras.
            </p>
          </div>
          <div className="def">
            <span className="big">02</span>
            <span className="k">O modelo</span>
            <h3>
              O que é um <span className="ab">Fractional CAIO</span>
            </h3>
            <p>
              A maioria das empresas não precisa contratar um Chief AI Officer
              em tempo integral — mas precisa da sua experiência e liderança. O
              modelo fracionado entrega estratégia, implementação de agentes,
              governança e capacitação por uma fração do custo, sem ampliar a
              estrutura fixa da empresa.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
