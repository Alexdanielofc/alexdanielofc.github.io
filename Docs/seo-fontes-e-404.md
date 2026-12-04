# Fontes Locais, Cartão Social (OG Image), 404 e SEO

## 1. Auto-hospedagem de Fontes (`fonts/` + `src/input.css`)
- A fonte variável `IBM Plex Sans` (`font-weight: 400 700`) está hospedada localmente em `fonts/`:
  - `ibm-plex-sans-latin-400-700.woff2`
  - `ibm-plex-sans-latin-ext-400-700.woff2`
- Declarada via `@font-face` em `src/input.css` com `font-display: swap` e pré-carregamento (`<link rel="preload" as="font">`), eliminando requisições externas ao Google Fonts.

## 2. Cartão Social Open Graph (`images/og-image.png`)
- Dimensão oficial `1200×630 px`, com fundo escuro da identidade do portfólio, retrato de Alex Nunes, stack principal (`PHP • Laravel • MySQL`) e domínio `alexdanielofc.github.io`.
- Meta tags `og:image:width`, `og:image:height` e `og:image:alt` configuradas em `index.html` e `en/index.html`.

## 3. Página `404.html`, `robots.txt` e `sitemap.xml`
- `404.html`: usa caminhos absolutos da raiz (`/dist/output.css`, `/fonts/...`, `/images/icone.png`) para funcionar em qualquer subcaminho inexistente no GitHub Pages, com suporte automático ao Dark Mode e atalhos para `/` e `/en/`.
- `robots.txt` e `sitemap.xml`: declaram as URLs canônicas `/` e `/en/` com mapeamento `xhtml:link rel="alternate" hreflang`.
