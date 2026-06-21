"use client";

import { Sparkles } from "lucide-react";
import { useAiChat } from "./AiChatProvider";

type Props = {
  /** "gold" = pill verde sólido; "ghost" = contorno discreto */
  variant?: "gold" | "ghost";
  label?: string;
  className?: string;
};

/**
 * Botão "Fale com a Versão IA do Alceu" — abre o modal de chat.
 * Mesma caixa que os `.btn` da página (padding 13px 24px, font 15px, border 1px),
 * para alinhar a altura quando usado ao lado deles no Hero e no CTA.
 */
export default function AiChatButton({
  variant = "gold",
  label = "Falar com a IA do Alceu",
  className = "",
}: Props) {
  const { open } = useAiChat();

  const base =
    "inline-flex items-center gap-[11px] rounded-[12px] border border-transparent px-6 py-[13px] text-[15px] font-medium tracking-[-0.01em] transition-all duration-300 hover:-translate-y-0.5";
  const styles =
    variant === "gold"
      ? "bg-[var(--moss)] text-[var(--paper)] shadow-[0_8px_22px_rgba(46,125,82,0.2)] hover:bg-[var(--forest-2)]"
      : "border-[var(--moss)] bg-[var(--paper-2)] text-[var(--forest)] hover:bg-[var(--white)] hover:border-[var(--forest)]";

  return (
    <button
      type="button"
      onClick={open}
      className={`${base} ${styles} ${className}`}
    >
      <Sparkles size={16} strokeWidth={1.6} aria-hidden />
      {label}
    </button>
  );
}
