import{j as i}from"./jsx-runtime-Cf8x2fCZ.js";import{A as m}from"./AppHeader-DwIH2-MX.js";import{B as d}from"./Button-DzZlp9nX.js";import"./index-yBjzXJbu.js";import"./cx-2dOUpm6k.js";const p=i.jsx("strong",{style:{fontFamily:"var(--font-display)",fontSize:"var(--font-size-xl)",color:"var(--color-text-brand)"},children:"Produto"}),y={title:"Components/AppHeader",component:m,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:"Barra superior sticky de 60px. Use em telas públicas ou de conteúdo sem Sidebar. A logo é passada por prop (`logo`)."}}},argTypes:{align:{control:"select",options:["center","start"]}}},o={name:"Centralizado",args:{logo:p}},r={name:"Com ações",args:{logo:p,align:"start",actions:i.jsx(d,{size:"sm",variant:"secondary",children:"Entrar"})}};var e,a,t;o.parameters={...o.parameters,docs:{...(e=o.parameters)==null?void 0:e.docs,source:{originalSource:`{
  name: 'Centralizado',
  args: {
    logo
  }
}`,...(t=(a=o.parameters)==null?void 0:a.docs)==null?void 0:t.source}}};var s,n,c;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  name: 'Com ações',
  args: {
    logo,
    align: 'start',
    actions: <Button size="sm" variant="secondary">Entrar</Button>
  }
}`,...(c=(n=r.parameters)==null?void 0:n.docs)==null?void 0:c.source}}};const C=["Centered","WithActions"];export{o as Centered,r as WithActions,C as __namedExportsOrder,y as default};
