import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as c}from"./index-G8LIXM5I.js";import{n as Je}from"./DotsThree.es-DWo9wpei.js";import{l as ea}from"./DownloadSimple.es-CmtAWrbR.js";import{n as N}from"./Eye.es-Ec5jsPnv.js";import{f as A}from"./MagnifyingGlass.es-h7twSW_-.js";import{a as v}from"./PencilSimple.es-sGehrDvR.js";import{n as T}from"./Plus.es-DillMI7q.js";import{n as k}from"./Trash.es-BX01x0h0.js";import{s as aa}from"./Wrench.es-Bzd6Udle.js";import{T as d}from"./Table-BbzFguW8.js";import{B as S}from"./Button-DzZlp9nX.js";import{D as h}from"./Dropdown-BXfJy6qh.js";import{I as B}from"./Input-BKXzQUM2.js";import{M as ta}from"./MultiSelect-vgluzB68.js";import{D as oa}from"./DatePicker-sF0BpSH3.js";import{T as sa}from"./Tooltip-BGHg4suF.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IconBase.es-DRzS8A8q.js";import"./CaretDown.es-Bgy2XobF.js";import"./CaretUp.es-C8wJXLHZ.js";import"./FadersHorizontal.es-BlwcuMle.js";import"./Image.es-D7oNfe_M.js";import"./Avatar-D6JW-t02.js";import"./cx-2dOUpm6k.js";import"./Badge-BZ48sNsP.js";import"./Card-B1HYmPRn.js";import"./Checkbox-aIAHr4z9.js";import"./Check.es-DxYwFbca.js";import"./Minus.es-Rv1l4KpP.js";import"./XCircle.es-LiosX12q.js";import"./EmptyState-ByzbtK1J.js";import"./Tray.es-DDjY_7a3.js";import"./Pagination-DWmXsel1.js";import"./CaretLeft.es-cEmbqAef.js";import"./CaretRight.es-2hs_IYfC.js";import"./Popover-DNxtUBoA.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./usePresence-BhcSto-_.js";import"./motion-BfkvTsWa.js";import"./Skeleton-CA47mugP.js";import"./Stack-BAD_aKeo.js";import"./Toggle-BJ3MoOp1.js";import"./FormField-MY80WSbo.js";import"./CheckCircle.es-Do2_eVPK.js";import"./useFloatingMenu-BUxN2XlL.js";import"./Dropdown.module-JRNUruPU.js";import"./X.es-CWyr8Is0.js";import"./CalendarBlank.es-BqMjzbG9.js";import"./focusable-D-LrAJZI.js";const y=[{avatar:"",name:"Produto Alpha",category:"Eletrônicos",price:"R$ 299,00",stock:"42",status:"active",active:!0,link:"Ver detalhes"},{avatar:"",name:"Produto Beta",category:"Vestuário",price:"R$ 89,90",stock:"7",status:"warning",active:!1,link:"Ver detalhes"},{avatar:"",name:"Produto Gamma",category:"Alimentos",price:"R$ 12,50",stock:"150",status:"active",active:!0,link:"Ver detalhes"},{avatar:"",name:"Produto Delta",category:"Livros",price:"R$ 49,00",stock:"0",status:"inactive",active:!1,link:"Ver detalhes"},{avatar:"",name:"Produto Epsilon",category:"Eletrônicos",price:"R$ 1.299,00",stock:"5",status:"active",active:!0,link:"Ver detalhes"}],p={active:{label:"Ativo",status:"success"},inactive:{label:"Inativo",status:"error"},warning:{label:"Pendente",status:"warning"}},nt={title:"Components/Table",component:d,tags:["autodocs"],decorators:[a=>e.jsx("div",{style:{width:"100%"},children:e.jsx(a,{})})],parameters:{layout:"padded",docs:{description:{component:'Tabela de dados configurada por colunas (`type`: text, link, badge, avatar, toggle, actions). Renderiza dentro de um `Card`. Linhas alternam em escala de cinza: a primeira fica cinza (separando-se do cabeçalho) e a seguinte usa a cor da tabela. **A coluna de ações (`type: actions`) é sempre a última e fica fixa à direita; só as demais colunas rolam na horizontal.** Colunas de ações com `render` próprio usam `sticky: "right"`. Para paginar, use a prop `pagination` (rodapé dentro da tabela, com "Mostrando X–Y de Z" e `Pagination`); busca e filtros vão em `toolbar` e ações do cabeçalho em `actions`. Sem linhas, exibe um `EmptyState` (personalize com `empty`).'}}}},D={name:"Padrão",render:()=>{const[a,t]=c.useState(y),o=[{key:"avatar",label:"Foto",type:"avatar",nameKey:"name",width:60},{key:"name",label:"Produto"},{key:"category",label:"Categoria"},{key:"price",label:"Preço"},{key:"status",label:"Status",type:"badge",statusMap:p},{key:"active",label:"Ativo",type:"toggle",width:80,onToggle:(s,l)=>t(r=>r.map(n=>n.name===s.name?{...n,active:l}:n))},{key:"name",label:"Ações",type:"actions",width:120,actionItems:[{icon:e.jsx(N,{size:16}),label:"Visualizar",onClick:s=>alert(`Ver: ${s.name}`)},{icon:e.jsx(v,{size:16}),label:"Editar",onClick:s=>alert(`Editar: ${s.name}`)},{icon:e.jsx(k,{size:16}),label:"Excluir",onClick:s=>alert(`Excluir: ${s.name}`),danger:!0}]}];return e.jsx(d,{title:"Produtos",subtitle:`Mostrando ${a.length} produtos`,columns:o,rows:a})}},$={name:"Ordenável",render:()=>{const[a,t]=c.useState(y),[o,s]=c.useState(),[l,r]=c.useState("asc"),n=m=>{const i=o===m&&l==="asc"?"desc":"asc";s(m),r(i),t(O=>[...O].sort((F,M)=>i==="asc"?String(F[m]).localeCompare(String(M[m])):String(M[m]).localeCompare(String(F[m]))))},g=[{key:"name",label:"Produto",sortable:!0},{key:"category",label:"Categoria",sortable:!0},{key:"price",label:"Preço",sortable:!0},{key:"stock",label:"Estoque",sortable:!0,align:"right"},{key:"status",label:"Status",type:"badge",statusMap:p}];return e.jsx(d,{title:"Produtos",subtitle:"Clique no cabeçalho para ordenar",columns:g,rows:a,onSort:n,sortKey:o,sortDir:l})}},V={name:"Com links",render:()=>{const a=[{key:"name",label:"Produto"},{key:"category",label:"Categoria"},{key:"link",label:"Link",type:"link",onLinkClick:t=>alert(`Abrir: ${t.name}`)},{key:"status",label:"Status",type:"badge",statusMap:p},{key:"name",label:"Ações",type:"actions",width:80,actionItems:[{icon:e.jsx(Je,{size:16}),label:"Mais opções",onClick:t=>alert(t.name)}]}];return e.jsx(d,{title:"Produtos",columns:a,rows:y})}},R={name:"Ações fixas com rolagem",parameters:{docs:{description:{story:"**Regra:** a coluna `actions` fica sempre fixa à direita e só as demais colunas rolam na horizontal. O componente move a coluna de ações para o fim automaticamente, mesmo que ela venha antes no array `columns`. Use uma única coluna `actions` por tabela."}}},render:()=>{const a=[{key:"name",label:"Ações",type:"actions",width:120,actionItems:[{icon:e.jsx(N,{size:16}),label:"Visualizar",onClick:t=>alert(`Ver: ${t.name}`)},{icon:e.jsx(v,{size:16}),label:"Editar",onClick:t=>alert(`Editar: ${t.name}`)},{icon:e.jsx(k,{size:16}),label:"Excluir",onClick:t=>alert(`Excluir: ${t.name}`),danger:!0}]},{key:"avatar",label:"Foto",type:"avatar",nameKey:"name",width:60},{key:"name",label:"Produto",width:200},{key:"category",label:"Categoria",width:180},{key:"price",label:"Preço",width:160},{key:"stock",label:"Estoque",align:"right",width:140},{key:"status",label:"Status",type:"badge",statusMap:p,width:160},{key:"link",label:"Link",type:"link",width:160}];return e.jsx("div",{style:{maxWidth:640},children:e.jsx(d,{title:"Produtos",subtitle:"Role na horizontal: as ações continuam visíveis",columns:a,rows:y,mobileLayout:"scroll"})})}},f={name:"Carregando",render:()=>e.jsx(d,{title:"Produtos",loading:!0,loadingRows:5,rows:[],columns:[{key:"avatar",label:"Foto",type:"avatar",nameKey:"name",width:60},{key:"name",label:"Produto"},{key:"category",label:"Categoria"},{key:"price",label:"Preço"},{key:"status",label:"Status",type:"badge",statusMap:p},{key:"active",label:"Ativo",type:"toggle",width:80},{key:"name",label:"Ações",type:"actions",actionItems:[]}]})},I=e.jsx(sa,{content:"Exportar",children:e.jsx(S,{variant:"outline",iconOnly:!0,iconLeft:e.jsx(ea,{size:20}),"aria-label":"Exportar"})}),na=[{name:"Compressor de ar",code:"PAT-0012",place:"Galpão A",status:"active"},{name:"Empilhadeira",code:"PAT-0031",place:"Doca 2",status:"warning"},{name:"Gerador a diesel",code:"PAT-0047",place:"Casa de força",status:"active"}],ra=[{key:"name",label:"Equipamento",sortable:!0},{key:"code",label:"Patrimônio"},{key:"place",label:"Local"},{key:"status",label:"Status",type:"badge",statusMap:p},{key:"name",label:"Ações",type:"actions",actionItems:[{icon:e.jsx(v,{size:16}),label:"Editar",onClick:()=>{}},{icon:e.jsx(k,{size:16}),label:"Excluir",onClick:()=>{},danger:!0}]}];function Ye({data:a,initialQuery:t="",withRecords:o}){const[s,l]=c.useState(t),[r,n]=c.useState("todos"),g=a.filter(i=>i.name.toLowerCase().includes(s.toLowerCase())&&(r==="todos"||i.status===r)),m=e.jsx(S,{iconLeft:e.jsx(T,{size:20}),children:"Novo equipamento"});return e.jsx(d,{title:"Equipamentos",columns:ra,rows:g,actions:o?e.jsxs(e.Fragment,{children:[I,m]}):void 0,emptyVariant:o?"no-results":"no-records",empty:o?void 0:{icon:e.jsx(aa,{size:40}),title:"Nenhum equipamento cadastrado",description:"Cadastre o primeiro equipamento para acompanhar local, patrimônio e status por aqui.",action:m},onClearFilters:()=>{l(""),n("todos")},search:e.jsx(B,{type:"search","aria-label":"Buscar equipamento",placeholder:"Buscar equipamento",iconLeft:e.jsx(A,{size:20}),value:s,onChange:i=>l(i.target.value)}),filters:[{id:"status",label:"Status",control:i=>e.jsx(h,{...i,value:r,onChange:n,options:[{label:"Todos os status",value:"todos"},{label:"Ativo",value:"active"},{label:"Em manutenção",value:"warning"},{label:"Inativo",value:"inactive"}]})}]})}const P={name:"Vazio: sem cadastros",render:()=>e.jsx(Ye,{data:[],withRecords:!1})},C={name:"Vazio: nenhum resultado",render:()=>e.jsx(Ye,{data:na,initialQuery:"bomba",withRecords:!0})},b=(a,t)=>`data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="${encodeURIComponent(a)}"/><circle cx="28" cy="28" r="9" fill="${encodeURIComponent(t)}"/><path d="M0 80 30 44 50 64 62 52 80 70V80Z" fill="${encodeURIComponent(t)}"/></svg>`,K=[{photos:[b("#cbd5e1","#64748b")],name:"Compressor de ar",code:"PAT-0012",place:"Galpão A",status:"active"},{photos:[b("#d1fae5","#059669"),b("#e0e7ff","#4f46e5"),b("#fef3c7","#d97706")],name:"Empilhadeira",code:"PAT-0031",place:"Doca 2",status:"warning"},{photos:[],name:"Gerador a diesel",code:"PAT-0047",place:"Casa de força",status:"active"},{photos:[b("#fee2e2","#dc2626"),b("#e2e8f0","#475569")],name:"Bomba d’água",code:"PAT-0058",place:"Reservatório",status:"inactive"},{photos:[b("#e0f2fe","#0284c7"),b("#fae8ff","#a21caf"),b("#ecfccb","#65a30d"),b("#ffedd5","#ea580c"),b("#f1f5f9","#334155")],name:"Ponte rolante",code:"PAT-0063",place:"Galpão B",status:"active"}],x={name:"Coluna de fotos",render:()=>e.jsx(d,{title:"Equipamentos",columns:[{key:"photos",label:"Fotos",type:"image",nameKey:"name",width:112},{key:"name",label:"Equipamento"},{key:"code",label:"Patrimônio"},{key:"place",label:"Local"},{key:"status",label:"Status",type:"badge",statusMap:p},{key:"name",label:"Ações",type:"actions",actionItems:[{icon:e.jsx(N,{size:20}),label:"Ver fotos",onClick:()=>{}},{icon:e.jsx(v,{size:20}),label:"Editar",onClick:()=>{}},{icon:e.jsx(k,{size:20}),label:"Excluir",onClick:()=>{},danger:!0}]}],rows:K})},w={name:"Mobile (cards)",decorators:[a=>e.jsx("div",{style:{width:375,maxWidth:"100%",margin:"0 auto"},children:e.jsx(a,{})})],render:()=>{const[a,t]=c.useState([]),[o,s]=c.useState(""),[l,r]=c.useState("todos"),[n,g]=c.useState(1),m=K.filter(i=>i.name.toLowerCase().includes(o.toLowerCase())&&(l==="todos"||i.status===l));return e.jsx(d,{title:"Equipamentos",columns:[{key:"photos",label:"Fotos",type:"image",nameKey:"name",width:112},{key:"name",label:"Equipamento"},{key:"code",label:"Patrimônio"},{key:"place",label:"Local"},{key:"status",label:"Status",type:"badge",statusMap:p},{key:"name",label:"Ações",type:"actions",actionItems:[{icon:e.jsx(N,{size:20}),label:"Ver fotos",onClick:()=>{}},{icon:e.jsx(v,{size:20}),label:"Editar",onClick:()=>{}},{icon:e.jsx(k,{size:20}),label:"Excluir",onClick:()=>{},danger:!0}]}],rows:m,onClearFilters:()=>{s(""),r("todos")},actions:e.jsxs(e.Fragment,{children:[I,e.jsx(S,{iconLeft:e.jsx(T,{size:20}),children:"Novo"})]}),search:e.jsx(B,{type:"search","aria-label":"Buscar equipamento",placeholder:"Buscar",iconLeft:e.jsx(A,{size:20}),value:o,onChange:i=>s(i.target.value)}),filters:[{id:"status",label:"Status",control:i=>e.jsx(h,{...i,value:l,onChange:r,options:[{label:"Todos os status",value:"todos"},{label:"Ativo",value:"active"},{label:"Pendente",value:"warning"},{label:"Inativo",value:"inactive"}]})}],pagination:{page:n,pageSize:5,total:23,onPageChange:g},selection:{selected:a,onChange:t,getId:i=>i.code}})}},z={name:"Mobile com vários filtros",decorators:[a=>e.jsx("div",{style:{width:375,maxWidth:"100%",margin:"0 auto"},children:e.jsx(a,{})})],render:()=>{const[a,t]=c.useState("todos"),[o,s]=c.useState("todos"),l=K.filter(r=>(a==="todos"||r.status===a)&&(o==="todos"||r.place===o));return e.jsx(d,{title:"Equipamentos",columns:[{key:"photos",label:"Fotos",type:"image",nameKey:"name"},{key:"name",label:"Equipamento"},{key:"place",label:"Local"},{key:"status",label:"Status",type:"badge",statusMap:p}],rows:l,activeFilters:(a!=="todos"?1:0)+(o!=="todos"?1:0),onClearFilters:()=>{t("todos"),s("todos")},actions:e.jsxs(e.Fragment,{children:[I,e.jsx(S,{iconLeft:e.jsx(T,{size:20}),children:"Novo"})]}),search:e.jsx(B,{type:"search","aria-label":"Buscar equipamento",placeholder:"Buscar",iconLeft:e.jsx(A,{size:20})}),filters:[{id:"status",label:"Status",control:r=>e.jsx(h,{...r,value:a,onChange:t,options:[{label:"Todos os status",value:"todos"},{label:"Ativo",value:"active"},{label:"Pendente",value:"warning"},{label:"Inativo",value:"inactive"}]})},{id:"place",label:"Local",control:r=>e.jsx(h,{...r,value:o,onChange:s,options:[{label:"Todos os locais",value:"todos"},...[...new Set(K.map(n=>n.place))].map(n=>({label:n,value:n}))]})}]})}},j={name:"Com paginação",render:()=>{const a=Array.from({length:23},(r,n)=>({...y[n%y.length],name:`Produto ${n+1}`})),[t,o]=c.useState(1),s=5,l=[{key:"name",label:"Produto"},{key:"category",label:"Categoria"},{key:"price",label:"Preço"},{key:"status",label:"Status",type:"badge",statusMap:p}];return e.jsx(d,{title:"Produtos",columns:l,rows:a.slice((t-1)*s,t*s),pagination:{page:t,pageSize:s,total:a.length,onPageChange:o}})}},E={name:"Com busca, um filtro e ações",render:()=>{const[a,t]=c.useState(""),[o,s]=c.useState("todos"),l=y.filter(n=>n.name.toLowerCase().includes(a.toLowerCase())&&(o==="todos"||n.status===o)),r=[{key:"name",label:"Produto"},{key:"category",label:"Categoria"},{key:"status",label:"Status",type:"badge",statusMap:p}];return e.jsx(d,{title:"Produtos",columns:r,rows:l,onClearFilters:()=>{t(""),s("todos")},actions:e.jsxs(e.Fragment,{children:[I,e.jsx(S,{iconLeft:e.jsx(T,{size:20}),children:"Novo produto"})]}),search:e.jsx(B,{type:"search","aria-label":"Buscar produto",placeholder:"Buscar produto",iconLeft:e.jsx(A,{size:20}),value:a,onChange:n=>t(n.target.value)}),filters:[{id:"status",label:"Status",control:n=>e.jsx(h,{...n,value:o,onChange:s,options:[{label:"Todos os status",value:"todos"},{label:"Ativo",value:"active"},{label:"Pendente",value:"warning"},{label:"Inativo",value:"inactive"}]})}]})}},q={name:"Com vários filtros (agrupados)",render:()=>{const[a,t]=c.useState(""),[o,s]=c.useState("todos"),[l,r]=c.useState([]),[n,g]=c.useState({start:"",end:""}),m=y.filter(u=>u.name.toLowerCase().includes(a.toLowerCase())&&(o==="todos"||u.status===o)&&(l.length===0||l.includes(u.category))),i=(o!=="todos"?1:0)+(l.length?1:0)+(n.start?1:0),O=()=>{t(""),s("todos"),r([]),g({start:"",end:""})},F=[{key:"name",label:"Produto"},{key:"category",label:"Categoria"},{key:"price",label:"Preço"},{key:"status",label:"Status",type:"badge",statusMap:p}],M=[...new Set(y.map(u=>u.category))].map(u=>({label:u,value:u}));return e.jsx(d,{title:"Produtos",columns:F,rows:m,onClearFilters:O,activeFilters:i,actions:e.jsxs(e.Fragment,{children:[I,e.jsx(S,{iconLeft:e.jsx(T,{size:20}),children:"Novo produto"})]}),search:e.jsx(B,{type:"search","aria-label":"Buscar produto",placeholder:"Buscar produto",iconLeft:e.jsx(A,{size:20}),value:a,onChange:u=>t(u.target.value)}),filters:[{id:"status",label:"Status",control:u=>e.jsx(h,{...u,value:o,onChange:s,options:[{label:"Todos os status",value:"todos"},{label:"Ativo",value:"active"},{label:"Pendente",value:"warning"},{label:"Inativo",value:"inactive"}]})},{id:"category",label:"Categoria",control:u=>e.jsx(ta,{...u,options:M,value:l,onChange:r,placeholder:"Todas as categorias"})},{id:"period",label:"Período de cadastro",control:u=>e.jsx(oa,{...u,mode:"range",value:n,onChange:g})}]})}},L={name:"Seleção de linhas",render:()=>{const[a,t]=c.useState([]);return e.jsx(d,{title:"Produtos",subtitle:`${a.length} selecionado(s)`,columns:[{key:"name",label:"Produto"},{key:"category",label:"Categoria"},{key:"price",label:"Preço"},{key:"stock",label:"Estoque",align:"right"},{key:"status",label:"Status",type:"badge",statusMap:p},{key:"name",label:"Ações",type:"actions",actionItems:[{icon:e.jsx(v,{size:20}),label:"Editar",onClick:()=>{}},{icon:e.jsx(k,{size:20}),label:"Excluir",onClick:()=>{},danger:!0}]}],rows:y,selection:{selected:a,onChange:t,getId:o=>o.name}})}};var Q,G,W;D.parameters={...D.parameters,docs:{...(Q=D.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  name: 'Padrão',
  render: () => {
    const [data, setData] = useState(rows);
    const columns = [{
      key: 'avatar' as const,
      label: 'Foto',
      type: 'avatar' as const,
      nameKey: 'name' as const,
      width: 60
    }, {
      key: 'name' as const,
      label: 'Produto'
    }, {
      key: 'category' as const,
      label: 'Categoria'
    }, {
      key: 'price' as const,
      label: 'Preço'
    }, {
      key: 'status' as const,
      label: 'Status',
      type: 'badge' as const,
      statusMap
    }, {
      key: 'active' as const,
      label: 'Ativo',
      type: 'toggle' as const,
      width: 80,
      onToggle: (row: Product, value: boolean) => setData(d => d.map(r => r.name === row.name ? {
        ...r,
        active: value
      } : r))
    }, {
      key: 'name' as const,
      label: 'Ações',
      type: 'actions' as const,
      width: 120,
      actionItems: [{
        icon: <Eye size={16} />,
        label: 'Visualizar',
        onClick: (r: Product) => alert(\`Ver: \${r.name}\`)
      }, {
        icon: <PencilSimple size={16} />,
        label: 'Editar',
        onClick: (r: Product) => alert(\`Editar: \${r.name}\`)
      }, {
        icon: <Trash size={16} />,
        label: 'Excluir',
        onClick: (r: Product) => alert(\`Excluir: \${r.name}\`),
        danger: true
      }]
    }];
    return <Table title="Produtos" subtitle={\`Mostrando \${data.length} produtos\`} columns={columns} rows={data} />;
  }
}`,...(W=(G=D.parameters)==null?void 0:G.docs)==null?void 0:W.source}}};var U,_,Z;$.parameters={...$.parameters,docs:{...(U=$.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: 'Ordenável',
  render: () => {
    const [data, setData] = useState(rows);
    const [sortKey, setSortKey] = useState<keyof Product | undefined>();
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
    const handleSort = (key: keyof Product) => {
      const dir = sortKey === key && sortDir === 'asc' ? 'desc' : 'asc';
      setSortKey(key);
      setSortDir(dir);
      setData(d => [...d].sort((a, b) => dir === 'asc' ? String(a[key]).localeCompare(String(b[key])) : String(b[key]).localeCompare(String(a[key]))));
    };
    const columns = [{
      key: 'name' as const,
      label: 'Produto',
      sortable: true
    }, {
      key: 'category' as const,
      label: 'Categoria',
      sortable: true
    }, {
      key: 'price' as const,
      label: 'Preço',
      sortable: true
    }, {
      key: 'stock' as const,
      label: 'Estoque',
      sortable: true,
      align: 'right' as const
    }, {
      key: 'status' as const,
      label: 'Status',
      type: 'badge' as const,
      statusMap
    }];
    return <Table title="Produtos" subtitle="Clique no cabeçalho para ordenar" columns={columns} rows={data} onSort={handleSort} sortKey={sortKey} sortDir={sortDir} />;
  }
}`,...(Z=(_=$.parameters)==null?void 0:_.docs)==null?void 0:Z.source}}};var H,X,Y;V.parameters={...V.parameters,docs:{...(H=V.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'Com links',
  render: () => {
    const columns = [{
      key: 'name' as const,
      label: 'Produto'
    }, {
      key: 'category' as const,
      label: 'Categoria'
    }, {
      key: 'link' as const,
      label: 'Link',
      type: 'link' as const,
      onLinkClick: (r: Product) => alert(\`Abrir: \${r.name}\`)
    }, {
      key: 'status' as const,
      label: 'Status',
      type: 'badge' as const,
      statusMap
    }, {
      key: 'name' as const,
      label: 'Ações',
      type: 'actions' as const,
      width: 80,
      actionItems: [{
        icon: <DotsThree size={16} />,
        label: 'Mais opções',
        onClick: (r: Product) => alert(r.name)
      }]
    }];
    return <Table title="Produtos" columns={columns} rows={rows} />;
  }
}`,...(Y=(X=V.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var J,ee,ae;R.parameters={...R.parameters,docs:{...(J=R.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: 'Ações fixas com rolagem',
  parameters: {
    docs: {
      description: {
        story: '**Regra:** a coluna \`actions\` fica sempre fixa à direita e só as demais colunas rolam na horizontal. O componente move a coluna de ações para o fim automaticamente, mesmo que ela venha antes no array \`columns\`. Use uma única coluna \`actions\` por tabela.'
      }
    }
  },
  render: () => {
    const columns = [{
      key: 'name' as const,
      label: 'Ações',
      type: 'actions' as const,
      width: 120,
      actionItems: [{
        icon: <Eye size={16} />,
        label: 'Visualizar',
        onClick: (r: Product) => alert(\`Ver: \${r.name}\`)
      }, {
        icon: <PencilSimple size={16} />,
        label: 'Editar',
        onClick: (r: Product) => alert(\`Editar: \${r.name}\`)
      }, {
        icon: <Trash size={16} />,
        label: 'Excluir',
        onClick: (r: Product) => alert(\`Excluir: \${r.name}\`),
        danger: true
      }]
    }, {
      key: 'avatar' as const,
      label: 'Foto',
      type: 'avatar' as const,
      nameKey: 'name' as const,
      width: 60
    }, {
      key: 'name' as const,
      label: 'Produto',
      width: 200
    }, {
      key: 'category' as const,
      label: 'Categoria',
      width: 180
    }, {
      key: 'price' as const,
      label: 'Preço',
      width: 160
    }, {
      key: 'stock' as const,
      label: 'Estoque',
      align: 'right' as const,
      width: 140
    }, {
      key: 'status' as const,
      label: 'Status',
      type: 'badge' as const,
      statusMap,
      width: 160
    }, {
      key: 'link' as const,
      label: 'Link',
      type: 'link' as const,
      width: 160
    }];
    return <div style={{
      maxWidth: 640
    }}>\r
        <Table title="Produtos" subtitle="Role na horizontal: as ações continuam visíveis" columns={columns} rows={rows} mobileLayout="scroll" />\r
      </div>;
  }
}`,...(ae=(ee=R.parameters)==null?void 0:ee.docs)==null?void 0:ae.source}}};var te,oe,se,ne,re;f.parameters={...f.parameters,docs:{...(te=f.parameters)==null?void 0:te.docs,source:{originalSource:`{
  name: 'Carregando',
  render: () => <Table<Product> title="Produtos" loading loadingRows={5} rows={[]} columns={[{
    key: 'avatar',
    label: 'Foto',
    type: 'avatar',
    nameKey: 'name',
    width: 60
  }, {
    key: 'name',
    label: 'Produto'
  }, {
    key: 'category',
    label: 'Categoria'
  }, {
    key: 'price',
    label: 'Preço'
  }, {
    key: 'status',
    label: 'Status',
    type: 'badge',
    statusMap
  }, {
    key: 'active',
    label: 'Ativo',
    type: 'toggle',
    width: 80
  }, {
    key: 'name',
    label: 'Ações',
    type: 'actions',
    actionItems: []
  }]} />
}`,...(se=(oe=f.parameters)==null?void 0:oe.docs)==null?void 0:se.source},description:{story:"`loading`: linhas de esqueleto no formato de cada coluna (foto, texto, badge, toggle, ações), em vez de um spinner. A tabela não muda de tamanho quando os dados chegam. `loadingRows` define quantas (use o tamanho da página).",...(re=(ne=f.parameters)==null?void 0:ne.docs)==null?void 0:re.description}}};var le,ie,ce,ue,de;P.parameters={...P.parameters,docs:{...(le=P.parameters)==null?void 0:le.docs,source:{originalSource:`{
  name: 'Vazio: sem cadastros',
  render: () => <EquipmentTable data={[]} withRecords={false} />
}`,...(ce=(ie=P.parameters)==null?void 0:ie.docs)==null?void 0:ce.source},description:{story:`**Sem cadastros** (\`emptyVariant="no-records"\`): o módulo ainda não tem registros.\r
Mantém título, busca, filtros e cabeçalho; a área das linhas mostra o ícone do módulo, um título contextual,\r
a orientação do próximo passo e o botão de criação. Busca e filtros ficam **desabilitados** (não há o que\r
buscar) e a ordenação do cabeçalho é desativada. O botão de criação aparece só no estado vazio, sem duplicar\r
no cabeçalho do card.`,...(de=(ue=P.parameters)==null?void 0:ue.docs)==null?void 0:de.description}}};var me,pe,be,ye,ge;C.parameters={...C.parameters,docs:{...(me=C.parameters)==null?void 0:me.docs,source:{originalSource:`{
  name: 'Vazio: nenhum resultado',
  render: () => <EquipmentTable data={equipment} initialQuery="bomba" withRecords />
}`,...(be=(pe=C.parameters)==null?void 0:pe.docs)==null?void 0:be.source},description:{story:'**Nenhum resultado** (`emptyVariant="no-results"`, padrão): a busca ou os filtros não retornaram registros.\r\nÍcone fixo (lupa), igual em todos os módulos; textos padrão sobrescrevíveis por `empty`/`emptyLabels`; com\r\n`onClearFilters`, mostra "Limpar busca e filtros". Busca e filtros continuam ativos. A mensagem é anunciada\r\nao leitor de tela (`role="status"`).',...(ge=(ye=C.parameters)==null?void 0:ye.docs)==null?void 0:ge.description}}};var he,ve,ke,Se,fe;x.parameters={...x.parameters,docs:{...(he=x.parameters)==null?void 0:he.docs,source:{originalSource:`{
  name: 'Coluna de fotos',
  render: () => <Table<Item> title="Equipamentos" columns={[{
    key: 'photos',
    label: 'Fotos',
    type: 'image',
    nameKey: 'name',
    width: 112
  }, {
    key: 'name',
    label: 'Equipamento'
  }, {
    key: 'code',
    label: 'Patrimônio'
  }, {
    key: 'place',
    label: 'Local'
  }, {
    key: 'status',
    label: 'Status',
    type: 'badge',
    statusMap
  }, {
    key: 'name',
    label: 'Ações',
    type: 'actions',
    actionItems: [{
      icon: <Eye size={20} />,
      label: 'Ver fotos',
      onClick: () => {}
    }, {
      icon: <PencilSimple size={20} />,
      label: 'Editar',
      onClick: () => {}
    }, {
      icon: <Trash size={20} />,
      label: 'Excluir',
      onClick: () => {},
      danger: true
    }]
  }]} rows={items} />
}`,...(ke=(ve=x.parameters)==null?void 0:ve.docs)==null?void 0:ke.source},description:{story:"**Coluna de fotos** (`type: 'image'`): miniaturas quadradas empilhadas (até 3; as demais viram “+N”)\r\n(lido como “mais N fotos”); sem foto, um ícone neutro (“Sem foto”). O texto alternativo junta `label` e o\r\nvalor de `nameKey` (“Foto: Compressor de ar”). Para pessoas, use `type: 'avatar'` (círculo com iniciais).\r\nAs ações da linha usam a Tooltip do DS: passe o mouse (desktop) ou foque com Tab.",...(fe=(Se=x.parameters)==null?void 0:Se.docs)==null?void 0:fe.description}}};var Pe,Ce,xe,we,ze;w.parameters={...w.parameters,docs:{...(Pe=w.parameters)==null?void 0:Pe.docs,source:{originalSource:`{
  name: 'Mobile (cards)',
  decorators: [S => <div style={{
    width: 375,
    maxWidth: '100%',
    margin: '0 auto'
  }}><S /></div>],
  render: () => {
    const [selected, setSelected] = useState<string[]>([]);
    const [query, setQuery] = useState('');
    const [status, setStatus] = useState('todos');
    const [page, setPage] = useState(1);
    const shown = items.filter(r => r.name.toLowerCase().includes(query.toLowerCase()) && (status === 'todos' || r.status === status));
    return <Table<Item> title="Equipamentos" columns={[{
      key: 'photos',
      label: 'Fotos',
      type: 'image',
      nameKey: 'name',
      width: 112
    }, {
      key: 'name',
      label: 'Equipamento'
    }, {
      key: 'code',
      label: 'Patrimônio'
    }, {
      key: 'place',
      label: 'Local'
    }, {
      key: 'status',
      label: 'Status',
      type: 'badge',
      statusMap
    }, {
      key: 'name',
      label: 'Ações',
      type: 'actions',
      actionItems: [{
        icon: <Eye size={20} />,
        label: 'Ver fotos',
        onClick: () => {}
      }, {
        icon: <PencilSimple size={20} />,
        label: 'Editar',
        onClick: () => {}
      }, {
        icon: <Trash size={20} />,
        label: 'Excluir',
        onClick: () => {},
        danger: true
      }]
    }]} rows={shown} onClearFilters={() => {
      setQuery('');
      setStatus('todos');
    }} actions={<>{exportButton}<Button iconLeft={<Plus size={20} />}>Novo</Button></>} search={<Input type="search" aria-label="Buscar equipamento" placeholder="Buscar" iconLeft={<MagnifyingGlass size={20} />} value={query} onChange={e => setQuery(e.target.value)} />} filters={[{
      id: 'status',
      label: 'Status',
      control: labelProps => <Dropdown {...labelProps} value={status} onChange={setStatus} options={[{
        label: 'Todos os status',
        value: 'todos'
      }, {
        label: 'Ativo',
        value: 'active'
      }, {
        label: 'Pendente',
        value: 'warning'
      }, {
        label: 'Inativo',
        value: 'inactive'
      }]} />
    }]} pagination={{
      page,
      pageSize: 5,
      total: 23,
      onPageChange: setPage
    }} selection={{
      selected,
      onChange: setSelected,
      getId: r => r.code
    }} />;
  }
}`,...(xe=(Ce=w.parameters)==null?void 0:Ce.docs)==null?void 0:xe.source},description:{story:"**Versão mobile** (`mobileLayout=\"cards\"`, padrão): com até 640px de largura (da própria tabela), cada linha vira\r\num card — foto e título no topo, demais colunas como “rótulo: valor” e ações no rodapé do card. Busca, filtros,\r\nações e paginação continuam iguais. Aqui a tabela está numa área de 375px (largura de celular) para ver no desktop.\r\nUse `card: 'hidden'` em colunas secundárias e `card: 'title'` para escolher o título; `mobileLayout=\"scroll\"`\r\nmantém a rolagem horizontal.",...(ze=(we=w.parameters)==null?void 0:we.docs)==null?void 0:ze.description}}};var je,Ee,qe,Le,Ae;z.parameters={...z.parameters,docs:{...(je=z.parameters)==null?void 0:je.docs,source:{originalSource:`{
  name: 'Mobile com vários filtros',
  decorators: [S => <div style={{
    width: 375,
    maxWidth: '100%',
    margin: '0 auto'
  }}><S /></div>],
  render: () => {
    const [status, setStatus] = useState('todos');
    const [place, setPlace] = useState('todos');
    const shown = items.filter(r => (status === 'todos' || r.status === status) && (place === 'todos' || r.place === place));
    return <Table<Item> title="Equipamentos" columns={[{
      key: 'photos',
      label: 'Fotos',
      type: 'image',
      nameKey: 'name'
    }, {
      key: 'name',
      label: 'Equipamento'
    }, {
      key: 'place',
      label: 'Local'
    }, {
      key: 'status',
      label: 'Status',
      type: 'badge',
      statusMap
    }]} rows={shown} activeFilters={(status !== 'todos' ? 1 : 0) + (place !== 'todos' ? 1 : 0)} onClearFilters={() => {
      setStatus('todos');
      setPlace('todos');
    }} actions={<>{exportButton}<Button iconLeft={<Plus size={20} />}>Novo</Button></>} search={<Input type="search" aria-label="Buscar equipamento" placeholder="Buscar" iconLeft={<MagnifyingGlass size={20} />} />} filters={[{
      id: 'status',
      label: 'Status',
      control: labelProps => <Dropdown {...labelProps} value={status} onChange={setStatus} options={[{
        label: 'Todos os status',
        value: 'todos'
      }, {
        label: 'Ativo',
        value: 'active'
      }, {
        label: 'Pendente',
        value: 'warning'
      }, {
        label: 'Inativo',
        value: 'inactive'
      }]} />
    }, {
      id: 'place',
      label: 'Local',
      control: labelProps => <Dropdown {...labelProps} value={place} onChange={setPlace} options={[{
        label: 'Todos os locais',
        value: 'todos'
      }, ...[...new Set(items.map(i => i.place))].map(pl => ({
        label: pl,
        value: pl
      }))]} />
    }]} />;
  }
}`,...(qe=(Ee=z.parameters)==null?void 0:Ee.docs)==null?void 0:qe.source},description:{story:`**Mobile com vários filtros**: busca na 1ª linha; o botão “Filtros” divide a 2ª linha com exportar e o botão\r
principal e **mantém o texto** quando cabe. Se não couber (mais ações ou rótulos longos), vira só ícone (44px),\r
com o texto disponível para leitor de tela.`,...(Ae=(Le=z.parameters)==null?void 0:Le.docs)==null?void 0:Ae.description}}};var Te,Be,Ie,Fe,Me;j.parameters={...j.parameters,docs:{...(Te=j.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  name: 'Com paginação',
  render: () => {
    const all = Array.from({
      length: 23
    }, (_, i) => ({
      ...rows[i % rows.length],
      name: \`Produto \${i + 1}\`
    }));
    const [page, setPage] = useState(1);
    const pageSize = 5;
    const columns = [{
      key: 'name' as const,
      label: 'Produto'
    }, {
      key: 'category' as const,
      label: 'Categoria'
    }, {
      key: 'price' as const,
      label: 'Preço'
    }, {
      key: 'status' as const,
      label: 'Status',
      type: 'badge' as const,
      statusMap
    }];
    return <Table title="Produtos" columns={columns} rows={all.slice((page - 1) * pageSize, page * pageSize)} pagination={{
      page,
      pageSize,
      total: all.length,
      onPageChange: setPage
    }} />;
  }
}`,...(Ie=(Be=j.parameters)==null?void 0:Be.docs)==null?void 0:Ie.source},description:{story:"Paginação no rodapé da tabela (`pagination`): `rows` recebe só a página atual. O intervalo é anunciado (`aria-live`).",...(Me=(Fe=j.parameters)==null?void 0:Fe.docs)==null?void 0:Me.description}}};var De,$e,Ve,Re,Ke;E.parameters={...E.parameters,docs:{...(De=E.parameters)==null?void 0:De.docs,source:{originalSource:`{
  name: 'Com busca, um filtro e ações',
  render: () => {
    const [query, setQuery] = useState('');
    const [status, setStatus] = useState('todos');
    const filtered = rows.filter(r => r.name.toLowerCase().includes(query.toLowerCase()) && (status === 'todos' || r.status === status));
    const columns = [{
      key: 'name' as const,
      label: 'Produto'
    }, {
      key: 'category' as const,
      label: 'Categoria'
    }, {
      key: 'status' as const,
      label: 'Status',
      type: 'badge' as const,
      statusMap
    }];
    return <Table title="Produtos" columns={columns} rows={filtered} onClearFilters={() => {
      setQuery('');
      setStatus('todos');
    }} actions={<>{exportButton}<Button iconLeft={<Plus size={20} />}>Novo produto</Button></>} search={<Input type="search" aria-label="Buscar produto" placeholder="Buscar produto" iconLeft={<MagnifyingGlass size={20} />} value={query} onChange={e => setQuery(e.target.value)} />} filters={[{
      id: 'status',
      label: 'Status',
      control: labelProps => <Dropdown {...labelProps} value={status} onChange={setStatus} options={[{
        label: 'Todos os status',
        value: 'todos'
      }, {
        label: 'Ativo',
        value: 'active'
      }, {
        label: 'Pendente',
        value: 'warning'
      }, {
        label: 'Inativo',
        value: 'inactive'
      }]} />
    }]} />;
  }
}`,...(Ve=($e=E.parameters)==null?void 0:$e.docs)==null?void 0:Ve.source},description:{story:"Busca, **um filtro** e ações **na mesma linha**: com um filtro só, ele aparece direto na linha (`filters` com\r\num item). As ações ficam à direita; **Exportar é só ícone** (`iconOnly` + Tooltip + `aria-label`).",...(Ke=(Re=E.parameters)==null?void 0:Re.docs)==null?void 0:Ke.description}}};var Ne,Oe,Qe,Ge,We;q.parameters={...q.parameters,docs:{...(Ne=q.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
  name: 'Com vários filtros (agrupados)',
  render: () => {
    const [query, setQuery] = useState('');
    const [status, setStatus] = useState('todos');
    const [categories, setCategories] = useState<string[]>([]);
    const [period, setPeriod] = useState({
      start: '',
      end: ''
    });
    const filtered = rows.filter(r => r.name.toLowerCase().includes(query.toLowerCase()) && (status === 'todos' || r.status === status) && (categories.length === 0 || categories.includes(r.category)));
    const active = (status !== 'todos' ? 1 : 0) + (categories.length ? 1 : 0) + (period.start ? 1 : 0);
    const clear = () => {
      setQuery('');
      setStatus('todos');
      setCategories([]);
      setPeriod({
        start: '',
        end: ''
      });
    };
    const columns = [{
      key: 'name' as const,
      label: 'Produto'
    }, {
      key: 'category' as const,
      label: 'Categoria'
    }, {
      key: 'price' as const,
      label: 'Preço'
    }, {
      key: 'status' as const,
      label: 'Status',
      type: 'badge' as const,
      statusMap
    }];
    const categoryOptions = [...new Set(rows.map(r => r.category))].map(c => ({
      label: c,
      value: c
    }));
    return <Table title="Produtos" columns={columns} rows={filtered} onClearFilters={clear} activeFilters={active} actions={<>{exportButton}<Button iconLeft={<Plus size={20} />}>Novo produto</Button></>} search={<Input type="search" aria-label="Buscar produto" placeholder="Buscar produto" iconLeft={<MagnifyingGlass size={20} />} value={query} onChange={e => setQuery(e.target.value)} />} filters={[{
      id: 'status',
      label: 'Status',
      control: labelProps => <Dropdown {...labelProps} value={status} onChange={setStatus} options={[{
        label: 'Todos os status',
        value: 'todos'
      }, {
        label: 'Ativo',
        value: 'active'
      }, {
        label: 'Pendente',
        value: 'warning'
      }, {
        label: 'Inativo',
        value: 'inactive'
      }]} />
    }, {
      id: 'category',
      label: 'Categoria',
      control: labelProps => <MultiSelect {...labelProps} options={categoryOptions} value={categories} onChange={setCategories} placeholder="Todas as categorias" />
    }, {
      id: 'period',
      label: 'Período de cadastro',
      control: labelProps => <DatePicker {...labelProps} mode="range" value={period} onChange={setPeriod} />
    }]} />;
  }
}`,...(Qe=(Oe=q.parameters)==null?void 0:Oe.docs)==null?void 0:Qe.source},description:{story:"**Dois ou mais filtros**: ficam agrupados no botão “Filtros” (ícone `FadersHorizontal`), que abre um painel com\r\ntodos eles (cada um com rótulo visível) e “Limpar filtros”. O botão mostra quantos estão aplicados\r\n(`activeFilters`). Busca e ações continuam na mesma linha.",...(We=(Ge=q.parameters)==null?void 0:Ge.docs)==null?void 0:We.description}}};var Ue,_e,Ze,He,Xe;L.parameters={...L.parameters,docs:{...(Ue=L.parameters)==null?void 0:Ue.docs,source:{originalSource:`{
  name: 'Seleção de linhas',
  render: () => {
    const [selected, setSelected] = useState<string[]>([]);
    return <Table title="Produtos" subtitle={\`\${selected.length} selecionado(s)\`} columns={[{
      key: 'name' as const,
      label: 'Produto'
    }, {
      key: 'category' as const,
      label: 'Categoria'
    }, {
      key: 'price' as const,
      label: 'Preço'
    }, {
      key: 'stock' as const,
      label: 'Estoque',
      align: 'right' as const
    }, {
      key: 'status' as const,
      label: 'Status',
      type: 'badge' as const,
      statusMap
    }, {
      key: 'name' as const,
      label: 'Ações',
      type: 'actions' as const,
      actionItems: [{
        icon: <PencilSimple size={20} />,
        label: 'Editar',
        onClick: () => {}
      }, {
        icon: <Trash size={20} />,
        label: 'Excluir',
        onClick: () => {},
        danger: true
      }]
    }]} rows={rows} selection={{
      selected,
      onChange: setSelected,
      getId: r => r.name
    }} />;
  }
}`,...(Ze=(_e=L.parameters)==null?void 0:_e.docs)==null?void 0:Ze.source},description:{story:"**Seleção de linhas** (`selection`): a própria tabela coloca o checkbox — no desktop, coluna à esquerda com\r\n“selecionar todos” no cabeçalho (com estado intermediário); no celular (cards), na linha do título do card, com a\r\nbarra “Selecionar todos” no topo. Linhas selecionadas ganham o fundo da marca. O estado fica no pai.",...(Xe=(He=L.parameters)==null?void 0:He.docs)==null?void 0:Xe.description}}};const rt=["Default","Sortable","WithLinks","StickyActions","Loading","EmptyNoRecords","EmptyNoResults","PhotoColumn","Mobile","MobileGroupedFilters","WithPagination","WithToolbar","WithGroupedFilters","Selection"];export{D as Default,P as EmptyNoRecords,C as EmptyNoResults,f as Loading,w as Mobile,z as MobileGroupedFilters,x as PhotoColumn,L as Selection,$ as Sortable,R as StickyActions,q as WithGroupedFilters,V as WithLinks,j as WithPagination,E as WithToolbar,rt as __namedExportsOrder,nt as default};
