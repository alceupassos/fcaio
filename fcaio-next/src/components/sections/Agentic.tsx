/* eslint-disable @next/next/no-img-element */
import Reveal from "@/components/Reveal";
import { agenticCaps } from "@/lib/content";

export default function Agentic() {
  return (
    <section className="agentic sec" id="agentic">
      <div className="gridbg" />
      <div className="wrap">
        <div className="ag-grid">
          <Reveal>
            <h2>
              A próxima geração não responde. <em>Ela executa.</em>
            </h2>
            <p className="ag-lead">
              Mais do que respostas: agentes autônomos que operam dentro de
              limites definidos, coordenam tarefas e trabalham sem pausa.
            </p>
            <div className="ag-caps">
              {agenticCaps.map((cap, i) => (
                <div className="ag-cap" key={cap}>
                  <span className="n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="t">{cap}</span>
                  <span className="dotp" />
                </div>
              ))}
            </div>
            <div className="ag-warn">
              <p>
                Sua empresa não competirá apenas com outras empresas. Competirá
                contra empresas operadas por agentes de IA.
              </p>
            </div>
          </Reveal>
          <Reveal className="ag-visual" delay={2}>
            <img
              src="/imag4.png"
              alt="Agentes de IA em operação"
              width={1672}
              height={941}
              loading="lazy"
              decoding="async"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
