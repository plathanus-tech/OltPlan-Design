import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r}from"./index-G8LIXM5I.js";import{m as C}from"./FadersHorizontal.es-BlwcuMle.js";import{P as c}from"./Popover-DNxtUBoA.js";import{B as a}from"./Button-DzZlp9nX.js";import{D as k}from"./Dropdown-BXfJy6qh.js";import{S as p}from"./Stack-BAD_aKeo.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IconBase.es-DRzS8A8q.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./cx-2dOUpm6k.js";import"./usePresence-BhcSto-_.js";import"./motion-BfkvTsWa.js";import"./CaretDown.es-Bgy2XobF.js";import"./MagnifyingGlass.es-h7twSW_-.js";import"./FormField-MY80WSbo.js";import"./CheckCircle.es-Do2_eVPK.js";import"./XCircle.es-LiosX12q.js";import"./useFloatingMenu-BUxN2XlL.js";import"./Dropdown.module-JRNUruPU.js";const K={title:"Components/Popover",component:c,tags:["autodocs"],decorators:[t=>e.jsx("div",{style:{minHeight:360,display:"flex",justifyContent:"flex-end",alignItems:"flex-start"},children:e.jsx(t,{})})],parameters:{docs:{description:{component:'Painel flutuante ancorado a um botão, para controles de apoio (ex.: filtros de uma tabela). Renderiza em portal, fecha com Esc e ao clicar fora e devolve o foco ao botão. Campos com menu próprio (`Dropdown`, `MultiSelect`, `DatePicker`) funcionam dentro dele: com um menu aberto, Esc e clique fora fecham só o menu. O botão deve informar `aria-haspopup="dialog"` e `aria-expanded`. Para conteúdo que exige decisão ou foco preso, use `Dialog`.'}}}},z=[{value:"todos",label:"Todos os status"},{value:"ativo",label:"Ativo"},{value:"inativo",label:"Inativo"}],l={name:"Filtros",render:()=>{const[t,o]=r.useState(!1),[n,i]=r.useState("todos"),m=r.useRef(null);return e.jsxs(e.Fragment,{children:[e.jsx("span",{ref:m,children:e.jsx(a,{variant:"outline",iconLeft:e.jsx(C,{size:20}),"aria-haspopup":"dialog","aria-expanded":t,onClick:()=>o(j=>!j),children:"Filtros"})}),e.jsx(c,{open:t,onClose:()=>o(!1),anchorRef:m,label:"Filtros",children:e.jsxs(p,{gap:"md",children:[e.jsx(k,{size:"sm",label:"Status",options:z,value:n,onChange:i}),e.jsxs(p,{direction:"horizontal",justify:"end",gap:"sm",children:[e.jsx(a,{size:"sm",variant:"secondary",onClick:()=>{i("todos"),o(!1)},children:"Limpar"}),e.jsx(a,{size:"sm",onClick:()=>o(!1),children:"Aplicar"})]})]})})]})}},s={name:"Menu de ações",decorators:[t=>e.jsx("div",{style:{minHeight:240},children:e.jsx(t,{})})],render:()=>{const[t,o]=r.useState(!1),n=r.useRef(null);return e.jsxs(e.Fragment,{children:[e.jsx("span",{ref:n,children:e.jsx(a,{variant:"outline","aria-haspopup":"dialog","aria-expanded":t,onClick:()=>o(i=>!i),children:"Exportar"})}),e.jsx(c,{open:t,onClose:()=>o(!1),anchorRef:n,label:"Exportar",align:"start",fit:!0,children:e.jsxs(p,{gap:"xs",children:[e.jsx(a,{variant:"ghost",size:"sm",onClick:()=>o(!1),children:"Exportar CSV"}),e.jsx(a,{variant:"ghost",size:"sm",onClick:()=>o(!1),children:"Exportar PDF"}),e.jsx(a,{variant:"ghost",size:"sm",onClick:()=>o(!1),children:"Exportar planilha completa (XLSX)"})]})})]})}};var u,d,f;l.parameters={...l.parameters,docs:{...(u=l.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Filtros',
  render: () => {
    const [open, setOpen] = useState(false);
    const [status, setStatus] = useState('todos');
    const ref = useRef<HTMLSpanElement>(null);
    return <>\r
        <span ref={ref}>\r
          <Button variant="outline" iconLeft={<FadersHorizontal size={20} />} aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(o => !o)}>\r
            Filtros\r
          </Button>\r
        </span>\r
        <Popover open={open} onClose={() => setOpen(false)} anchorRef={ref} label="Filtros">\r
          <Stack gap="md">\r
            <Dropdown size="sm" label="Status" options={statusOptions} value={status} onChange={setStatus} />\r
            <Stack direction="horizontal" justify="end" gap="sm">\r
              <Button size="sm" variant="secondary" onClick={() => {
              setStatus('todos');
              setOpen(false);
            }}>Limpar</Button>\r
              <Button size="sm" onClick={() => setOpen(false)}>Aplicar</Button>\r
            </Stack>\r
          </Stack>\r
        </Popover>\r
      </>;
  }
}`,...(f=(d=l.parameters)==null?void 0:d.docs)==null?void 0:f.source}}};var x,h,g,v,S;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Menu de ações',
  decorators: [S => <div style={{
    minHeight: 240
  }}><S /></div>],
  render: () => {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLSpanElement>(null);
    return <>\r
        <span ref={ref}>\r
          <Button variant="outline" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(o => !o)}>Exportar</Button>\r
        </span>\r
        <Popover open={open} onClose={() => setOpen(false)} anchorRef={ref} label="Exportar" align="start" fit>\r
          <Stack gap="xs">\r
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>Exportar CSV</Button>\r
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>Exportar PDF</Button>\r
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>Exportar planilha completa (XLSX)</Button>\r
          </Stack>\r
        </Popover>\r
      </>;
  }
}`,...(g=(h=s.parameters)==null?void 0:h.docs)==null?void 0:g.source},description:{story:'`fit` + `align="start"`: menu de ações; a largura se ajusta ao item mais longo.',...(S=(v=s.parameters)==null?void 0:v.docs)==null?void 0:S.description}}};const N=["Filters","ActionsMenu"];export{s as ActionsMenu,l as Filters,N as __namedExportsOrder,K as default};
