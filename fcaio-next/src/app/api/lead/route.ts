import { promises as fs } from "node:fs";
import path from "node:path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type LeadPayload = {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  message?: string;
  transcript?: { role: string; content: string }[];
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: LeadPayload;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Corpo inválido." }, 400);
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();

  if (name.length < 2) {
    return json({ error: "Informe um nome válido." }, 422);
  }
  if (!EMAIL_RE.test(email)) {
    return json({ error: "Informe um e-mail válido." }, 422);
  }

  const lead = {
    receivedAt: new Date().toISOString(),
    name,
    email,
    phone: (body.phone || "").trim() || null,
    company: (body.company || "").trim() || null,
    message: (body.message || "").trim() || null,
    // resumo curto da conversa para contexto do Alceu
    transcript: Array.isArray(body.transcript)
      ? body.transcript.slice(-12)
      : null,
    source: "chat:versao-ia-alceu",
  };

  // 1) Persiste em arquivo (data/leads.jsonl) — sempre disponível.
  try {
    const dir = path.join(process.cwd(), "data");
    await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(
      path.join(dir, "leads.jsonl"),
      JSON.stringify(lead) + "\n",
      "utf8",
    );
  } catch (err) {
    console.error("[lead] falha ao gravar arquivo:", err);
  }

  // 2) Encaminha para webhook do Alceu, se configurado (Discord/Make/Zapier/WhatsApp…).
  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: `🟢 Novo lead (Versão IA do Alceu)\nNome: ${lead.name}\nE-mail: ${lead.email}\nTelefone: ${lead.phone ?? "—"}\nEmpresa: ${lead.company ?? "—"}\nMensagem: ${lead.message ?? "—"}`,
          lead,
        }),
      });
    } catch (err) {
      console.error("[lead] falha ao enviar webhook:", err);
    }
  }

  return json({ ok: true }, 200);
}

function json(data: unknown, status: number) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
