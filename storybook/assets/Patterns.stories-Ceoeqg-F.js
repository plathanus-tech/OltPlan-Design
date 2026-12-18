import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r}from"./index-G8LIXM5I.js";import{f as E}from"./MagnifyingGlass.es-h7twSW_-.js";import{n as L}from"./Plus.es-DillMI7q.js";import{n as R}from"./Users.es-DY03Prut.js";import{B as n}from"./Button-DzZlp9nX.js";import{C as N}from"./Card-B1HYmPRn.js";import{C as h}from"./Checkbox-aIAHr4z9.js";import{D as M}from"./DatePicker-sF0BpSH3.js";import{D as q}from"./Dropdown-BXfJy6qh.js";import{F as D}from"./Feedback-8PyPE_vQ.js";import{I as d}from"./Input-BKXzQUM2.js";import{P as A}from"./Pagination-DWmXsel1.js";import{S as u}from"./Stack-BAD_aKeo.js";import{T as w}from"./Table-BbzFguW8.js";import{T as F}from"./Textarea-CCPuCAvX.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IconBase.es-DRzS8A8q.js";import"./cx-2dOUpm6k.js";import"./Check.es-DxYwFbca.js";import"./Minus.es-Rv1l4KpP.js";import"./XCircle.es-LiosX12q.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./CalendarBlank.es-BqMjzbG9.js";import"./CaretDown.es-Bgy2XobF.js";import"./CaretLeft.es-cEmbqAef.js";import"./CaretRight.es-2hs_IYfC.js";import"./FormField-MY80WSbo.js";import"./CheckCircle.es-Do2_eVPK.js";import"./usePresence-BhcSto-_.js";import"./motion-BfkvTsWa.js";import"./focusable-D-LrAJZI.js";import"./useFloatingMenu-BUxN2XlL.js";import"./Dropdown.module-JRNUruPU.js";import"./Info.es-BxlaLtEn.js";import"./Warning.es-BqR6fnFR.js";import"./X.es-CWyr8Is0.js";import"./CaretUp.es-C8wJXLHZ.js";import"./FadersHorizontal.es-BlwcuMle.js";import"./Image.es-D7oNfe_M.js";import"./Avatar-D6JW-t02.js";import"./Badge-BZ48sNsP.js";import"./EmptyState-ByzbtK1J.js";import"./Tray.es-DDjY_7a3.js";import"./Popover-DNxtUBoA.js";import"./Skeleton-CA47mugP.js";import"./Toggle-BJ3MoOp1.js";import"./Tooltip-BGHg4suF.js";const qe={title:"Patterns/Composições",parameters:{layout:"padded",docs:{description:{component:"Exemplos de como COMPOR os componentes existentes para telas comuns. Antes de criar um componente novo, verifique se uma composição destas resolve."}}}},l={name:"Formulário",render:()=>{const[o,a]=r.useState(""),[t,i]=r.useState(""),[s,T]=r.useState(!1);return e.jsx("div",{style:{maxWidth:480},children:e.jsx(N,{title:"Novo contato",subtitle:"Preencha os dados abaixo",footer:e.jsxs(e.Fragment,{children:[e.jsx(n,{variant:"ghost",children:"Cancelar"}),e.jsx(n,{onClick:()=>T(!0),children:"Salvar"})]}),children:e.jsxs(u,{gap:"md",children:[s&&e.jsx(D,{type:"success",message:"Contato salvo com sucesso."}),e.jsx(d,{label:"Nome",placeholder:"Nome completo",autoComplete:"name",required:!0}),e.jsx(d,{label:"E-mail",type:"email",autoComplete:"email",helperText:"Usado para comunicações.",required:!0}),e.jsx(M,{label:"Data de nascimento",value:t,onChange:i,autoComplete:"bday",showShortcuts:!1,optional:!0}),e.jsx(q,{label:"Cargo",value:o,onChange:a,options:[{label:"Analista",value:"a"},{label:"Gerente",value:"g"}]}),e.jsx(F,{label:"Observações",optional:!0}),e.jsx(h,{label:"Receber novidades por e-mail"})]})})})}},c={name:"Consentimento e privacidade",parameters:{docs:{description:{story:"Estrutura recomendada quando o produto pede consentimento: uma escolha por finalidade, itens opcionais desmarcados, explicação junto ao dado pedido e aceitar/recusar com o MESMO peso visual (mesma variante e tamanho). Quais consentimentos são necessários depende do produto: valide com o responsável pelo projeto e o jurídico/DPO."}}},render:()=>{const[o,a]=r.useState(!1),[t,i]=r.useState(!1);return e.jsx("div",{style:{maxWidth:480},children:e.jsx(N,{title:"Suas preferências",subtitle:"Você pode mudar estas escolhas a qualquer momento em Configurações › Privacidade.",footer:e.jsxs(e.Fragment,{children:[e.jsx(n,{variant:"secondary",children:"Recusar opcionais"}),e.jsx(n,{variant:"secondary",children:"Salvar escolhas"})]}),children:e.jsxs(u,{gap:"md",children:[e.jsx(d,{label:"Telefone (opcional)",type:"tel",autoComplete:"tel",helperText:"Usado apenas para avisar sobre mudanças no seu agendamento."}),e.jsx(h,{label:"Receber novidades e ofertas por e-mail",checked:o,onChange:s=>a(s.target.checked)}),e.jsx(h,{label:"Permitir medir o uso do produto para melhorias",checked:t,onChange:s=>i(s.target.checked)})]})})})}},g=Array.from({length:27},(o,a)=>({name:`Contato ${a+1}`,email:`contato${a+1}@exemplo.com`,status:a%3===0?"off":"on"})),m={name:"Lista com paginação",render:()=>{const[o,a]=r.useState(1),t=5,i=Math.ceil(g.length/t),s=g.slice((o-1)*t,o*t);return e.jsxs(u,{gap:"md",children:[e.jsxs(u,{direction:"horizontal",justify:"between",align:"center",children:[e.jsx("h2",{style:{margin:0,fontSize:"var(--font-size-2xl)"},children:"Contatos"}),e.jsx(n,{iconLeft:e.jsx(L,{size:16}),children:"Novo contato"})]}),e.jsx(w,{columns:[{key:"name",label:"Nome"},{key:"email",label:"E-mail"},{key:"status",label:"Status",type:"badge",statusMap:{on:{label:"Ativo",status:"success"},off:{label:"Inativo",status:"neutral"}}}],rows:s,caption:"Lista de contatos"}),e.jsx(A,{page:o,pageCount:i,onPageChange:a})]})}},p={name:"Lista vazia",render:()=>e.jsx(w,{title:"Contatos",columns:[{key:"name",label:"Nome"},{key:"email",label:"E-mail"},{key:"phone",label:"Telefone"}],rows:[],emptyVariant:"no-records",empty:{icon:e.jsx(R,{size:40}),title:"Nenhum contato cadastrado",description:"Cadastre o primeiro contato para começar.",action:e.jsx(n,{iconLeft:e.jsx(L,{size:20}),children:"Novo contato"})},search:e.jsx(d,{type:"search","aria-label":"Buscar contato",placeholder:"Buscar contato",iconLeft:e.jsx(E,{size:20})})})};var b,f,v;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Formulário',
  render: () => {
    const [role, setRole] = useState('');
    const [birth, setBirth] = useState('');
    const [sent, setSent] = useState(false);
    return <div style={{
      maxWidth: 480
    }}>\r
        <Card title="Novo contato" subtitle="Preencha os dados abaixo" footer={<><Button variant="ghost">Cancelar</Button><Button onClick={() => setSent(true)}>Salvar</Button></>}>\r
          <Stack gap="md">\r
            {sent && <Feedback type="success" message="Contato salvo com sucesso." />}\r
            <Input label="Nome" placeholder="Nome completo" autoComplete="name" required />\r
            <Input label="E-mail" type="email" autoComplete="email" helperText="Usado para comunicações." required />\r
            <DatePicker label="Data de nascimento" value={birth} onChange={setBirth} autoComplete="bday" showShortcuts={false} optional />\r
            <Dropdown label="Cargo" value={role} onChange={setRole} options={[{
            label: 'Analista',
            value: 'a'
          }, {
            label: 'Gerente',
            value: 'g'
          }]} />\r
            <Textarea label="Observações" optional />\r
            <Checkbox label="Receber novidades por e-mail" />\r
          </Stack>\r
        </Card>\r
      </div>;
  }
}`,...(v=(f=l.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var x,C,y;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Consentimento e privacidade',
  parameters: {
    docs: {
      description: {
        story: 'Estrutura recomendada quando o produto pede consentimento: uma escolha por finalidade, itens opcionais desmarcados, explicação junto ao dado pedido e aceitar/recusar com o MESMO peso visual (mesma variante e tamanho). Quais consentimentos são necessários depende do produto: valide com o responsável pelo projeto e o jurídico/DPO.'
      }
    }
  },
  render: () => {
    const [marketing, setMarketing] = useState(false);
    const [analytics, setAnalytics] = useState(false);
    return <div style={{
      maxWidth: 480
    }}>\r
        <Card title="Suas preferências" subtitle="Você pode mudar estas escolhas a qualquer momento em Configurações › Privacidade." footer={<><Button variant="secondary">Recusar opcionais</Button><Button variant="secondary">Salvar escolhas</Button></>}>\r
          <Stack gap="md">\r
            <Input label="Telefone (opcional)" type="tel" autoComplete="tel" helperText="Usado apenas para avisar sobre mudanças no seu agendamento." />\r
            <Checkbox label="Receber novidades e ofertas por e-mail" checked={marketing} onChange={e => setMarketing(e.target.checked)} />\r
            <Checkbox label="Permitir medir o uso do produto para melhorias" checked={analytics} onChange={e => setAnalytics(e.target.checked)} />\r
          </Stack>\r
        </Card>\r
      </div>;
  }
}`,...(y=(C=c.parameters)==null?void 0:C.docs)==null?void 0:y.source}}};var j,k,S;m.parameters={...m.parameters,docs:{...(j=m.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Lista com paginação',
  render: () => {
    const [page, setPage] = useState(1);
    const size = 5;
    const pageCount = Math.ceil(allRows.length / size);
    const rows = allRows.slice((page - 1) * size, page * size);
    return <Stack gap="md">\r
        <Stack direction="horizontal" justify="between" align="center">\r
          <h2 style={{
          margin: 0,
          fontSize: 'var(--font-size-2xl)'
        }}>Contatos</h2>\r
          <Button iconLeft={<Plus size={16} />}>Novo contato</Button>\r
        </Stack>\r
        <Table columns={[{
        key: 'name',
        label: 'Nome'
      }, {
        key: 'email',
        label: 'E-mail'
      }, {
        key: 'status',
        label: 'Status',
        type: 'badge',
        statusMap: {
          on: {
            label: 'Ativo',
            status: 'success'
          },
          off: {
            label: 'Inativo',
            status: 'neutral'
          }
        }
      }]} rows={rows} caption="Lista de contatos" />\r
        <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />\r
      </Stack>;
  }
}`,...(S=(k=m.parameters)==null?void 0:k.docs)==null?void 0:S.source}}};var P,z,B;p.parameters={...p.parameters,docs:{...(P=p.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Lista vazia',
  render: () => <Table title="Contatos" columns={[{
    key: 'name',
    label: 'Nome'
  }, {
    key: 'email',
    label: 'E-mail'
  }, {
    key: 'phone',
    label: 'Telefone'
  }]} rows={[]} emptyVariant="no-records" empty={{
    icon: <Users size={40} />,
    title: 'Nenhum contato cadastrado',
    description: 'Cadastre o primeiro contato para começar.',
    action: <Button iconLeft={<Plus size={20} />}>Novo contato</Button>
  }} search={<Input type="search" aria-label="Buscar contato" placeholder="Buscar contato" iconLeft={<MagnifyingGlass size={20} />} />} />
}`,...(B=(z=p.parameters)==null?void 0:z.docs)==null?void 0:B.source}}};const De=["Formulario","Consentimento","ListaComPaginacao","ListaVazia"];export{c as Consentimento,l as Formulario,m as ListaComPaginacao,p as ListaVazia,De as __namedExportsOrder,qe as default};
