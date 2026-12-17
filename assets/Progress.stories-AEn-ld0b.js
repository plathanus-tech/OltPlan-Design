import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{P as t}from"./Progress-Bwa8toBi.js";import{S as x}from"./Stack-BAD_aKeo.js";import"./index-yBjzXJbu.js";import"./CheckCircle.es-Do2_eVPK.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IconBase.es-DRzS8A8q.js";import"./WarningCircle.es-CX824_7w.js";import"./XCircle.es-LiosX12q.js";import"./cx-2dOUpm6k.js";const M={title:"Components/Progress",component:t,tags:["autodocs"],argTypes:{status:{control:"select",options:[void 0,"neutral","success","warning","error"]}},parameters:{docs:{description:{component:"Quanto de um total já foi usado ou feito. A situação (verde, âmbar, vermelho) sai do percentual e vem sempre com ícone e texto."}}}},a={name:"Padrão",args:{label:"Limite anual do MEI",value:58900,max:81e3,valueText:"R$ 58.900,00 de R$ 81.000,00"}},r={name:"Três situações",render:()=>e.jsxs(x,{gap:"lg",children:[e.jsx(t,{label:"Limite anual do MEI",value:32400,max:81e3,valueText:"R$ 32.400,00 de R$ 81.000,00"}),e.jsx(t,{label:"Limite anual do MEI",value:58900,max:81e3,valueText:"R$ 58.900,00 de R$ 81.000,00"}),e.jsx(t,{label:"Limite anual do MEI",value:76500,max:81e3,valueText:"R$ 76.500,00 de R$ 81.000,00"})]})},o={name:"Neutro",args:{label:"Cadastro concluído",value:3,max:5,status:"neutral",valueText:"3 de 5 etapas"}};var s,l,u;a.parameters={...a.parameters,docs:{...(s=a.parameters)==null?void 0:s.docs,source:{originalSource:`{
  name: 'Padrão',
  args: {
    label: 'Limite anual do MEI',
    value: 58900,
    max: 81000,
    valueText: 'R$ 58.900,00 de R$ 81.000,00'
  }
}`,...(u=(l=a.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var m,n,i;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Três situações',
  render: () => <Stack gap="lg">\r
      <Progress label="Limite anual do MEI" value={32400} max={81000} valueText="R$ 32.400,00 de R$ 81.000,00" />\r
      <Progress label="Limite anual do MEI" value={58900} max={81000} valueText="R$ 58.900,00 de R$ 81.000,00" />\r
      <Progress label="Limite anual do MEI" value={76500} max={81000} valueText="R$ 76.500,00 de R$ 81.000,00" />\r
    </Stack>
}`,...(i=(n=r.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};var d,c,p;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Neutro',
  args: {
    label: 'Cadastro concluído',
    value: 3,
    max: 5,
    status: 'neutral',
    valueText: '3 de 5 etapas'
  }
}`,...(p=(c=o.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};const P=["Default","Situacoes","Neutro"];export{a as Default,o as Neutro,r as Situacoes,P as __namedExportsOrder,M as default};
