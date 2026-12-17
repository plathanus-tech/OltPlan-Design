import{j as o}from"./jsx-runtime-Cf8x2fCZ.js";import{C as b}from"./Card-B1HYmPRn.js";import{B as t}from"./Button-DzZlp9nX.js";import{B as y}from"./Badge-BZ48sNsP.js";import{S as z}from"./Stack-BAD_aKeo.js";import"./index-yBjzXJbu.js";import"./cx-2dOUpm6k.js";const F={title:"Components/Card",component:b,tags:["autodocs"],decorators:[n=>o.jsx("div",{style:{width:480},children:o.jsx(n,{})})],argTypes:{padding:{control:"select",options:["none","md","lg"]}},parameters:{docs:{description:{component:'Superfície que agrupa conteúdo relacionado, com cabeçalho, ações e rodapé opcionais. Use `padding="none"` para tabelas e listas.'}}}},r={name:"Padrão",args:{title:"Resumo da conta",subtitle:"Dados atualizados hoje",children:"Conteúdo do cartão."}},s={name:"Com ações e rodapé",args:{title:"Perfil",actions:o.jsx(t,{size:"sm",variant:"secondary",children:"Editar"}),children:"Informações do perfil do usuário.",footer:o.jsxs(o.Fragment,{children:[o.jsx(t,{variant:"ghost",children:"Cancelar"}),o.jsx(t,{children:"Salvar"})]})}},a={name:"Título com conteúdo rico",args:{title:o.jsxs(z,{as:"span",direction:"horizontal",gap:"sm",align:"center",children:["Plano atual ",o.jsx(y,{status:"success",children:"Ativo"})]}),subtitle:"Renovação automática em 12/11",children:"Detalhes do plano contratado."}},e={decorators:[n=>o.jsx("div",{style:{width:320},children:o.jsx(n,{})})],parameters:{viewport:{defaultViewport:"mobile1"}},args:{title:"Resumo da conta",subtitle:"Dados atualizados hoje",children:"Conteúdo do cartão.",footer:o.jsxs(o.Fragment,{children:[o.jsx(t,{variant:"ghost",children:"Cancelar"}),o.jsx(t,{children:"Salvar"})]})}};var i,d,c;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Padrão',
  args: {
    title: 'Resumo da conta',
    subtitle: 'Dados atualizados hoje',
    children: 'Conteúdo do cartão.'
  }
}`,...(c=(d=r.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var l,m,p;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Com ações e rodapé',
  args: {
    title: 'Perfil',
    actions: <Button size="sm" variant="secondary">Editar</Button>,
    children: 'Informações do perfil do usuário.',
    footer: <><Button variant="ghost">Cancelar</Button><Button>Salvar</Button></>
  }
}`,...(p=(m=s.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var u,h,g,f,x;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Título com conteúdo rico',
  args: {
    title: <Stack as="span" direction="horizontal" gap="sm" align="center">\r
        Plano atual <Badge status="success">Ativo</Badge>\r
      </Stack>,
    subtitle: 'Renovação automática em 12/11',
    children: 'Detalhes do plano contratado.'
  }
}`,...(g=(h=a.parameters)==null?void 0:h.docs)==null?void 0:g.source},description:{story:"`title` aceita conteúdo rico: aqui, texto + `Badge` de status. O heading continua sendo o nome da seção.",...(x=(f=a.parameters)==null?void 0:f.docs)==null?void 0:x.description}}};var v,j,B,C,S;e.parameters={...e.parameters,docs:{...(v=e.parameters)==null?void 0:v.docs,source:{originalSource:`{
  decorators: [Story => <div style={{
    width: 320
  }}><Story /></div>],
  parameters: {
    viewport: {
      defaultViewport: 'mobile1'
    }
  },
  args: {
    title: 'Resumo da conta',
    subtitle: 'Dados atualizados hoje',
    children: 'Conteúdo do cartão.',
    footer: <><Button variant="ghost">Cancelar</Button><Button>Salvar</Button></>
  }
}`,...(B=(j=e.parameters)==null?void 0:j.docs)==null?void 0:B.source},description:{story:"Abaixo de 768px o espaçamento interno cai para 16px (cabeçalho, corpo e rodapé).",...(S=(C=e.parameters)==null?void 0:C.docs)==null?void 0:S.description}}};const k=["Default","WithActionsAndFooter","TituloComBadge","Mobile"];export{r as Default,e as Mobile,a as TituloComBadge,s as WithActionsAndFooter,k as __namedExportsOrder,F as default};
