import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as m}from"./index-G8LIXM5I.js";import{A as B}from"./Avatar-D6JW-t02.js";import{B as M}from"./Button-DzZlp9nX.js";import{C as R}from"./Card-B1HYmPRn.js";import{S as t}from"./Stack-BAD_aKeo.js";import{S as r,a as c}from"./Skeleton-CA47mugP.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./cx-2dOUpm6k.js";const Q={title:"Components/Skeleton",component:r,tags:["autodocs"],decorators:[a=>e.jsx("div",{style:{width:360},children:e.jsx(a,{})})],parameters:{docs:{description:{component:"Placeholder de conteúdo carregando: mostra a estrutura da tela no lugar do dado, para a espera parecer menor e a página não “pular” quando o conteúdo chega.\n\n**Skeleton × Spinner:** Skeleton para **carregar conteúdo** (tabela, card, lista, formulário); `Spinner` para **ações** (botão salvando, envio de arquivo).\n\n**Acessibilidade:** o `Skeleton` é decorativo (`aria-hidden`). Envolva cada bloco num `SkeletonGroup`, que marca `aria-busy` e anuncia “Carregando” uma vez (`label` para i18n). Com movimento reduzido, o brilho para e fica só a cor.\n\nNo `Table`, não monte à mão: use `loading` (e `loadingRows`), que já desenha as linhas no formato das colunas."}}}},s={name:"Texto",args:{variant:"text",lines:3}},d={name:"Formatos",render:()=>e.jsxs(t,{gap:"md",children:[e.jsx(r,{variant:"text",width:"70%"}),e.jsx(r,{variant:"rect",height:120,radius:"md"}),e.jsxs(t,{direction:"horizontal",gap:"sm",align:"center",children:[e.jsx(r,{variant:"circle",height:40}),e.jsx(r,{variant:"rect",width:72,height:24,radius:"full"}),e.jsx(r,{variant:"rect",width:120,height:44})]})]})},o={name:"Card carregando",render:()=>e.jsx(R,{children:e.jsx(c,{label:"Carregando perfil",children:e.jsxs(t,{gap:"md",children:[e.jsxs(t,{direction:"horizontal",gap:"sm",align:"center",children:[e.jsx(r,{variant:"circle",height:48}),e.jsxs("div",{style:{flex:1},children:[e.jsx(r,{width:"60%"}),e.jsx(r,{width:"40%"})]})]}),e.jsx(r,{lines:3})]})})})},i={name:"Formulário carregando",render:()=>e.jsx(c,{label:"Carregando cadastro",children:e.jsxs(t,{gap:"md",children:[[0,1,2].map(a=>e.jsxs(t,{gap:"xs",children:[e.jsx(r,{width:a===1?"30%":"40%"}),e.jsx(r,{variant:"rect",height:44})]},a)),e.jsx("div",{style:{marginTop:8},children:e.jsx(r,{variant:"rect",width:120,height:44})})]})})},n={name:"Do esqueleto ao conteúdo",render:()=>{const[a,l]=m.useState(!0);return m.useEffect(()=>{if(!a)return;const A=window.setTimeout(()=>l(!1),1800);return()=>window.clearTimeout(A)},[a]),e.jsxs(t,{gap:"md",children:[e.jsx(R,{children:a?e.jsx(c,{label:"Carregando perfil",children:e.jsxs(t,{direction:"horizontal",gap:"sm",align:"center",children:[e.jsx(r,{variant:"circle",height:40}),e.jsxs("div",{style:{flex:1},children:[e.jsx(r,{width:"50%"}),e.jsx(r,{width:"35%"})]})]})}):e.jsxs(t,{direction:"horizontal",gap:"sm",align:"center",children:[e.jsx(B,{name:"Maria Silva",size:"md"}),e.jsxs("div",{children:[e.jsx("div",{style:{fontWeight:"var(--font-weight-label)"},children:"Maria Silva"}),e.jsx("div",{style:{color:"var(--color-text-secondary)"},children:"Gerente de projetos"})]})]})}),e.jsx("div",{children:e.jsx(M,{variant:"outline",size:"sm",onClick:()=>l(!0),disabled:a,children:"Recarregar"})})]})}};var p,g,h;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Texto',
  args: {
    variant: 'text',
    lines: 3
  }
}`,...(h=(g=s.parameters)==null?void 0:g.docs)==null?void 0:h.source}}};var u,v,S;d.parameters={...d.parameters,docs:{...(u=d.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Formatos',
  render: () => <Stack gap="md">\r
      <Skeleton variant="text" width="70%" />\r
      <Skeleton variant="rect" height={120} radius="md" />\r
      <Stack direction="horizontal" gap="sm" align="center">\r
        <Skeleton variant="circle" height={40} />\r
        <Skeleton variant="rect" width={72} height={24} radius="full" />\r
        <Skeleton variant="rect" width={120} height={44} />\r
      </Stack>\r
    </Stack>
}`,...(S=(v=d.parameters)==null?void 0:v.docs)==null?void 0:S.source}}};var x,k,j,f,w;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Card carregando',
  render: () => <Card>\r
      <SkeletonGroup label="Carregando perfil">\r
        <Stack gap="md">\r
          <Stack direction="horizontal" gap="sm" align="center">\r
            <Skeleton variant="circle" height={48} />\r
            <div style={{
            flex: 1
          }}>\r
              <Skeleton width="60%" />\r
              <Skeleton width="40%" />\r
            </div>\r
          </Stack>\r
          <Skeleton lines={3} />\r
        </Stack>\r
      </SkeletonGroup>\r
    </Card>
}`,...(j=(k=o.parameters)==null?void 0:k.docs)==null?void 0:j.source},description:{story:"Card carregando: avatar, título, subtítulo e parágrafo no mesmo lugar em que o conteúdo vai aparecer.",...(w=(f=o.parameters)==null?void 0:f.docs)==null?void 0:w.description}}};var C,b,y,z,T;i.parameters={...i.parameters,docs:{...(C=i.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Formulário carregando',
  render: () => <SkeletonGroup label="Carregando cadastro">\r
      <Stack gap="md">\r
        {[0, 1, 2].map(i => <Stack key={i} gap="xs">\r
            <Skeleton width={i === 1 ? '30%' : '40%'} />\r
            <Skeleton variant="rect" height={44} />\r
          </Stack>)}\r
        <div style={{
        marginTop: 8
      }}><Skeleton variant="rect" width={120} height={44} /></div>\r
      </Stack>\r
    </SkeletonGroup>
}`,...(y=(b=i.parameters)==null?void 0:b.docs)==null?void 0:y.source},description:{story:"Formulário carregando (ex.: tela de edição buscando o registro): rótulos e campos na altura real (44px).",...(T=(z=i.parameters)==null?void 0:z.docs)==null?void 0:T.description}}};var G,q,L,F,E;n.parameters={...n.parameters,docs:{...(G=n.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: 'Do esqueleto ao conteúdo',
  render: () => {
    const [loading, setLoading] = useState(true);
    useEffect(() => {
      if (!loading) return;
      const t = window.setTimeout(() => setLoading(false), 1800);
      return () => window.clearTimeout(t);
    }, [loading]);
    return <Stack gap="md">\r
        <Card>\r
          {loading ? <SkeletonGroup label="Carregando perfil">\r
              <Stack direction="horizontal" gap="sm" align="center">\r
                <Skeleton variant="circle" height={40} />\r
                <div style={{
              flex: 1
            }}>\r
                  <Skeleton width="50%" />\r
                  <Skeleton width="35%" />\r
                </div>\r
              </Stack>\r
            </SkeletonGroup> : <Stack direction="horizontal" gap="sm" align="center">\r
              <Avatar name="Maria Silva" size="md" />\r
              <div>\r
                <div style={{
              fontWeight: 'var(--font-weight-label)'
            }}>Maria Silva</div>\r
                <div style={{
              color: 'var(--color-text-secondary)'
            }}>Gerente de projetos</div>\r
              </div>\r
            </Stack>}\r
        </Card>\r
        <div><Button variant="outline" size="sm" onClick={() => setLoading(true)} disabled={loading}>Recarregar</Button></div>\r
      </Stack>;
  }
}`,...(L=(q=n.parameters)==null?void 0:q.docs)==null?void 0:L.source},description:{story:"Troca para o conteúdo real: mesmo tamanho e posição, sem salto. Clique em “Recarregar” para ver de novo.",...(E=(F=n.parameters)==null?void 0:F.docs)==null?void 0:E.description}}};const U=["Text","Shapes","CardLoading","FormLoading","Transition"];export{o as CardLoading,i as FormLoading,d as Shapes,s as Text,n as Transition,U as __namedExportsOrder,Q as default};
