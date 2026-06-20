# PLAN.md — Recriação da landing fCAIO em Next.js + chat IA

Projeto: `C:\Users\Alceu Passos\angra\fcaio\fcaio-next`
Origem (referência, NÃO modificar): `..\alceu-passos-caio.html`

## Objetivo
1. Recriar a landing page `alceu-passos-caio.html` (pt-BR, marca angra.io / fCAIO) como app Next.js componentizado, fiel ao design.
2. Stack: Next.js 16 (App Router, TS) + Tailwind v4 + framer-motion + lucide-react + next/font. SEM shadcn.
3. Mídia: arquivos-fonte em `public/` (imag1-6.png, video1.mp4), não base64.
4. Botão "Fale com a Versão IA do Alceu" + modal de chat IA (DeepSeek): `deepseek-chat` (rápida) / `deepseek-reasoner` (longa).
5. Agente personifica um CAIO legítimo, especialista em PNL/venda consultiva, que conduz o lead ao Alceu sem ser intrusivo.

## Como retomar / rodar
```bash
cd fcaio-next
npm install            # se node_modules não veio junto
npm run dev            # http://localhost:3000
npm run build          # validação de tipos/lint
```
Env: `.env.local` já contém DEEPSEEK_API_KEY + modelos. Confirmar que existe antes de testar o chat.

---

## Checklist de progresso

### ✅ Feito
- [x] Scaffold `create-next-app` (Next 16.2.9, React 19, Tailwind v4, App Router, src-dir, eslint). `--no-turbopack`.
- [x] `npm i framer-motion lucide-react`.
- [x] Mídia copiada para `public/` (imag1-6.png, video1.mp4); removidos SVGs/favicon default.
- [x] `.env.local` com DEEPSEEK_API_KEY, DEEPSEEK_BASE_URL, DEEPSEEK_MODEL_CHAT, DEEPSEEK_MODEL_REASONER.
- [x] `src/app/globals.css` — design system completo portado (tokens @theme, paleta forest/gold, fontes via next/font, keyframes scroll-x/drop/pulse, grids+masks, prefers-reduced-motion, focus-visible). TODAS as classes originais preservadas.
- [x] `src/app/layout.tsx` — 3 fontes (Fraunces/Space Grotesk/IBM Plex Mono) via next/font, metadata pt-BR, envolve em `<AiChatProvider>`.
- [x] `src/lib/content.ts` — dados (ticker, audience A1-A6, phases 01-04, procLegend, areas+ícones lucide, agenticCaps, skills, portfolio P1-P5, urgency neg/pos).
- [x] `src/lib/persona.ts` — system prompt do agente (CAIO + PNL/venda consultiva, destilado de pesquisa web) + saudação inicial.
- [x] Pesquisa web (subagente) sobre papel do CAIO e PNL/vendas — concluída, base do persona.ts.

- [x] `src/components/Reveal.tsx` — wrapper framer-motion (whileInView, fade+translateY, delays d1/d2/d3).
- [x] `src/components/Header.tsx` — nav fixo, estado scrolled (scrollY>40), burger, botão "Falar com IA do Alceu".
- [x] Componentes de seção em `src/components/sections/`: Hero, Ticker, Thesis, Definitions, Audience, Process, Areas, Agentic, About, Portfolio, Urgency, CTA, Footer.
- [x] Chat IA em `src/components/ai-chat/`: AiChatProvider, ChatModal, ChatLauncher (flutuante), AiChatButton.
- [x] `src/app/api/chat/route.ts` — POST streaming p/ DeepSeek (chat vs reasoner por `mode`), usa persona.ts.
- [x] `src/app/page.tsx` — monta todas as seções na ordem original.
- [x] `next.config.ts` — turbopack.root para silenciar aviso de lockfile.
- [x] Build/lint OK (`npm run build` — TypeScript OK, 3 rotas, 0 erros).
- [x] Dev rodando em http://localhost:3000 (HTTP 200, hero renderiza).

### Ajustes pós-revisão do usuário (feitos)
- [x] Hero: título encolhido (clamp 6vw/5.8rem, line-height 1.05, max-width 16ch) + `@media (max-height:780px)` esconde a meta absoluta do topo → corrige sobreposição da meta sobre o título em laptops. (verificado no CSS compilado de produção)
- [x] Modal: centralizado (`items-center justify-center`), maior (max-w-760px, max-h-88dvh) e com margem nos 4 lados (padding p-4/sm:p-6/md:p-8 no overlay).
- [x] Portfólio: descritivos expandidos para os 5 sistemas (strategy/saude/dengo/candidato/bpo).

### ✅ Favicon + captura de lead (feitos)
- [x] `src/app/icon.svg` — favicon da marca (dot moss + anel gold sobre forest). Some o 404.
- [x] `src/app/api/lead/route.ts` — POST grava `data/leads.jsonl` e encaminha p/ `LEAD_WEBHOOK_URL` se setado.
- [x] Form de lead no `ChatModal` (nome*/e-mail*/telefone/empresa) → envia transcript + contato; botão "Deixar contato p/ o Alceu".
- [x] Persona ajustada para convidar ao botão de contato.

### ✅ DEPLOY em produção (feito e verificado) — 2026-06-20
Servidor: root@62.171.181.241 (Ubuntu, Node v24, nginx+pm2+certbot; ~30 sites angra.io).
- App: `/var/www/caio.angra.io` · `npm ci && npm run build` no servidor.
- pm2: processo **caio.angra.io** em `127.0.0.1:5050` (`next start -H 127.0.0.1 -p 5050`), `pm2 save` feito.
- nginx: `/etc/nginx/sites-available/caio.angra.io` (proxy → 5050) + symlink em sites-enabled.
- TLS: **Let's Encrypt** `certbot --nginx -d caio.angra.io --redirect` → válido até **2026-09-18**, renovação automática.
- Verificado: https://caio.angra.io → 200 (público via Cloudflare), HTTP→HTTPS 301, `/icon.svg` 200, `/api/chat` responde (DeepSeek), `/api/lead` valida (422 sem dados).
- `.env.local` está no servidor (DEEPSEEK keys). Para notificar leads ao Alceu em tempo real: setar `LEAD_WEBHOOK_URL` no `.env.local` do servidor e `pm2 restart caio.angra.io`.

**Redeploy (atualizar o site):** rebuild local → `tar` (sem node_modules/.next) → `scp` p/ servidor → extrair em /var/www/caio.angra.io → `npm ci && npm run build` → `pm2 restart caio.angra.io`.

### Copy de vendas
- [x] `../texto.md` — abordagem de LinkedIn p/ CEO (PNL + escassez + 1ª reunião cortesia / R$2.000), com link caio.angra.io.

### ⬜ Verificação visual pendente (opcional)
- [ ] Reabrir no navegador e conferir: animações de reveal, hover dos cards/portfólio, modal centralizado, e o chat IA respondendo de fato (depende da API DeepSeek/rede).
  Obs.: o Playwright MCP caiu durante o desenvolvimento; reabrir manualmente em http://localhost:3000.

## Mapeamento de mídia (imag*.png → slot)
- imag1.png → banner do Processo (escritório + diagrama STRATEGY→…→RESULTS).
- imag(2..6) → tese, card mídia de Áreas, visual Agentic, foto Sobre. (Atribuição por adequação; ajustável.)

## Ordem das seções (page.tsx)
Header → Hero → Ticker → Thesis → Definitions(#o-que) → Audience → Process(#processo) → Areas(#areas) → Agentic(#agentic) → About(#sobre) → Portfolio → Urgency → CTA(#contato) → Footer. Launcher do chat flutuante (via provider).

## Notas técnicas
- Next 16 tem breaking changes — ver `node_modules/next/dist/docs/`. Convenções App Router (route handlers, next/font, metadata) confirmadas OK.
- Route handler de chat deve ser runtime nodejs (default) e responder `ReadableStream` (SSE do DeepSeek reencaminhado como texto).
- DeepSeek é OpenAI-compatible: POST `${DEEPSEEK_BASE_URL}/chat/completions`, Bearer key, `stream:true`. reasoner devolve `reasoning_content` além de `content` (exibir só content; reasoning opcional).
