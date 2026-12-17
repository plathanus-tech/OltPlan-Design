import{j as t}from"./jsx-runtime-Cf8x2fCZ.js";import{S as m}from"./Stack-BAD_aKeo.js";import{B as r}from"./Button-DzZlp9nX.js";import"./index-yBjzXJbu.js";const h={title:"Components/Stack",component:m,tags:["autodocs"],argTypes:{direction:{control:"select",options:["vertical","horizontal"]},gap:{control:"select",options:["2xs","xs","sm","md","lg","xl","2xl","3xl","4xl"]},align:{control:"select",options:["start","center","end","stretch"]},justify:{control:"select",options:["start","center","end","between"]}},parameters:{docs:{description:{component:"Primitivo de layout com espaçamento por token. Use no lugar de CSS de página com `display:flex; gap`."}}}},e={name:"Vertical",args:{gap:"md",children:t.jsxs(t.Fragment,{children:[t.jsx(r,{children:"Primeiro"}),t.jsx(r,{variant:"secondary",children:"Segundo"}),t.jsx(r,{variant:"ghost",children:"Terceiro"})]})}},o={name:"Horizontal",args:{direction:"horizontal",gap:"sm",align:"center",children:t.jsxs(t.Fragment,{children:[t.jsx(r,{variant:"ghost",children:"Cancelar"}),t.jsx(r,{children:"Salvar"})]})}};var a,n,s;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  name: 'Vertical',
  args: {
    gap: 'md',
    children: <><Button>Primeiro</Button><Button variant="secondary">Segundo</Button><Button variant="ghost">Terceiro</Button></>
  }
}`,...(s=(n=e.parameters)==null?void 0:n.docs)==null?void 0:s.source}}};var i,c,l;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Horizontal',
  args: {
    direction: 'horizontal',
    gap: 'sm',
    align: 'center',
    children: <><Button variant="ghost">Cancelar</Button><Button>Salvar</Button></>
  }
}`,...(l=(c=o.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};const x=["Vertical","Horizontal"];export{o as Horizontal,e as Vertical,x as __namedExportsOrder,h as default};
