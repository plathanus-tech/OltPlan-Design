import{j as p}from"./jsx-runtime-Cf8x2fCZ.js";import{r as l}from"./index-G8LIXM5I.js";import{C as o}from"./ChoiceCard-Deko_XuE.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Check.es-DxYwFbca.js";import"./IconBase.es-DRzS8A8q.js";import"./cx-2dOUpm6k.js";const x={title:"Components/ChoiceCard",component:o,tags:["autodocs"],parameters:{docs:{description:{component:"Escolha de uma opção entre cartões grandes (perfil, plano). Grupo de rádio com o cartão inteiro clicável."}}}},e={name:"Padrão",render:()=>{const[n,d]=l.useState("mei");return p.jsx(o,{name:"perfil",label:"O que você quer cadastrar?",value:n,onChange:d,options:[{value:"mei",title:"MEI",description:"Microempreendedor individual"},{value:"emp",title:"Empregador doméstico",description:"Tenho trabalhador em casa"}]})}},r={name:"Com erro",render:()=>p.jsx(o,{name:"perfil2",label:"O que você quer cadastrar?",error:"Escolha uma opção para continuar.",options:[{value:"mei",title:"MEI"},{value:"emp",title:"Empregador doméstico"}]})};var a,t,i;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  name: 'Padrão',
  render: () => {
    const [v, setV] = useState('mei');
    return <ChoiceCardGroup name="perfil" label="O que você quer cadastrar?" value={v} onChange={setV} options={[{
      value: 'mei',
      title: 'MEI',
      description: 'Microempreendedor individual'
    }, {
      value: 'emp',
      title: 'Empregador doméstico',
      description: 'Tenho trabalhador em casa'
    }]} />;
  }
}`,...(i=(t=e.parameters)==null?void 0:t.docs)==null?void 0:i.source}}};var s,m,c;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  name: 'Com erro',
  render: () => <ChoiceCardGroup name="perfil2" label="O que você quer cadastrar?" error="Escolha uma opção para continuar." options={[{
    value: 'mei',
    title: 'MEI'
  }, {
    value: 'emp',
    title: 'Empregador doméstico'
  }]} />
}`,...(c=(m=r.parameters)==null?void 0:m.docs)==null?void 0:c.source}}};const b=["Padrao","ComErro"];export{r as ComErro,e as Padrao,b as __namedExportsOrder,x as default};
