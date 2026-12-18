import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as d}from"./index-G8LIXM5I.js";import{n as u}from"./DotsThree.es-DWo9wpei.js";import{n as x}from"./House.es--iiXQ3_L.js";import{B as n,c as z,p as f,n as g}from"./BottomNav-DiJf-EqC.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IconBase.es-DRzS8A8q.js";const B={title:"Components/BottomNav",component:n,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:'Navegação inferior do app, para celular. Até 5 destinos com ícone e texto; o último pode abrir o menu completo ("Mais").'}}}},o={name:"Padrão",render:()=>{const[m,c]=d.useState("inicio"),t=(s,l,p)=>({id:s,label:l,icon:p,active:m===s});return e.jsx("div",{style:{minHeight:"240px"},children:e.jsx(n,{onSelect:c,items:[t("inicio","Início",e.jsx(x,{size:24})),t("orcamentos","Orçamentos",e.jsx(z,{size:24})),t("notas","Notas",e.jsx(f,{size:24})),t("pessoal","Pessoal",e.jsx(g,{size:24})),t("mais","Mais",e.jsx(u,{size:24,weight:"bold"}))]})})}};var i,a,r;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Padrão',
  render: () => {
    const [atual, setAtual] = useState('inicio');
    const item = (id: string, label: string, icon: JSX.Element) => ({
      id,
      label,
      icon,
      active: atual === id
    });
    return <div style={{
      minHeight: '240px'
    }}>\r
        <BottomNav onSelect={setAtual} items={[item('inicio', 'Início', <House size={24} />), item('orcamentos', 'Orçamentos', <Storefront size={24} />), item('notas', 'Notas', <Receipt size={24} />), item('pessoal', 'Pessoal', <UsersThree size={24} />), item('mais', 'Mais', <DotsThree size={24} weight="bold" />)]} />\r
      </div>;
  }
}`,...(r=(a=o.parameters)==null?void 0:a.docs)==null?void 0:r.source}}};const E=["Padrao"];export{o as Padrao,E as __namedExportsOrder,B as default};
