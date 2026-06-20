import Reveal from "@/components/Reveal";
import { urgencyNeg, urgencyPos } from "@/lib/content";

export default function Urgency() {
  return (
    <section className="urg sec">
      <div className="wrap">
        <Reveal className="sec-head" >
          <span className="eyebrow">Por que agora</span>
          <h2>
            A IA deixou de ser tendência. É <em>mudança estrutural.</em>
          </h2>
          <p>
            Comparável à internet, ao smartphone e à nuvem. A janela de vantagem
            se abre uma única vez — e se fecha para quem espera.
          </p>
        </Reveal>
        <Reveal className="urg-grid" delay={1}>
          <div className="urg-col neg">
            <div className="uk">
              <span className="mk">×</span> Quem adia
            </div>
            <h3>O custo da espera</h3>
            {urgencyNeg.map((t) => (
              <li key={t}>
                <span className="mk">×</span> {t}
              </li>
            ))}
          </div>
          <div className="urg-col pos">
            <div className="uk">
              <span className="mk">↗</span> Quem age
            </div>
            <h3>A vantagem composta</h3>
            {urgencyPos.map((t) => (
              <li key={t}>
                <span className="mk">↗</span> {t}
              </li>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
