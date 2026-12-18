import{j as r}from"./jsx-runtime-Cf8x2fCZ.js";import{P as p}from"./PasswordStrength-C_B8TqOb.js";import{S as i}from"./Stack-BAD_aKeo.js";import"./index-yBjzXJbu.js";import"./cx-2dOUpm6k.js";const P={title:"Components/PasswordStrength",component:p,tags:["autodocs"],argTypes:{level:{control:"inline-radio",options:[0,1,2,3,4]}},parameters:{docs:{description:{component:"Mostra a força da senha logo abaixo do campo: quatro traços e o nível escrito. Fica ao lado do campo de senha, sem substituí-lo."}}}},o={name:"Padrão",args:{level:2}},e={name:"Todos os níveis",render:()=>r.jsx(i,{gap:"lg",children:[0,1,2,3,4].map(a=>r.jsx(p,{level:a},a))})};var s,t,n;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
  name: 'Padrão',
  args: {
    level: 2
  }
}`,...(n=(t=o.parameters)==null?void 0:t.docs)==null?void 0:n.source}}};var m,c,d;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Todos os níveis',
  render: () => <Stack gap="lg">\r
      {([0, 1, 2, 3, 4] as const).map(n => <PasswordStrength key={n} level={n} />)}\r
    </Stack>
}`,...(d=(c=e.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};const x=["Padrao","Niveis"];export{e as Niveis,o as Padrao,x as __namedExportsOrder,P as default};
