/* eslint-disable @next/next/no-img-element */
import Reveal from "@/components/Reveal";
import { skills } from "@/lib/content";

export default function About() {
  return (
    <section className="sec" id="sobre">
      <div className="wrap about-grid">
        <Reveal className="about-photo">
          <img
            src="/alceuphotooficial2claro.jpg"
            alt="Retrato de Alceu Passos, Fractional Chief AI Officer"
            width={1844}
            height={2304}
            loading="lazy"
            decoding="async"
          />
          <span className="frame" />
          <div className="badge">
            <div className="v">30+</div>
            <div className="l">
              Anos em
              <br />
              tecnologia &amp; inovação
            </div>
          </div>
        </Reveal>
        <Reveal className="about-copy" delay={1}>
          <h2>Três décadas na fronteira entre tecnologia e negócio.</h2>
          <div className="role">Fractional Chief AI Officer (fCAIO)</div>
          <p>
            Mais de 30 anos liderando projetos de tecnologia, telecomunicações,
            marketing, vendas, transformação digital e inovação — com
            participação em{" "}
            <span className="hl">centenas de projetos empresariais.</span>
          </p>
          <p>
            Atuação junto a empresas privadas, grupos empresariais, operadoras,
            provedores, startups e organizações públicas — sempre na conexão
            entre estratégia e execução.
          </p>
          <div className="skills">
            {skills.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <div className="about-now">
            <div className="lbl">Hoje, na interseção de</div>
            <div className="eq">
              Estratégia <b>+</b> IA <b>+</b> Automação <b>+</b> Crescimento
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
