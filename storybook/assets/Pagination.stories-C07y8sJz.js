import{j as c}from"./jsx-runtime-Cf8x2fCZ.js";import{r as u}from"./index-G8LIXM5I.js";import{P as o}from"./Pagination-DWmXsel1.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./CaretLeft.es-cEmbqAef.js";import"./IconBase.es-DRzS8A8q.js";import"./CaretRight.es-2hs_IYfC.js";import"./Button-DzZlp9nX.js";const E={title:"Components/Pagination",component:o,tags:["autodocs"],parameters:{docs:{description:{component:"Navegação entre páginas de listas e tabelas. Compõe `Button`. Não renderiza nada se houver só uma página."}}}},e={name:"Padrão",render:()=>{const[t,n]=u.useState(6);return c.jsx(o,{page:t,pageCount:20,onPageChange:n})}},a={name:"Poucas páginas",render:()=>{const[t,n]=u.useState(1);return c.jsx(o,{page:t,pageCount:4,onPageChange:n})}};var r,s,p;e.parameters={...e.parameters,docs:{...(r=e.parameters)==null?void 0:r.docs,source:{originalSource:`{
  name: 'Padrão',
  render: () => {
    const [page, setPage] = useState(6);
    return <Pagination page={page} pageCount={20} onPageChange={setPage} />;
  }
}`,...(p=(s=e.parameters)==null?void 0:s.docs)==null?void 0:p.source}}};var g,m,i;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Poucas páginas',
  render: () => {
    const [page, setPage] = useState(1);
    return <Pagination page={page} pageCount={4} onPageChange={setPage} />;
  }
}`,...(i=(m=a.parameters)==null?void 0:m.docs)==null?void 0:i.source}}};const v=["Default","FewPages"];export{e as Default,a as FewPages,v as __namedExportsOrder,E as default};
