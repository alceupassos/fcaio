import AiChatButton from "@/components/ai-chat/AiChatButton";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-video">
        <video autoPlay muted loop playsInline preload="auto">
          <source src="/video1.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="hero-grid-ov" />

      <div className="hero-top">
        <div className="wrap">
          <div className="hero-meta">
            <span className="lbl">Serviço —</span> Chief AI Officer as a Service
          </div>
          <div className="hero-meta">
            <span className="lbl">Modelo —</span> Fractional / Sob demanda
          </div>
        </div>
      </div>

      <div className="hero-inner">
        <div className="wrap">
          <span className="eyebrow" style={{ marginBottom: 26 }}>
            AI Transformation &amp; Agentic Strategy
          </span>
          <h1 className="hero-title">
            A liderança que transforma IA em <em>resultado.</em>
          </h1>
          <p className="hero-sub">
            Sua empresa não precisa de mais uma ferramenta de Inteligência
            Artificial. Precisa de quem saiba onde aplicar, como implementar e
            como converter IA em crescimento, eficiência e vantagem competitiva.
          </p>
          <div className="hero-actions">
            <a href="#contato" className="btn btn-gold">
              Agendar diagnóstico <span className="arr">→</span>
            </a>
            <a href="#o-que" className="btn btn-ghost">
              O que é um CAIO?
            </a>
            <AiChatButton variant="ghost" />
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <span>Role para explorar</span>
        <span className="ln" />
      </div>
    </section>
  );
}
