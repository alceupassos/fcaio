# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Landing page (pt-BR) for *Alceu Passos — Fractional Chief AI Officer (fCAIO)*, part of the `angra.io` brand.

**App principal (Next.js):** `fcaio-next/` — App Router, TypeScript, Tailwind v4, chat IA (DeepSeek), deploy em **https://caio.angra.io**.

**Referência legada (não editar salvo pedido):** `alceu-passos-caio.html` — versão estática monolítica original (~1.3 MB base64).

## Preview / run

```bash
cd fcaio-next          # ou na raiz: npm run dev
npm install            # se node_modules não existir
npm run dev            # http://localhost:3000
npm run build          # validação TypeScript + build produção
npm run lint           # ESLint
```

Na raiz do repo, `npm run dev|build|lint|start` delegam para `fcaio-next/`.

## Arquitetura Next (`fcaio-next/`)

- **Página principal:** `src/app/page.tsx` — monta Header + seções + Footer.
- **Layout:** `src/app/layout.tsx` — fontes (next/font), metadata, `<AiChatProvider>`.
- **Estilos:** `src/app/globals.css` — design system (tokens forest/gold, grids, animações).
- **Conteúdo:** `src/lib/content.ts`, persona do chat em `src/lib/persona.ts`.
- **API:** `src/app/api/chat/route.ts` (streaming DeepSeek), `src/app/api/lead/route.ts`.
- **Mídia:** `public/` (imag1-6.png, video1.mp4) — não base64.

### Design system
- CSS custom properties / `@theme` — paper/ink/forest/moss/gold, `--maxw`, `--r`, `--ease`.
- Tipografia: **Fraunces** (headings), **Space Grotesk** (body), **IBM Plex Mono** (eyebrow/mono).

### Seções (ordem em page.tsx)
`#top` (hero) → ticker → thesis → `#o-que` → audience → `#processo` → `#areas` → `#agentic` → `#sobre` → portfolio → urgency → `#contato` → footer. Launcher de chat flutuante via provider.

## Deploy (produção)

Servidor: `root@62.171.181.241` · app em `/var/www/caio.angra.io` · pm2 `caio.angra.io` (porta 5050) · nginx + TLS Let's Encrypt.

Redeploy: tarball de `fcaio-next` (sem node_modules/.next/.env.local) → extrair no servidor → `npm ci && npm run build` → `pm2 restart caio.angra.io`.

Detalhes: `fcaio-next/PLAN.md`.

## Environment files

`.env`, `.env.local`, `.env.example` — chaves DeepSeek e opcional `LEAD_WEBHOOK_URL`. Usados pelo Next (`fcaio-next/.env.local` local; `.env.local` no servidor).

⚠️ Contêm **API keys em plaintext**. Não logar, commitar ou expor esses valores.
