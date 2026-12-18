import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as b}from"./index-G8LIXM5I.js";import{B as fe}from"./Button-DzZlp9nX.js";import{D as Se}from"./Dialog-CnsIHyjz.js";import{D as C}from"./DatePicker-sF0BpSH3.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./X.es-CWyr8Is0.js";import"./IconBase.es-DRzS8A8q.js";import"./cx-2dOUpm6k.js";import"./usePresence-BhcSto-_.js";import"./motion-BfkvTsWa.js";import"./focusable-D-LrAJZI.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./CalendarBlank.es-BqMjzbG9.js";import"./CaretDown.es-Bgy2XobF.js";import"./CaretLeft.es-cEmbqAef.js";import"./CaretRight.es-2hs_IYfC.js";import"./FormField-MY80WSbo.js";import"./CheckCircle.es-Do2_eVPK.js";import"./XCircle.es-LiosX12q.js";const _e={title:"Components/DatePicker",component:C,tags:["autodocs"],decorators:[a=>e.jsx("div",{style:{width:320,minHeight:420},children:e.jsx(a,{})})],parameters:{docs:{description:{component:'Seleção de data com campo digitável (máscara) e calendário acessível. Valor em ISO `YYYY-MM-DD`. Teclado no calendário: setas (dia/semana), Home/End (início/fim da semana), PageUp/PageDown (mês; com Shift, ano), Enter/Espaço (escolher), Esc (fechar). O calendário abre em portal com posição fixa: não é cortado dentro de `Dialog`/`Card`, abre para cima quando falta espaço abaixo, fica sempre dentro da viewport e centralizado em telas ≤ 640px. Use no lugar de `<input type="date">`, cujo calendário é do navegador.\n\n**Período** (`mode="range"`): um único campo “de / até”, com dois meses lado a lado no desktop (cada um com seu seletor de mês e ano) e um no celular. 1º clique marca o início, 2º o fim (se vier antes, as pontas se invertem); a faixa entre as datas aparece enquanto escolhe. Valor `{ start, end }` em ISO. `maxRange` limita a quantidade de dias. Para “de / até”, nunca use dois DatePickers.'}}}};function r(a){const[o,t]=b.useState(a.value??"");return e.jsxs(e.Fragment,{children:[e.jsx(C,{...a,value:o,onChange:t}),e.jsxs("p",{style:{fontSize:"var(--font-size-sm)",color:"var(--color-text-secondary)"},children:["Valor: ",o||"—"]})]})}const c={name:"Padrão",render:()=>e.jsx(r,{label:"Data"})},m={name:"Com valor",render:()=>e.jsx(r,{label:"Data da reunião",value:"2026-09-18"})},p={name:"Com período permitido",render:()=>e.jsx(r,{label:"Agendamento",helperText:"Somente datas de 1 a 30 de setembro de 2026.",min:"2026-09-01",max:"2026-09-30",value:"2026-09-18"})},u={name:"Data de nascimento",render:()=>e.jsx(r,{label:"Data de nascimento",autoComplete:"bday",max:new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10),required:!0,showShortcuts:!1})},g={name:"Com erro",render:()=>e.jsx(r,{label:"Prazo",required:!0,error:"Informe o prazo."})},h={name:"Desabilitado",render:()=>e.jsx(r,{label:"Data",value:"2026-09-18",disabled:!0})},x={name:"Inglês (en-US)",render:()=>e.jsx(r,{label:"Date",locale:"en-US",placeholder:"mm/dd/yyyy",value:"2026-09-18",labels:{openCalendar:"Open calendar",calendar:"Choose date",previousMonth:"Previous month",nextMonth:"Next month",month:"Month",year:"Year",today:"Today",clear:"Clear",invalid:"Invalid date.",outOfRange:"Date out of range."}})},v={name:"Opcional",render:()=>e.jsx(r,{label:"Data de retorno",optional:!0,helperText:"Deixe em branco se ainda não souber."})},s={name:"Compacto (filtros)",render:()=>e.jsx(r,{label:"Criado a partir de",size:"sm"})},n={name:"Dentro de Dialog",render:()=>{const[a,o]=b.useState(!1),[t,Ce]=b.useState("");return e.jsxs(e.Fragment,{children:[e.jsx(fe,{onClick:()=>o(!0),children:"Abrir diálogo"}),e.jsx(Se,{open:a,onClose:()=>o(!1),title:"Reagendar",size:"sm",children:e.jsx(C,{label:"Nova data",value:t,onChange:Ce})})]})}};function f(a){const[o,t]=b.useState(a.value??{start:"",end:""});return e.jsxs(e.Fragment,{children:[e.jsx(C,{...a,mode:"range",value:o,onChange:t}),e.jsxs("p",{style:{fontSize:"var(--font-size-sm)",color:"var(--color-text-secondary)"},children:["Valor: ",o.start?`${o.start} → ${o.end}`:"—"]})]})}const d={name:"Período",decorators:[a=>e.jsx("div",{style:{width:360,minHeight:480},children:e.jsx(a,{})})],render:()=>e.jsx(f,{label:"Período",helperText:"Escolha a data inicial e a final."})},D={name:"Período com valor",decorators:[a=>e.jsx("div",{style:{width:360,minHeight:480},children:e.jsx(a,{})})],render:()=>e.jsx(f,{label:"Período do relatório",value:{start:"2026-11-03",end:"2026-11-21"}})},i={name:"Período com limite de dias",decorators:[a=>e.jsx("div",{style:{width:360,minHeight:480},children:e.jsx(a,{})})],render:()=>e.jsx(f,{label:"Período",maxRange:31,helperText:"Até 31 dias."})},l={name:"Período compacto (filtros)",decorators:[a=>e.jsx("div",{style:{width:360,minHeight:480},children:e.jsx(a,{})})],render:()=>e.jsx(f,{label:"Criado entre",size:"sm"})};var S,y,j;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Padrão',
  render: () => <Controlled label="Data" />
}`,...(j=(y=c.parameters)==null?void 0:y.docs)==null?void 0:j.source}}};var P,R,O;m.parameters={...m.parameters,docs:{...(P=m.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Com valor',
  render: () => <Controlled label="Data da reunião" value="2026-09-18" />
}`,...(O=(R=m.parameters)==null?void 0:R.docs)==null?void 0:O.source}}};var w,z,M;p.parameters={...p.parameters,docs:{...(w=p.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Com período permitido',
  render: () => <Controlled label="Agendamento" helperText="Somente datas de 1 a 30 de setembro de 2026." min="2026-09-01" max="2026-09-30" value="2026-09-18" />
}`,...(M=(z=p.parameters)==null?void 0:z.docs)==null?void 0:M.source}}};var E,T,V;u.parameters={...u.parameters,docs:{...(E=u.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'Data de nascimento',
  render: () => <Controlled label="Data de nascimento" autoComplete="bday" max={new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)} required showShortcuts={false} />
}`,...(V=(T=u.parameters)==null?void 0:T.docs)==null?void 0:V.source}}};var I,q,H;g.parameters={...g.parameters,docs:{...(I=g.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Com erro',
  render: () => <Controlled label="Prazo" required error="Informe o prazo." />
}`,...(H=(q=g.parameters)==null?void 0:q.docs)==null?void 0:H.source}}};var k,B,A;h.parameters={...h.parameters,docs:{...(k=h.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Desabilitado',
  render: () => <Controlled label="Data" value="2026-09-18" disabled />
}`,...(A=(B=h.parameters)==null?void 0:B.docs)==null?void 0:A.source}}};var U,W,Y;x.parameters={...x.parameters,docs:{...(U=x.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: 'Inglês (en-US)',
  render: () => <Controlled label="Date" locale="en-US" placeholder="mm/dd/yyyy" value="2026-09-18" labels={{
    openCalendar: 'Open calendar',
    calendar: 'Choose date',
    previousMonth: 'Previous month',
    nextMonth: 'Next month',
    month: 'Month',
    year: 'Year',
    today: 'Today',
    clear: 'Clear',
    invalid: 'Invalid date.',
    outOfRange: 'Date out of range.'
  }} />
}`,...(Y=(W=x.parameters)==null?void 0:W.docs)==null?void 0:Y.source}}};var F,N,_;v.parameters={...v.parameters,docs:{...(F=v.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Opcional',
  render: () => <Controlled label="Data de retorno" optional helperText="Deixe em branco se ainda não souber." />
}`,...(_=(N=v.parameters)==null?void 0:N.docs)==null?void 0:_.source}}};var $,G,J,K,L;s.parameters={...s.parameters,docs:{...($=s.parameters)==null?void 0:$.docs,source:{originalSource:`{
  name: 'Compacto (filtros)',
  render: () => <Controlled label="Criado a partir de" size="sm" />
}`,...(J=(G=s.parameters)==null?void 0:G.docs)==null?void 0:J.source},description:{story:'`size="sm"`: 36px visíveis (área de toque de 44px mantida) com texto Body/S, para filtros de tabela.',...(L=(K=s.parameters)==null?void 0:K.docs)==null?void 0:L.description}}};var Q,X,Z,ee,ae;n.parameters={...n.parameters,docs:{...(Q=n.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  name: 'Dentro de Dialog',
  render: () => {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState('');
    return <>\r
        <Button onClick={() => setOpen(true)}>Abrir diálogo</Button>\r
        <Dialog open={open} onClose={() => setOpen(false)} title="Reagendar" size="sm">\r
          <DatePicker label="Nova data" value={value} onChange={setValue} />\r
        </Dialog>\r
      </>;
  }
}`,...(Z=(X=n.parameters)==null?void 0:X.docs)==null?void 0:Z.source},description:{story:"Dentro de `Dialog`: o calendário fica acima do diálogo e não é cortado pelo corpo rolável.",...(ae=(ee=n.parameters)==null?void 0:ee.docs)==null?void 0:ae.description}}};var oe,re,te,se,ne;d.parameters={...d.parameters,docs:{...(oe=d.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  name: 'Período',
  decorators: [Story => <div style={{
    width: 360,
    minHeight: 480
  }}><Story /></div>],
  render: () => <ControlledRange label="Período" helperText="Escolha a data inicial e a final." />
}`,...(te=(re=d.parameters)==null?void 0:re.docs)==null?void 0:te.source},description:{story:"Período “de / até” num único campo. Digitável (16 números) ou pelo calendário; atalhos no rodapé.",...(ne=(se=d.parameters)==null?void 0:se.docs)==null?void 0:ne.description}}};var de,ie,le;D.parameters={...D.parameters,docs:{...(de=D.parameters)==null?void 0:de.docs,source:{originalSource:`{
  name: 'Período com valor',
  decorators: [Story => <div style={{
    width: 360,
    minHeight: 480
  }}><Story /></div>],
  render: () => <ControlledRange label="Período do relatório" value={{
    start: '2026-11-03',
    end: '2026-11-21'
  }} />
}`,...(le=(ie=D.parameters)==null?void 0:ie.docs)==null?void 0:le.source}}};var ce,me,pe,ue,ge;i.parameters={...i.parameters,docs:{...(ce=i.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  name: 'Período com limite de dias',
  decorators: [Story => <div style={{
    width: 360,
    minHeight: 480
  }}><Story /></div>],
  render: () => <ControlledRange label="Período" maxRange={31} helperText="Até 31 dias." />
}`,...(pe=(me=i.parameters)==null?void 0:me.docs)==null?void 0:pe.source},description:{story:"`maxRange`: depois de marcar o início, os dias que passariam do limite ficam desabilitados. Digitando, o erro aparece ao sair do campo.",...(ge=(ue=i.parameters)==null?void 0:ue.docs)==null?void 0:ge.description}}};var he,xe,ve,De,be;l.parameters={...l.parameters,docs:{...(he=l.parameters)==null?void 0:he.docs,source:{originalSource:`{
  name: 'Período compacto (filtros)',
  decorators: [Story => <div style={{
    width: 360,
    minHeight: 480
  }}><Story /></div>],
  render: () => <ControlledRange label="Criado entre" size="sm" />
}`,...(ve=(xe=l.parameters)==null?void 0:xe.docs)==null?void 0:ve.source},description:{story:'Filtro de tabela: `size="sm"`, como os outros filtros.',...(be=(De=l.parameters)==null?void 0:De.docs)==null?void 0:be.description}}};const $e=["Default","WithValue","MinMax","BirthDate","WithError","Disabled","English","Optional","Compact","InsideDialog","Range","RangeWithValue","RangeMax","RangeCompact"];export{u as BirthDate,s as Compact,c as Default,h as Disabled,x as English,n as InsideDialog,p as MinMax,v as Optional,d as Range,l as RangeCompact,i as RangeMax,D as RangeWithValue,g as WithError,m as WithValue,$e as __namedExportsOrder,_e as default};
