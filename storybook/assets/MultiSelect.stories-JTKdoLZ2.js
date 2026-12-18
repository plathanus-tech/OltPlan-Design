import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import{r as l}from"./index-G8LIXM5I.js";import{n as L}from"./Plus.es-DillMI7q.js";import{n as T}from"./Tag.es-DmXsRpb7.js";import{B as F}from"./Button-DzZlp9nX.js";import{M as s}from"./MultiSelect-vgluzB68.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IconBase.es-DRzS8A8q.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./CaretDown.es-Bgy2XobF.js";import"./X.es-CWyr8Is0.js";import"./FormField-MY80WSbo.js";import"./CheckCircle.es-Do2_eVPK.js";import"./XCircle.es-LiosX12q.js";import"./cx-2dOUpm6k.js";import"./Checkbox-aIAHr4z9.js";import"./Check.es-DxYwFbca.js";import"./Minus.es-Rv1l4KpP.js";import"./usePresence-BhcSto-_.js";import"./motion-BfkvTsWa.js";import"./useFloatingMenu-BUxN2XlL.js";import"./Dropdown.module-JRNUruPU.js";const o=[{label:"Design",value:"design"},{label:"Desenvolvimento",value:"dev",description:"Front-end, back-end e mobile"},{label:"Produto",value:"produto"},{label:"Dados",value:"dados",description:"Análise e engenharia de dados"},{label:"Marketing",value:"marketing"},{label:"Atendimento",value:"atendimento"}],me={title:"Components/MultiSelect",component:s,tags:["autodocs"],decorators:[e=>a.jsx("div",{style:{width:320,paddingBottom:300},children:a.jsx(e,{})})],parameters:{docs:{description:{component:"Seleção de várias opções. O menu (com checkboxes) continua aberto a cada escolha e as opções marcadas aparecem como tags removíveis dentro do campo. **O campo tem altura fixa (uma linha):** as tags que não cabem viram o contador “+N”, e todas continuam marcadas no menu. Mesmo visual, teclado e posicionamento do `Dropdown` (portal, abre para cima quando falta espaço, folha inferior em telas ≤ 640px). Para uma única escolha, use `Dropdown`; para poucas opções sempre visíveis, prefira um grupo de `Checkbox`."}}}},d={name:"Padrão",render:()=>{const[e,t]=l.useState([]);return a.jsx(s,{label:"Áreas de interesse",options:o,value:e,onChange:t,placeholder:"Escolha as áreas"})}},r={name:"Com itens selecionados",render:()=>{const[e,t]=l.useState(["design","dev","dados","atendimento"]);return a.jsx(s,{label:"Áreas de interesse",options:o,value:e,onChange:t})}},n={name:"Campo largo (ajusta ao espaço)",decorators:[e=>a.jsx("div",{style:{width:520},children:a.jsx(e,{})})],render:()=>{const[e,t]=l.useState(o.map(B=>B.value));return a.jsx(s,{label:"Áreas de interesse",options:o,value:e,onChange:t})}},m={name:"Com erro",render:()=>{const[e,t]=l.useState([]);return a.jsx(s,{label:"Áreas de interesse",options:o,value:e,onChange:t,required:!0,error:e.length?void 0:"Escolha ao menos uma área."})}},u={name:"Desabilitado",render:()=>a.jsx(s,{label:"Áreas de interesse",options:o,value:["produto"],onChange:()=>{},disabled:!0})},i={name:"Lista vazia",render:()=>{const[e,t]=l.useState([]);return a.jsx(s,{label:"Etiquetas",optional:!0,options:[],value:e,onChange:t,emptyText:"Nenhuma etiqueta cadastrada",emptyIcon:a.jsx(T,{size:24}),emptyAction:a.jsx(F,{variant:"ghost",size:"sm",iconLeft:a.jsx(L,{size:16}),children:"Criar etiqueta"})})}};var c,p,v;d.parameters={...d.parameters,docs:{...(c=d.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'Padrão',
  render: () => {
    const [value, setValue] = useState<string[]>([]);
    return <MultiSelect label="Áreas de interesse" options={interests} value={value} onChange={setValue} placeholder="Escolha as áreas" />;
  }
}`,...(v=(p=d.parameters)==null?void 0:p.docs)==null?void 0:v.source}}};var g,h,b,S,x;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Com itens selecionados',
  render: () => {
    const [value, setValue] = useState<string[]>(['design', 'dev', 'dados', 'atendimento']);
    return <MultiSelect label="Áreas de interesse" options={interests} value={value} onChange={setValue} />;
  }
}`,...(b=(h=r.parameters)==null?void 0:h.docs)==null?void 0:b.source},description:{story:"Altura fixa: as tags que cabem aparecem e o restante vira “+N” (lido como “e mais N selecionados”). Cada tag tem um botão de remover com nome acessível (`removeLabel`).",...(x=(S=r.parameters)==null?void 0:S.docs)==null?void 0:x.description}}};var C,f,j,y,V;n.parameters={...n.parameters,docs:{...(C=n.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Campo largo (ajusta ao espaço)',
  decorators: [S => <div style={{
    width: 520
  }}><S /></div>],
  render: () => {
    const [value, setValue] = useState<string[]>(interests.map(o => o.value));
    return <MultiSelect label="Áreas de interesse" options={interests} value={value} onChange={setValue} />;
  }
}`,...(j=(f=n.parameters)==null?void 0:f.docs)==null?void 0:j.source},description:{story:"Campo largo: cabem mais tags antes do contador. Redimensione a janela para ver o “+N” se ajustar.",...(V=(y=n.parameters)==null?void 0:y.docs)==null?void 0:V.description}}};var E,q,D;m.parameters={...m.parameters,docs:{...(E=m.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'Com erro',
  render: () => {
    const [value, setValue] = useState<string[]>([]);
    return <MultiSelect label="Áreas de interesse" options={interests} value={value} onChange={setValue} required error={value.length ? undefined : 'Escolha ao menos uma área.'} />;
  }
}`,...(D=(q=m.parameters)==null?void 0:q.docs)==null?void 0:D.source}}};var M,z,P;u.parameters={...u.parameters,docs:{...(M=u.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Desabilitado',
  render: () => <MultiSelect label="Áreas de interesse" options={interests} value={['produto']} onChange={() => {}} disabled />
}`,...(P=(z=u.parameters)==null?void 0:z.docs)==null?void 0:P.source}}};var A,N,W,k,w;i.parameters={...i.parameters,docs:{...(A=i.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Lista vazia',
  render: () => {
    const [value, setValue] = useState<string[]>([]);
    return <MultiSelect label="Etiquetas" optional options={[]} value={value} onChange={setValue} emptyText="Nenhuma etiqueta cadastrada" emptyIcon={<Tag size={24} />} emptyAction={<Button variant="ghost" size="sm" iconLeft={<Plus size={16} />}>Criar etiqueta</Button>} />;
  }
}`,...(W=(N=i.parameters)==null?void 0:N.docs)==null?void 0:W.source},description:{story:"Sem opções disponíveis: `emptyText`, `emptyIcon` e `emptyAction` (a ação fecha o menu).",...(w=(k=i.parameters)==null?void 0:k.docs)==null?void 0:w.description}}};const ue=["Default","WithPreselected","WideField","WithError","Disabled","Empty"];export{d as Default,u as Disabled,i as Empty,n as WideField,m as WithError,r as WithPreselected,ue as __namedExportsOrder,me as default};
