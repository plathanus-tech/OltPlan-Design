import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{F as s}from"./Feedback-D5KrcKMJ.js";import"./index-yBjzXJbu.js";import"./CheckCircle.es-Do2_eVPK.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IconBase.es-DRzS8A8q.js";import"./Info.es-BxlaLtEn.js";import"./Warning.es-BqR6fnFR.js";import"./X.es-CWyr8Is0.js";import"./XCircle.es-LiosX12q.js";import"./cx-2dOUpm6k.js";const Y={title:"Components/Feedback",component:s,tags:["autodocs"],decorators:[R=>e.jsx("div",{style:{width:480},children:e.jsx(R,{})})]},a={name:"Sucesso",args:{type:"success",message:"Operação realizada com sucesso!"}},o={name:"Erro",args:{type:"error",message:"Algo deu errado. Tente novamente."}},r={name:"Atenção",args:{type:"warning",message:"Atenção: esta ação não pode ser desfeita."}},t={name:"Informação",args:{type:"info",message:"Uma atualização está disponível."}},n={name:"Com título",args:{type:"error",title:"Erro de autenticação",message:"Suas credenciais são inválidas. Por favor, verifique e tente novamente."}},i={name:"Dispensável",args:{type:"info",message:"Clique no X para fechar este aviso.",dismissible:!0}},m={name:"Com link",args:{type:"error",title:"Acesso indisponível",message:"Não foi possível acessar a plataforma no momento. Entre em contato com o suporte para obter ajuda.",link:{label:"Falar com o suporte",href:"mailto:suporte@exemplo.com"}}},c={name:"Com link (botão)",args:{type:"warning",message:"Há alterações não salvas neste formulário.",link:{label:"Revisar alterações",onClick:()=>{}}}},p={name:"Todos os tipos",render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsx(s,{type:"success",title:"Sucesso",message:"Dados salvos com sucesso."}),e.jsx(s,{type:"error",title:"Erro",message:"Não foi possível processar sua solicitação."}),e.jsx(s,{type:"warning",title:"Atenção",message:"O limite de armazenamento está próximo."}),e.jsx(s,{type:"info",title:"Informação",message:"Sistema em manutenção das 02h às 04h."})]})};var l,d,u;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Sucesso',
  args: {
    type: 'success',
    message: 'Operação realizada com sucesso!'
  }
}`,...(u=(d=a.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};var g,f,v;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Erro',
  args: {
    type: 'error',
    message: 'Algo deu errado. Tente novamente.'
  }
}`,...(v=(f=o.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var y,k,x;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Atenção',
  args: {
    type: 'warning',
    message: 'Atenção: esta ação não pode ser desfeita.'
  }
}`,...(x=(k=r.parameters)==null?void 0:k.docs)==null?void 0:x.source}}};var S,b,h;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Informação',
  args: {
    type: 'info',
    message: 'Uma atualização está disponível.'
  }
}`,...(h=(b=t.parameters)==null?void 0:b.docs)==null?void 0:h.source}}};var A,E,j;n.parameters={...n.parameters,docs:{...(A=n.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Com título',
  args: {
    type: 'error',
    title: 'Erro de autenticação',
    message: 'Suas credenciais são inválidas. Por favor, verifique e tente novamente.'
  }
}`,...(j=(E=n.parameters)==null?void 0:E.docs)==null?void 0:j.source}}};var C,F,D;i.parameters={...i.parameters,docs:{...(C=i.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Dispensável',
  args: {
    type: 'info',
    message: 'Clique no X para fechar este aviso.',
    dismissible: true
  }
}`,...(D=(F=i.parameters)==null?void 0:F.docs)==null?void 0:D.source}}};var T,W,w;m.parameters={...m.parameters,docs:{...(T=m.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Com link',
  args: {
    type: 'error',
    title: 'Acesso indisponível',
    message: 'Não foi possível acessar a plataforma no momento. Entre em contato com o suporte para obter ajuda.',
    link: {
      label: 'Falar com o suporte',
      href: 'mailto:suporte@exemplo.com'
    }
  }
}`,...(w=(W=m.parameters)==null?void 0:W.docs)==null?void 0:w.source}}};var z,I,O;c.parameters={...c.parameters,docs:{...(z=c.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'Com link (botão)',
  args: {
    type: 'warning',
    message: 'Há alterações não salvas neste formulário.',
    link: {
      label: 'Revisar alterações',
      onClick: () => {}
    }
  }
}`,...(O=(I=c.parameters)==null?void 0:I.docs)==null?void 0:O.source}}};var q,L,N;p.parameters={...p.parameters,docs:{...(q=p.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'Todos os tipos',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 12
  }}>\r
      <Feedback type="success" title="Sucesso" message="Dados salvos com sucesso." />\r
      <Feedback type="error" title="Erro" message="Não foi possível processar sua solicitação." />\r
      <Feedback type="warning" title="Atenção" message="O limite de armazenamento está próximo." />\r
      <Feedback type="info" title="Informação" message="Sistema em manutenção das 02h às 04h." />\r
    </div>
}`,...(N=(L=p.parameters)==null?void 0:L.docs)==null?void 0:N.source}}};const Z=["Success","Error","Warning","Info","WithTitle","Dismissible","WithLink","WithLinkButton","AllTypes"];export{p as AllTypes,i as Dismissible,o as Error,t as Info,a as Success,r as Warning,m as WithLink,c as WithLinkButton,n as WithTitle,Z as __namedExportsOrder,Y as default};
