# Pendências de conteúdo

Tudo abaixo hoje aparece como composição gráfica da marca ou campo `[ADICIONAR …]`. Nada foi inventado.

## 1. Fotografias (`src/assets/images/`)

> Já aplicadas (31 fotos enviadas): hero, ambiente, equipe, cosméticos (seção), cabelo, sobrancelhas, mãos e pés e 17 itens do portfólio em `gallery/`, organizados por `feminino-`, `masculino-`, `infantil-` e `coloracao-`. As 7 restantes estão no carrossel "Por dentro do Studio" (`studio/`, lista em `src/data/studio.ts`). Pendências: fotos de qualidade maior (as atuais têm ~500–900px) e confirmação de autorização de uso das imagens de clientes, incluindo crianças.
| Item | Uso no site | Arquivo / onde atualizar | Formato recomendado |
|---|---|---|---|
| Cliente sorrindo | Hero (slot `hero` em `src/data/images.ts`) | `studio/feminino-sorrindo.jpg` | Quase quadrada, ≥ 1600px. Confirmar a autorização da cliente: a foto agora abre o site |
| Vista da entrada | Carrossel | `hero.jpg` | Vertical 4:5, ≥ 1200px |
| Foto do ambiente | Sobre (arco) | `ambiente.jpg` | Vertical ~4:5, ≥ 1400px de largura |
| Foto da equipe | Sobre (círculo) | `equipe.jpg` | Quadrada 1:1, ≥ 1200px |
| Trabalho de cabelo | Card Cabelo | `cabelo.jpg` (`services.ts`) | 1:1, ≥ 1600px |
| Sobrancelhas | Card Sobrancelhas | `sobrancelhas.jpg` | 1:1, ≥ 800px |
| Manicure/pedicure | Card Mãos e pés | `maos-pes.jpg` | 1:1, ≥ 800px |
| Cosméticos | Seção Cosméticos | `cosmeticos.jpg` | 5:6, ≥ 1200px |
| Portfólio | Galeria | `src/data/gallery.ts` → `file` (pasta `src/assets/images/gallery/`) | Verticais 2:3 / 4:5, quadradas e 4:3, ≥ 1200px; só trabalhos autorizados. Com ao menos 1 foto, só itens com foto aparecem |
| Imagem OG (compartilhamento) | Redes sociais | `public/og-image.png` (gerada por `tools/generate-brand-assets.mjs`) | 1200×630. Feita sem foto; pode trocar por uma foto real do Studio |
| Logotipo oficial (branco sobre preto, com a assinatura em degradê) | Header/footer (hoje wordmark tipográfico provisório em Cormorant) | `Header.astro`, `Footer.astro` | SVG |

## 2. Informações comerciais
- Domínio definitivo (canonical/sitemap) → variável `SITE_URL` / Netlify.
- Confirmar se **coloração e transformações** são oferecidas e ter fotos adequadas → itens `coloracao` em `gallery.ts`.

## 3. Contatos e redes sociais (`src/config/business.ts`)
- WhatsApp: configurado (+55 31 7117-3280) em `whatsappNumber`; ativa todos os CTAs e o JSON-LD `telephone`.
- Instagram: configurado (`https://www.instagram.com/studioportilho/`).

## 4. Serviços e preços (`src/data/services.ts`)
- `[ADICIONAR DESCRIÇÃO DO SERVIÇO]` detalhada, se desejado, e procedimentos específicos confirmados.
- `[ADICIONAR PREÇO, SE DISPONÍVEL]` — hoje não exibido.

## 5. Profissionais (`src/data/team.ts`)
- `[ADICIONAR NOME DO PROFISSIONAL]`, função e foto. Lista vazia = bloco oculto.

## 6. Depoimentos e avaliações (`src/data/testimonials.ts`)
- 4 avaliações públicas do Google aplicadas (Henrique Baião, Thiago Oliveira, Luciana Lanza, Henriqueta Sanches). Confirmar com cada pessoa se aceita o uso do nome no site. Sem notas/estrelas e sem `aggregateRating` no SEO, pois a nota média não foi informada.

## 7. Cosméticos
- `[ADICIONAR MARCAS DE COSMÉTICOS]` — linha pendente na seção Cosméticos (`Cosmetics.astro`) e fotos reais dos produtos.

## 8. Horários e localização
- Horário configurado: terça a sábado, 9h às 18h (`openingHours`, alimenta a seção de contato e o JSON-LD). Confirmar se há pausa de almoço ou horário diferente em feriados.
- Endereço e mapa já configurados (mapa incorporado sem API; link do Google Maps gerado do endereço). Coordenadas não informadas.
