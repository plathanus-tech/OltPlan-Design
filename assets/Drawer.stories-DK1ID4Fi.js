import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as l}from"./index-G8LIXM5I.js";import{n as X}from"./Eye.es-Ec5jsPnv.js";import{a as $}from"./PencilSimple.es-sGehrDvR.js";import{B as G}from"./Badge-BZ48sNsP.js";import{B as s}from"./Button-DzZlp9nX.js";import{D as H}from"./Dialog-CnsIHyjz.js";import{I as v}from"./Input-BKXzQUM2.js";import{S as x}from"./Stack-BAD_aKeo.js";import{T as K}from"./Table-BbzFguW8.js";import{T as Q}from"./Textarea-CCPuCAvX.js";import{D as C}from"./Drawer-B1rCoBHE.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IconBase.es-DRzS8A8q.js";import"./cx-2dOUpm6k.js";import"./X.es-CWyr8Is0.js";import"./usePresence-BhcSto-_.js";import"./motion-BfkvTsWa.js";import"./focusable-D-LrAJZI.js";import"./FormField-MY80WSbo.js";import"./CheckCircle.es-Do2_eVPK.js";import"./XCircle.es-LiosX12q.js";import"./CaretDown.es-Bgy2XobF.js";import"./CaretUp.es-C8wJXLHZ.js";import"./FadersHorizontal.es-BlwcuMle.js";import"./Image.es-D7oNfe_M.js";import"./Avatar-D6JW-t02.js";import"./Card-B1HYmPRn.js";import"./Checkbox-aIAHr4z9.js";import"./Check.es-DxYwFbca.js";import"./Minus.es-Rv1l4KpP.js";import"./EmptyState-ByzbtK1J.js";import"./Tray.es-DDjY_7a3.js";import"./Pagination-DWmXsel1.js";import"./CaretLeft.es-cEmbqAef.js";import"./CaretRight.es-2hs_IYfC.js";import"./Popover-DNxtUBoA.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./Skeleton-CA47mugP.js";import"./Toggle-BJ3MoOp1.js";import"./Tooltip-BGHg4suF.js";const Ve={title:"Components/Drawer",component:C,tags:["autodocs"],parameters:{layout:"padded",docs:{story:{inline:!1,height:"560px"},description:{component:"Painel lateral modal para **ver ou editar um registro sem sair da listagem**. Entra pela direita no desktop (`size`: sm 400px, md 560px, lg 720px) e de baixo para cima no celular (≤ 640px). Cabeçalho e rodapé ficam fixos; só o conteúdo rola. Prende o foco, fecha com X, Esc ou clique fora e devolve o foco a quem abriu.\n\n**Dialog × Drawer:** `Dialog` para confirmação e tarefa curta; `Drawer` para detalhes e formulários de um registro, mantendo a lista visível.\n\n**Regras do Dialog também valem aqui:** nunca crie botão “Fechar” no rodapé (painel só de leitura não leva `actions`) e use rótulos específicos (Cancelar, Salvar…). Para não perder alterações, use `onBeforeClose` e confirme com um `Dialog`."}}}},U=[{name:"Maria Silva",email:"maria@empresa.com",city:"São Paulo",status:"active"},{name:"João Souza",email:"joao@empresa.com",city:"Curitiba",status:"active"},{name:"Ana Lima",email:"ana@empresa.com",city:"Recife",status:"inactive"}],W={active:{label:"Ativo",status:"success"},inactive:{label:"Inativo",status:"error"}},d={name:"Detalhes (só leitura)",render:()=>{const[i,a]=l.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(s,{onClick:()=>a(!0),children:"Ver cliente"}),e.jsx(C,{open:i,onClose:()=>a(!1),title:"Maria Silva",subtitle:"Cliente desde março de 2024",size:"sm",children:e.jsxs(x,{gap:"md",children:[e.jsx("div",{children:e.jsx(G,{status:"success",children:"Ativo"})}),e.jsx("dl",{style:{margin:0,display:"grid",gap:12},children:[["E-mail","maria@empresa.com"],["Telefone","(11) 98765-4321"],["Cidade","São Paulo"]].map(([t,n])=>e.jsxs("div",{children:[e.jsx("dt",{style:{color:"var(--color-text-tertiary)",fontSize:"var(--font-size-sm)"},children:t}),e.jsx("dd",{style:{margin:0,color:"var(--color-text-primary)"},children:n})]},t))})]})})]})}},p={name:"Editar a partir da tabela",render:()=>{const[i,a]=l.useState(U),[t,n]=l.useState(null),[r,m]=l.useState(null),[_,c]=l.useState(!1),y=!!(t&&r&&JSON.stringify(t)!==JSON.stringify(r)),b=o=>{n(o),m(o)},g=()=>{n(null),m(null),c(!1)},R=()=>{!t||!r||(a(o=>o.map(h=>h.email===t.email?r:h)),g())};return e.jsxs(e.Fragment,{children:[e.jsx(K,{title:"Clientes",rows:i,columns:[{key:"name",label:"Nome"},{key:"email",label:"E-mail"},{key:"city",label:"Cidade"},{key:"status",label:"Status",type:"badge",statusMap:W},{key:"name",label:"Ações",type:"actions",actionItems:[{label:"Ver",icon:e.jsx(X,{size:18}),onClick:b},{label:"Editar",icon:e.jsx($,{size:18}),onClick:b}]}]}),e.jsx(C,{open:!!t,onClose:g,onBeforeClose:()=>{if(y)return c(!0),!1},title:"Editar cliente",subtitle:t==null?void 0:t.name,actions:e.jsxs(e.Fragment,{children:[e.jsx(s,{variant:"outline",onClick:()=>y?c(!0):g(),children:"Cancelar"}),e.jsx(s,{onClick:R,disabled:!y,children:"Salvar"})]}),children:r&&e.jsxs(x,{gap:"md",children:[e.jsx(v,{label:"Nome",autoComplete:"name",value:r.name,onChange:o=>m({...r,name:o.target.value})}),e.jsx(v,{label:"E-mail",type:"email",autoComplete:"email",value:r.email,onChange:o=>m({...r,email:o.target.value})}),e.jsx(v,{label:"Cidade",value:r.city,onChange:o=>m({...r,city:o.target.value})}),e.jsx(Q,{label:"Observações",optional:!0,rows:4})]})}),e.jsx(H,{open:_,onClose:()=>c(!1),title:"Descartar alterações?",subtitle:"As alterações feitas neste cliente não foram salvas.",size:"sm",actions:e.jsxs(e.Fragment,{children:[e.jsx(s,{variant:"outline",onClick:()=>c(!1),children:"Continuar editando"}),e.jsx(s,{variant:"destructive",onClick:g,children:"Descartar"})]})})]})}},u={name:"Conteúdo longo",render:()=>{const[i,a]=l.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(s,{onClick:()=>a(!0),children:"Novo pedido"}),e.jsx(C,{open:i,onClose:()=>a(!1),title:"Novo pedido",size:"lg",actions:e.jsxs(e.Fragment,{children:[e.jsx(s,{variant:"outline",onClick:()=>a(!1),children:"Cancelar"}),e.jsx(s,{onClick:()=>a(!1),children:"Criar pedido"})]}),children:e.jsx(x,{gap:"md",children:Array.from({length:10},(t,n)=>e.jsx(v,{label:`Campo ${n+1}`},n))})})]})}},f={name:"À esquerda",render:()=>{const[i,a]=l.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(s,{variant:"outline",onClick:()=>a(!0),children:"Abrir à esquerda"}),e.jsx(C,{open:i,onClose:()=>a(!1),title:"Atalhos",side:"left",size:"sm",children:e.jsx("p",{style:{margin:0},children:"Conteúdo do painel."})})]})}};var S,k,j,B,D;d.parameters={...d.parameters,docs:{...(S=d.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Detalhes (só leitura)',
  render: () => {
    const [open, setOpen] = useState(false);
    return <>\r
        <Button onClick={() => setOpen(true)}>Ver cliente</Button>\r
        <Drawer open={open} onClose={() => setOpen(false)} title="Maria Silva" subtitle="Cliente desde março de 2024" size="sm">\r
          <Stack gap="md">\r
            <div><Badge status="success">Ativo</Badge></div>\r
            <dl style={{
            margin: 0,
            display: 'grid',
            gap: 12
          }}>\r
              {[['E-mail', 'maria@empresa.com'], ['Telefone', '(11) 98765-4321'], ['Cidade', 'São Paulo']].map(([k, v]) => <div key={k}>\r
                  <dt style={{
                color: 'var(--color-text-tertiary)',
                fontSize: 'var(--font-size-sm)'
              }}>{k}</dt>\r
                  <dd style={{
                margin: 0,
                color: 'var(--color-text-primary)'
              }}>{v}</dd>\r
                </div>)}\r
            </dl>\r
          </Stack>\r
        </Drawer>\r
      </>;
  }
}`,...(j=(k=d.parameters)==null?void 0:k.docs)==null?void 0:j.source},description:{story:"Só leitura: sem `actions`, fecha pelo X, Esc ou clique fora.",...(D=(B=d.parameters)==null?void 0:B.docs)==null?void 0:D.description}}};var E,O,z,F,w;p.parameters={...p.parameters,docs:{...(E=p.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'Editar a partir da tabela',
  render: () => {
    const [data, setData] = useState(clients);
    const [editing, setEditing] = useState<Client | null>(null);
    const [form, setForm] = useState<Client | null>(null);
    const [confirm, setConfirm] = useState(false);
    const dirty = Boolean(editing && form && JSON.stringify(editing) !== JSON.stringify(form));
    const open = (c: Client) => {
      setEditing(c);
      setForm(c);
    };
    const close = () => {
      setEditing(null);
      setForm(null);
      setConfirm(false);
    };
    const save = () => {
      if (!editing || !form) return;
      setData(d => d.map(c => c.email === editing.email ? form : c));
      close();
    };
    return <>\r
        <Table<Client> title="Clientes" rows={data} columns={[{
        key: 'name',
        label: 'Nome'
      }, {
        key: 'email',
        label: 'E-mail'
      }, {
        key: 'city',
        label: 'Cidade'
      }, {
        key: 'status',
        label: 'Status',
        type: 'badge',
        statusMap
      }, {
        key: 'name',
        label: 'Ações',
        type: 'actions',
        actionItems: [{
          label: 'Ver',
          icon: <Eye size={18} />,
          onClick: open
        }, {
          label: 'Editar',
          icon: <PencilSimple size={18} />,
          onClick: open
        }]
      }]} />\r
        <Drawer open={Boolean(editing)} onClose={close} onBeforeClose={() => {
        if (dirty) {
          setConfirm(true);
          return false;
        }
      }} title="Editar cliente" subtitle={editing?.name} actions={<>\r
              <Button variant="outline" onClick={() => dirty ? setConfirm(true) : close()}>Cancelar</Button>\r
              <Button onClick={save} disabled={!dirty}>Salvar</Button>\r
            </>}>\r
          {form && <Stack gap="md">\r
              <Input label="Nome" autoComplete="name" value={form.name} onChange={e => setForm({
            ...form,
            name: e.target.value
          })} />\r
              <Input label="E-mail" type="email" autoComplete="email" value={form.email} onChange={e => setForm({
            ...form,
            email: e.target.value
          })} />\r
              <Input label="Cidade" value={form.city} onChange={e => setForm({
            ...form,
            city: e.target.value
          })} />\r
              <Textarea label="Observações" optional rows={4} />\r
            </Stack>}\r
        </Drawer>\r
        <Dialog open={confirm} onClose={() => setConfirm(false)} title="Descartar alterações?" subtitle="As alterações feitas neste cliente não foram salvas." size="sm" actions={<>\r
              <Button variant="outline" onClick={() => setConfirm(false)}>Continuar editando</Button>\r
              <Button variant="destructive" onClick={close}>Descartar</Button>\r
            </>} />\r
      </>;
  }
}`,...(z=(O=p.parameters)==null?void 0:O.docs)==null?void 0:z.source},description:{story:"Caso principal: editar um registro a partir da tabela, sem sair da listagem. Se houver alterações e a pessoa tentar\r\nfechar (X, Esc, clique fora ou Cancelar), `onBeforeClose` abre a confirmação de descarte.",...(w=(F=p.parameters)==null?void 0:F.docs)==null?void 0:w.description}}};var A,N,q,T,I;u.parameters={...u.parameters,docs:{...(A=u.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Conteúdo longo',
  render: () => {
    const [open, setOpen] = useState(false);
    return <>\r
        <Button onClick={() => setOpen(true)}>Novo pedido</Button>\r
        <Drawer open={open} onClose={() => setOpen(false)} title="Novo pedido" size="lg" actions={<><Button variant="outline" onClick={() => setOpen(false)}>Cancelar</Button><Button onClick={() => setOpen(false)}>Criar pedido</Button></>}>\r
          <Stack gap="md">\r
            {Array.from({
            length: 10
          }, (_, i) => <Input key={i} label={\`Campo \${i + 1}\`} />)}\r
          </Stack>\r
        </Drawer>\r
      </>;
  }
}`,...(q=(N=u.parameters)==null?void 0:N.docs)==null?void 0:q.source},description:{story:"Conteúdo longo: só o corpo rola; título e botões continuam visíveis.",...(I=(T=u.parameters)==null?void 0:T.docs)==null?void 0:I.description}}};var P,J,L,M,V;f.parameters={...f.parameters,docs:{...(P=f.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'À esquerda',
  render: () => {
    const [open, setOpen] = useState(false);
    return <>\r
        <Button variant="outline" onClick={() => setOpen(true)}>Abrir à esquerda</Button>\r
        <Drawer open={open} onClose={() => setOpen(false)} title="Atalhos" side="left" size="sm">\r
          <p style={{
          margin: 0
        }}>Conteúdo do painel.</p>\r
        </Drawer>\r
      </>;
  }
}`,...(L=(J=f.parameters)==null?void 0:J.docs)==null?void 0:L.source},description:{story:'`side="left"`: para navegação ou filtros que fazem mais sentido à esquerda. No celular continua de baixo para cima.',...(V=(M=f.parameters)==null?void 0:M.docs)==null?void 0:V.description}}};const _e=["Details","EditFromTable","LongContent","Left"];export{d as Details,p as EditFromTable,f as Left,u as LongContent,_e as __namedExportsOrder,Ve as default};
