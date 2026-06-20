"use client";

import { MessageSquareText, X } from "lucide-react";
import { useAiChat } from "./AiChatProvider";

/**
 * Botão flutuante (canto inferior direito) que abre/fecha o chat IA.
 */
export default function ChatLauncher() {
  const { toggle, isOpen } = useAiChat();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isOpen ? "Fechar chat com a Versão IA do Alceu" : "Abrir chat com a Versão IA do Alceu"}
      className="group fixed bottom-5 right-5 z-[120] flex items-center gap-2 rounded-[12px] border border-[var(--gold-soft)] bg-[var(--moss)] px-3 py-2 text-[var(--paper)] shadow-[0_8px_22px_rgba(46,125,82,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--forest-2)]"
    >
      {isOpen ? (
        <X size={16} strokeWidth={1.7} />
      ) : (
        <MessageSquareText size={16} strokeWidth={1.7} />
      )}
      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] max-[600px]:hidden">
        {isOpen ? "Fechar" : "IA do Alceu"}
      </span>
      {!isOpen && (
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[var(--gold-soft)] shadow-[0_0_8px_var(--gold-soft)]" />
      )}
    </button>
  );
}
