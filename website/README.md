# Site da LAGET

Site da Liga Acadêmica Geral das Engenharias e Tecnologia (Uniruy Wyden, Salvador).
Feito com React, TypeScript, Vite e CSS Modules.

## Como rodar

```bash
npm install      # só na primeira vez
npm run dev      # servidor de desenvolvimento em http://localhost:5173
npm run build    # gera o site pronto na pasta dist/
npm run preview  # abre a versão de dist/ para conferir
```

A pasta `dist/` funciona em qualquer hospedagem (Vercel, Netlify, GitHub Pages ou servidor próprio):
os caminhos são relativos.

## Onde editar

| O que mudar | Arquivo |
| --- | --- |
| Textos, núcleos, projetos, contatos | `src/data/content.ts` |
| Empresas parceiras | `src/data/content.ts` → `partners` (logos em `public/partners/`) |
| Cores, fontes, espaçamentos | `src/styles/tokens.css` |
| Ordem das seções | `src/App.tsx` |
| Envio do formulário | `submitInterest` em `src/components/sections/Recruitment/RecruitmentForm.tsx` |

## Estrutura

```
src/
├── assets/logos/        logos oficiais (SVG do kit de marca)
├── components/
│   ├── ui/              peças reutilizáveis: Button, Container, SectionHeader, Tag, Reveal
│   ├── layout/          Header, MenuToggle, MobileMenu, Footer
│   └── sections/        Hero, Nuclei, Projects, Partners, Summit, Recruitment
├── data/content.ts      todo o conteúdo do site
├── hooks/               useInView (animação ao rolar), useScrolled, useMediaQuery
├── styles/              tokens.css (marca) e global.css
└── types/               tipos do conteúdo
```

Cada componente tem sua pasta, com o `.tsx` e o `.module.css`.

## Adicionar um parceiro

1. Coloque o logo em `public/partners/` (por exemplo, `empresa-x.svg`).
2. Em `src/data/content.ts`, adicione:

```ts
export const partners: Partner[] = [
  { name: 'Empresa X', logo: 'partners/empresa-x.svg', url: 'https://empresax.com.br', category: 'Patrocinador' },
];
```

Enquanto houver menos de 4 parceiros, a grade é completada com espaços "Sua empresa aqui".

## Pendências

- Preencher o e-mail e o Instagram da liga em `contact` (`src/data/content.ts`).
- Integrar o formulário de recrutamento (hoje ele só valida e mostra a confirmação).

## Marca

Segue o `../References/laget-guia-de-uso.pdf`: Cobalto `#1E4FD8`, Azul-noite `#0B1B3F`,
Azul-gelo `#BFD0FF` e a fonte Inter. No logo, o azul-gelo só aparece na versão invertida
(sobre fundo escuro); na interface ele é usado também em etiquetas e detalhes sobre fundo claro.
O logo horizontal nunca fica abaixo de 40 px de altura.
