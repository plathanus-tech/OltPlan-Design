import{j as o}from"./jsx-runtime-Cf8x2fCZ.js";import{r as E}from"./index-G8LIXM5I.js";import{B as Z}from"./Button-DzZlp9nX.js";import{C as $}from"./Card-B1HYmPRn.js";import{S as ee}from"./Stack-BAD_aKeo.js";import{A as P,E as X}from"./AddressFields-MdjzlxIo.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./cx-2dOUpm6k.js";import"./ArrowSquareOut.es-DqnwPhKR.js";import"./IconBase.es-DRzS8A8q.js";import"./Dropdown-BXfJy6qh.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./CaretDown.es-Bgy2XobF.js";import"./MagnifyingGlass.es-h7twSW_-.js";import"./FormField-MY80WSbo.js";import"./CheckCircle.es-Do2_eVPK.js";import"./XCircle.es-LiosX12q.js";import"./usePresence-BhcSto-_.js";import"./motion-BfkvTsWa.js";import"./useFloatingMenu-BUxN2XlL.js";import"./Dropdown.module-JRNUruPU.js";import"./Input-BKXzQUM2.js";import"./Spinner-B22UMRqo.js";const Fe={title:"Components/AddressFields",component:P,tags:["autodocs"],decorators:[e=>o.jsx("div",{style:{width:560,maxWidth:"100%"},children:o.jsx(e,{})})],parameters:{docs:{description:{component:`Endereço brasileiro com **preenchimento pelo CEP**. **Regra:** todo endereço usa este componente, com o CEP primeiro; não monte os campos soltos.

- Ao completar os 8 dígitos, busca sozinho (sem botão “Buscar”) e preenche Rua, Bairro, Cidade e Estado, que **continuam editáveis**. O foco vai para **Número**; em CEP geral de cidade (sem rua), vai para **Rua**.
- Número e Complemento são sempre digitados; Complemento é opcional.
- CEP não encontrado ou falha na busca **nunca travam** o formulário: a mensagem orienta a preencher à mão.
- O resultado é anunciado ao leitor de tela.
- **“Não sei meu CEP”**: link discreto no fim da ajuda do CEP (e do erro, quando não encontra), que abre a Busca CEP dos Correios em nova aba. Troque com \`cepSearchUrl\` ou esconda com \`cepSearchUrl={null}\`.

**Privacidade:** por padrão consulta o **ViaCEP** direto do navegador (o CEP e o IP da pessoa vão para viacep.com.br). Registre o serviço na lista de terceiros do produto. Se houver backend, passe a própria busca em \`lookup\`.`}}}};function a(e){const{initial:s=X,...f}=e,[l,C]=E.useState(s);return o.jsx(P,{value:l,onChange:C,...f})}const oe=e=>new Promise(s=>setTimeout(s,e)),t=e=>async()=>{if(await oe(800),e==="error")throw new Error("offline");return e==="none"?null:e==="city"?{street:"",neighborhood:"",city:"Pirenópolis",state:"GO"}:{street:"Avenida Paulista",neighborhood:"Bela Vista",city:"São Paulo",state:"SP"}},n={name:"Padrão (ViaCEP)",render:()=>o.jsx(a,{})},i={name:"CEP encontrado",render:()=>o.jsx(a,{lookup:t("street")})},d={name:"CEP geral de cidade",render:()=>o.jsx(a,{lookup:t("city")})},c={name:"CEP não encontrado",render:()=>o.jsx(a,{lookup:t("none")})},m={name:"Falha na busca",render:()=>o.jsx(a,{lookup:t("error")})},u={name:"Preenchido",render:()=>o.jsx(a,{lookup:t("street"),initial:{cep:"01310-100",street:"Avenida Paulista",number:"1578",complement:"Sala 12",neighborhood:"Bela Vista",city:"São Paulo",state:"SP"}})},p={name:"Em formulário (com validação)",render:()=>{const[e,s]=E.useState(X),[f,l]=E.useState({}),C=()=>{const r={};e.cep.replace(/\D/g,"").length!==8&&(r.cep="Informe o CEP."),e.street||(r.street="Informe a rua."),e.number||(r.number="Informe o número."),e.city||(r.city="Informe a cidade."),e.state||(r.state="O campo Estado é obrigatório."),l(r)};return o.jsx($,{title:"Endereço de entrega",children:o.jsxs(ee,{gap:"lg",children:[o.jsx(P,{value:e,onChange:r=>{s(r),l({})},errors:f,lookup:t("street")}),o.jsx("div",{children:o.jsx(Z,{onClick:C,children:"Salvar endereço"})})]})})}};var v,g,h,k,S;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Padrão (ViaCEP)',
  render: () => <Controlled />
}`,...(h=(g=n.parameters)==null?void 0:g.docs)==null?void 0:h.source},description:{story:"ViaCEP de verdade: digite um CEP (ex.: 01310-100).",...(S=(k=n.parameters)==null?void 0:k.docs)==null?void 0:S.description}}};var b,x,y,j,F;i.parameters={...i.parameters,docs:{...(b=i.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'CEP encontrado',
  render: () => <Controlled lookup={fakeLookup('street')} />
}`,...(y=(x=i.parameters)==null?void 0:x.docs)==null?void 0:y.source},description:{story:"CEP encontrado: preenche e leva o foco ao Número. Digite qualquer CEP.",...(F=(j=i.parameters)==null?void 0:j.docs)==null?void 0:F.description}}};var A,I,V,B,R;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'CEP geral de cidade',
  render: () => <Controlled lookup={fakeLookup('city')} />
}`,...(V=(I=d.parameters)==null?void 0:I.docs)==null?void 0:V.source},description:{story:"CEP geral de cidade: vem só cidade e estado; o foco vai para Rua.",...(R=(B=d.parameters)==null?void 0:B.docs)==null?void 0:R.description}}};var D,L,q,w,N;c.parameters={...c.parameters,docs:{...(D=c.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'CEP não encontrado',
  render: () => <Controlled lookup={fakeLookup('none')} />
}`,...(q=(L=c.parameters)==null?void 0:L.docs)==null?void 0:q.source},description:{story:"CEP inexistente: erro no campo, os demais ficam livres para preencher.",...(N=(w=c.parameters)==null?void 0:w.docs)==null?void 0:N.description}}};var O,T,_,W,M;m.parameters={...m.parameters,docs:{...(O=m.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Falha na busca',
  render: () => <Controlled lookup={fakeLookup('error')} />
}`,...(_=(T=m.parameters)==null?void 0:T.docs)==null?void 0:_.source},description:{story:"Sem conexão ou serviço fora do ar: aviso na ajuda do CEP, preenchimento manual.",...(M=(W=m.parameters)==null?void 0:W.docs)==null?void 0:M.description}}};var U,Y,z;u.parameters={...u.parameters,docs:{...(U=u.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: 'Preenchido',
  render: () => <Controlled lookup={fakeLookup('street')} initial={{
    cep: '01310-100',
    street: 'Avenida Paulista',
    number: '1578',
    complement: 'Sala 12',
    neighborhood: 'Bela Vista',
    city: 'São Paulo',
    state: 'SP'
  }} />
}`,...(z=(Y=u.parameters)==null?void 0:Y.docs)==null?void 0:z.source}}};var G,H,J,K,Q;p.parameters={...p.parameters,docs:{...(G=p.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: 'Em formulário (com validação)',
  render: () => {
    const [value, setValue] = useState<Address>(EMPTY_ADDRESS);
    const [errors, setErrors] = useState<Partial<Record<keyof Address, string>>>({});
    const submit = () => {
      const e: Partial<Record<keyof Address, string>> = {};
      if (value.cep.replace(/\\D/g, '').length !== 8) e.cep = 'Informe o CEP.';
      if (!value.street) e.street = 'Informe a rua.';
      if (!value.number) e.number = 'Informe o número.';
      if (!value.city) e.city = 'Informe a cidade.';
      if (!value.state) e.state = 'O campo Estado é obrigatório.';
      setErrors(e);
    };
    return <Card title="Endereço de entrega">\r
        <Stack gap="lg">\r
          <AddressFields value={value} onChange={v => {
          setValue(v);
          setErrors({});
        }} errors={errors} lookup={fakeLookup('street')} />\r
          <div><Button onClick={submit}>Salvar endereço</Button></div>\r
        </Stack>\r
      </Card>;
  }
}`,...(J=(H=p.parameters)==null?void 0:H.docs)==null?void 0:J.source},description:{story:"Em formulário: erros por campo vindos da validação do envio.",...(Q=(K=p.parameters)==null?void 0:K.docs)==null?void 0:Q.description}}};const Ae=["Default","Found","CityWide","NotFound","Failed","Filled","InForm"];export{d as CityWide,n as Default,m as Failed,u as Filled,i as Found,p as InForm,c as NotFound,Ae as __namedExportsOrder,Fe as default};
