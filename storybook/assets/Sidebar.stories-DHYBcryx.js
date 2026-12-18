import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as a}from"./index-G8LIXM5I.js";import{n as P}from"./ChartBar.es-BJ033CO1.js";import{s as U}from"./FileText.es-DGoPc6wb.js";import{n as F}from"./Gear.es-I0viOQWf.js";import{n as $}from"./SquaresFour.es-DR18W3Bs.js";import{n as B}from"./Users.es-DY03Prut.js";import{S as s}from"./Sidebar-C868rwM4.js";import{C as _}from"./Card-B1HYmPRn.js";import{S as H}from"./Stack-BAD_aKeo.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IconBase.es-DRzS8A8q.js";import"./CaretDown.es-Bgy2XobF.js";import"./CaretLeft.es-cEmbqAef.js";import"./CaretRight.es-2hs_IYfC.js";import"./Sun.es-DD27uc_q.js";import"./Avatar-D6JW-t02.js";import"./cx-2dOUpm6k.js";import"./Tooltip-BGHg4suF.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./Popover-DNxtUBoA.js";import"./usePresence-BhcSto-_.js";import"./motion-BfkvTsWa.js";const m=[{id:"dashboard",label:"Dashboard",icon:e.jsx($,{size:20})},{id:"users",label:"Usuários",icon:e.jsx(B,{size:20}),dot:!0,dotLabel:"Novos usuários"},{id:"reports",label:"Relatórios",icon:e.jsx(U,{size:20})},{id:"settings",label:"Configurações",icon:e.jsx(F,{size:20})}],d={full:e.jsx("strong",{style:{fontFamily:"var(--font-display)",fontSize:"var(--font-size-xl)",color:"var(--color-nav-text)"},children:"Produto"}),icon:e.jsx("strong",{style:{fontFamily:"var(--font-display)",fontSize:"var(--font-size-xl)",color:"var(--color-nav-text)"},children:"P"})},l={name:"Maria Silva",email:"maria@exemplo.com"};function p({children:o}){return e.jsx("div",{style:{display:"flex",height:"100vh",width:"100%",background:"var(--color-bg-default)",overflow:"hidden"},children:o})}function u({title:o}){return e.jsx("main",{style:{flex:1,padding:"var(--spacing-xl)"},children:e.jsxs(H,{gap:"lg",children:[e.jsx("h1",{style:{margin:0,fontSize:"var(--font-size-2xl)",color:"var(--color-text-secondary)"},children:o}),e.jsx(_,{title:"Conteúdo",subtitle:"Área principal da página",children:"Conteúdo de exemplo."})]})})}const v="v1.0.0",Se={title:"Components/Sidebar",component:s,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:'Navegação lateral recolhível para áreas logadas. Recebe `items`, `logo` e `user` por props; permissões por papel são aplicadas pelo produto antes de passar `items`. Itens com `children` viram grupos recolhíveis; `themeToggle` e `version` aparecem no pé; `variant="menu"` serve ao painel de menu mobile.'}}}},g={name:"Aberta",render:()=>e.jsxs(p,{children:[e.jsx(s,{items:m,logo:d,user:l,onLogout:()=>{},version:v,open:!0,activeItem:"dashboard"}),e.jsx(u,{title:"Dashboard"})]})},b={name:"Recolhida",render:()=>e.jsxs(p,{children:[e.jsx(s,{items:m,logo:d,user:l,onLogout:()=>{},version:v,open:!1,activeItem:"dashboard"}),e.jsx(u,{title:"Dashboard"})]})},h={name:"Interativa",render:()=>{var i;const[o,t]=a.useState(!0),[r,c]=a.useState("dashboard"),n=((i=m.find(j=>j.id===r))==null?void 0:i.label)??"";return e.jsxs(p,{children:[e.jsx(s,{items:m,logo:d,user:l,onLogout:()=>{},version:v,open:o,onToggle:()=>t(j=>!j),activeItem:r,onNavClick:c}),e.jsx(u,{title:n})]})}},y=[{id:"dashboard",label:"Dashboard",icon:e.jsx($,{size:20})},{id:"reports",label:"Relatórios",icon:e.jsx(P,{size:20}),children:[{id:"reports-sales",label:"Vendas"},{id:"reports-customers",label:"Clientes"},{id:"reports-billing",label:"Faturamento"}]},{id:"users",label:"Usuários",icon:e.jsx(B,{size:20})},{id:"settings",label:"Configurações",icon:e.jsx(F,{size:20})}],J=y.flatMap(o=>[{id:o.id,label:o.label},...o.children??[]]),x={name:"Grupos com subitens",parameters:{docs:{description:{story:'Itens com `children` viram grupos recolhíveis (`aria-expanded`/`aria-controls`, subitens em `role="group"`). O grupo que contém o item ativo abre sozinho. Com o menu recolhido, clicar no grupo abre o menu e expande o grupo.'}}},render:()=>{var n;const[o,t]=a.useState(!0),[r,c]=a.useState("reports-sales");return e.jsxs(p,{children:[e.jsx(s,{items:y,logo:d,user:l,onLogout:()=>{},version:v,open:o,onToggle:()=>t(i=>!i),activeItem:r,onNavClick:c}),e.jsx(u,{title:((n=J.find(i=>i.id===r))==null?void 0:n.label)??""})]})}},f={name:"Seletor de tema e versão",parameters:{docs:{description:{story:"`themeToggle` exibe um controle segmentado Claro/Escuro (`aria-pressed`) abaixo do usuário; recolhido, mostra só os ícones. Os textos vêm de `themeToggle.labels` (padrão em pt-BR). `version` aparece em texto pequeno no fim do menu."}}},render:()=>{const[o,t]=a.useState(!0),[r,c]=a.useState(!1);return e.jsxs(p,{children:[e.jsx(s,{items:m,logo:d,user:l,onLogout:()=>{},activeItem:"dashboard",open:o,onToggle:()=>t(n=>!n),themeToggle:{dark:r,onChange:c},version:"v1.0.0"}),e.jsx(u,{title:r?"Tema escuro selecionado":"Tema claro selecionado"})]})}},S={name:"Variante menu (mobile)",parameters:{viewport:{defaultViewport:"mobile1"},docs:{description:{story:'`variant="menu"`: só a lista de links, em largura total e sempre aberta, para o painel aberto abaixo do header no mobile. Sem logo e sem botão de recolher (ficam no header); usuário e saída ficam no pé.'}}},render:()=>{const[o,t]=a.useState("dashboard");return e.jsx("div",{style:{width:"100%",maxWidth:400,background:"var(--color-bg-default)"},children:e.jsx(s,{variant:"menu",items:y,logo:d,user:l,onLogout:()=>{},version:v,activeItem:o,onNavClick:t})})}};var C,L,A;g.parameters={...g.parameters,docs:{...(C=g.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Aberta',
  render: () => <AppLayout>\r
      <Sidebar items={items} logo={logo} user={user} onLogout={() => undefined} version={version} open activeItem="dashboard" />\r
      <Content title="Dashboard" />\r
    </AppLayout>
}`,...(A=(L=g.parameters)==null?void 0:L.docs)==null?void 0:A.source}}};var k,I,T;b.parameters={...b.parameters,docs:{...(k=b.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Recolhida',
  render: () => <AppLayout>\r
      <Sidebar items={items} logo={logo} user={user} onLogout={() => undefined} version={version} open={false} activeItem="dashboard" />\r
      <Content title="Dashboard" />\r
    </AppLayout>
}`,...(T=(I=b.parameters)==null?void 0:I.docs)==null?void 0:T.source}}};var z,O,D;h.parameters={...h.parameters,docs:{...(z=h.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'Interativa',
  render: () => {
    const [open, setOpen] = useState(true);
    const [active, setActive] = useState('dashboard');
    const current = items.find(i => i.id === active)?.label ?? '';
    return <AppLayout>\r
        <Sidebar items={items} logo={logo} user={user} onLogout={() => undefined} version={version} open={open} onToggle={() => setOpen(o => !o)} activeItem={active} onNavClick={setActive} />\r
        <Content title={current} />\r
      </AppLayout>;
  }
}`,...(D=(O=h.parameters)==null?void 0:O.docs)==null?void 0:D.source}}};var V,W,w;x.parameters={...x.parameters,docs:{...(V=x.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'Grupos com subitens',
  parameters: {
    docs: {
      description: {
        story: 'Itens com \`children\` viram grupos recolhíveis (\`aria-expanded\`/\`aria-controls\`, subitens em \`role="group"\`). ' + 'O grupo que contém o item ativo abre sozinho. Com o menu recolhido, clicar no grupo abre o menu e expande o grupo.'
      }
    }
  },
  render: () => {
    const [open, setOpen] = useState(true);
    const [active, setActive] = useState('reports-sales');
    return <AppLayout>\r
        <Sidebar items={itemsWithGroups} logo={logo} user={user} onLogout={() => undefined} version={version} open={open} onToggle={() => setOpen(o => !o)} activeItem={active} onNavClick={setActive} />\r
        <Content title={allLabels.find(i => i.id === active)?.label ?? ''} />\r
      </AppLayout>;
  }
}`,...(w=(W=x.parameters)==null?void 0:W.docs)==null?void 0:w.source}}};var N,R,G;f.parameters={...f.parameters,docs:{...(N=f.parameters)==null?void 0:N.docs,source:{originalSource:`{
  name: 'Seletor de tema e versão',
  parameters: {
    docs: {
      description: {
        story: '\`themeToggle\` exibe um controle segmentado Claro/Escuro (\`aria-pressed\`) abaixo do usuário; recolhido, mostra só os ícones. ' + 'Os textos vêm de \`themeToggle.labels\` (padrão em pt-BR). \`version\` aparece em texto pequeno no fim do menu.'
      }
    }
  },
  render: () => {
    const [open, setOpen] = useState(true);
    const [dark, setDark] = useState(false);
    return <AppLayout>\r
        <Sidebar items={items} logo={logo} user={user} onLogout={() => undefined} activeItem="dashboard" open={open} onToggle={() => setOpen(o => !o)} themeToggle={{
        dark,
        onChange: setDark
      }} version="v1.0.0" />\r
        <Content title={dark ? 'Tema escuro selecionado' : 'Tema claro selecionado'} />\r
      </AppLayout>;
  }
}`,...(G=(R=f.parameters)==null?void 0:R.docs)==null?void 0:G.source}}};var E,q,M;S.parameters={...S.parameters,docs:{...(E=S.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'Variante menu (mobile)',
  parameters: {
    viewport: {
      defaultViewport: 'mobile1'
    },
    docs: {
      description: {
        story: '\`variant="menu"\`: só a lista de links, em largura total e sempre aberta, para o painel aberto abaixo do header no mobile. ' + 'Sem logo e sem botão de recolher (ficam no header); usuário e saída ficam no pé.'
      }
    }
  },
  render: () => {
    const [active, setActive] = useState('dashboard');
    return <div style={{
      width: '100%',
      maxWidth: 400,
      background: 'var(--color-bg-default)'
    }}>\r
        <Sidebar variant="menu" items={itemsWithGroups} logo={logo} user={user} onLogout={() => undefined} version={version} activeItem={active} onNavClick={setActive} />\r
      </div>;
  }
}`,...(M=(q=S.parameters)==null?void 0:q.docs)==null?void 0:M.source}}};const je=["Open","Closed","Interactive","WithGroups","WithThemeAndVersion","MenuVariant"];export{b as Closed,h as Interactive,S as MenuVariant,g as Open,x as WithGroups,f as WithThemeAndVersion,je as __namedExportsOrder,Se as default};
