import AiChatButton from "@/components/ai-chat/AiChatButton";

export default function CTA() {
  return (
    <section className="cta sec" id="contato">
      <div className="glow" />
      <div className="wrap">
        <span className="eyebrow">Agende uma conversa</span>
        <h2>
          Descubra onde a IA gera <em>resultado rápido</em> na sua empresa.
        </h2>
        <p>
          Uma reunião executiva para mapear as áreas com maior potencial de
          retorno imediato com Inteligência Artificial.
        </p>
        <div className="cta-meta">
          <span>Diagnóstico inicial</span>
          <span>Sem compromisso</span>
          <span>Nível executivo</span>
        </div>
        <div className="actions">
          <a href="mailto:contato@angra.io" className="btn btn-gold">
            Falar com Alceu Passos <span className="arr">→</span>
          </a>
          <AiChatButton variant="ghost" label="Falar com a IA do Alceu" />
          <a
            href="https://www.caio.angra.io"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            www.caio.angra.io
          </a>
        </div>
      </div>
    </section>
  );
}
