import{j as s}from"./jsx-runtime-Cf8x2fCZ.js";import{A as O}from"./Accordion-gZgYe_I9.js";import{B as S}from"./Badge-BZ48sNsP.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./CaretDown.es-Bgy2XobF.js";import"./IconBase.es-DRzS8A8q.js";import"./cx-2dOUpm6k.js";const r=[{title:"Como funciona o período de teste?",content:"Você pode usar todos os recursos gratuitamente por 14 dias, sem precisar informar cartão de crédito."},{title:"Posso cancelar a qualquer momento?",content:"Sim. O cancelamento é feito nas configurações da conta e vale a partir do fim do ciclo atual."},{title:"Como falo com o suporte?",content:"Envie uma mensagem pelo canal de suporte. O prazo de resposta é de até um dia útil."}],E={title:"Components/Accordion",component:O,tags:["autodocs"],decorators:[h=>s.jsx("div",{style:{width:480},children:s.jsx(h,{})})],parameters:{docs:{description:{component:"Lista de perguntas/seções que expandem e recolhem. Use para FAQ e conteúdo secundário; não para navegação principal."}}}},o={name:"Padrão",args:{items:r}},a={name:"Aberto por padrão",args:{items:r,defaultOpenIndex:[0]}},t={name:"Vários abertos",args:{items:r,allowMultiple:!0,defaultOpenIndex:[0,1]}},e={name:"Com subtítulo e meta",args:{items:[{title:"Dados da conta",subtitle:"Nome, e-mail e telefone de contato",collapsedSubtitle:"Preenchido",meta:"3 campos",collapsedMeta:s.jsx(S,{status:"success",dot:!0,children:"Completo"}),content:"Os dados de contato são usados apenas para avisos sobre a sua conta."},{title:"Documentos",subtitle:"Arquivos enviados para análise",meta:"2 anexos",content:"Contrato social e comprovante de endereço."}]}};var n,c,i;o.parameters={...o.parameters,docs:{...(n=o.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: 'Padrão',
  args: {
    items
  }
}`,...(i=(c=o.parameters)==null?void 0:c.docs)==null?void 0:i.source}}};var d,m,l;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Aberto por padrão',
  args: {
    items,
    defaultOpenIndex: [0]
  }
}`,...(l=(m=a.parameters)==null?void 0:m.docs)==null?void 0:l.source}}};var p,u,f;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Vários abertos',
  args: {
    items,
    allowMultiple: true,
    defaultOpenIndex: [0, 1]
  }
}`,...(f=(u=t.parameters)==null?void 0:u.docs)==null?void 0:f.source}}};var g,b,v,x,A;e.parameters={...e.parameters,docs:{...(g=e.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Com subtítulo e meta',
  args: {
    items: [{
      title: 'Dados da conta',
      subtitle: 'Nome, e-mail e telefone de contato',
      collapsedSubtitle: 'Preenchido',
      meta: '3 campos',
      collapsedMeta: <Badge status="success" dot>Completo</Badge>,
      content: 'Os dados de contato são usados apenas para avisos sobre a sua conta.'
    }, {
      title: 'Documentos',
      subtitle: 'Arquivos enviados para análise',
      meta: '2 anexos',
      content: 'Contrato social e comprovante de endereço.'
    }]
  }
}`,...(v=(b=e.parameters)==null?void 0:b.docs)==null?void 0:v.source},description:{story:"`subtitle` descreve o item; `collapsedSubtitle` resume o conteúdo só quando recolhido.\r\n `meta` fica à direita, antes do chevron; `collapsedMeta` aparece só com o item recolhido.",...(A=(x=e.parameters)==null?void 0:x.docs)==null?void 0:A.description}}};const V=["Default","DefaultOpen","AllowMultiple","WithSubtitleAndMeta"];export{t as AllowMultiple,o as Default,a as DefaultOpen,e as WithSubtitleAndMeta,V as __namedExportsOrder,E as default};
