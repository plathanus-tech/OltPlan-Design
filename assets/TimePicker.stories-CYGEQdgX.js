import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as _}from"./index-G8LIXM5I.js";import{B as u}from"./Button-DzZlp9nX.js";import{D as U}from"./Dialog-CnsIHyjz.js";import{T as w}from"./TimePicker-Bsj6UNRA.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./X.es-CWyr8Is0.js";import"./IconBase.es-DRzS8A8q.js";import"./cx-2dOUpm6k.js";import"./usePresence-BhcSto-_.js";import"./motion-BfkvTsWa.js";import"./focusable-D-LrAJZI.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./Clock.es-_OivpQzM.js";import"./FormField-MY80WSbo.js";import"./CheckCircle.es-Do2_eVPK.js";import"./XCircle.es-LiosX12q.js";import"./useFloatingMenu-BUxN2XlL.js";const ce={title:"Components/TimePicker",component:w,tags:["autodocs"],decorators:[a=>e.jsx("div",{style:{width:320,minHeight:320},children:e.jsx(a,{})})],parameters:{docs:{description:{component:'Seleção de horário com campo digitável (máscara `HH:mm`, 24h) e lista de horários. Valor em `HH:mm`. Teclado: dígitos para digitar; ↓/↑ abrem e navegam a lista; Home/End (início/fim); Enter (escolher); Esc (fechar). A lista abre em portal com posição fixa (não é cortada dentro de `Dialog`/`Card`), abaixo do campo ou acima se faltar espaço, e como folha inferior em telas ≤ 640px. `step` define o intervalo da lista, mas qualquer horário válido pode ser digitado. Use no lugar de `<input type="time">`, cujo seletor é do navegador e não segue a identidade.'}}}};function r(a){const[o,R]=_.useState(a.value??"");return e.jsxs(e.Fragment,{children:[e.jsx(w,{...a,value:o,onChange:R}),e.jsxs("p",{style:{fontSize:"var(--font-size-sm)",color:"var(--color-text-secondary)"},children:["Valor: ",o||"—"]})]})}const t={name:"Padrão",render:()=>e.jsx(r,{label:"Horário"})},s={name:"Com valor",render:()=>e.jsx(r,{label:"Início da reunião",value:"09:30"})},n={name:"Intervalo de 30 minutos",render:()=>e.jsx(r,{label:"Agendamento",helperText:"Lista de 30 em 30 minutos; você também pode digitar outro horário.",step:30,value:"14:00"})},i={name:"Com período permitido",render:()=>e.jsx(r,{label:"Atendimento",helperText:"Somente das 08:00 às 18:00.",min:"08:00",max:"18:00",value:"10:00"})},l={name:"Opcional",render:()=>e.jsx(r,{label:"Horário de saída",optional:!0})},m={name:"Com erro",render:()=>e.jsx(r,{label:"Horário",error:"Informe o horário."})},d={name:"Desabilitado",render:()=>e.jsx(r,{label:"Horário",value:"12:00",disabled:!0})},c={name:"Compacto (filtros)",render:()=>e.jsx(r,{label:"Horário",size:"sm"})},p={name:"Dentro de um Dialog",parameters:{layout:"fullscreen",docs:{story:{inline:!1,iframeHeight:520}}},decorators:[],render:()=>{const[a,o]=_.useState(!1);return e.jsxs("div",{style:{padding:24},children:[e.jsx(u,{onClick:()=>o(!0),children:"Agendar"}),e.jsx(U,{open:a,onClose:()=>o(!1),title:"Agendar horário",actions:e.jsxs(e.Fragment,{children:[e.jsx(u,{variant:"ghost",onClick:()=>o(!1),children:"Cancelar"}),e.jsx(u,{onClick:()=>o(!1),children:"Confirmar"})]}),children:e.jsx(r,{label:"Horário",helperText:"A lista não é cortada pelo diálogo."})})]})}};var g,h,x;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Padrão',
  render: () => <Controlled label="Horário" />
}`,...(x=(h=t.parameters)==null?void 0:h.docs)==null?void 0:x.source}}};var f,C,b;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Com valor',
  render: () => <Controlled label="Início da reunião" value="09:30" />
}`,...(b=(C=s.parameters)==null?void 0:C.docs)==null?void 0:b.source}}};var v,j,H;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Intervalo de 30 minutos',
  render: () => <Controlled label="Agendamento" helperText="Lista de 30 em 30 minutos; você também pode digitar outro horário." step={30} value="14:00" />
}`,...(H=(j=n.parameters)==null?void 0:j.docs)==null?void 0:H.source}}};var S,D,A;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Com período permitido',
  render: () => <Controlled label="Atendimento" helperText="Somente das 08:00 às 18:00." min="08:00" max="18:00" value="10:00" />
}`,...(A=(D=i.parameters)==null?void 0:D.docs)==null?void 0:A.source}}};var O,y,T;l.parameters={...l.parameters,docs:{...(O=l.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Opcional',
  render: () => <Controlled label="Horário de saída" optional />
}`,...(T=(y=l.parameters)==null?void 0:y.docs)==null?void 0:T.source}}};var k,B,E;m.parameters={...m.parameters,docs:{...(k=m.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Com erro',
  render: () => <Controlled label="Horário" error="Informe o horário." />
}`,...(E=(B=m.parameters)==null?void 0:B.docs)==null?void 0:E.source}}};var I,V,z;d.parameters={...d.parameters,docs:{...(I=d.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Desabilitado',
  render: () => <Controlled label="Horário" value="12:00" disabled />
}`,...(z=(V=d.parameters)==null?void 0:V.docs)==null?void 0:z.source}}};var M,P,W;c.parameters={...c.parameters,docs:{...(M=c.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Compacto (filtros)',
  render: () => <Controlled label="Horário" size="sm" />
}`,...(W=(P=c.parameters)==null?void 0:P.docs)==null?void 0:W.source}}};var q,F,L;p.parameters={...p.parameters,docs:{...(q=p.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'Dentro de um Dialog',
  parameters: {
    layout: 'fullscreen',
    docs: {
      story: {
        inline: false,
        iframeHeight: 520
      }
    }
  },
  decorators: [],
  render: () => {
    const [open, setOpen] = useState(false);
    return <div style={{
      padding: 24
    }}>\r
        <Button onClick={() => setOpen(true)}>Agendar</Button>\r
        <Dialog open={open} onClose={() => setOpen(false)} title="Agendar horário" actions={<>\r
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>\r
            <Button onClick={() => setOpen(false)}>Confirmar</Button>\r
          </>}>\r
          <Controlled label="Horário" helperText="A lista não é cortada pelo diálogo." />\r
        </Dialog>\r
      </div>;
  }
}`,...(L=(F=p.parameters)==null?void 0:F.docs)==null?void 0:L.source}}};const pe=["Default","WithValue","Step","MinMax","Optional","WithError","Disabled","Compact","InDialog"];export{c as Compact,t as Default,d as Disabled,p as InDialog,i as MinMax,l as Optional,n as Step,m as WithError,s as WithValue,pe as __namedExportsOrder,ce as default};
