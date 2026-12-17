import{j as i}from"./jsx-runtime-Cf8x2fCZ.js";import{r as u}from"./index-G8LIXM5I.js";import{R as s}from"./RadioButton-CndUuptv.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./XCircle.es-LiosX12q.js";import"./IconBase.es-DRzS8A8q.js";import"./cx-2dOUpm6k.js";const l=[{label:"Opção A",value:"a"},{label:"Opção B",value:"b"},{label:"Opção C",value:"c"}],H={title:"Components/Radio Button",component:s,tags:["autodocs"]},o={name:"Padrão",render:()=>{const[a,e]=u.useState("a");return i.jsx(s,{options:l,name:"default",value:a,onChange:e,label:"Escolha uma opção"})}},r={name:"Horizontal",render:()=>{const[a,e]=u.useState("a");return i.jsx(s,{options:l,name:"horizontal",value:a,onChange:e,orientation:"horizontal",label:"Orientação horizontal"})}},t={name:"Desabilitado",args:{options:l,name:"disabled",value:"a",disabled:!0,label:"Desabilitado"}},n={name:"Com erro",render:()=>{const[a,e]=u.useState("a");return i.jsx(s,{options:l,name:"with-error",value:a,onChange:e,label:"Escolha uma opção",error:"Selecione uma das opções para continuar."})}};var m,c,p;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Padrão',
  render: () => {
    const [val, setVal] = useState('a');
    return <RadioButton options={options} name="default" value={val} onChange={setVal} label="Escolha uma opção" />;
  }
}`,...(p=(c=o.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var d,b,h;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Horizontal',
  render: () => {
    const [val, setVal] = useState('a');
    return <RadioButton options={options} name="horizontal" value={val} onChange={setVal} orientation="horizontal" label="Orientação horizontal" />;
  }
}`,...(h=(b=r.parameters)==null?void 0:b.docs)==null?void 0:h.source}}};var v,g,S;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Desabilitado',
  args: {
    options,
    name: 'disabled',
    value: 'a',
    disabled: true,
    label: 'Desabilitado'
  }
}`,...(S=(g=t.parameters)==null?void 0:g.docs)==null?void 0:S.source}}};var z,C,E;n.parameters={...n.parameters,docs:{...(z=n.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'Com erro',
  render: () => {
    const [val, setVal] = useState('a');
    return <RadioButton options={options} name="with-error" value={val} onChange={setVal} label="Escolha uma opção" error="Selecione uma das opções para continuar." />;
  }
}`,...(E=(C=n.parameters)==null?void 0:C.docs)==null?void 0:E.source}}};const w=["Default","Horizontal","Disabled","WithError"];export{o as Default,t as Disabled,r as Horizontal,n as WithError,w as __namedExportsOrder,H as default};
