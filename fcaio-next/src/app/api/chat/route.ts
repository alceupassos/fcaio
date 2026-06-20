import { ALCEU_PERSONA } from "@/lib/persona";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ChatMessage = { role: "user" | "assistant" | "system"; content: string };
type Mode = "fast" | "deep";

const MAX_MESSAGES = 24; // limita histórico enviado

export async function POST(req: Request) {
  let body: { messages?: ChatMessage[]; mode?: Mode };
  try {
    body = await req.json();
  } catch {
    return json({ error: "Corpo inválido." }, 400);
  }

  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    return json({ error: "DEEPSEEK_API_KEY não configurada." }, 500);
  }

  const baseUrl = process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com";
  const mode: Mode = body.mode === "deep" ? "deep" : "fast";
  const model =
    mode === "deep"
      ? process.env.DEEPSEEK_MODEL_REASONER || "deepseek-reasoner"
      : process.env.DEEPSEEK_MODEL_CHAT || "deepseek-chat";

  const history = Array.isArray(body.messages) ? body.messages : [];
  const trimmed = history
    .filter(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string",
    )
    .slice(-MAX_MESSAGES);

  const payload = {
    model,
    stream: true,
    temperature: mode === "deep" ? 0.5 : 0.7,
    messages: [{ role: "system", content: ALCEU_PERSONA }, ...trimmed],
  };

  let upstream: Response;
  try {
    upstream = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });
  } catch {
    return json({ error: "Não foi possível contatar o serviço de IA." }, 502);
  }

  if (!upstream.ok || !upstream.body) {
    const detail = await upstream.text().catch(() => "");
    return json(
      { error: `Serviço de IA retornou ${upstream.status}. ${detail.slice(0, 300)}` },
      502,
    );
  }

  // Reencaminha o SSE do DeepSeek como um stream de texto puro (apenas o "content").
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const reader = upstream.body!.getReader();
      const decoder = new TextDecoder();
      const encoder = new TextEncoder();
      let buffer = "";

      try {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            const trimmedLine = line.trim();
            if (!trimmedLine.startsWith("data:")) continue;
            const data = trimmedLine.slice(5).trim();
            if (data === "[DONE]") {
              controller.close();
              return;
            }
            try {
              const parsed = JSON.parse(data);
              const delta = parsed?.choices?.[0]?.delta;
              const piece: string = delta?.content ?? "";
              if (piece) controller.enqueue(encoder.encode(piece));
            } catch {
              // fragmento JSON incompleto — ignora
            }
          }
        }
        controller.close();
      } catch {
        controller.error(new Error("Falha ao transmitir resposta."));
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
    },
  });
}

function json(data: unknown, status: number) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
