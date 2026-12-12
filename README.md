# Studio Portilho Hair Beauty

Site institucional do Studio Portilho (Lourdes, Belo Horizonte): cabelo, sobrancelhas, mãos e pés e cosméticos. Página única, estática, com agendamento via WhatsApp.

**Stack:** Astro 7 · TypeScript · Tailwind CSS 4 · Motion · Lucide · Playwright + axe-core
**Identidade:** preto · marfim · dourado champagne, Cormorant Garamond (títulos) + DM Sans (interface), ambas locais. Paleta e tokens semânticos em `src/styles/tokens.css`.

## Começando

Requer Node.js ≥ 22.23.4 (ver `.nvmrc`).

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # gera dist/
npm run check     # TypeScript
npm run test:e2e  # Playwright + acessibilidade
```

## Configuração

| O quê | Onde |
|---|---|
| WhatsApp, Instagram, horários, endereço | `src/config/business.ts` |
| Fotos (originais → tratadas) | coloque o arquivo em `originals/` e rode `node tools/enhance-photos.mjs`; o site usa `src/assets/images/` |
| Mensagens de cada CTA do WhatsApp | `messages` em `src/config/business.ts` (e `src/data/services.ts`) |
| Serviços e mensagens de WhatsApp | `src/data/services.ts` |
| Portfólio | `src/data/gallery.ts` |
| Depoimentos e equipe | `src/data/testimonials.ts`, `src/data/team.ts` |
| Fotos | `src/assets/images/` (nomes em `src/data/images.ts`) |

Sem fotos, o site usa composições gráficas da marca (`src/components/graphics/Graphic.astro`); ao adicionar o arquivo, a foto o substitui sozinha. Seções sem dados (cosméticos, depoimentos, contatos) exibem campos `[ADICIONAR …]`, e sem WhatsApp os CTAs levam ao Instagram oficial — nunca a um número ou link falso. A lista do que falta está em [`PENDENCIAS_CONTEUDO.md`](./PENDENCIAS_CONTEUDO.md).

## Deploy

Netlify: build `npm run build`, publish `dist` (já em `netlify.toml`). O domínio vem da variável `URL` do Netlify, usada em canonical, sitemap e `robots.txt`; localmente, defina `SITE_URL`.
