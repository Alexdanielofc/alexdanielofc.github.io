# Dark Mode (Tailwind v4) e Menu Mobile Responsivo

## Como funciona o Dark Mode
1. **Variante por classe no Tailwind v4 (`src/input.css`):**
   - `@custom-variant dark (&:where(.dark, .dark *));` ativa qualquer utilitário `dark:*` quando `<html class="dark">` está presente, mantendo especificidade zero.
   - `html.dark { color-scheme: dark; }` adapta controles nativos e barra de rolagem do navegador.
   - O fundo pontilhado claro e escuro (`#0f172a` com pontos `rgba(56, 189, 248, 0.22)`) fica centralizado em `src/input.css`.
2. **Prevenção de FOUC (`<head>` de `index.html` e `en/index.html`):**
   - Um script inline síncrono lê `localStorage.getItem("theme")` (ou `prefers-color-scheme: dark` na primeira visita) e aplica `document.documentElement.classList.add("dark")` antes da primeira pintura da página.
3. **Alternância e acessibilidade (`script.js`):**
   - O botão `#theme-toggle` alterna `.dark` no `<html>`, persiste `"dark"` ou `"light"` em `localStorage` (compartilhado entre `/` e `/en/`) e sincroniza `aria-pressed`.
   - Os ícones de Lua (`block dark:hidden`) e Sol (`hidden dark:block`) alternam via CSS puro.

## Design da Navbar e Menu Mobile
- A barra superior utiliza fundo escuro translúcido nos dois temas (`bg-slate-900/88 dark:bg-slate-950/88 backdrop-blur-md`), assinatura `<AlexNunes />`, divisor vertical e uma cápsula integrada unindo o alternador de tema (`#theme-toggle`) e o seletor de idioma (`EN` / `PT`).
- Em telas `< 768px` (`md:hidden`), os links de navegação ficam recolhidos em `<div id="mobile-menu" hidden>` e são controlados pelo botão `#menu-toggle` (`aria-expanded` + `aria-controls="mobile-menu"`).
- Ao clicar em qualquer link interno do menu mobile, o painel fecha automaticamente (`mobileMenu.hidden = true` e `aria-expanded="false"`).

## Cabeçalhos de Seção e Grade de Stack
- Os títulos principais (`<h2>`) de uma única palavra (`SOBRE`, `STACK`, `PROJETOS` e `TRAJETÓRIA` / `ABOUT`, `STACK`, `PROJECTS` e `JOURNEY`) dividem a palavra em duas cores seguindo a identidade de `AlexNunes` (`text-slate-900 dark:text-white` na primeira metade + `text-blue-600 dark:text-blue-400` na segunda metade), usando `.sr-only` + `aria-hidden="true"` para preservar leitura contínua em leitores de tela.
- A seção `Stack` organiza os 4 grupos (`Back-end`, `Front-end`, `Ferramentas` e `Em evolução`) com ícones vetoriais inline, subtítulo descritivo e chips interativos.
