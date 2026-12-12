# Studio Portilho Hair Beauty — Website

Site institucional de página única (Lourdes, Belo Horizonte), direção *Contemporary Beauty Editorial*.
Conteúdo ausente usa **placeholders identificados** — veja [`PENDENCIAS_CONTEUDO.md`](./PENDENCIAS_CONTEUDO.md).

## Tecnologias
- **Astro 7** (site estático, JS apenas nos módulos que precisam) + TypeScript strict
- **Tailwind CSS 4** (tokens em `src/styles/tokens.css`) + CSS próprio para detalhes editoriais
- **Motion** (animações de entrada/scroll/filtro) — CSS puro nos efeitos simples
- **@lucide/astro** (ícones), fontes Cormorant Garamond + DM Sans hospedadas localmente (WOFF2 variável)
- Imagens via `astro:assets` (AVIF/WebP responsivo, lazy loading)
- Playwright + axe-core para testes e acessibilidade

Por que Astro: conteúdo editorial e estático; nenhum framework client-side é necessário. O adaptador Netlify não foi incluído porque não há SSR.

## Requisitos
Node.js **>= 22.23.4** (recomendado 24, ver `.nvmrc`).

## Comandos
```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # gera dist/
npm run preview    # serve dist/
npm run check      # astro check (TypeScript)
npx playwright install chromium && npm run test:e2e
```

## Dados comerciais
Tudo em **`src/config/business.ts`**: `whatsappNumber` (só dígitos, ex. `5531912345678`), `instagramUrl`, `openingHours`.
Enquanto vazios, botões de WhatsApp levam à seção de contato e os campos exibem `[PREENCHER …]` — nunca links falsos.
Mensagens de WhatsApp: `messages` no mesmo arquivo e `src/data/services.ts`.

## Fotografias
Coloque os arquivos (JPG/PNG/WebP, lado maior ≥ 1600px) em `src/assets/images/`; o build gera AVIF/WebP.
- Slots do site (`hero.jpg`, `ambiente.jpg`, `equipe.jpg`, `experiencia.jpg`, `cosmeticos.jpg`): nomes em `src/data/images.ts`.
- Serviços: nomes em `src/data/services.ts` (`image.file`).
- Portfólio: edite `src/data/gallery.ts`, preenchendo `file` (ex. `feminino-01.jpg`) — adicione, remova ou reordene itens à vontade. A categoria "Coloração e transformações" aparece sozinha quando houver itens.
Sem arquivo, o slot mostra um placeholder rotulado (ex. `[FOTO DE CORTE MASCULINO]`).

## Serviços, depoimentos, equipe
`src/data/services.ts`, `testimonials.ts` (vazio = estado "a preencher"; só depoimentos reais e autorizados) e `team.ts`.

## Deploy no Netlify
1. Suba o repositório e conecte no Netlify. `netlify.toml` já define build `npm run build`, publish `dist`, Node 24, headers de segurança e cache de `/_astro/*`.
2. O Netlify fornece a variável `URL` no build, usada para canonical, sitemap (`/sitemap-index.xml`) e `robots.txt`. Em build local, defina `SITE_URL=https://seu-dominio`.
3. Não há fallback SPA (página única estática).

## SEO
Title/description, Open Graph, Twitter, JSON-LD `BeautySalon` (somente dados confirmados), favicon, robots e sitemap. Falta uma imagem OG real (ver pendências).
