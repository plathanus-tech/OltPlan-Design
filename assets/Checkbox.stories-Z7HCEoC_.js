import{j as s}from"./jsx-runtime-Cf8x2fCZ.js";import{r as o}from"./index-G8LIXM5I.js";import{C as t}from"./Checkbox-aIAHr4z9.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Check.es-DxYwFbca.js";import"./IconBase.es-DRzS8A8q.js";import"./Minus.es-Rv1l4KpP.js";import"./XCircle.es-LiosX12q.js";import"./cx-2dOUpm6k.js";const X={title:"Components/Checkbox",component:t,tags:["autodocs"]},n={name:"Padrão",render:()=>{const[a,r]=o.useState(!1);return s.jsx(t,{label:"Aceitar termos de uso",checked:a,onChange:()=>r(e=>!e)})}},d={name:"Marcado",render:()=>{const[a,r]=o.useState(!0);return s.jsx(t,{label:"Selecionado",checked:a,onChange:()=>r(e=>!e)})}},l={name:"Indeterminado",render:()=>{const[a,r]=o.useState(!1);return s.jsx(t,{label:"Parcialmente selecionado",checked:a,indeterminate:!a,onChange:()=>r(e=>!e)})}},i={name:"Desabilitado",args:{label:"Desabilitado",disabled:!0,checked:!1}},m={name:"Desabilitado marcado",args:{label:"Desabilitado selecionado",disabled:!0,checked:!0}},h={name:"Com erro",render:()=>{const[a,r]=o.useState(!1);return s.jsx(t,{label:"Aceitar termos de uso",checked:a,onChange:()=>r(e=>!e),error:"Você precisa aceitar os termos para continuar."})}},u={name:"Todos os estados",render:()=>{const[a,r]=o.useState({a:!1,b:!0,c:!1});return s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[s.jsx(t,{label:"Desmarcado",checked:a.a,onChange:()=>r(e=>({...e,a:!e.a}))}),s.jsx(t,{label:"Marcado",checked:a.b,onChange:()=>r(e=>({...e,b:!e.b}))}),s.jsx(t,{label:"Indeterminado",checked:a.c,indeterminate:!a.c,onChange:()=>r(e=>({...e,c:!e.c}))}),s.jsx(t,{label:"Desabilitado",disabled:!0})]})}},c={name:"Rótulo com link",render:()=>{const[a,r]=o.useState(!1);return s.jsx(t,{label:s.jsxs(s.Fragment,{children:["Li e aceito os ",s.jsx("a",{href:"#termos",children:"termos de uso"})]}),checked:a,onChange:()=>r(e=>!e)})}};var k,b,p;n.parameters={...n.parameters,docs:{...(k=n.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Padrão',
  render: () => {
    const [checked, setChecked] = useState(false);
    return <Checkbox label="Aceitar termos de uso" checked={checked} onChange={() => setChecked(v => !v)} />;
  }
}`,...(p=(b=n.parameters)==null?void 0:b.docs)==null?void 0:p.source}}};var C,g,x;d.parameters={...d.parameters,docs:{...(C=d.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Marcado',
  render: () => {
    const [checked, setChecked] = useState(true);
    return <Checkbox label="Selecionado" checked={checked} onChange={() => setChecked(v => !v)} />;
  }
}`,...(x=(g=d.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};var S,f,D;l.parameters={...l.parameters,docs:{...(S=l.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Indeterminado',
  render: () => {
    const [checked, setChecked] = useState(false);
    return <Checkbox label="Parcialmente selecionado" checked={checked} indeterminate={!checked} onChange={() => setChecked(v => !v)} />;
  }
}`,...(D=(f=l.parameters)==null?void 0:f.docs)==null?void 0:D.source}}};var j,v,I;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Desabilitado',
  args: {
    label: 'Desabilitado',
    disabled: true,
    checked: false
  }
}`,...(I=(v=i.parameters)==null?void 0:v.docs)==null?void 0:I.source}}};var A,L,y;m.parameters={...m.parameters,docs:{...(A=m.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Desabilitado marcado',
  args: {
    label: 'Desabilitado selecionado',
    disabled: true,
    checked: true
  }
}`,...(y=(L=m.parameters)==null?void 0:L.docs)==null?void 0:y.source}}};var E,M,P;h.parameters={...h.parameters,docs:{...(E=h.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'Com erro',
  render: () => {
    const [checked, setChecked] = useState(false);
    return <Checkbox label="Aceitar termos de uso" checked={checked} onChange={() => setChecked(v => !v)} error="Você precisa aceitar os termos para continuar." />;
  }
}`,...(P=(M=h.parameters)==null?void 0:M.docs)==null?void 0:P.source}}};var R,W,T;u.parameters={...u.parameters,docs:{...(R=u.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: 'Todos os estados',
  render: () => {
    const [states, setStates] = useState({
      a: false,
      b: true,
      c: false
    });
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }}>\r
        <Checkbox label="Desmarcado" checked={states.a} onChange={() => setStates(s => ({
        ...s,
        a: !s.a
      }))} />\r
        <Checkbox label="Marcado" checked={states.b} onChange={() => setStates(s => ({
        ...s,
        b: !s.b
      }))} />\r
        <Checkbox label="Indeterminado" checked={states.c} indeterminate={!states.c} onChange={() => setStates(s => ({
        ...s,
        c: !s.c
      }))} />\r
        <Checkbox label="Desabilitado" disabled />\r
      </div>;
  }
}`,...(T=(W=u.parameters)==null?void 0:W.docs)==null?void 0:T.source}}};var V,_,F,N,O;c.parameters={...c.parameters,docs:{...(V=c.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'Rótulo com link',
  render: () => {
    const [checked, setChecked] = useState(false);
    return <Checkbox label={<>Li e aceito os <a href="#termos">termos de uso</a></>} checked={checked} onChange={() => setChecked(v => !v)} />;
  }
}`,...(F=(_=c.parameters)==null?void 0:_.docs)==null?void 0:F.source},description:{story:"`label` aceita conteúdo (ReactNode): links dentro do rótulo abrem o destino sem alternar o campo.",...(O=(N=c.parameters)==null?void 0:N.docs)==null?void 0:O.description}}};const Y=["Default","Checked","Indeterminate","Disabled","DisabledChecked","WithError","AllStates","WithLinkInLabel"];export{u as AllStates,d as Checked,n as Default,i as Disabled,m as DisabledChecked,l as Indeterminate,h as WithError,c as WithLinkInLabel,Y as __namedExportsOrder,X as default};
