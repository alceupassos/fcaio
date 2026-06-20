/* eslint-disable @next/next/no-img-element */
import Reveal from "@/components/Reveal";
import { areas } from "@/lib/content";

export default function Areas() {
  return (
    <section className="areas sec" id="areas">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Áreas de atuação</span>
          <h2>
            Onde a IA passa a <em>trabalhar</em> pela empresa.
          </h2>
          <p>
            Cinco frentes em que agentes e automação geram resultado mensurável
            — implementados sob a mesma estratégia.
          </p>
        </Reveal>
        <div className="bento">
          <Reveal className="cardA media">
            <img src="/imag3.png" alt="Inteligência operacional em tempo real" />
            <div className="ov" />
            <div className="ov-txt">
              <span className="k">Painel ao vivo</span>
              <h4>Inteligência operacional, em tempo real</h4>
            </div>
          </Reveal>

          {areas.map((a, i) => {
            const Icon = a.icon;
            return (
              <Reveal
                key={a.cls}
                className={`cardA ${a.cls}`}
                delay={((i % 2) + 1) as 1 | 2}
              >
                <div className="ic">
                  <Icon size={18} strokeWidth={1.6} />
                </div>
                <h4>{a.title}</h4>
                <p>{a.desc}</p>
                <ul>
                  {a.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
