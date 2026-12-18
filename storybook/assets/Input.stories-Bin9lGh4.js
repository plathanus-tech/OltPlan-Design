import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as n}from"./index-G8LIXM5I.js";import{n as we}from"./Eye.es-Ec5jsPnv.js";import{n as Me}from"./EyeSlash.es-DYyipqlS.js";import{f as ke}from"./MagnifyingGlass.es-h7twSW_-.js";import{n as Re}from"./X.es-CWyr8Is0.js";import{I as r,i as Ee}from"./Input-BKXzQUM2.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IconBase.es-DRzS8A8q.js";import"./FormField-MY80WSbo.js";import"./CheckCircle.es-Do2_eVPK.js";import"./XCircle.es-LiosX12q.js";import"./cx-2dOUpm6k.js";const Ge={title:"Components/Input",component:r,tags:["autodocs"],decorators:[a=>e.jsx("div",{style:{width:320},children:e.jsx(a,{})})]},h={name:"Padrão",args:{placeholder:"Digite aqui..."}},g={name:"Com rótulo",args:{label:"Nome completo",placeholder:"Ex: Maria Silva"}},f={name:"Com ajuda",args:{label:"E-mail",placeholder:"seu@email.com",helperText:"Usado para login."}},b={name:"Com erro",args:{label:"Senha",type:"password",defaultValue:"123",error:"Senha deve ter ao menos 8 caracteres."}},C={name:"Com ícones",args:{label:"Buscar",iconLeft:e.jsx(ke,{size:20}),iconRight:e.jsx(Re,{size:20}),placeholder:"Pesquisar..."}},v={name:"Desabilitado",args:{label:"Campo desabilitado",defaultValue:"Valor fixo",disabled:!0}},x={name:"Busca",args:{type:"search","aria-label":"Pesquisar produtos",iconLeft:e.jsx(ke,{size:20}),placeholder:"Pesquisar produtos..."}},S={name:"Senha (ícone clicável)",render:()=>{const[a,s]=n.useState(!1),[o,t]=n.useState("");return e.jsx(r,{label:"Senha",type:a?"text":"password",value:o,onChange:l=>t(l.target.value),autoComplete:"current-password",placeholder:"Digite sua senha",iconRight:a?e.jsx(Me,{size:18}):e.jsx(we,{size:18}),onIconRightClick:()=>s(l=>!l),iconRightLabel:a?"Ocultar senha":"Mostrar senha",iconRightPressed:a})}},i={name:"Limpar busca (ação simples)",render:()=>{const[a,s]=n.useState("Relatório mensal");return e.jsx(r,{label:"Buscar",type:"search",value:a,onChange:o=>s(o.target.value),iconRight:e.jsx(Re,{size:18}),onIconRightClick:()=>s(""),iconRightLabel:"Limpar busca"})}},c={name:"Opcional",args:{label:"Telefone",type:"tel",autoComplete:"tel",optional:!0,helperText:"Usado só para avisos sobre o seu pedido."}},p={name:"Compacto (filtros)",args:{label:"Filtrar por nome",fieldSize:"sm",placeholder:"Digite um nome"}},y={name:"Somente leitura",args:{label:"Código",value:"CLI-00231",readOnly:!0}},d={name:"Máscaras",decorators:[a=>e.jsx("div",{style:{width:360},children:e.jsx(a,{})})],render:()=>{const[a,s]=n.useState({}),o=t=>({onValueChange:l=>s(Ie=>({...Ie,[t]:l})),helperText:a[t]?`Valor enviado: ${a[t]}`:"Somente números"});return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[e.jsx(r,{label:"CPF",mask:"cpf",placeholder:"000.000.000-00",...o("cpf")}),e.jsx(r,{label:"CNPJ",mask:"cnpj",placeholder:"00.000.000/0000-00",...o("cnpj")}),e.jsx(r,{label:"CPF ou CNPJ",mask:"cpf-cnpj",...o("doc")}),e.jsx(r,{label:"Telefone",mask:"phone",placeholder:"(00) 00000-0000",...o("phone")}),e.jsx(r,{label:"CEP",mask:"cep",placeholder:"00000-000",...o("cep")}),e.jsx(r,{label:"Valor",mask:"currency",placeholder:"R$ 0,00",...o("currency")})]})}},m={name:"Máscaras com valor inicial",render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[e.jsx(r,{label:"CPF",mask:"cpf",defaultValue:"12345678909"}),e.jsx(r,{label:"Telefone",mask:"phone",defaultValue:"1134567890",helperText:"Fixo: 10 dígitos"}),e.jsx(r,{label:"Preço",mask:"currency",defaultValue:"1234.5"})]})},u={name:"Máscara com validação de CPF",render:()=>{const[a,s]=n.useState(""),[o,t]=n.useState();return e.jsx(r,{label:"CPF",mask:"cpf",value:a,error:o,helperText:"Conferido ao sair do campo",onChange:l=>{s(l.target.value),t(void 0)},onBlur:()=>t(a&&!Ee(a)?"CPF inválido. Confira os números.":void 0)})}};var V,j,P;h.parameters={...h.parameters,docs:{...(V=h.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'Padrão',
  args: {
    placeholder: 'Digite aqui...'
  }
}`,...(P=(j=h.parameters)==null?void 0:j.docs)==null?void 0:P.source}}};var k,R,I;g.parameters={...g.parameters,docs:{...(k=g.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Com rótulo',
  args: {
    label: 'Nome completo',
    placeholder: 'Ex: Maria Silva'
  }
}`,...(I=(R=g.parameters)==null?void 0:R.docs)==null?void 0:I.source}}};var w,M,E;f.parameters={...f.parameters,docs:{...(w=f.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Com ajuda',
  args: {
    label: 'E-mail',
    placeholder: 'seu@email.com',
    helperText: 'Usado para login.'
  }
}`,...(E=(M=f.parameters)==null?void 0:M.docs)==null?void 0:E.source}}};var F,L,D;b.parameters={...b.parameters,docs:{...(F=b.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Com erro',
  args: {
    label: 'Senha',
    type: 'password',
    defaultValue: '123',
    error: 'Senha deve ter ao menos 8 caracteres.'
  }
}`,...(D=(L=b.parameters)==null?void 0:L.docs)==null?void 0:D.source}}};var T,z,O;C.parameters={...C.parameters,docs:{...(T=C.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Com ícones',
  args: {
    label: 'Buscar',
    iconLeft: <MagnifyingGlass size={20} />,
    iconRight: <X size={20} />,
    placeholder: 'Pesquisar...'
  }
}`,...(O=(z=C.parameters)==null?void 0:z.docs)==null?void 0:O.source}}};var q,B,W;v.parameters={...v.parameters,docs:{...(q=v.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'Desabilitado',
  args: {
    label: 'Campo desabilitado',
    defaultValue: 'Valor fixo',
    disabled: true
  }
}`,...(W=(B=v.parameters)==null?void 0:B.docs)==null?void 0:W.source}}};var $,N,J;x.parameters={...x.parameters,docs:{...($=x.parameters)==null?void 0:$.docs,source:{originalSource:`{
  name: 'Busca',
  args: {
    type: 'search',
    'aria-label': 'Pesquisar produtos',
    iconLeft: <MagnifyingGlass size={20} />,
    placeholder: 'Pesquisar produtos...'
  }
}`,...(J=(N=x.parameters)==null?void 0:N.docs)==null?void 0:J.source}}};var U,A,G;S.parameters={...S.parameters,docs:{...(U=S.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: 'Senha (ícone clicável)',
  render: () => {
    const [visible, setVisible] = useState(false);
    const [value, setValue] = useState('');
    return <Input label="Senha" type={visible ? 'text' : 'password'} value={value} onChange={e => setValue(e.target.value)} autoComplete="current-password" placeholder="Digite sua senha" iconRight={visible ? <EyeSlash size={18} /> : <Eye size={18} />} onIconRightClick={() => setVisible(v => !v)} iconRightLabel={visible ? 'Ocultar senha' : 'Mostrar senha'} iconRightPressed={visible} />;
  }
}`,...(G=(A=S.parameters)==null?void 0:A.docs)==null?void 0:G.source}}};var H,X,_,K,Q;i.parameters={...i.parameters,docs:{...(H=i.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'Limpar busca (ação simples)',
  render: () => {
    const [value, setValue] = useState('Relatório mensal');
    return <Input label="Buscar" type="search" value={value} onChange={e => setValue(e.target.value)} iconRight={<X size={18} />} onIconRightClick={() => setValue('')} iconRightLabel="Limpar busca" />;
  }
}`,...(_=(X=i.parameters)==null?void 0:X.docs)==null?void 0:_.source},description:{story:"Limpar busca: ação simples, sem estado de alternância (sem `iconRightPressed`).",...(Q=(K=i.parameters)==null?void 0:K.docs)==null?void 0:Q.description}}};var Y,Z,ee,ae,re;c.parameters={...c.parameters,docs:{...(Y=c.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  name: 'Opcional',
  args: {
    label: 'Telefone',
    type: 'tel',
    autoComplete: 'tel',
    optional: true,
    helperText: 'Usado só para avisos sobre o seu pedido.'
  }
}`,...(ee=(Z=c.parameters)==null?void 0:Z.docs)==null?void 0:ee.source},description:{story:"Campos obrigatórios não levam marcação; só os opcionais mostram “(opcional)”.",...(re=(ae=c.parameters)==null?void 0:ae.docs)==null?void 0:re.description}}};var oe,se,te,le,ne;p.parameters={...p.parameters,docs:{...(oe=p.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  name: 'Compacto (filtros)',
  args: {
    label: 'Filtrar por nome',
    fieldSize: 'sm',
    placeholder: 'Digite um nome'
  }
}`,...(te=(se=p.parameters)==null?void 0:se.docs)==null?void 0:te.source},description:{story:'`fieldSize="sm"`: rótulo compacto, para filtros de tabela.',...(ne=(le=p.parameters)==null?void 0:le.docs)==null?void 0:ne.description}}};var ie,ce,pe;y.parameters={...y.parameters,docs:{...(ie=y.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  name: 'Somente leitura',
  args: {
    label: 'Código',
    value: 'CLI-00231',
    readOnly: true
  }
}`,...(pe=(ce=y.parameters)==null?void 0:ce.docs)==null?void 0:pe.source}}};var de,me,ue,he,ge;d.parameters={...d.parameters,docs:{...(de=d.parameters)==null?void 0:de.docs,source:{originalSource:`{
  name: 'Máscaras',
  decorators: [Story => <div style={{
    width: 360
  }}><Story /></div>],
  render: () => {
    const [raw, setRaw] = useState<Record<string, string>>({});
    const field = (key: string) => ({
      onValueChange: (r: string) => setRaw(s => ({
        ...s,
        [key]: r
      })),
      helperText: raw[key] ? \`Valor enviado: \${raw[key]}\` : 'Somente números'
    });
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }}>\r
        <Input label="CPF" mask="cpf" placeholder="000.000.000-00" {...field('cpf')} />\r
        <Input label="CNPJ" mask="cnpj" placeholder="00.000.000/0000-00" {...field('cnpj')} />\r
        <Input label="CPF ou CNPJ" mask="cpf-cnpj" {...field('doc')} />\r
        <Input label="Telefone" mask="phone" placeholder="(00) 00000-0000" {...field('phone')} />\r
        <Input label="CEP" mask="cep" placeholder="00000-000" {...field('cep')} />\r
        <Input label="Valor" mask="currency" placeholder="R$ 0,00" {...field('currency')} />\r
      </div>;
  }
}`,...(ue=(me=d.parameters)==null?void 0:me.docs)==null?void 0:ue.source},description:{story:"`mask`: formata enquanto digita ou cola (`123.456.789-00` e `12345678900` dão o mesmo resultado), mantém o cursor no\r\nlugar ao editar no meio e abre o teclado numérico no celular. `onValueChange` entrega o valor sem formatação.",...(ge=(he=d.parameters)==null?void 0:he.docs)==null?void 0:ge.description}}};var fe,be,Ce,ve,xe;m.parameters={...m.parameters,docs:{...(fe=m.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  name: 'Máscaras com valor inicial',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 16
  }}>\r
      <Input label="CPF" mask="cpf" defaultValue="12345678909" />\r
      <Input label="Telefone" mask="phone" defaultValue="1134567890" helperText="Fixo: 10 dígitos" />\r
      <Input label="Preço" mask="currency" defaultValue="1234.5" />\r
    </div>
}`,...(Ce=(be=m.parameters)==null?void 0:be.docs)==null?void 0:Ce.source},description:{story:'Valor inicial cru ou formatado: `defaultValue="12345678900"` já aparece como CPF; em moeda, `1234.5` vira R$ 1.234,50.',...(xe=(ve=m.parameters)==null?void 0:ve.docs)==null?void 0:xe.description}}};var Se,ye,Ve,je,Pe;u.parameters={...u.parameters,docs:{...(Se=u.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  name: 'Máscara com validação de CPF',
  render: () => {
    const [value, setValue] = useState('');
    const [error, setError] = useState<string>();
    return <Input label="CPF" mask="cpf" value={value} error={error} helperText="Conferido ao sair do campo" onChange={e => {
      setValue(e.target.value);
      setError(undefined);
    }} onBlur={() => setError(value && !isValidCpf(value) ? 'CPF inválido. Confira os números.' : undefined)} />;
  }
}`,...(Ve=(ye=u.parameters)==null?void 0:ye.docs)==null?void 0:Ve.source},description:{story:"Validação no envio: a máscara garante o formato; o dígito verificador é conferido com `isValidCpf`.",...(Pe=(je=u.parameters)==null?void 0:je.docs)==null?void 0:Pe.description}}};const He=["Default","WithLabel","WithHelper","WithError","WithIcons","Disabled","Search","Password","ClearAction","Optional","Compact","ReadOnly","Masks","MaskInitialValue","MaskValidation"];export{i as ClearAction,p as Compact,h as Default,v as Disabled,m as MaskInitialValue,u as MaskValidation,d as Masks,c as Optional,S as Password,y as ReadOnly,x as Search,b as WithError,f as WithHelper,C as WithIcons,g as WithLabel,He as __namedExportsOrder,Ge as default};
