/* eslint-disable @next/next/no-img-element */
import Reveal from "@/components/Reveal";
import { phases, procLegend } from "@/lib/content";

export default function Process() {
  return (
    <section className="sec" id="processo">
      <div className="wrap">
        <Reveal className="sec-head">
          <h2>
            Quatro fases, do <span className="wt">diagnóstico</span> à escala.
          </h2>
          <p>
            Um percurso linear e mensurável. Cada fase entrega um artefato
            concreto e prepara a próxima.
          </p>
        </Reveal>

        <Reveal className="proc-banner" delay={1}>
          <img
            src="/imag1.png"
            alt="Estratégia, planejamento, execução e resultados"
            width={1672}
            height={941}
            loading="lazy"
            decoding="async"
          />
          <div className="proc-banner-ov" />
          <div className="proc-legend">
            {procLegend.map((l) => (
              <span key={l}>
                <i />
                {l}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="proc-wrap">
          {phases.map((p) => (
            <Reveal key={p.num} className="phase">
              <div>
                <span className="ph-num">{p.num}</span>
                <h3>{p.title}</h3>
              </div>
              <div className="ph-desc">{p.desc}</div>
              <div>
                <ul className="ph-list">
                  {p.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <span className="deliver">
                  <b>↳</b> {p.deliver}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
