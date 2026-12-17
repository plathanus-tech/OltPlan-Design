import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as o}from"./index-G8LIXM5I.js";import{E as ce,A as ie}from"./AddressFields-Bq8zz9y1.js";import{B as h}from"./Button-DzZlp9nX.js";import{C as le}from"./Card-B1HYmPRn.js";import{I as y}from"./Input-BKXzQUM2.js";import{S as m}from"./Stack-BAD_aKeo.js";import{S as x}from"./Stepper-DQambiIL.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./ArrowSquareOut.es-DqnwPhKR.js";import"./IconBase.es-DRzS8A8q.js";import"./Dropdown-BXfJy6qh.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./CaretDown.es-Bgy2XobF.js";import"./MagnifyingGlass.es-h7twSW_-.js";import"./FormField-MY80WSbo.js";import"./CheckCircle.es-Do2_eVPK.js";import"./XCircle.es-LiosX12q.js";import"./cx-2dOUpm6k.js";import"./usePresence-BhcSto-_.js";import"./motion-BfkvTsWa.js";import"./useFloatingMenu-BUxN2XlL.js";import"./Dropdown.module-JRNUruPU.js";import"./Spinner-B22UMRqo.js";import"./Check.es-DxYwFbca.js";const Me={title:"Components/Stepper",component:x,tags:["autodocs"],decorators:[r=>e.jsx("div",{style:{width:720,maxWidth:"100%"},children:e.jsx(r,{})})],parameters:{docs:{description:{component:`Progresso de um fluxo em etapas (cadastro longo, assistente). **Só mostra onde a pessoa está**: os botões “Voltar” e “Continuar” ficam no formulário (\`Button\`).

- Estados: concluída (✓), atual (número com halo), pendente (número) e com erro (!). A cor nunca é a única pista.
- Com \`onStepClick\`, as etapas concluídas viram botões para voltar. Pendentes nunca são clicáveis: avançar é pelo “Continuar”, que valida a etapa.
- **Celular** (Stepper com até 640px de largura): mesmos círculos e linhas, menores, e só o nome da etapa atual, embaixo do círculo dela. Leitores de tela continuam ouvindo a lista completa.
- Ao trocar de etapa, leve o foco ao título da nova etapa (ver “Cadastro em etapas”).`}}}},c=[{label:"Dados pessoais",description:"Nome e contato"},{label:"Endereço",description:"Onde entregar"},{label:"Pagamento",description:"Forma de pagamento"},{label:"Revisão",description:"Confira e envie"}],g={name:"Padrão",args:{steps:c,current:1}},f={name:"Com erro",args:{steps:c,current:3,errors:[1]}},C={name:"Todas concluídas",args:{steps:c,current:4}},l={name:"Vertical",decorators:[r=>e.jsx("div",{style:{width:280},children:e.jsx(r,{})})],args:{steps:c,current:2,orientation:"vertical"}},d={name:"Celular",decorators:[r=>e.jsx("div",{style:{width:343},children:e.jsx(r,{})})],args:{steps:c,current:1}},u={name:"Voltar pelas etapas",render:()=>{const[r,t]=o.useState(2);return e.jsxs(m,{gap:"lg",children:[e.jsx(x,{steps:c,current:r,onStepClick:t}),e.jsxs(m,{direction:"horizontal",gap:"sm",justify:"between",children:[e.jsx(h,{variant:"outline",disabled:r===0,onClick:()=>t(s=>s-1),children:"Voltar"}),e.jsx(h,{disabled:r===c.length-1,onClick:()=>t(s=>s+1),children:"Continuar"})]})]})}},p={name:"Cadastro em etapas",render:()=>{const r=[{label:"Dados pessoais"},{label:"Endereço"},{label:"Revisão"}],[t,s]=o.useState(0),[v,ee]=o.useState(""),[b,re]=o.useState(""),[i,te]=o.useState(ce),[ae,S]=o.useState(),[n,oe]=o.useState(!1),j=o.useRef(null),k=o.useRef(!0);o.useEffect(()=>{var a;if(k.current){k.current=!1;return}(a=j.current)==null||a.focus()},[t]);const se=()=>{if(t===0&&!v.trim()){S("Informe o nome completo.");return}if(S(void 0),t===r.length-1){oe(!0);return}s(a=>a+1)};return e.jsx(le,{children:e.jsxs(m,{gap:"lg",children:[e.jsx(x,{steps:r,current:n?r.length:t,onStepClick:n?void 0:s}),e.jsx("h2",{ref:j,tabIndex:-1,style:{margin:0,font:"var(--text-heading-5)",outline:"none"},children:n?"Cadastro enviado":r[t].label}),!n&&t===0&&e.jsxs(m,{gap:"md",children:[e.jsx(y,{label:"Nome completo",autoComplete:"name",value:v,error:ae,onChange:a=>{ee(a.target.value),S(void 0)}}),e.jsx(y,{label:"Celular",mask:"phone",optional:!0,value:b,onChange:a=>re(a.target.value)})]}),!n&&t===1&&e.jsx(ie,{value:i,onChange:te,optional:!0}),!n&&t===2&&e.jsx("dl",{style:{margin:0,display:"grid",gap:12},children:[["Nome",v],["Celular",b||"—"],["Endereço",i.street?`${i.street}, ${i.number} – ${i.city}/${i.state}`:"—"]].map(([a,ne])=>e.jsxs("div",{children:[e.jsx("dt",{style:{color:"var(--color-text-tertiary)",font:"var(--text-body-s)"},children:a}),e.jsx("dd",{style:{margin:0,color:"var(--color-text-primary)"},children:ne})]},a))}),!n&&e.jsxs(m,{direction:"horizontal",gap:"sm",justify:"between",children:[e.jsx(h,{variant:"outline",disabled:t===0,onClick:()=>s(a=>a-1),children:"Voltar"}),e.jsx(h,{onClick:se,children:t===r.length-1?"Enviar cadastro":"Continuar"})]})]})})}};var E,w,R;g.parameters={...g.parameters,docs:{...(E=g.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'Padrão',
  args: {
    steps,
    current: 1
  }
}`,...(R=(w=g.parameters)==null?void 0:w.docs)==null?void 0:R.source}}};var V,A,B;f.parameters={...f.parameters,docs:{...(V=f.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'Com erro',
  args: {
    steps,
    current: 3,
    errors: [1]
  }
}`,...(B=(A=f.parameters)==null?void 0:A.docs)==null?void 0:B.source}}};var P,D,I;C.parameters={...C.parameters,docs:{...(P=C.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Todas concluídas',
  args: {
    steps,
    current: 4
  }
}`,...(I=(D=C.parameters)==null?void 0:D.docs)==null?void 0:I.source}}};var N,$,z,M,T;l.parameters={...l.parameters,docs:{...(N=l.parameters)==null?void 0:N.docs,source:{originalSource:`{
  name: 'Vertical',
  decorators: [S => <div style={{
    width: 280
  }}><S /></div>],
  args: {
    steps,
    current: 2,
    orientation: 'vertical'
  }
}`,...(z=($=l.parameters)==null?void 0:$.docs)==null?void 0:z.source},description:{story:"Vertical: para assistentes com conteúdo ao lado ou etapas com descrição.",...(T=(M=l.parameters)==null?void 0:M.docs)==null?void 0:T.description}}};var W,_,F,q,H;d.parameters={...d.parameters,docs:{...(W=d.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'Celular',
  decorators: [S => <div style={{
    width: 343
  }}><S /></div>],
  args: {
    steps,
    current: 1
  }
}`,...(F=(_=d.parameters)==null?void 0:_.docs)==null?void 0:F.source},description:{story:"Celular: com até 640px de largura, mostra só o nome da etapa atual.",...(H=(q=d.parameters)==null?void 0:q.docs)==null?void 0:H.description}}};var L,O,Y,G,J;u.parameters={...u.parameters,docs:{...(L=u.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'Voltar pelas etapas',
  render: () => {
    const [current, setCurrent] = useState(2);
    return <Stack gap="lg">\r
        <Stepper steps={steps} current={current} onStepClick={setCurrent} />\r
        <Stack direction="horizontal" gap="sm" justify="between">\r
          <Button variant="outline" disabled={current === 0} onClick={() => setCurrent(c => c - 1)}>Voltar</Button>\r
          <Button disabled={current === steps.length - 1} onClick={() => setCurrent(c => c + 1)}>Continuar</Button>\r
        </Stack>\r
      </Stack>;
  }
}`,...(Y=(O=u.parameters)==null?void 0:O.docs)==null?void 0:Y.source},description:{story:"`onStepClick`: clique numa etapa concluída para voltar a ela.",...(J=(G=u.parameters)==null?void 0:G.docs)==null?void 0:J.description}}};var K,Q,U,X,Z;p.parameters={...p.parameters,docs:{...(K=p.parameters)==null?void 0:K.docs,source:{originalSource:`{
  name: 'Cadastro em etapas',
  render: () => {
    const flow = [{
      label: 'Dados pessoais'
    }, {
      label: 'Endereço'
    }, {
      label: 'Revisão'
    }];
    const [current, setCurrent] = useState(0);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState<Address>(EMPTY_ADDRESS);
    const [error, setError] = useState<string>();
    const [sent, setSent] = useState(false);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const first = useRef(true);
    useEffect(() => {
      if (first.current) {
        first.current = false;
        return;
      }
      titleRef.current?.focus();
    }, [current]);
    const next = () => {
      if (current === 0 && !name.trim()) {
        setError('Informe o nome completo.');
        return;
      }
      setError(undefined);
      if (current === flow.length - 1) {
        setSent(true);
        return;
      }
      setCurrent(c => c + 1);
    };
    return <Card>\r
        <Stack gap="lg">\r
          <Stepper steps={flow} current={sent ? flow.length : current} onStepClick={sent ? undefined : setCurrent} />\r
          <h2 ref={titleRef} tabIndex={-1} style={{
          margin: 0,
          font: 'var(--text-heading-5)',
          outline: 'none'
        }}>\r
            {sent ? 'Cadastro enviado' : flow[current].label}\r
          </h2>\r
          {!sent && current === 0 && <Stack gap="md">\r
              <Input label="Nome completo" autoComplete="name" value={name} error={error} onChange={e => {
            setName(e.target.value);
            setError(undefined);
          }} />\r
              <Input label="Celular" mask="phone" optional value={phone} onChange={e => setPhone(e.target.value)} />\r
            </Stack>}\r
          {!sent && current === 1 && <AddressFields value={address} onChange={setAddress} optional />}\r
          {!sent && current === 2 && <dl style={{
          margin: 0,
          display: 'grid',
          gap: 12
        }}>\r
              {[['Nome', name], ['Celular', phone || '—'], ['Endereço', address.street ? \`\${address.street}, \${address.number} – \${address.city}/\${address.state}\` : '—']].map(([k, v]) => <div key={k}>\r
                  <dt style={{
              color: 'var(--color-text-tertiary)',
              font: 'var(--text-body-s)'
            }}>{k}</dt>\r
                  <dd style={{
              margin: 0,
              color: 'var(--color-text-primary)'
            }}>{v}</dd>\r
                </div>)}\r
            </dl>}\r
          {!sent && <Stack direction="horizontal" gap="sm" justify="between">\r
              <Button variant="outline" disabled={current === 0} onClick={() => setCurrent(c => c - 1)}>Voltar</Button>\r
              <Button onClick={next}>{current === flow.length - 1 ? 'Enviar cadastro' : 'Continuar'}</Button>\r
            </Stack>}\r
        </Stack>\r
      </Card>;
  }
}`,...(U=(Q=p.parameters)==null?void 0:Q.docs)==null?void 0:U.source},description:{story:`Cadastro em etapas: o Stepper mostra o progresso, o formulário tem Voltar/Continuar. “Continuar” valida a etapa\r
atual; ao trocar de etapa, o foco vai para o título da nova etapa (leitor de tela anuncia onde a pessoa está).`,...(Z=(X=p.parameters)==null?void 0:X.docs)==null?void 0:Z.description}}};const Te=["Default","WithError","Completed","Vertical","Mobile","Clickable","Wizard"];export{u as Clickable,C as Completed,g as Default,d as Mobile,l as Vertical,f as WithError,p as Wizard,Te as __namedExportsOrder,Me as default};
