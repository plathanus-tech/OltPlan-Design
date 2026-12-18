import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import{A as s}from"./Avatar-D6JW-t02.js";import{S as l}from"./Stack-BAD_aKeo.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./cx-2dOUpm6k.js";const x={title:"Components/Avatar",component:s,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]}},parameters:{docs:{description:{component:"Foto de perfil circular; sem imagem (ou se ela falhar) mostra as iniciais do `name`."}}}},r={name:"Iniciais",args:{name:"Maria Silva"}},e={name:"Tamanhos",render:()=>a.jsxs(l,{direction:"horizontal",gap:"md",align:"center",children:[a.jsx(s,{name:"Maria Silva",size:"sm"}),a.jsx(s,{name:"Maria Silva",size:"md"}),a.jsx(s,{name:"Maria Silva",size:"lg"})]})};var i,o,t;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Iniciais',
  args: {
    name: 'Maria Silva'
  }
}`,...(t=(o=r.parameters)==null?void 0:o.docs)==null?void 0:t.source}}};var n,m,c;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: 'Tamanhos',
  render: () => <Stack direction="horizontal" gap="md" align="center">\r
      <Avatar name="Maria Silva" size="sm" />\r
      <Avatar name="Maria Silva" size="md" />\r
      <Avatar name="Maria Silva" size="lg" />\r
    </Stack>
}`,...(c=(m=e.parameters)==null?void 0:m.docs)==null?void 0:c.source}}};const M=["Initials","Sizes"];export{r as Initials,e as Sizes,M as __namedExportsOrder,x as default};
