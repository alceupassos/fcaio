import Reveal from "@/components/Reveal";
import { audience } from "@/lib/content";

export default function Audience() {
  return (
    <section className="who sec">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">Para quem é</span>
          <h2>
            Liderança de IA para quem <em>decide.</em>
          </h2>
          <p className="who-sub">
            Um interlocutor de nível executivo para os momentos em que a decisão
            sobre tecnologia é, na verdade, uma decisão sobre o futuro do
            negócio.
          </p>
        </Reveal>
        <div className="who-grid">
          {audience.map((a, i) => (
            <Reveal
              key={a.idx}
              className="who-cell"
              delay={(i % 3) as 0 | 1 | 2}
            >
              <span className="idx">{a.idx}</span>
              <h4>{a.title}</h4>
              <p>{a.desc}</p>
              <span className="crn" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
