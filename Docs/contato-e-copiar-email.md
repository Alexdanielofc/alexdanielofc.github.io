# Seção de Contato com Ícones SVG e Botão "Copiar E-mail"

## Recursos adicionados
1. **Ícones SVG inline leves (`index.html` e `en/index.html`):**
   - Ícones vetoriais `18×18` (`stroke="currentColor"`, `aria-hidden="true"`) em todos os botões de contato (`E-mail`, `Copiar e-mail`, `LinkedIn`, `GitHub` e `WhatsApp`), sem depender de bibliotecas externas.
   - Exibição explícita do endereço `alexdanielnf@gmail.com` no rodapé e suporte a quebra responsiva com `sm:flex-wrap`.
2. **Cópia de e-mail em 1 clique (`#copy-email` em `script.js`):**
   - Usa `navigator.clipboard.writeText(email)` com fallback seguro via `<textarea readonly>` caso o arquivo seja aberto localmente sem contexto HTTPS (`file://`).
   - Alterna o estado visual por 2 segundos (`border-green-400`, `text-green-300`, `bg-green-950/40` e ícone `✓`), reiniciando o temporizador com `clearTimeout` em cliques repetidos.
   - Mantém os rótulos traduzidos nos atributos `data-default-label`, `data-copied-label` e `data-copied-announce` de cada idioma e anuncia a confirmação em `#copy-email-status` (`aria-live="polite"`).
