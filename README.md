# Field Industrial — site institucional (v2)

Site da Field Industrial: 12 páginas pré-renderizadas (home, 5 serviços,
lista de cases, 4 páginas de case e responsável técnico), foco em performance,
SEO local e fidelidade à identidade visual 2027.

Conteúdo conforme o documento "Site Field Industrial – alterações para o
programador" (18/12/2026), baseado na Apresentação Institucional 2027 e no
Portfólio 2027. Fabricação e montagem aparecem sempre "com parceiros sob
gestão e garantia da Field".

## Stack

| Camada    | Escolha                                            |
| --------- | -------------------------------------------------- |
| Build     | Vite 8 + TypeScript, pré-renderização própria      |
| UI        | React 19 (renderizado no build, hidratado no navegador) |
| Estilo    | Tailwind CSS v4 (tokens em `@theme`)               |
| Animação  | `motion` (Framer Motion)                           |
| Rolagem   | `lenis`                                            |

## Rodando

```bash
npm install
npm run dev      # servidor de desenvolvimento (renderiza no navegador)
npm run build    # gera dist/ com um HTML por página + sitemap.xml
npm run preview  # serve o build de produção
```

Variáveis opcionais no build:

```bash
GA_MEASUREMENT_ID=G-XXXXXXXXXX   # instala o Google Analytics 4 em todas as páginas
GSC_VERIFICATION=xxxxxxxx        # meta tag de verificação do Search Console
```

## Estrutura

```
src/
├─ data/
│  ├─ content.ts      # empresa, menu, textos da home, imagens reais (media)
│  ├─ servicos.ts     # as 5 páginas de serviço
│  ├─ cases.ts        # os cases (desafio, solução, números, entregas)
│  ├─ responsavel.ts  # página do responsável técnico
│  └─ seo.ts          # rotas, title/description, og, dados estruturados
├─ components/
│  ├─ sections/       # seções da home
│  ├─ pages/          # modelos de página de serviço, case, /cases e responsável
│  ├─ Header.tsx · Footer.tsx · WhatsAppFab.tsx
│  └─ ui/primitives.tsx
├─ lib/               # rolagem, contadores, entrada dos blocos, rotas, Analytics
├─ entry-client.tsx   # navegador
└─ entry-server.tsx   # build (pré-renderização)
scripts/prerender.mjs # grava dist/<rota>.html e o sitemap
public/media/         # fotos reais, logos de clientes, imagem de compartilhamento
```

### Onde editar o quê

- **Textos, números, contatos** → `src/data/*.ts`. Nenhum texto fica nos componentes.
- **Título e descrição de cada página** → `src/data/seo.ts`.
- **Nova página de serviço ou de case** → acrescentar em `servicos.ts` ou
  `cases.ts` e a rota em `seo.ts`; o modelo de página é o mesmo.
- **Cores, tipografia, medidas** → bloco `@theme` em `src/styles/index.css`.

### Imagens

Só fotos reais da Field (portfólio 2027 e pasta 05 Marketing). Enquanto uma
foto não chega, o lugar dela mostra o grafismo da marca — nunca foto de banco
ou gerada por IA.

Para publicar uma foto: salve em `public/media/` em WebP (máx. 200 KB) e
preencha o campo correspondente:

| Onde                        | Campo                                    |
| --------------------------- | ---------------------------------------- |
| Hero                        | `media.hero` (content.ts)                |
| Quem somos                  | `media.about`                            |
| De ponta a ponta (3 cards)  | `media.flowProjeto`, `flowFabricacao`, `flowPartida` |
| Responsável técnico         | `media.fernando` (hoje: retrato antigo)  |
| Páginas de serviço          | `images` de cada serviço (servicos.ts)   |
| Páginas de case             | `images` de cada case (cases.ts)         |
| Compartilhamento (og:image) | `OG_IMAGE` (seo.ts), 1200 × 630 px       |

Regras: fotos de trabalho anterior à Field só na página do responsável
técnico, com a nota "Experiência do responsável técnico, anterior à Field
Industrial"; desenhos de cliente nunca — no lugar, ilustrações de escopo com a
nota "Ilustrações de escopo. Os desenhos de clientes são confidenciais."

## Decisões que valem registro

- **Pré-renderização**: cada endereço sai com HTML completo (título,
  descrição, H1, conteúdo e números finais). O Google não depende de
  JavaScript para ler a página.
- **Entrada dos blocos só por opacidade, 0,3 s** (`lib/reveal.ts`): o
  conteúdo já vem visível no HTML; só o que está abaixo da dobra é escondido
  depois que a página abre e reaparece ao entrar na tela.
- **Contadores** partem do número final no HTML e só animam se estiverem
  abaixo da dobra.
- **Endereços sem `.html` e sem barra final**: `vercel.json` (`cleanUrls`) e
  `public/.htaccess` (Apache) fazem `/cases` → `cases.html`.
- **Títulos vêm quebrados do conteúdo** (`headline: string[]`); trecho entre
  *asteriscos* recebe o acento laranja.
- **`prefers-reduced-motion`** é respeitado.

## Publicação

fieldindustrial.com.br passa pela Cloudflare (DNS) e é servido pela
hospedagem HostLP (Apache). Não há deploy automático: a publicação é o envio
dos arquivos.

1. `npm run build` — com `GA_MEASUREMENT_ID` definido, para o Analytics entrar.
2. Enviar **todo** o conteúdo de `dist/` para a pasta pública do site na
   HostLP, substituindo o que existe. Inclui o `.htaccess`, que é um arquivo
   oculto: sem ele `/cases` e as outras páginas dão 404.
3. Remover da hospedagem o que não existe mais em `dist/` (fotos antigas em
   `media/`, a pasta `assets/` anterior).
4. Na Cloudflare, *Purge everything* para ninguém ficar com a versão antiga.

A cópia em https://field-industrial.vercel.app serve para conferir a versão
antes de subir na HostLP; `npx vercel deploy --prod` a atualiza.
