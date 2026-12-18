import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{useMDXComponents as r}from"./index-CxbY7dAs.js";import{M as t}from"./index-DY5df5in.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-Cfl3vesi.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";function s(n){const o={code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",...r(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(t,{title:"Getting Started/Introduction"}),`
`,e.jsx(o.h1,{id:"design-system-oltplan",children:"Design System OltPlan"}),`
`,e.jsxs(o.p,{children:["Biblioteca de componentes React e tokens de design do OltPlan, criada a partir do Storybook Base. A identidade visual da marca ainda não foi aplicada: por enquanto vale o padrão da Base, e a troca será feita só em ",e.jsx(o.code,{children:"src/tokens/brand.css"}),"."]}),`
`,e.jsx(o.h2,{id:"como-usar-em-um-novo-projeto",children:"Como usar em um novo projeto"}),`
`,e.jsxs(o.ol,{children:[`
`,e.jsx(o.li,{children:"Copie esta pasta para o novo projeto (a Base original nunca é editada)."}),`
`,e.jsxs(o.li,{children:["Edite ",e.jsx(o.strong,{children:"apenas"})," ",e.jsx(o.code,{children:"src/tokens/brand.css"}),": cor primária, cor secundária, fontes e radius."]}),`
`,e.jsxs(o.li,{children:["Troque as fontes: ",e.jsx(o.code,{children:"npm i @fontsource/<fonte>"})," e atualize as importações em ",e.jsx(o.code,{children:".storybook/preview.ts"}),"."]}),`
`,e.jsxs(o.li,{children:["Construa o produto ",e.jsx(o.strong,{children:"reutilizando"})," os componentes existentes antes de criar novos."]}),`
`]}),`
`,e.jsx(o.h2,{id:"foundations",children:"Foundations"}),`
`,e.jsxs(o.p,{children:["Todos os componentes usam CSS custom properties de ",e.jsx(o.code,{children:"src/tokens/tokens.css"}),`.
A identidade visual vem de `,e.jsx(o.code,{children:"src/tokens/brand.css"}),":"]}),`
`,e.jsxs(o.p,{children:[`| Token | O que controla |
|-------|----------------|
| `,e.jsx(o.code,{children:"--brand-primary"})," | Escala ",e.jsx(o.code,{children:"--color-brand-50…950"}),` (a marca é o 600) e todas as ações primárias |
| `,e.jsx(o.code,{children:"--font-display"}),` | Títulos, botões e elementos de destaque |
| `,e.jsx(o.code,{children:"--font-body"}),` | Textos, labels, campos, tabelas |
| `,e.jsx(o.code,{children:"--radius-scale"})," | Multiplicador do arredondamento (opcional, padrão 1) |"]}),`
`,e.jsxs(o.p,{children:["Para usar ",e.jsx(o.strong,{children:"uma fonte só"}),", defina ",e.jsx(o.code,{children:"--font-display: var(--font-body)"}),"."]})]})}function f(n={}){const{wrapper:o}={...r(),...n.components};return o?e.jsx(o,{...n,children:e.jsx(s,{...n})}):s(n)}export{f as default};
