import{j as s}from"./jsx-runtime-Cf8x2fCZ.js";import{r as l}from"./index-G8LIXM5I.js";import{T as o}from"./Toggle-BJ3MoOp1.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./cx-2dOUpm6k.js";const A={title:"Components/Toggle",component:o,tags:["autodocs"]},r={name:"Padrão",render:()=>{const[e,t]=l.useState(!1);return s.jsx(o,{label:e?"Ligado":"Desligado",checked:e,onChange:()=>t(a=>!a)})}},n={name:"Marcado",render:()=>{const[e,t]=l.useState(!0);return s.jsx(o,{label:e?"Modo escuro ativo":"Modo escuro inativo",checked:e,onChange:()=>t(a=>!a)})}},d={name:"Desabilitado",args:{label:"Recurso indisponível",disabled:!0,checked:!1}},c={name:"Desabilitado marcado",args:{label:"Sempre ativo",checked:!0,disabled:!0}},i={name:"Todos os estados",render:()=>{const[e,t]=l.useState({notif:!1,dark:!0});return s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[s.jsx(o,{label:e.notif?"Notificações ativas":"Notificações inativas",checked:e.notif,onChange:()=>t(a=>({...a,notif:!a.notif}))}),s.jsx(o,{label:e.dark?"Modo escuro":"Modo claro",checked:e.dark,onChange:()=>t(a=>({...a,dark:!a.dark}))}),s.jsx(o,{label:"Desabilitado",disabled:!0,checked:!1}),s.jsx(o,{label:"Desabilitado ativo",disabled:!0,checked:!0})]})}};var u,m,g;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Padrão',
  render: () => {
    const [on, setOn] = useState(false);
    return <Toggle label={on ? 'Ligado' : 'Desligado'} checked={on} onChange={() => setOn(v => !v)} />;
  }
}`,...(g=(m=r.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};var p,b,f;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Marcado',
  render: () => {
    const [on, setOn] = useState(true);
    return <Toggle label={on ? 'Modo escuro ativo' : 'Modo escuro inativo'} checked={on} onChange={() => setOn(v => !v)} />;
  }
}`,...(f=(b=n.parameters)==null?void 0:b.docs)==null?void 0:f.source}}};var k,h,v;d.parameters={...d.parameters,docs:{...(k=d.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Desabilitado',
  args: {
    label: 'Recurso indisponível',
    disabled: true,
    checked: false
  }
}`,...(v=(h=d.parameters)==null?void 0:h.docs)==null?void 0:v.source}}};var S,D,x;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Desabilitado marcado',
  args: {
    label: 'Sempre ativo',
    checked: true,
    disabled: true
  }
}`,...(x=(D=c.parameters)==null?void 0:D.docs)==null?void 0:x.source}}};var C,T,M;i.parameters={...i.parameters,docs:{...(C=i.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Todos os estados',
  render: () => {
    const [states, setStates] = useState({
      notif: false,
      dark: true
    });
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }}>\r
        <Toggle label={states.notif ? 'Notificações ativas' : 'Notificações inativas'} checked={states.notif} onChange={() => setStates(s => ({
        ...s,
        notif: !s.notif
      }))} />\r
        <Toggle label={states.dark ? 'Modo escuro' : 'Modo claro'} checked={states.dark} onChange={() => setStates(s => ({
        ...s,
        dark: !s.dark
      }))} />\r
        <Toggle label="Desabilitado" disabled checked={false} />\r
        <Toggle label="Desabilitado ativo" disabled checked />\r
      </div>;
  }
}`,...(M=(T=i.parameters)==null?void 0:T.docs)==null?void 0:M.source}}};const L=["Default","Checked","Disabled","DisabledChecked","AllStates"];export{i as AllStates,n as Checked,r as Default,d as Disabled,c as DisabledChecked,L as __namedExportsOrder,A as default};
