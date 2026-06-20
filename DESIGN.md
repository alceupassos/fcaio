# DESIGN.md — fCAIO / Alceu Passos (angra.io)

> Documento de referência de design **baseado no site real existente**.
> Gerado a partir da análise do código em `fcaio-next/` (Next.js 16 + App Router + Tailwind v4).
> **Escopo:** diagnóstico e direção de redesign. Nenhum código foi alterado, nenhuma rota criada, nenhuma regra de negócio modificada.

---

## 0. Visão geral do projeto

| Item | Valor |
|---|---|
| Produto | Landing page de serviço **Chief AI Officer as a Service (fCAIO)** |
| Marca | Alceu Passos · `fCAIO` · angra.io |
| Idioma | **pt-BR** |
| App real | `fcaio-next/` (Next.js **16.2.9**, React **19**, App Router, `src/`, TypeScript) |
| Referência de origem | `alceu-passos-caio.html` (HTML estático — **somente leitura**, não modificar) |
| Estilo | **Tailwind v4** (`@tailwindcss/postcss`, `@theme inline`) + CSS semântico em `globals.css` |
| Animação | `framer-motion` (componente `Reveal`) |
| Ícones | `lucide-react` |
| Fontes | `next/font/google` — Fraunces, Space Grotesk, IBM Plex Mono |
| Back-end | `/api/chat` (DeepSeek, streaming) e `/api/lead` (captura de lead) |
| Produção | `https://caio.angra.io` (pm2 + nginx + Let's Encrypt) |

A arquitetura é de **uma única página** (long-scroll) composta por seções, mais um **módulo de chat IA** flutuante presente em toda a página.

---

## 1. Páginas existentes e função de cada uma

O site tem **uma rota de página** (`/`) e **duas rotas de API**. Não há outras telas.

### Rotas

| Rota | Arquivo | Função |
|---|---|---|
| `/` | `src/app/page.tsx` | **Landing page completa** (single page). Monta todas as seções na ordem fixa. |
| `/api/chat` | `src/app/api/chat/route.ts` | POST com streaming para a DeepSeek; alterna `deepseek-chat` (rápida) vs `deepseek-reasoner` (detalhada). Usa a persona em `src/lib/persona.ts`. **Regra de negócio.** |
| `/api/lead` | `src/app/api/lead/route.ts` | POST que grava o lead (`data/leads.jsonl`) e encaminha p/ `LEAD_WEBHOOK_URL` se configurado. **Regra de negócio.** |

### Seções da página `/` (ordem real em `page.tsx`)

Cada seção é um componente em `src/components/sections/`. Esta ordem **é a navegação do site** — as âncoras do menu dependem dela.

| # | Seção | Âncora | Função / objetivo de conversão |
|---|---|---|---|
| 1 | **Hero** | `#top` | Promessa principal + 3 CTAs (Agendar diagnóstico / O que é CAIO / Falar com a IA). Vídeo de fundo. |
| 2 | **Ticker** | — | Marquee de palavras-chave do serviço (prova de amplitude). |
| 3 | **Thesis** | — | A tese / problema: por que IA sem liderança falha. |
| 4 | **Definitions** | `#o-que` | Define **CAIO** e **Fractional CAIO** (educação do comprador). |
| 5 | **Audience** | — | Para quem é (CEOs, conselhos, grupos, fundos…). Grade escura. |
| 6 | **Process** | `#processo` | Metodologia em 4 fases (Diagnóstico → Plano → Implementação → Governança). |
| 7 | **Areas** | `#areas` | 5 frentes de atuação (Vendas, Atendimento, RH, Operações, Executivos) em bento grid. |
| 8 | **Agentic** | `#agentic` | Diferencial: agentes autônomos + alerta editorial. |
| 9 | **About** | `#sobre` | Autoridade pessoal do Alceu (foto, skills, setores). |
| 10 | **Portfolio** | — | 5 plataformas em operação (links externos para produtos angra.io). |
| 11 | **Urgency** | — | Custo de não agir × ganho de agir (duas colunas). |
| 12 | **CTA** | `#contato` | Conversão final: e-mail + chat IA + link do site. |
| 13 | **Footer** | — | Navegação, portfólio, contato. |

Sobreposto a tudo: **ChatLauncher** (botão flutuante) + **ChatModal** (painel lateral de chat), injetados via `AiChatProvider` no `layout.tsx`.

---

## 2. Componentes reutilizáveis

### Estruturais / layout
- **`Header.tsx`** — nav fixo. Estado `scrolled` (a partir de `scrollY > 40`) aplica fundo translúcido + blur. Links âncora + CTA "Agendar conversa" + burger (mobile).
- **`Footer.tsx`** — 3 colunas (marca, navegação, portfólio) + barra inferior.
- **`page.tsx`** — composição das seções (não reutilizável, mas é o "índice").

### Utilitários de UI
- **`Reveal.tsx`** — wrapper `framer-motion`. Fade + `translateY(28px)` ao entrar na viewport (`whileInView`, `once`). Prop `delay` (0–4 → 0/0.08/.../0.32s). Respeita `prefers-reduced-motion`. **Usado em quase todas as seções** — é o padrão de entrada de conteúdo.

### Conteúdo (fonte de dados)
- **`src/lib/content.ts`** — todos os dados textuais estruturados: `tickerItems`, `audience` (A1–A6), `phases` (4), `procLegend`, `areas` (5, com ícone lucide), `agenticCaps`, `skills`, `portfolio` (P1–P5, com URL/href), `urgencyNeg`, `urgencyPos`. **Editar conteúdo aqui, não no JSX.**
- **`src/lib/persona.ts`** — system prompt + saudação do agente IA. **Regra de negócio.**

### Módulo de chat IA (`src/components/ai-chat/`)
- **`AiChatProvider.tsx`** — context (`open/close/toggle/isOpen`); injeta Launcher + Modal globalmente.
- **`AiChatButton.tsx`** — botão "Falar com a IA do Alceu". Variantes `gold` (sólido) e `ghost` (contorno). Reutilizado em Hero e CTA.
- **`ChatLauncher.tsx`** — botão flutuante (canto inferior direito), com badge pulsante.
- **`ChatModal.tsx`** — painel de chat (lateral direito): seletor de modo (Rápida/Detalhada), bolhas de mensagem, "typing dots", **formulário de captura de lead** (nome/e-mail/telefone/empresa), input com `textarea` auto-enviável (Enter envia, Shift+Enter quebra linha). Fecha com ESC.

### Padrões de "componente" expressos em CSS (não são componentes React, mas classes reutilizáveis)
`.btn` (+ `.btn-gold` / `.btn-ghost`), `.eyebrow`, `.sec` / `.sec-head`, `.cardA` (cards bento), `.def`, `.who-cell`, `.phase`, `.port-row`, `.figure`, `.stat`, `.badge`, `.skills span`. São o "design system" real da página.

---

## 3. Padrões visuais atuais

### 3.1 Paleta (tokens em `globals.css → :root`)

| Token | Hex | Uso |
|---|---|---|
| `--paper` | `#f7f8f5` | Fundo padrão (off-white quente) |
| `--paper-2` | `#eef0ea` | Fundo secundário / faixas |
| `--white` | `#ffffff` | Cards / superfícies elevadas |
| `--ink` | `#0e1a14` | Texto principal |
| `--ink-soft` | `#39463f` | Texto secundário |
| `--ink-faint` | `#8a958e` | Texto terciário / mono labels |
| `--forest` | `#16412f` | **Cor de marca** — seções escuras, botões, CTA |
| `--forest-2` | `#1f5a41` | Hover de verde, ênfases italic |
| `--moss` | `#2e7d52` | **Acento primário de ação** (botões, dots, eyebrow) |
| `--gold` | `#a8852f` | **Acento secundário** — itálicos, números, detalhes |
| `--gold-soft` | `#c9a24a` | Gold sobre fundo escuro |
| `--line` / `--line-strong` | `#d8dcd3` / `#c2c8bc` | Bordas (estrutura visual principal) |

Identidade: **"forest & gold sobre papel"** — sóbrio, editorial, executivo. Sem gradientes berrantes; o verde profundo + dourado é o que carrega a marca.

### 3.2 Tipografia
- **Display / títulos (`h1–h3`)**: **Fraunces** (serif), peso 300–400, itálico para ênfase. `letter-spacing` negativo (-0.02 a -0.03em). Tamanhos fluidos com `clamp()`.
- **Corpo / UI**: **Space Grotesk** (sans), 17px base, `line-height` 1.62.
- **Mono (labels, eyebrows, números, tags)**: **IBM Plex Mono**, uppercase, `letter-spacing` largo (0.1–0.26em).
- Padrão de ênfase: palavra em **itálico serif** colorida (gold ou forest-2) dentro de títulos.

### 3.3 Layout & forma
- Container `.wrap`: `max-width: 1240px`, padding lateral 32px (22px no mobile).
- Seções `.sec`: 120px vertical (80px no mobile).
- **Raio mínimo** (`--r: 2px`) — visual anguloso, quase sem cantos arredondados (exceto botões 12px e pills 100px).
- **Bordas no lugar de sombras** — a estrutura é feita com `1px solid var(--line)`. Sombras só em elementos flutuantes (cards hover, stats, badges, modal).
- Easing único de marca: `cubic-bezier(0.16, 1, 0.3, 1)`.

### 3.4 Ritmo de seções (claro ↔ escuro)
Alterna fundos para dar respiro: papel → branco → papel → **forest (escuro)** → papel → branco → paper-2 → … → **forest (CTA)** → **#0a130e (footer)**. As duas seções escuras de marca são **Audience** e **CTA**.

### 3.5 Microinterações (consistentes)
- Botões/cards sobem no hover (`translateY(-2/-3px)`).
- Setas deslizam (`.arr → translateX(4px)`).
- Linhas sublinhadas crescem da esquerda (nav).
- `.port-row` ganha padding-left + fundo branco no hover; seta gira -45°.
- Grids decorativos com `mask-image` (hero, agentic), dots pulsantes, ticker em loop.

### 3.6 Acessibilidade já presente
- `prefers-reduced-motion` desliga animações e transições.
- `:focus-visible` com outline dourado.
- `lang="pt-BR"`, um único `<h1>`, `alt` nas imagens.

---

## 4. Problemas de UI/UX identificados

> Prioridade: **P0** = quebra/usabilidade séria · **P1** = importante · **P2** = polimento.

| # | Sev | Problema | Onde | Observação |
|---|---|---|---|---|
| 1 | **P0** | **Não há menu mobile.** O "burger" é apenas um link para `#contato` — não abre navegação. Em telas < 880px o usuário perde acesso a O CAIO / Processo / Atuação / Sobre. | `Header.tsx`, `.burger` | Maior lacuna funcional do site. |
| 2 | **P1** | **CTA promete o que a página não entrega.** "Agendar diagnóstico" leva a `#contato`, que só oferece `mailto:` e o chat — não há agenda/calendário real. | Hero, CTA | Atrito na conversão principal. |
| 3 | **P1** | **Contraste insuficiente em textos pequenos.** `--ink-faint (#8a958e)` e `--gold (#a8852f)` em textos mono pequenos sobre papel tendem a falhar WCAG AA (4.5:1). | eyebrows, metas, labels | Validar e escurecer variantes para uso em texto pequeno. |
| 4 | **P1** | **Formulário de lead sem `<label>`.** Campos usam só `placeholder` — some ao digitar, prejudica leitores de tela e usabilidade. | `ChatModal.tsx` | Adicionar labels (visuais ou `sr-only`). |
| 5 | **P1** | **Vídeo de fundo pesado, sem `poster` nem pausa.** `video1.mp4` em autoplay/loop; `prefers-reduced-motion` **não** pausa o vídeo (só anima CSS). Custo em mobile/dados. | Hero | Adicionar `poster`, considerar imagem estática em mobile / reduced-motion. |
| 6 | **P2** | **Dois sistemas de estilo convivem.** Seções usam classes semânticas em `globals.css`; o módulo de chat usa utilitários Tailwind com valores arbitrários `[var(--…)]`. Dificulta manutenção. | `ai-chat/*` vs `sections/*` | Padronizar (ver §5). |
| 7 | **P2** | **Divergência doc × código no modal.** `PLAN.md` diz "modal centralizado", mas `ChatModal` é um **painel lateral** ancorado à direita. | PLAN vs ChatModal | Alinhar a intenção antes de mexer. |
| 8 | **P2** | **Regra CSS morta/confusa.** `.hero-meta:last-child{display:none}` esconde a 2ª meta do topo. | `globals.css` | Decidir: remover a meta ou mostrá-la. |
| 9 | **P2** | **Mídia atribuída "por adequação".** `imag*.png` foram mapeados aos slots por aproximação (ver PLAN), risco de incoerência semântica imagem↔texto. | Thesis/Areas/Agentic/About | Revisar curadoria de imagens. |
| 10 | **P2** | **Sem foco preso (focus trap) no modal.** O foco vai ao input, mas Tab pode sair do diálogo aberto. | `ChatModal.tsx` | A11y de diálogo modal. |
| 11 | **P2** | **Portfólio no mobile:** ao colapsar para 1 coluna, a seta `→` vai para o início e o row fica longo; falta hierarquia clara. | `.port-row` @820px | Repensar card mobile. |

---

## 5. Direção visual recomendada

**Manter a identidade — refinar a execução.** A linguagem "editorial forest & gold sobre papel" é forte, coerente e adequada ao público executivo. O redesign deve **preservar a marca** e atacar consistência, acessibilidade e mobile.

1. **Consolidar o design system em tokens.** Promover a paleta/escala atual a um conjunto único de tokens e **escolher um caminho de estilo** (recomendado: classes semânticas em `globals.css` como hoje nas seções; migrar o chat para o mesmo vocabulário, reduzindo utilitários arbitrários).
2. **Acessibilidade como requisito, não polimento.** Variantes de cor para texto pequeno que passem em AA; labels em formulários; pausa/poster de vídeo; focus trap no modal.
3. **Mobile de verdade.** Drawer de navegação funcional; revisão de densidade de Process, Portfolio e Bento em < 768px.
4. **Reduzir ruído, manter um floreio por seção.** O site já é contido; preservar isso. Um destaque editorial por seção (o número grande em Definitions, o alerta italic em Agentic, o glow no CTA) — sem multiplicar efeitos.
5. **Fechar o ciclo de conversão.** Tornar "Agendar diagnóstico" um fluxo real (calendário/checkout de reunião) coerente com a copy de vendas em `texto.md`.

Escala tipográfica e paleta atuais **são a base** — não recomeçar do zero.

---

## 6. Regras de componentes (para o redesign)

### 6.1 Botões
- Usar as classes existentes: **`.btn`** + **`.btn-gold`** (ação primária, fundo `--moss`) ou **`.btn-ghost`** (secundária, contorno). No nav, **`.nav-cta`**.
- Raio **12px**, padding `13px 24px`, peso 500, ícone/seta opcional à direita.
- Hover: `translateY(-2px)` + reforço de sombra/borda. Seta interna desliza 4px.
- **Hierarquia:** **uma** ação primária (gold) por bloco; demais em ghost. Não empilhar dois sólidos lado a lado.
- Acento de ação é **`--moss`** (verde), **não** gold. Gold é detalhe/itálico, não botão primário.
- Botões de chat usam o componente `AiChatButton` (variantes `gold`/`ghost`) — não recriar.

### 6.2 Cards
- Base: **`.cardA`** — `1px solid var(--line)`, raio `--r` (2px), fundo `--paper`/`--white`, padding ~30px, `display:flex; flex-direction:column`.
- Hover: borda mais forte + sombra suave (`0 18px 50px rgba(14,26,20,.07)`) + `translateY(-3px)`.
- Ícone em círculo (`.ic`, 42px) que **inverte** para forest no hover.
- Tags em pills mono (`ul li`, raio 100px). Tags vão no rodapé do card (`margin-top:auto`).
- Card de mídia (`.cardA.media`): imagem full-bleed + overlay gradiente + texto embaixo.
- **Sem** borda colorida à esquerda como adorno (anti-padrão); a única exceção intencional é o `.ag-warn` (alerta editorial, borda-left gold) — usar com parcimônia.

### 6.3 Formulários
- Inputs: `1px solid var(--line-strong)`, fundo `--white`, raio `--r`, padding `~8–12px`, texto 14px; **foco** muda borda para `--forest` (`focus:border-[var(--forest)]`).
- **Sempre incluir `<label>`** (visível ou `sr-only`); placeholder não substitui label.
- Validação: HTML5 (`required`, `type="email"`) + mensagem de erro em vermelho terroso (`#9a3a26` sobre `#fbeee9`).
- Estados de botão de envio: `idle → sending (spinner) → done (check) → error`. Reaproveitar o padrão do `submitLead`.
- Campos obrigatórios marcados com `*`; e-mail é corporativo.
- Enter envia (textarea de chat), Shift+Enter quebra linha.

### 6.4 Tabelas
- **Não existem tabelas de dados hoje.** Os análogos são listas em grid: **`.port-row`** (portfólio) e **`.phase`** (timeline de processo).
- Regras para quando houver tabelas no redesign:
  - Manter a estética de **linhas separadas por `1px var(--line-strong)`**, **sem zebra** (coerente com `.port-row`).
  - Cabeçalho em **mono uppercase**, `letter-spacing` largo, cor `--ink-faint`.
  - Números/valores em mono com `font-variant-numeric: tabular-nums`, alinhados à direita.
  - Linha com hover sutil (fundo `--white` ou `--paper-2`), como `.port-row:hover`.
  - Raio mínimo (`--r`); densidade confortável (padding ~16–30px conforme contexto).
  - **No mobile:** colapsar para cards empilhados (label + valor), nunca scroll horizontal de tabela larga.

### 6.5 Mobile (regras gerais)
- Breakpoints atuais em uso: **880px** (nav), **960/900/820/780px** (grids de seção), **640/620/600/540/480px** (ajustes finos). Padronizar e documentar a escala ao redesenhar.
- **Navegação mobile precisa ser um menu real** (drawer/overlay) acionado pelo burger — requisito P0.
- Container cai para 22px de padding lateral; seções de 120 → 80px.
- Grids multi-coluna colapsam para 1 coluna (Audience, Bento, Urgency, About, Thesis, Process, Footer) — já implementado; revisar densidade e ordem de leitura.
- Alvos de toque **≥ 44px** (botões de chat, links de nav, seta de portfólio).
- Hero: esconde `.hero-scroll` e suaviza overlays no mobile; em telas baixas (`max-height:780px`) esconde a meta do topo. Manter esse cuidado anti-sobreposição.
- Stats flutuantes do Agentic somem em < 480px — manter (evita poluição).
- Evitar autoplay de vídeo pesado em telas pequenas (ver Problema #5).

---

## 7. O que **NÃO** pode ser alterado

**Instruções diretas do solicitante:**
- ❌ Não alterar código nesta etapa (este documento é só diagnóstico).
- ❌ Não criar páginas novas.
- ❌ Não mudar rotas (mantém-se `/` + `/api/chat` + `/api/lead`).
- ❌ Não mudar regras de negócio.

**Regras de negócio / integrações (intocáveis no redesign visual):**
- Persona e prompt do agente (`src/lib/persona.ts`) e o fluxo do chat (`/api/chat`, modos `fast`/`deep`, streaming DeepSeek).
- Captura de lead (`/api/lead`, gravação `leads.jsonl`, `LEAD_WEBHOOK_URL`) e os campos do formulário (nome/e-mail/telefone/empresa + transcript).
- Variáveis de ambiente (`DEEPSEEK_*`, `LEAD_WEBHOOK_URL`) e o build de produção (`caio.angra.io`).

**Identidade de marca (preservar):**
- Marca **Alceu Passos · fCAIO · angra.io**, logotipo textual com `dot` + `mono-tag`.
- Paleta **forest / gold / paper** e o trio tipográfico **Fraunces / Space Grotesk / IBM Plex Mono**.
- Idioma **pt-BR** e a copy de vendas / posicionamento (CAIO, Fractional CAIO).

**Conteúdo de portfólio (links reais externos):**
- Nomes e URLs das 5 plataformas: `strategy.angra.io`, `saude.angra.io`, `dengo.angra.io`, `candidato.angra.io`, `bpo.angra.io`.

**Estrutura de navegação (âncoras):**
- IDs `#top`, `#o-que`, `#processo`, `#areas`, `#agentic`, `#sobre`, `#contato` — menu, footer e CTAs dependem deles. Alterar exige atualizar todos os pontos.

**Stack técnica:**
- Next.js 16 (App Router) + Tailwind v4 + framer-motion + lucide-react + next/font. Não trocar de framework/UI kit.

**Arquivo de referência:**
- `alceu-passos-caio.html` é a origem — **somente leitura**.

---

## 8. Ordem de prioridade para o redesign

> Sugestão de sequência (não executar agora — apenas roteiro).

1. **Fundação de tokens & consistência de estilo** — consolidar paleta/escala em tokens; unificar o vocabulário de estilo (migrar o chat para as classes semânticas). *Base de tudo.*
2. **Navegação mobile (P0)** — drawer funcional acionado pelo burger.
3. **Acessibilidade (P1)** — contraste de textos pequenos (AA), `<label>` nos formulários, `poster`/pausa de vídeo, focus trap no modal.
4. **Ciclo de conversão (P1)** — tornar "Agendar diagnóstico" um fluxo real; alinhar CTAs à copy de vendas.
5. **Densidade & layout responsivo das seções (P1/P2)** — Process, Portfolio e Bento em < 768px; curadoria de imagens.
6. **Polimento (P2)** — limpar regras CSS mortas, alinhar doc×código (modal), refino de microinterações mantendo um floreio por seção.

---

*Fim do DESIGN.md — diagnóstico sem alterações de código.*
