import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as u}from"./index-G8LIXM5I.js";import{D as n}from"./Dialog-CnsIHyjz.js";import{B as t}from"./Button-DzZlp9nX.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./X.es-CWyr8Is0.js";import"./IconBase.es-DRzS8A8q.js";import"./cx-2dOUpm6k.js";import"./usePresence-BhcSto-_.js";import"./motion-BfkvTsWa.js";import"./focusable-D-LrAJZI.js";const ee={title:"Components/Dialog",component:n,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{story:{inline:!1,iframeHeight:520}}}},f=({title:s="Confirmação",size:r="md",withActions:N=!0})=>{const[W,i]=u.useState(!1);return e.jsxs("div",{style:{padding:24},children:[e.jsx(t,{onClick:()=>i(!0),children:"Abrir Dialog"}),e.jsx(n,{open:W,onClose:()=>i(!1),title:s,size:r,actions:N?e.jsxs(e.Fragment,{children:[e.jsx(t,{variant:"ghost",onClick:()=>i(!1),children:"Cancelar"}),e.jsx(t,{variant:"primary",onClick:()=>i(!1),children:"Confirmar"})]}):void 0,children:e.jsx("p",{children:"Este é o conteúdo do dialog. Você pode colocar qualquer coisa aqui — formulários, informações ou confirmações."})})]})},l={name:"Padrão",render:()=>e.jsx(f,{})},c={name:"Pequeno",render:()=>e.jsx(f,{title:"Aviso",size:"sm"})},d={name:"Grande",render:()=>e.jsx(f,{title:"Detalhes completos",size:"lg"})},p={name:"Sem ações",render:()=>e.jsx(f,{withActions:!1,title:"Informação"})},m={name:"Destrutivo",render:()=>{const[s,r]=u.useState(!1);return e.jsxs("div",{style:{padding:24},children:[e.jsx(t,{variant:"destructive",onClick:()=>r(!0),children:"Excluir conta"}),e.jsx(n,{open:s,onClose:()=>r(!1),title:"Excluir conta",size:"sm",actions:e.jsxs(e.Fragment,{children:[e.jsx(t,{variant:"ghost",onClick:()=>r(!1),children:"Cancelar"}),e.jsx(t,{variant:"destructive",onClick:()=>r(!1),children:"Excluir permanentemente"})]}),children:e.jsx("p",{children:"Esta ação é irreversível. Todos os seus dados serão excluídos permanentemente."})})]})}},o={name:"Com subtítulo e sem corpo",render:()=>{const[s,r]=u.useState(!1);return e.jsxs("div",{style:{padding:24},children:[e.jsx(t,{onClick:()=>r(!0),children:"Descartar alterações"}),e.jsx(n,{open:s,onClose:()=>r(!1),size:"sm",title:"Descartar alterações?",subtitle:"As edições feitas neste formulário não foram salvas.",actions:e.jsxs(e.Fragment,{children:[e.jsx(t,{variant:"ghost",onClick:()=>r(!1),children:"Continuar editando"}),e.jsx(t,{variant:"primary",onClick:()=>r(!1),children:"Descartar"})]})})]})}},a={name:"Bottom sheet (mobile)",parameters:{viewport:{defaultViewport:"mobile1"}},render:()=>{const[s,r]=u.useState(!1);return e.jsxs("div",{style:{padding:24},children:[e.jsx(t,{onClick:()=>r(!0),children:"Filtrar pedidos"}),e.jsx(n,{open:s,onClose:()=>r(!1),sheet:!0,title:"Filtrar pedidos",subtitle:"Escolha os critérios para refinar a lista.",actions:e.jsxs(e.Fragment,{children:[e.jsx(t,{variant:"ghost",onClick:()=>r(!1),children:"Limpar"}),e.jsx(t,{variant:"primary",onClick:()=>r(!1),children:"Aplicar filtros"})]}),children:e.jsx("p",{children:"Coloque aqui os campos de filtro (status, período, responsável…)."})})]})}};var h,v,g;l.parameters={...l.parameters,docs:{...(h=l.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Padrão',
  render: () => <Template />
}`,...(g=(v=l.parameters)==null?void 0:v.docs)==null?void 0:g.source}}};var x,C,j;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Pequeno',
  render: () => <Template title="Aviso" size="sm" />
}`,...(j=(C=c.parameters)==null?void 0:C.docs)==null?void 0:j.source}}};var B,D,S;d.parameters={...d.parameters,docs:{...(B=d.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Grande',
  render: () => <Template title="Detalhes completos" size="lg" />
}`,...(S=(D=d.parameters)==null?void 0:D.docs)==null?void 0:S.source}}};var k,b,O;p.parameters={...p.parameters,docs:{...(k=p.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Sem ações',
  render: () => <Template withActions={false} title="Informação" />
}`,...(O=(b=p.parameters)==null?void 0:b.docs)==null?void 0:O.source}}};var y,E,A;m.parameters={...m.parameters,docs:{...(y=m.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Destrutivo',
  render: () => {
    const [open, setOpen] = useState(false);
    return <div style={{
      padding: 24
    }}>\r
        <Button variant="destructive" onClick={() => setOpen(true)}>Excluir conta</Button>\r
        <Dialog open={open} onClose={() => setOpen(false)} title="Excluir conta" size="sm" actions={<>\r
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>\r
            <Button variant="destructive" onClick={() => setOpen(false)}>Excluir permanentemente</Button>\r
          </>}>\r
          <p>Esta ação é irreversível. Todos os seus dados serão excluídos permanentemente.</p>\r
        </Dialog>\r
      </div>;
  }
}`,...(A=(E=m.parameters)==null?void 0:E.docs)==null?void 0:A.source}}};var z,q,F,T,w;o.parameters={...o.parameters,docs:{...(z=o.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'Com subtítulo e sem corpo',
  render: () => {
    const [open, setOpen] = useState(false);
    return <div style={{
      padding: 24
    }}>\r
        <Button onClick={() => setOpen(true)}>Descartar alterações</Button>\r
        <Dialog open={open} onClose={() => setOpen(false)} size="sm" title="Descartar alterações?" subtitle="As edições feitas neste formulário não foram salvas." actions={<>\r
            <Button variant="ghost" onClick={() => setOpen(false)}>Continuar editando</Button>\r
            <Button variant="primary" onClick={() => setOpen(false)}>Descartar</Button>\r
          </>} />\r
      </div>;
  }
}`,...(F=(q=o.parameters)==null?void 0:q.docs)==null?void 0:F.source},description:{story:"`subtitle` aparece sob o título e descreve o diálogo para leitores de tela (`aria-describedby`). Sem `children`, o corpo não é renderizado.",...(w=(T=o.parameters)==null?void 0:T.docs)==null?void 0:w.description}}};var L,P,V,G,I;a.parameters={...a.parameters,docs:{...(L=a.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'Bottom sheet (mobile)',
  parameters: {
    viewport: {
      defaultViewport: 'mobile1'
    }
  },
  render: () => {
    const [open, setOpen] = useState(false);
    return <div style={{
      padding: 24
    }}>\r
        <Button onClick={() => setOpen(true)}>Filtrar pedidos</Button>\r
        <Dialog open={open} onClose={() => setOpen(false)} sheet title="Filtrar pedidos" subtitle="Escolha os critérios para refinar a lista." actions={<>\r
            <Button variant="ghost" onClick={() => setOpen(false)}>Limpar</Button>\r
            <Button variant="primary" onClick={() => setOpen(false)}>Aplicar filtros</Button>\r
          </>}>\r
          <p>Coloque aqui os campos de filtro (status, período, responsável…).</p>\r
        </Dialog>\r
      </div>;
  }
}`,...(V=(P=a.parameters)==null?void 0:P.docs)==null?void 0:V.source},description:{story:"`sheet`: em telas de até 640px o diálogo abre ancorado no rodapé (bottom sheet), em largura total.\r\nEm telas maiores, é o diálogo centralizado. Em diálogos estreitos, os botões do rodapé ocupam toda a largura.",...(I=(G=a.parameters)==null?void 0:G.docs)==null?void 0:I.description}}};const re=["Default","Small","Large","NoActions","Destructive","WithSubtitle","BottomSheet"];export{a as BottomSheet,l as Default,m as Destructive,d as Large,p as NoActions,c as Small,o as WithSubtitle,re as __namedExportsOrder,ee as default};
