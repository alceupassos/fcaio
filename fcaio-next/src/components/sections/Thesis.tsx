/* eslint-disable @next/next/no-img-element */
import Reveal from "@/components/Reveal";

export default function Thesis() {
  return (
    <section className="thesis sec">
      <div className="wrap thesis-grid">
        <Reveal className="thesis-copy">
          <h2>
            Comprar licenças não é
            <br />
            uma estratégia.
          </h2>
          <p>
            Enquanto milhares de empresas adquirem ferramentas de IA sem
            direção, as organizações mais preparadas constroem{" "}
            <span className="hl">planos estruturados de transformação.</span>
          </p>
          <p>
            A diferença entre as duas não é o orçamento — é a liderança. Alguém
            capaz de definir prioridades, mitigar riscos, treinar as equipes e
            garantir que a empresa evolua com segurança em um cenário que
            redefine mercados inteiros.
          </p>
          <p className="lead-strong">
            É exatamente esse o papel de um Chief AI Officer.
          </p>
        </Reveal>
        <Reveal className="figure" delay={2}>
          <img
            src="/imag2.png"
            alt="O custo de adotar IA sem estratégia"
            width={1448}
            height={1086}
            loading="lazy"
            decoding="async"
          />
          <span className="frame" />
          <span className="tag-gold">DIAGNÓSTICO</span>
          <span className="cap">O custo de adotar IA sem estratégia</span>
        </Reveal>
      </div>
    </section>
  );
}
