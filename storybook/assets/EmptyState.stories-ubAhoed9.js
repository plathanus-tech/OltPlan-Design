import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{n as S}from"./Package.es-wDZw9Tts.js";import{n as B}from"./Tray.es-DDjY_7a3.js";import{E as y}from"./EmptyState-ByzbtK1J.js";import{B as s}from"./Button-DzZlp9nX.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IconBase.es-DRzS8A8q.js";import"./cx-2dOUpm6k.js";const O={title:"Components/EmptyState",component:y,tags:["autodocs"],parameters:{docs:{description:{component:"Estado vazio de lista ou seção: explica por que não há dados e oferece o próximo passo."}}}},t={name:"Padrão",args:{icon:e.jsx(B,{size:40}),title:"Nenhum item ainda",description:"Quando você criar o primeiro item, ele aparecerá aqui.",action:e.jsx(s,{children:"Criar item"})}},o={name:"Sem cadastros",args:{variant:"no-records",icon:e.jsx(S,{size:40}),title:"Nenhum equipamento cadastrado",description:"Cadastre o primeiro equipamento para começar.",action:e.jsx(s,{children:"Cadastrar equipamento"})}},a={name:"Nenhum resultado",args:{variant:"no-results",onClearFilters:()=>{}}},r={name:"Compacto",args:{compact:!0,icon:e.jsx(B,{size:32}),title:"Nenhum item ainda",description:"Quando você criar o primeiro item, ele aparecerá aqui.",action:e.jsx(s,{size:"sm",children:"Criar item"})}};var i,n,c;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Padrão',
  args: {
    icon: <Tray size={40} />,
    title: 'Nenhum item ainda',
    description: 'Quando você criar o primeiro item, ele aparecerá aqui.',
    action: <Button>Criar item</Button>
  }
}`,...(c=(n=t.parameters)==null?void 0:n.docs)==null?void 0:c.source}}};var m,p,d,u,l;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Sem cadastros',
  args: {
    variant: 'no-records',
    icon: <Package size={40} />,
    title: 'Nenhum equipamento cadastrado',
    description: 'Cadastre o primeiro equipamento para começar.',
    action: <Button>Cadastrar equipamento</Button>
  }
}`,...(d=(p=o.parameters)==null?void 0:p.docs)==null?void 0:d.source},description:{story:'`variant="no-records"`: o módulo ainda não tem cadastros. Ícone do módulo, título contextual e botão de criação.',...(l=(u=o.parameters)==null?void 0:u.docs)==null?void 0:l.description}}};var g,x,C,v,f;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Nenhum resultado',
  args: {
    variant: 'no-results',
    onClearFilters: () => undefined
  }
}`,...(C=(x=a.parameters)==null?void 0:x.docs)==null?void 0:C.source},description:{story:'`variant="no-results"`: busca ou filtros sem retorno. Ícone fixo (lupa), textos padrão e botão para limpar.',...(f=(v=a.parameters)==null?void 0:v.docs)==null?void 0:f.description}}};var h,q,N,z,j;r.parameters={...r.parameters,docs:{...(h=r.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Compacto',
  args: {
    compact: true,
    icon: <Tray size={32} />,
    title: 'Nenhum item ainda',
    description: 'Quando você criar o primeiro item, ele aparecerá aqui.',
    action: <Button size="sm">Criar item</Button>
  }
}`,...(N=(q=r.parameters)==null?void 0:q.docs)==null?void 0:N.source},description:{story:"Versão compacta: para cartões pequenos e telas de celular, onde o estado vazio não deve dominar a página.",...(j=(z=r.parameters)==null?void 0:z.docs)==null?void 0:j.description}}};const V=["Default","NoRecords","NoResults","Compact"];export{r as Compact,t as Default,o as NoRecords,a as NoResults,V as __namedExportsOrder,O as default};
