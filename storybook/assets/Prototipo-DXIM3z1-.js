import{j as o}from"./jsx-runtime-Cf8x2fCZ.js";import{useMDXComponents as s}from"./index-CxbY7dAs.js";import{M as n}from"./index-Bpg6f3Tz.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-D_W1lHMt.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";function r(a){const e={blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...s(),...a.components};return o.jsxs(o.Fragment,{children:[o.jsx(n,{title:"Protótipo · Validação/Leia antes"}),`
`,o.jsx(e.h1,{id:"protótipo--validação",children:"Protótipo · Validação"}),`
`,o.jsxs(e.blockquote,{children:[`
`,o.jsxs(e.p,{children:[o.jsx(e.strong,{children:"Nada desta seção faz parte do produto."})," É uma ferramenta para o ",o.jsx(e.strong,{children:"cliente validar o sistema"}),` antes do
desenvolvimento. Não vai para o código final, não é componente da Base e não deve ser copiada para as telas.`]}),`
`]}),`
`,o.jsx(e.h2,{id:"o-que-é",children:"O que é"}),`
`,o.jsxs(e.p,{children:["O ",o.jsx(e.strong,{children:"Navegador de Protótipo"})," mostra as telas do produto organizadas em ",o.jsx(e.strong,{children:"Jornada → Fluxo → Tela → Variante"}),`
(estados como erro, vazio, carregando), com a tela escolhida num quadro ao lado.`]}),`
`,o.jsxs(e.ul,{children:[`
`,o.jsxs(e.li,{children:[o.jsx(e.strong,{children:"Árvore"}),` com busca, grupos recolhíveis e miniaturas ao vivo das telas. Cada tela com variantes vira um
accordion (fechado por padrão, com a quantidade ao lado); as variantes, também com miniatura, aparecem ao abrir.`]}),`
`,o.jsxs(e.li,{children:[o.jsx(e.strong,{children:"Anterior / Próxima"})," para seguir o fluxo na ordem (atalhos ",o.jsx(e.code,{children:"["})," e ",o.jsx(e.code,{children:"]"}),"; ",o.jsx(e.code,{children:"\\"})," esconde a árvore)."]}),`
`,o.jsxs(e.li,{children:[o.jsx(e.strong,{children:"Desktop, tablet e celular"}),", e ",o.jsx(e.strong,{children:"tema claro/escuro"}),"."]}),`
`,o.jsxs(e.li,{children:[o.jsx(e.strong,{children:"Link por tela"})," para mandar ao cliente uma tela específica."]}),`
`,o.jsxs(e.li,{children:["Telas ainda não desenhadas aparecem como ",o.jsx(e.strong,{children:'"Em breve"'}),": a árvore também é o mapa da arquitetura."]}),`
`,o.jsxs(e.li,{children:[o.jsx(e.strong,{children:"Notas para desenvolvimento"}),` (regras de negócio, segurança), desligadas por padrão para a apresentação ficar
limpa. Ficam fora do código das telas e aparecem como marcadores numerados quando ligadas.`]}),`
`]}),`
`,o.jsx(e.h2,{id:"como-fica-separado-do-produto",children:"Como fica separado do produto"}),`
`,o.jsxs(e.p,{children:[`| Onde | Como |
|---|---|
| `,o.jsx(e.strong,{children:"Pasta"})," | ",o.jsx(e.code,{children:"src/prototype/"}),", com ponto de importação próprio (",o.jsx(e.code,{children:"src/prototype/index.ts"}),`) |
| `,o.jsx(e.strong,{children:"Exportação"})," | Não é exportado por ",o.jsx(e.code,{children:"src/index.ts"}),` (o que o produto importa) |
| `,o.jsx(e.strong,{children:"Verificação"})," | ",o.jsx(e.code,{children:"npm run check:tokens"})," falha se algum arquivo do produto importar de ",o.jsx(e.code,{children:"prototype/"}),` |
| `,o.jsx(e.strong,{children:"Visual"})," | Neutro, sem a identidade do produto, com o selo ",o.jsx(e.strong,{children:"Protótipo"}),` fixo |
| `,o.jsx(e.strong,{children:"Telas"})," | As telas (ex.: ",o.jsx(e.code,{children:"Patterns/Telas/Acesso"}),") recebem ",o.jsx(e.code,{children:"onNavigate"}),"; só as stories ligam isso ao navegador. No produto, quem liga é o roteador |"]}),`
`,o.jsx(e.h2,{id:"como-usar-em-um-projeto",children:"Como usar em um projeto"}),`
`,o.jsxs(e.ol,{children:[`
`,o.jsx(e.li,{children:"Desenhe as telas como stories (uma story por tela e por estado)."}),`
`,o.jsxs(e.li,{children:["Crie a configuração das jornadas (veja ",o.jsx(e.code,{children:"src/prototype/example.config.ts"}),"): cada tela aponta para o ",o.jsx(e.code,{children:"storyId"}),`;
sem `,o.jsx(e.code,{children:"storyId"}),', fica "Em breve".']}),`
`,o.jsxs(e.li,{children:["Para avançar de uma tela para outra no protótipo, a story chama ",o.jsx(e.code,{children:"goToStory(storyId)"})," no ",o.jsx(e.code,{children:"onNavigate"})," da tela."]}),`
`,o.jsxs(e.li,{children:["Escreva as notas para o time de desenvolvimento em ",o.jsx(e.code,{children:"notes"})," (texto, telas e o seletor do elemento)."]}),`
`,o.jsxs(e.li,{children:["Abra ",o.jsx(e.strong,{children:"Navegador de Protótipo"}),' e use "Abrir em nova aba" do Storybook para apresentar em tela cheia.']}),`
`]})]})}function g(a={}){const{wrapper:e}={...s(),...a.components};return e?o.jsx(e,{...a,children:o.jsx(r,{...a})}):r(a)}export{g as default};
