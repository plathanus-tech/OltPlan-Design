import{j as r}from"./jsx-runtime-Cf8x2fCZ.js";import{s as w}from"./CheckCircle.es-Do2_eVPK.js";import{n as b}from"./Clock.es-_OivpQzM.js";import{m as C}from"./WarningCircle.es-CX824_7w.js";import{B as e}from"./Badge-BZ48sNsP.js";import{S as v}from"./Stack-BAD_aKeo.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IconBase.es-DRzS8A8q.js";import"./cx-2dOUpm6k.js";const q={title:"Components/Badge",component:e,tags:["autodocs"],argTypes:{status:{control:"select",options:["neutral","brand","success","error","warning","info"]},dot:{control:"boolean"},solid:{control:"boolean"}},parameters:{docs:{description:{component:'Rótulo de estado ou categoria. Não é clicável. Em tabelas, use `type: "badge"` na coluna.'}}}},a={name:"Padrão",args:{children:"Rascunho"}},t={name:"Todos os status",render:()=>r.jsxs(v,{direction:"horizontal",gap:"sm",wrap:!0,children:[r.jsx(e,{children:"Neutro"}),r.jsx(e,{status:"brand",children:"Destaque"}),r.jsx(e,{status:"success",dot:!0,children:"Ativo"}),r.jsx(e,{status:"error",dot:!0,children:"Inativo"}),r.jsx(e,{status:"warning",dot:!0,children:"Pendente"}),r.jsx(e,{status:"info",dot:!0,children:"Novo"})]})},o={name:"Com ícone",render:()=>r.jsxs(v,{direction:"horizontal",gap:"sm",wrap:!0,children:[r.jsx(e,{status:"success",icon:r.jsx(w,{size:14}),children:"Concluído"}),r.jsx(e,{status:"warning",icon:r.jsx(b,{size:14}),children:"Aguardando"}),r.jsx(e,{status:"error",icon:r.jsx(C,{size:14}),children:"Com erro"})]})},s={name:"Erro sólido",args:{status:"error",solid:!0,icon:r.jsx(C,{size:14}),children:"Prazo vencido"}};var n,d,c;a.parameters={...a.parameters,docs:{...(n=a.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: 'Padrão',
  args: {
    children: 'Rascunho'
  }
}`,...(c=(d=a.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var i,u,m;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Todos os status',
  render: () => <Stack direction="horizontal" gap="sm" wrap>\r
      <Badge>Neutro</Badge>\r
      <Badge status="brand">Destaque</Badge>\r
      <Badge status="success" dot>Ativo</Badge>\r
      <Badge status="error" dot>Inativo</Badge>\r
      <Badge status="warning" dot>Pendente</Badge>\r
      <Badge status="info" dot>Novo</Badge>\r
    </Stack>
}`,...(m=(u=t.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};var l,p,g,h,x;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Com ícone',
  render: () => <Stack direction="horizontal" gap="sm" wrap>\r
      <Badge status="success" icon={<CheckCircle size={14} />}>Concluído</Badge>\r
      <Badge status="warning" icon={<Clock size={14} />}>Aguardando</Badge>\r
      <Badge status="error" icon={<WarningCircle size={14} />}>Com erro</Badge>\r
    </Stack>
}`,...(g=(p=o.parameters)==null?void 0:p.docs)==null?void 0:g.source},description:{story:"Ícone no lugar do ponto: reforça o significado sem depender só da cor. Tem prioridade sobre `dot`.",...(x=(h=o.parameters)==null?void 0:h.docs)==null?void 0:x.description}}};var B,j,z,f,S;s.parameters={...s.parameters,docs:{...(B=s.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Erro sólido',
  args: {
    status: 'error',
    solid: true,
    icon: <WarningCircle size={14} />,
    children: 'Prazo vencido'
  }
}`,...(z=(j=s.parameters)==null?void 0:j.docs)==null?void 0:z.source},description:{story:"Destaque sólido de erro, só para um estado urgente pontual (ex.: prazo vencido), sempre com ícone e texto.",...(S=(f=s.parameters)==null?void 0:f.docs)==null?void 0:S.description}}};const _=["Default","AllStatuses","WithIcon","SolidError"];export{t as AllStatuses,a as Default,s as SolidError,o as WithIcon,_ as __namedExportsOrder,q as default};
