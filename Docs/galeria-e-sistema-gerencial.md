# Galeria de prévias, Vitrine de Projetos e "Mostrar todos"

## Como adicionar um novo projeto com galeria
1. Coloque as imagens (em `.webp`, largura recomendada `1600px–1700px`) em `images/<projeto>/`.
2. Em `script.js`, adicione uma entrada em `projects` com `title`, e para cada imagem `src`, `alt` e `caption`, todos em `{ pt, en }`.
3. No `index.html` e no `en/index.html`, crie o card com um botão `class="preview-trigger"` e `data-project="<chave-do-projeto>"`.
4. Os **4 principais projetos concluídos** (`Sistema Gerencial`, `Habit Tracker`, `Portfólio Pessoal` e `Monte Olimpo — Comunidade Discord`) ficam visíveis em **blocos largos (`sm:col-span-2`)** com miniatura clicável na grade principal; projetos adicionais ficam em blocos menores dentro de `<div id="extra-projects" hidden>` e são revelados pelo botão `#toggle-projects` (`aria-expanded` + `aria-controls="extra-projects"`).
5. Rode `npm run build` (o GitHub Pages não compila o Tailwind; `dist/output.css` precisa ir versionado) e, se alterar a estrutura do DOM/CSS, incremente o sufixo de cache (`?v=...`) nas tags `<link>` e `<script>`.

## Funcionamento da galeria
- `<dialog id="project-preview">` nativo (`showModal`): fecha com Esc, foco volta ao botão de origem.
- Uma imagem por vez em moldura responsiva (`object-contain`), navegação circular; botões (`44x44px`), setas ← → e swipe horizontal (`|dx| >= 50px` e `|dx| > |dy|`, com `touch-pan-y` e `draggable="false"`).
- Clicar na imagem abre o arquivo em tamanho original em nova aba (com texto `.sr-only` acessível).
- Região `#preview-status` (`aria-live="polite"`) anuncia posição + legenda juntas para leitores de tela.
- `html { scrollbar-gutter: stable; }` e `body:has(dialog[open]) { overflow: hidden; }` travam a rolagem do fundo sem deslocamento lateral de layout.
- Textos de interface ficam no HTML de cada idioma; o JS usa `document.documentElement.lang` para escolher `pt` ou `en`.
- Pasta base das imagens: `data-image-base` no `<body>` (`./images/` no PT e `../images/` no EN).

## Privacidade dos prints
- **Sistema Gerencial:** dados fictícios do `DemoSeeder`; caminho real de backup substituído por `C:\SiteGerencial\Demonstracao\backups`.
- **Habit Tracker:** 3 capturas (`hoje.webp`, `calendario.webp`, `historico-anual.webp`) geradas com os dados fictícios da Conta Demo (`DemoSeeder`).
- **Monte Olimpo (Discord):** miniatura principal no domínio roxo de Hades (`hades-panteao.webp`), ID do servidor substituído por `000000000000000000`, convites mascarados e membros online/widget populados exclusivamente com nomes mitológicos fictícios e o brasão do servidor (zero contas, fotos ou IDs reais de terceiros).
