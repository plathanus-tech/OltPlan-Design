import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{T as o}from"./Tooltip-BGHg4suF.js";import{B as t}from"./Button-DzZlp9nX.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./cx-2dOUpm6k.js";const L={title:"Components/Tooltip",component:o,tags:["autodocs"],decorators:[D=>e.jsx("div",{style:{padding:60,display:"flex",justifyContent:"center"},children:e.jsx(D,{})})]},a={name:"Acima",args:{content:"Dica acima",placement:"top",children:e.jsx(t,{variant:"secondary",children:"Passe o mouse"})}},s={name:"Abaixo",args:{content:"Dica abaixo",placement:"bottom",children:e.jsx(t,{variant:"secondary",children:"Passe o mouse"})}},r={name:"À esquerda",args:{content:"Dica à esquerda",placement:"left",children:e.jsx(t,{variant:"secondary",children:"Passe o mouse"})}},n={name:"À direita",args:{content:"Dica à direita",placement:"right",children:e.jsx(t,{variant:"secondary",children:"Passe o mouse"})}},i={name:"Todas as posições",render:()=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:40,padding:60},children:[e.jsx(o,{content:"Topo",placement:"top",children:e.jsx(t,{size:"sm",children:"Top"})}),e.jsx(o,{content:"Direita",placement:"right",children:e.jsx(t,{size:"sm",children:"Right"})}),e.jsx(o,{content:"Esquerda",placement:"left",children:e.jsx(t,{size:"sm",children:"Left"})}),e.jsx(o,{content:"Baixo",placement:"bottom",children:e.jsx(t,{size:"sm",children:"Bottom"})})]})};var c,m,p;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'Acima',
  args: {
    content: 'Dica acima',
    placement: 'top',
    children: <Button variant="secondary">Passe o mouse</Button>
  }
}`,...(p=(m=a.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var d,l,u;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Abaixo',
  args: {
    content: 'Dica abaixo',
    placement: 'bottom',
    children: <Button variant="secondary">Passe o mouse</Button>
  }
}`,...(u=(l=s.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var g,h,x;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'À esquerda',
  args: {
    content: 'Dica à esquerda',
    placement: 'left',
    children: <Button variant="secondary">Passe o mouse</Button>
  }
}`,...(x=(h=r.parameters)==null?void 0:h.docs)==null?void 0:x.source}}};var B,T,f;n.parameters={...n.parameters,docs:{...(B=n.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'À direita',
  args: {
    content: 'Dica à direita',
    placement: 'right',
    children: <Button variant="secondary">Passe o mouse</Button>
  }
}`,...(f=(T=n.parameters)==null?void 0:T.docs)==null?void 0:f.source}}};var j,y,v;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Todas as posições',
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 40,
    padding: 60
  }}>\r
      <Tooltip content="Topo" placement="top"><Button size="sm">Top</Button></Tooltip>\r
      <Tooltip content="Direita" placement="right"><Button size="sm">Right</Button></Tooltip>\r
      <Tooltip content="Esquerda" placement="left"><Button size="sm">Left</Button></Tooltip>\r
      <Tooltip content="Baixo" placement="bottom"><Button size="sm">Bottom</Button></Tooltip>\r
    </div>
}`,...(v=(y=i.parameters)==null?void 0:y.docs)==null?void 0:v.source}}};const _=["Top","Bottom","Left","Right","AllPlacements"];export{i as AllPlacements,s as Bottom,r as Left,n as Right,a as Top,_ as __namedExportsOrder,L as default};
