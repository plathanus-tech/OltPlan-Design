import{j as m}from"./jsx-runtime-Cf8x2fCZ.js";import{r as E}from"./index-G8LIXM5I.js";import{P as b}from"./PasswordRequirements-B6XvWR4C.js";import{I}from"./Input-BKXzQUM2.js";import{S as R}from"./Stack-BAD_aKeo.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./CheckCircle.es-Do2_eVPK.js";import"./IconBase.es-DRzS8A8q.js";import"./XCircle.es-LiosX12q.js";import"./cx-2dOUpm6k.js";import"./FormField-MY80WSbo.js";const D={title:"Components/PasswordRequirements",component:b,tags:["autodocs"],parameters:{docs:{description:{component:"Lista de requisitos da senha logo abaixo do campo. Cada item marca ✓ quando é atendido. Substitui o texto de ajuda e o medidor de força."}}}},r=e=>[{label:"Pelo menos 8 caracteres",met:e.length>=8},{label:"Uma letra maiúscula",met:/[A-Z]/.test(e)},{label:"Uma letra minúscula",met:/[a-z]/.test(e)},{label:"Um número",met:/\d/.test(e)}],a={name:"Nenhum atendido",args:{requirements:r("")}},s={name:"Alguns atendidos",args:{requirements:r("senha1")}},o={name:"Todos atendidos",args:{requirements:r("Senha1234")}},t={name:"Com erro (depois de tentar enviar)",args:{requirements:r("senha1"),invalid:!0}},n={name:"Com o campo de senha",render:()=>{const[e,f]=E.useState("");return m.jsxs(R,{gap:"md",children:[m.jsx(I,{label:"Senha",type:"password",autoComplete:"new-password",value:e,onChange:j=>f(j.target.value)}),m.jsx(b,{requirements:r(e)})]})}};var d,i,c;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Nenhum atendido',
  args: {
    requirements: regras('')
  }
}`,...(c=(i=a.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var p,u,l;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Alguns atendidos',
  args: {
    requirements: regras('senha1')
  }
}`,...(l=(u=s.parameters)==null?void 0:u.docs)==null?void 0:l.source}}};var g,S,h;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Todos atendidos',
  args: {
    requirements: regras('Senha1234')
  }
}`,...(h=(S=o.parameters)==null?void 0:S.docs)==null?void 0:h.source}}};var q,C,v;t.parameters={...t.parameters,docs:{...(q=t.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'Com erro (depois de tentar enviar)',
  args: {
    requirements: regras('senha1'),
    invalid: true
  }
}`,...(v=(C=t.parameters)==null?void 0:C.docs)==null?void 0:v.source}}};var x,w,P;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Com o campo de senha',
  render: () => {
    const [s, setS] = useState('');
    return <Stack gap="md">\r
        <Input label="Senha" type="password" autoComplete="new-password" value={s} onChange={e => setS(e.target.value)} />\r
        <PasswordRequirements requirements={regras(s)} />\r
      </Stack>;
  }
}`,...(P=(w=n.parameters)==null?void 0:w.docs)==null?void 0:P.source}}};const F=["Padrao","Parcial","Todos","ComErro","Interativo"];export{t as ComErro,n as Interativo,a as Padrao,s as Parcial,o as Todos,F as __namedExportsOrder,D as default};
