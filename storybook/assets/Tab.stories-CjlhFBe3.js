import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{T as j}from"./Tab-Dm6O3DUv.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./cx-2dOUpm6k.js";const h=[{label:"Visão geral",content:e.jsx("p",{children:"Conteúdo da aba Visão geral. Aqui ficam as informações gerais do produto."})},{label:"Especificações",content:e.jsx("p",{children:"Conteúdo das Especificações técnicas detalhadas do produto."})},{label:"Avaliações",content:e.jsx("p",{children:"Conteúdo das Avaliações de clientes sobre este produto."})}],y={title:"Components/Tab",component:j,tags:["autodocs"],decorators:[s=>e.jsx("div",{style:{width:480},children:e.jsx(s,{})})]},n={name:"Padrão",args:{tabs:h}},t={name:"Segunda aba ativa",args:{tabs:h,defaultIndex:1}},o={name:"Muitas abas",args:{tabs:[{label:"Início",content:e.jsx("p",{children:"Início"})},{label:"Produtos",content:e.jsx("p",{children:"Produtos"})},{label:"Serviços",content:e.jsx("p",{children:"Serviços"})},{label:"Sobre",content:e.jsx("p",{children:"Sobre nós"})},{label:"Contato",content:e.jsx("p",{children:"Contato"})}]}},a={name:"Rolagem em tela estreita",decorators:[s=>e.jsx("div",{style:{width:280},children:e.jsx(s,{})})],args:{"aria-label":"Seções da conta",tabs:[{label:"Perfil",content:e.jsx("p",{children:"Dados do perfil."})},{label:"Segurança",content:e.jsx("p",{children:"Senha e verificação em duas etapas."})},{label:"Notificações",content:e.jsx("p",{children:"Preferências de notificação."})},{label:"Privacidade",content:e.jsx("p",{children:"Visibilidade do perfil e consentimentos."})},{label:"Faturamento",content:e.jsx("p",{children:"Plano e forma de pagamento."})},{label:"Integrações",content:e.jsx("p",{children:"Aplicativos conectados."})}]}};var r,i,c;n.parameters={...n.parameters,docs:{...(r=n.parameters)==null?void 0:r.docs,source:{originalSource:`{
  name: 'Padrão',
  args: {
    tabs
  }
}`,...(c=(i=n.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var l,d,p;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Segunda aba ativa',
  args: {
    tabs,
    defaultIndex: 1
  }
}`,...(p=(d=t.parameters)==null?void 0:d.docs)==null?void 0:p.source}}};var m,b,u;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Muitas abas',
  args: {
    tabs: [{
      label: 'Início',
      content: <p>Início</p>
    }, {
      label: 'Produtos',
      content: <p>Produtos</p>
    }, {
      label: 'Serviços',
      content: <p>Serviços</p>
    }, {
      label: 'Sobre',
      content: <p>Sobre nós</p>
    }, {
      label: 'Contato',
      content: <p>Contato</p>
    }]
  }
}`,...(u=(b=o.parameters)==null?void 0:b.docs)==null?void 0:u.source}}};var g,f,v,x,S;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Rolagem em tela estreita',
  decorators: [S => <div style={{
    width: 280
  }}><S /></div>],
  args: {
    'aria-label': 'Seções da conta',
    tabs: [{
      label: 'Perfil',
      content: <p>Dados do perfil.</p>
    }, {
      label: 'Segurança',
      content: <p>Senha e verificação em duas etapas.</p>
    }, {
      label: 'Notificações',
      content: <p>Preferências de notificação.</p>
    }, {
      label: 'Privacidade',
      content: <p>Visibilidade do perfil e consentimentos.</p>
    }, {
      label: 'Faturamento',
      content: <p>Plano e forma de pagamento.</p>
    }, {
      label: 'Integrações',
      content: <p>Aplicativos conectados.</p>
    }]
  }
}`,...(v=(f=a.parameters)==null?void 0:f.docs)==null?void 0:v.source},description:{story:`Lista estreita com muitas abas: a faixa rola na horizontal (sem barra visível) e a aba selecionada\r
por clique ou setas é trazida para dentro da área visível, sem mover a página.`,...(S=(x=a.parameters)==null?void 0:x.docs)==null?void 0:S.description}}};const R=["Default","SecondTabActive","ManyTabs","RolagemEmTelaEstreita"];export{n as Default,o as ManyTabs,a as RolagemEmTelaEstreita,t as SecondTabActive,R as __namedExportsOrder,y as default};
