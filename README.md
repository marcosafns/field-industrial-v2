# Field Industrial — site institucional (v2)

Reconstrução completa da presença digital da Field Industrial: página única,
foco em performance e em fidelidade à identidade visual 2027 (rev. 01).

## Stack

| Camada    | Escolha                                    |
| --------- | ------------------------------------------ |
| Build     | Vite 8 + TypeScript                        |
| UI        | React 19                                   |
| Estilo    | Tailwind CSS v4 (tokens em `@theme`)       |
| Animação  | `motion` (Framer Motion)                   |
| Rolagem   | `lenis`                                    |

Sem biblioteca de componentes: toda a interface é própria, para que o site não
carregue a aparência genérica de um template.

## Rodando

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # gera dist/
npm run preview  # serve o build de produção
```

## Estrutura

```
src/
├─ data/content.ts        # todo o conteúdo editorial em um único lugar
├─ styles/index.css       # tokens de marca, utilitários e base
├─ lib/hooks.ts           # rolagem suave, viewport, contadores, seção ativa
├─ components/
│  ├─ brand/
│  │  ├─ geometry.ts      # medidas do símbolo, do FIELD e do lockup
│  │  ├─ glyphs.ts        # contornos de INDUSTRIAL e do slogan (gerados)
│  │  └─ FieldMark.tsx    # componentes: símbolo e logotipo completo
│  ├─ Preloader.tsx       # abertura: a marca é construída passo a passo
│  ├─ Header.tsx · Footer.tsx
│  └─ sections/           # um arquivo por capítulo da página
└─ App.tsx
public/media/             # fotografia e logotipos de clientes
```

### Onde editar o quê

- **Texto, números, contatos, lista de clientes** → `src/data/content.ts`.
  Nenhuma cópia está embutida nos componentes.
- **Cores, tipografia, medidas** → bloco `@theme` em `src/styles/index.css`.
- **Marca** → `src/components/brand/`. Símbolo e logotipo são vetor puro,
  medidos sobre a arte original: arestas verticais verticais, todas as outras
  na mesma inclinação (tg 0,65 ≈ 33°), gradientes e chanfros de luz das placas
  amostrados da arte. O FIELD é desenhado à mão (cantos de raio 20, "D" com a
  haste chanfrada); INDUSTRIAL e o slogan são contornos da Montserrat Medium,
  a família do original. Nada depende de fonte carregada, então o logotipo é
  idêntico no cabeçalho, no rodapé, no favicon e no último quadro da abertura.
  Se o slogan mudar, os contornos de `glyphs.ts` precisam ser regerados.

## Sistema de design

**Cores** — grafite `#05080C`, naval `#04101F`, aço `#46586B`, prata `#C9CED5`,
papel `#F4F5F7` e o laranja industrial `#EF5A18`, usado com parcimônia: réguas,
índices e uma palavra por título.

**Tipografia** — `Archivo` (eixo de largura variável) nos títulos, ecoando o
lettering expandido do logotipo; `IBM Plex Sans` no texto corrido;
`IBM Plex Mono` nos micro-rótulos técnicos.

**Divisórias** — cada capítulo abre com uma régua indexada (`01 — QUEM SOMOS`),
no espírito de um carimbo de prancha de engenharia, e a página alterna entre
fundo escuro e papel para marcar a virada de assunto.

**Cantos chanfrados** (`bevel-sm`, `bevel-tr`) citam o corte das placas do
símbolo — é o detalhe que amarra cartões, botões e imagens à marca.

## Publicação

Produção: **https://fieldindustrial.com.br**, na VPS do cliente, que serve
apenas arquivos estáticos (Apache). O site é 100% estático: o build gera
HTML, CSS, JS, imagens e o `.htaccess` — nada roda no servidor.

```bash
npm run build      # gera dist/
```

Envie **o conteúdo** de `dist/` (não a pasta em si) para a raiz pública do
domínio por FTP/SFTP:

- Inclua o `.htaccess`. É arquivo oculto e muitos clientes de FTP o escondem
  por padrão; sem ele o site perde HTTPS forçado, compressão e cache.
- Substitua a pasta `assets/` inteira. Cada build gera nomes novos (com hash)
  e os arquivos antigos ficariam órfãos no servidor.
- Os caminhos começam em `/`: o site espera ficar na raiz do domínio. Para
  publicar numa subpasta, ajuste `base` no `vite.config.ts`.
- `dist/` não vai para o git (está no `.gitignore`); o repositório guarda só
  o código-fonte.

Para conferir o build antes de enviar: `npm run preview`.

Prévia na Vercel: **https://field-industrial.vercel.app** (`npx vercel deploy
--prod`). O URL específico de cada deploy (`…-km-sites.vercel.app`) fica atrás
do login da Vercel; o link para compartilhar é sempre esse alias.

## Decisões que valem registro

- **Abertura que termina no logotipo** (`Preloader.tsx`): canteiro → traçado
  isométrico → as placas sobem em nível, paralelas às arestas → corte do rasgo
  do "F" → chanfro de luz e brilho → o símbolo recua para a posição exata do
  lockup enquanto o FIELD é desenhado traço a traço, seguido das réguas, do
  INDUSTRIAL e do slogan. O último quadro é o logotipo original. Toda a
  coreografia deriva de um único progresso 0→1, então mudar `DURATION` não
  dessincroniza nada. Clique pula a sequência.
- **Títulos vêm quebrados do conteúdo** (`headline: string[]`): a quebra de
  linha é decisão editorial, não acidente de largura. Trecho entre
  *asteriscos* recebe o acento laranja.
- **Animação sob máscara**: o gatilho de viewport fica sempre no elemento que
  recorta, nunca no conteúdo deslocado — um filho empurrado para fora do
  recorte tem área de interseção zero e o `IntersectionObserver` nunca
  dispararia.
- **Acentuação**: máscaras de revelação recebem folga vertical (`py`/`-my`)
  para não cortar o topo de maiúsculas acentuadas (Ã, Ç, É).
- **`prefers-reduced-motion`** é respeitado: paralaxe, contadores e a abertura
  degradam para estados finais imediatos.
- **Imagens** foram recomprimidas e curadas; o conjunto inteiro pesa ~2,3 MB.
  O herói é pré-carregado com `fetchpriority="high"`.

## Conteúdo

Textos originados do site atual (fieldindustrial.com.br) e da Apresentação
Institucional Field Industrial 2027 rev. 01.
