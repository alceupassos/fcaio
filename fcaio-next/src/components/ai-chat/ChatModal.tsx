"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Send,
  X,
  Gauge,
  Telescope,
  UserPlus,
  Check,
  Loader2,
} from "lucide-react";
import { useAiChat } from "./AiChatProvider";
import { ALCEU_GREETING } from "@/lib/persona";

type Role = "user" | "assistant";
type Message = { role: Role; content: string };
type Mode = "fast" | "deep";

const GREETING: Message = { role: "assistant", content: ALCEU_GREETING };

export default function ChatModal() {
  const { isOpen, close } = useAiChat();
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<Mode>("deep");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  // captura de lead
  const [showLead, setShowLead] = useState(false);
  const [lead, setLead] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });
  const [leadState, setLeadState] = useState<
    "idle" | "sending" | "done" | "error"
  >("idle");
  const [leadError, setLeadError] = useState<string | null>(null);

  async function submitLead(e: React.FormEvent) {
    e.preventDefault();
    if (leadState === "sending") return;
    setLeadState("sending");
    setLeadError(null);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...lead,
          transcript: messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error || "Não foi possível enviar.");
      }
      setLeadState("done");
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: `Perfeito, ${lead.name.split(" ")[0]}! Anotei seu contato — o Alceu vai retornar em ${lead.email} para agendar o diagnóstico. Enquanto isso, posso seguir respondendo o que você precisar.`,
        },
      ]);
      setTimeout(() => setShowLead(false), 1200);
    } catch (err) {
      setLeadState("error");
      setLeadError(
        err instanceof Error ? err.message : "Erro ao enviar contato.",
      );
    }
  }

  // fechar com ESC
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  // trap de foco dentro do painel + restauração ao fechar
  useEffect(() => {
    if (!isOpen) return;
    lastFocused.current = document.activeElement as HTMLElement;
    const onTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const items = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      } else if (panel && active && !panel.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onTab);
    return () => {
      document.removeEventListener("keydown", onTab);
      lastFocused.current?.focus?.();
    };
  }, [isOpen]);

  // foco e scroll
  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 120);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  async function send() {
    const text = input.trim();
    if (!text || loading) return;

    const next: Message[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setError(null);
    setLoading(true);

    // placeholder do assistente para streaming
    setMessages((m) => [...m, { role: "assistant", content: "" }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          messages: next.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok || !res.body) {
        throw new Error(`Falha na resposta (${res.status}).`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages((m) => {
          const copy = [...m];
          copy[copy.length - 1] = { role: "assistant", content: acc };
          return copy;
        });
      }
      if (!acc.trim()) {
        throw new Error("Resposta vazia do serviço.");
      }
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Erro inesperado no chat.";
      setError(msg);
      setMessages((m) => {
        const copy = [...m];
        // remove placeholder vazio se nada chegou
        if (copy[copy.length - 1]?.content === "") copy.pop();
        return copy;
      });
    } finally {
      setLoading(false);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[130]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* backdrop */}
          <button
            type="button"
            aria-label="Fechar"
            onClick={close}
            className="absolute inset-0 bg-[rgba(14,26,20,0.45)] backdrop-blur-[2px]"
          />

          {/* painel lateral (sidebar) ancorado à direita */}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Conversa com a Versão IA do Alceu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-0 flex h-full w-full flex-col overflow-hidden border-l border-[var(--line-strong)] bg-[var(--paper)] shadow-[-20px_0_60px_rgba(14,26,20,0.3)] sm:w-[420px] md:w-[460px]"
          >
            {/* header */}
            <div className="flex items-center gap-3 border-b border-[var(--line)] bg-[var(--forest)] px-5 py-4 text-[var(--paper)]">
              <span className="relative h-9 w-9 flex-none overflow-hidden rounded-full border border-[var(--gold-soft)]">
                <Image
                  src="/alceuphotooficial2claro.jpg"
                  alt="Alceu Passos"
                  fill
                  sizes="36px"
                  className="object-cover object-top"
                />
              </span>
              <div className="min-w-0 flex-1">
                <div className="font-serif text-[1.05rem] leading-tight">
                  Versão IA do Alceu Passos
                </div>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--gold-soft)]">
                  fCAIO · angra.io
                </div>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Fechar chat"
                className="flex h-11 w-11 flex-none items-center justify-center rounded-full text-[var(--paper)] transition hover:bg-[rgba(var(--paper-rgb),0.12)]"
              >
                <X size={18} />
              </button>
            </div>

            {/* seletor de modo */}
            <div className="flex items-center gap-2 border-b border-[var(--line)] bg-[var(--paper-2)] px-5 py-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-faint)]">
                Modo
              </span>
              <ModeButton
                active={mode === "fast"}
                onClick={() => setMode("fast")}
                icon={<Gauge size={13} strokeWidth={1.8} />}
                label="Rápida"
              />
              <ModeButton
                active={mode === "deep"}
                onClick={() => setMode("deep")}
                icon={<Telescope size={13} strokeWidth={1.8} />}
                label="Detalhada"
              />
              <span className="ml-auto font-mono text-[9.5px] uppercase tracking-[0.1em] text-[var(--ink-faint)]">
                {mode === "fast" ? "respostas ágeis" : "análise aprofundada"}
              </span>
            </div>

            {/* mensagens */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto px-5 py-4"
            >
              {messages.map((m, i) => (
                <Bubble key={i} role={m.role} content={m.content} />
              ))}
              {loading &&
                messages[messages.length - 1]?.content === "" && (
                  <Bubble role="assistant" content="" typing />
                )}
              {error && (
                <p
                  role="alert"
                  className="rounded-[var(--r)] border border-[var(--danger-line)] bg-[var(--danger-bg)] px-3 py-2 text-[13px] text-[var(--danger)]"
                >
                  {error}
                </p>
              )}
            </div>

            {/* captura de lead */}
            <AnimatePresence initial={false}>
              {showLead && (
                <motion.form
                  onSubmit={submitLead}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden border-t border-[var(--line)] bg-[var(--paper-2)]"
                >
                  <div className="space-y-2 px-5 py-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--moss)]">
                      Deixe seu contato — o Alceu retorna
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        required
                        aria-label="Nome (obrigatório)"
                        aria-required="true"
                        autoComplete="name"
                        value={lead.name}
                        onChange={(e) =>
                          setLead({ ...lead, name: e.target.value })
                        }
                        placeholder="Nome*"
                        className="col-span-2 rounded-[var(--r)] border border-[var(--line-strong)] bg-[var(--white)] px-3 py-2 text-[14px] outline-none focus:border-[var(--forest)]"
                      />
                      <input
                        required
                        type="email"
                        aria-label="E-mail corporativo (obrigatório)"
                        aria-required="true"
                        autoComplete="email"
                        value={lead.email}
                        onChange={(e) =>
                          setLead({ ...lead, email: e.target.value })
                        }
                        placeholder="E-mail corporativo*"
                        className="col-span-2 rounded-[var(--r)] border border-[var(--line-strong)] bg-[var(--white)] px-3 py-2 text-[14px] outline-none focus:border-[var(--forest)]"
                      />
                      <input
                        type="tel"
                        aria-label="Telefone"
                        autoComplete="tel"
                        value={lead.phone}
                        onChange={(e) =>
                          setLead({ ...lead, phone: e.target.value })
                        }
                        placeholder="Telefone"
                        className="rounded-[var(--r)] border border-[var(--line-strong)] bg-[var(--white)] px-3 py-2 text-[14px] outline-none focus:border-[var(--forest)]"
                      />
                      <input
                        aria-label="Empresa"
                        autoComplete="organization"
                        value={lead.company}
                        onChange={(e) =>
                          setLead({ ...lead, company: e.target.value })
                        }
                        placeholder="Empresa"
                        className="rounded-[var(--r)] border border-[var(--line-strong)] bg-[var(--white)] px-3 py-2 text-[14px] outline-none focus:border-[var(--forest)]"
                      />
                    </div>
                    {leadError && (
                      <p role="alert" className="text-[12px] text-[var(--danger)]">
                        {leadError}
                      </p>
                    )}
                    <div className="flex items-center gap-2">
                      <button
                        type="submit"
                        disabled={leadState === "sending" || leadState === "done"}
                        className="flex items-center gap-2 rounded-full bg-[var(--forest)] px-4 py-2 text-[13px] font-medium text-[var(--paper)] transition enabled:hover:bg-[var(--forest-2)] disabled:opacity-50"
                      >
                        {leadState === "sending" ? (
                          <Loader2 size={14} className="animate-spin" />
                        ) : leadState === "done" ? (
                          <Check size={14} />
                        ) : (
                          <Send size={14} />
                        )}
                        {leadState === "done"
                          ? "Enviado"
                          : "Enviar para o Alceu"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowLead(false)}
                        className="text-[12px] text-[var(--ink-faint)] hover:text-[var(--ink)]"
                      >
                        Agora não
                      </button>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* input */}
            <div className="border-t border-[var(--line)] bg-[var(--white)] px-5 py-3">
              <div className="flex items-end gap-2 rounded-[var(--r)] border border-[var(--line-strong)] bg-[var(--paper)] px-3 py-2 focus-within:border-[var(--forest)]">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  rows={1}
                  aria-label="Escreva sua mensagem"
                  placeholder="Escreva sua mensagem…"
                  className="max-h-28 flex-1 resize-none bg-transparent text-[15px] text-[var(--ink)] outline-none placeholder:text-[var(--ink-faint)]"
                />
                <button
                  type="button"
                  onClick={send}
                  disabled={loading || !input.trim()}
                  aria-label="Enviar mensagem"
                  className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-[var(--forest)] text-[var(--paper)] transition enabled:hover:bg-[var(--forest-2)] disabled:opacity-40"
                >
                  <Send size={16} strokeWidth={1.8} />
                </button>
              </div>
              <div className="mt-2 flex items-center justify-between gap-2 px-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink-faint)]">
                  Diagnóstico sem compromisso.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setShowLead((v) => !v);
                    setLeadState("idle");
                  }}
                  className="flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--forest)] transition hover:text-[var(--moss)]"
                >
                  <UserPlus size={13} strokeWidth={1.8} />
                  Deixar contato p/ o Alceu
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ModeButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 py-2 font-mono text-[11px] tracking-[0.04em] transition ${
        active
          ? "border-[var(--forest)] bg-[var(--forest)] text-[var(--paper)]"
          : "border-[var(--line-strong)] text-[var(--ink-soft)] hover:border-[var(--forest)]"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function Bubble({
  role,
  content,
  typing = false,
}: {
  role: Role;
  content: string;
  typing?: boolean;
}) {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] whitespace-pre-wrap rounded-[10px] px-3.5 py-2.5 text-[14.5px] leading-relaxed ${
          isUser
            ? "rounded-br-sm bg-[var(--forest)] text-[var(--paper)]"
            : "rounded-bl-sm border border-[var(--line)] bg-[var(--white)] text-[var(--ink)]"
        }`}
      >
        {typing ? <TypingDots /> : content}
      </div>
    </div>
  );
}

function TypingDots() {
  return (
    <span
      className="inline-flex items-center gap-1 py-1"
      role="status"
      aria-label="Digitando"
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="typing-dot h-1.5 w-1.5 rounded-full bg-[var(--moss)]"
          style={{ animationDelay: `${i * 0.18}s` }}
        />
      ))}
    </span>
  );
}
