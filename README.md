# Studio Portilho

**Português** · [English](README.en.md)

One-page estática, mobile first, para um salão de beleza em Lourdes, Belo Horizonte. Foi construída com Astro 7, TypeScript strict e Tailwind CSS 4, com agendamento via WhatsApp e deploy no Netlify.

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Playwright](https://img.shields.io/badge/tests-Playwright_+_axe--core-2EAD33?logo=playwright&logoColor=white)
![Node](https://img.shields.io/badge/node-%E2%89%A522.23-339933?logo=nodedotjs&logoColor=white)

**Demo:** https://studioportilho.netlify.app/

<p align="center">
  <img src="docs/desktop.jpg" alt="Captura da página no desktop" width="760" />
</p>
<p align="center">
  <img src="docs/mobile.jpg" alt="Captura da página no celular (topo)" width="260" />
  &nbsp;
  <img src="docs/mobile-servicos.jpg" alt="Captura da página no celular (serviços)" width="260" />
</p>

## Sumário

- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Como executar](#como-executar)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Decisões de implementação](#decisões-de-implementação)
- [Pipeline de imagens](#pipeline-de-imagens)
- [SEO e metadados](#seo-e-metadados)
- [Acessibilidade e performance](#acessibilidade-e-performance)
- [Testes](#testes)
- [Deploy](#deploy)

## Funcionalidades

- Serviços de cabelo, sobrancelhas, mãos e pés e cosméticos, cada um com sua mensagem de agendamento no WhatsApp
- Galeria com filtro por categoria, botão "ver todos" e lightbox
- Carrossel com fotos do espaço
- Prateleira de esmaltes: tocar em um vidrinho pinta o site inteiro, sempre com contraste AA
- Depoimentos, endereço, horários e contato
- Menu próprio para celular

## Tecnologias

| Camada | Escolha |
|---|---|
| Framework | [Astro 7](https://astro.build/), `output: 'static'`, sem framework de UI no cliente |
| Linguagem | TypeScript (`strict`), validado com `astro check` |
| Estilos | Tailwind CSS 4 via `@tailwindcss/vite`, tokens semânticos em CSS custom properties |
| Tipografia | Cormorant Garamond e DM Sans via `@fontsource-variable`, servidas pelo próprio site |
| Interação | [Motion](https://motion.dev/) e scripts TypeScript mínimos (menu, galeria, carrossel) |
| Ícones | `@lucide/astro`, SVG inline renderizado no build |
| Imagens | `astro:assets` (`<Picture>`, AVIF/WebP responsivo) e scripts próprios com `sharp` |
| SEO | `@astrojs/sitemap`, `robots.txt` gerado, JSON-LD `@graph` |
| Testes | Playwright (e2e) e `@axe-core/playwright` (WCAG A/AA) |
| Hospedagem | Netlify, com headers de segurança e de cache em `netlify.toml` |

## Como executar

```bash
git clone https://github.com/maria-brito15/studio-portilho.git
cd studio-portilho
nvm use            # Node 24 (.nvmrc); mínimo 22.23.4
npm install
npm run dev        # http://localhost:4321
npm run check      # astro check (tipos + diagnósticos)
npm run build      # gera dist/
npm run preview    # serve dist/
npm run test:e2e   # build + Playwright + axe
```

Na primeira execução dos testes: `npx playwright install chromium`.

## Estrutura do projeto

```
src/
├── config/business.ts       # fonte única: contato, endereço, horários, mensagens do WhatsApp
├── data/                    # conteúdo tipado, separado da apresentação
│   ├── services.ts          #   serviços por categoria, cada um com sua mensagem de agendamento
│   ├── gallery.ts           #   portfólio filtrável
│   ├── studio.ts            #   fotos do carrossel "Por dentro do Studio"
│   ├── images.ts            #   slots de imagem → arquivo + alt
│   ├── team.ts, testimonials.ts
├── types/business.ts        # contratos (Business, Service, GalleryItem, …)
├── utils/
│   ├── whatsapp.ts          # destino dos CTAs: WhatsApp → Instagram, nunca um link fictício
│   └── images.ts            # findImage(): import.meta.glob sobre src/assets/images
├── components/
│   ├── graphics/            # Visual (foto ou fallback) + Graphic (composições da marca)
│   ├── layout/              # Header, Footer, MobileBar
│   └── sections/            # Hero, Services, Gallery, Testimonials, About, StudioCarousel, …
├── layouts/BaseLayout.astro # <head>, Open Graph, JSON-LD
├── scripts/                 # navigation.ts, gallery.ts, carousel.ts
└── styles/                  # tokens.css, global.css
tools/
├── enhance-photos.mjs       # padronização e upscale das fotos de origem
└── generate-brand-assets.mjs# OG image e ícones renderizados com as fontes do projeto
tests/                       # site.spec.ts, seo.spec.ts, serve.mjs (servidor estático do dist/)
```

As seções leem só de `config/` e `data/`. Mudar telefone, horário ou um serviço é uma edição num único arquivo, que se reflete na UI, no JSON-LD e nas mensagens do WhatsApp.

## Decisões de implementação

- **Zero JS de framework no cliente.** O HTML sai pronto do build. O JavaScript enviado cobre menu mobile, filtro e lightbox da galeria e carrossel, e respeita `prefers-reduced-motion`. Nenhum conteúdo depende de script para aparecer.
- **Cores do próprio salão.** O preto, o marfim e o dourado vêm da marca. O verde de apoio foi medido nas paredes do Studio, a partir das fotos, e é o valor inicial de `--tint`, de onde saem os fundos e botões.
- **CTAs contextuais.** Cada serviço gera um link `wa.me` com uma mensagem própria. Os rótulos dos botões são específicos ao contexto, e um teste garante que nenhum CTA aponte para um destino inválido.
- **Fallback sem dado inventado.** Sem WhatsApp configurado, os CTAs levam ao Instagram oficial. Seções sem conteúdo confirmado mostram marcadores `[ADICIONAR …]` em vez de números ou textos fictícios.
- **Imagem opcional por slot.** `<Visual>` procura o arquivo via `import.meta.glob`. Se ele existir, renderiza `<Picture>`. Se não, renderiza a composição gráfica da marca (`<Graphic>`), sem quebrar o layout.
- **Galeria acessível.** Filtros são `<button aria-pressed>`. O lightbox usa `<dialog>` nativo, com navegação por setas, fechamento com ESC e devolução do foco ao elemento que o abriu.
- **Carrossel com rolagem nativa.** `scroll-snap` com botões e teclado, sem biblioteca. O passo é calculado a partir da largura real do item.

## Pipeline de imagens

`tools/enhance-photos.mjs` processa `originals/` (fontes intocadas) e grava em `src/assets/images/`, de forma idempotente:

1. normalização de orientação (EXIF) com `rotate()`
2. ganhos por canal calculados das estatísticas da imagem (exposição rumo a uma luminância-alvo e balanço de cor) aplicados com `linear`
3. saturação +7%, upscale com `lanczos3` e `sharpen` moderado
4. JPEG mozjpeg q90 com 4:4:4. As variantes responsivas AVIF/WebP são geradas depois pelo `astro:assets`

`tools/generate-brand-assets.mjs` renderiza o banner Open Graph e os ícones (favicon, apple-touch, PWA) com Playwright/Chromium e as fontes do projeto.

## SEO e metadados

- `<title>`, `description`, canonical e `robots`
- Open Graph e Twitter Card completos, com dimensões e `alt` da imagem
- JSON-LD `@graph` com `WebSite`, `WebPage` e `BeautySalon`/`LocalBusiness`: `PostalAddress`, `OpeningHoursSpecification`, `areaServed` e `hasOfferCatalog` com `Offer`/`Service` derivados de `data/services.ts`
- `sitemap-index.xml` via `@astrojs/sitemap`, `robots.txt` gerado e `manifest.webmanifest`

O domínio vem de `SITE_URL` ou da variável `URL` do Netlify. Sem domínio, canonical e sitemap são omitidos em vez de apontar para um endereço inventado.

## Acessibilidade e performance

- HTML semântico, um único `h1`, `aria-labelledby` por seção e link "Ir para o conteúdo"
- Contraste AA verificado com axe, `alt` em todas as imagens e alvos de toque de pelo menos 44 px
- Fontes self-hosted, CSS crítico inline (`inlineStylesheets: 'auto'`) e HTML comprimido
- `/_astro/*` servido com `Cache-Control: immutable`, mais headers `nosniff`, `X-Frame-Options`, `Referrer-Policy` e `Permissions-Policy`

## Testes

`npm run test:e2e` gera o build e roda os testes contra o `dist/`, servido por `tests/serve.mjs`:

| Suite | Cobertura |
|---|---|
| `site.spec.ts` | sem erros de console e sem overflow; axe WCAG A/AA; sem rótulos técnicos de foto expostos; convite e botão visíveis sem rolar no celular; filtro e expansão da galeria; lightbox (abrir, navegar, ESC); menu mobile; rótulos e destinos dos CTAs; depoimentos e cosméticos; carrossel com botões |
| `seo.spec.ts` | meta tags, OG e Twitter; OG image, ícones, manifest, robots e sitemap acessíveis; JSON-LD válido e coerente; hierarquia de headings e `alt` |

## Deploy

Netlify, com build `npm run build` e pasta `dist/` (veja `netlify.toml`). O site é 100% estático, sem funções nem fallback SPA.

---

Desenvolvido por [Duda P. Brito](https://dudabrito.netlify.app/)

Quer apoiar quem desenvolveu este site? [Me paga um café no Ko-fi](https://ko-fi.com/dudapbrt) ☕ A doação vai para quem fez o site, não para o salão.
