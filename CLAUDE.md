# LAGET

Site e materiais da LAGET (Liga Acadêmica Geral das Engenharias e Tecnologia), liga acadêmica da faculdade Uniruy Wyden, em Salvador.

## Pastas

- `website/` — o site (React 19 + TypeScript + Vite + CSS Modules). Todo o código fica aqui.
- `References/` — materiais de referência: `Mockup do site da LAGET.pdf` (mockup que o site segue) e `laget-guia-de-uso.pdf` (guia de uso da marca).

## Comandos (dentro de `website/`)

```bash
npm run dev      # desenvolvimento em http://localhost:5173
npm run build    # tsc -b + vite build → dist/
npm run preview  # serve dist/ em http://localhost:4173
```

Não há testes nem linter. Depois de mudar código, rode `npm run build` para checar tipos.

## Convenções

- **Idioma:** pastas, arquivos, componentes e variáveis em inglês; todo texto visível ao usuário em português do Brasil. Âncoras de seção em português (`#nucleos`, `#projetos`, `#parceiros`, `#conferencia`, `#participar`, `#sobre`).
- **Conteúdo:** textos, núcleos, projetos, parceiros e contatos ficam só em `website/src/data/content.ts`. Não escreva texto fixo dentro dos componentes.
- **Componentes:** uma pasta por componente, com `Nome.tsx` e `Nome.module.css`.
  - `components/ui/` — peças reutilizáveis (Button, Container, SectionHeader, Tag, Reveal), exportadas em `ui/index.ts`.
  - `components/layout/` — Header, MenuToggle, MobileMenu, Footer.
  - `components/sections/` — uma seção da página cada. A ordem fica em `src/App.tsx`.
- **Imports:** use o alias `@/` (aponta para `src/`). No `tsconfig.json` não use `baseUrl`: o TypeScript do VS Code (6.x) acusa erro.
- **Estilos:** use as variáveis de `src/styles/tokens.css`, nunca cores soltas. Breakpoints: 960px (menu vira hambúrguer, grades encolhem), 720px (1 coluna), 640px/480px (celular).
- **Site de página única:** novas áreas entram como seção na mesma página, com link em `navLinks`.

## Marca (resumo de `References/laget-guia-de-uso.pdf`)

- Cores: Cobalto `#1E4FD8`, Azul-noite `#0B1B3F`, Azul-gelo `#BFD0FF`, Branco.
- No logo, o azul-gelo só aparece na versão invertida (fundo escuro). Na interface ele também é usado em etiquetas e detalhes sobre fundo claro, como no mockup.
- Fonte Inter (Google Fonts, com `opsz` para o estilo Display nos títulos).
- Logo horizontal com no mínimo 40px de altura; símbolo com no mínimo 24px. Não gire, distorça, recolora nem aplique efeitos.
- Logos ficam em `website/src/assets/logos/`: versão `color` no fundo claro, `reverse` no fundo escuro.

## Estado atual

- Formulário de recrutamento só visual: valida e mostra confirmação, sem envio. A integração entra em `submitInterest` (`RecruitmentForm.tsx`).
- `contact.email` e `contact.instagram` em `content.ts` têm placeholders que o usuário vai preencher. Não invente valores.
- Parceiros: só o CREA-Jr, ainda sem logo (o cartão mostra as iniciais). A grade completa com espaços "Sua empresa aqui" até 4 cartões.
- Hospedagem ainda não definida; `base: './'` no Vite deixa o build funcionar em qualquer lugar.

## Testes visuais

Chrome headless tem largura mínima de janela: para ver 375px, carregue o site num iframe de uma página servida pelo próprio `vite preview` (arquivo temporário em `dist/`, apague depois). As seções usam `Reveal` (IntersectionObserver): o que estiver fora da área visível da janela de fora fica invisível na captura.
