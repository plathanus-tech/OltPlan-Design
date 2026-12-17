import{j as i}from"./jsx-runtime-Cf8x2fCZ.js";import{r as b}from"./index-G8LIXM5I.js";import{M as Q}from"./MultiImageUpload-BfCnjrdR.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./FilePdf.es-C_Uoww9C.js";import"./IconBase.es-DRzS8A8q.js";import"./Image.es-D7oNfe_M.js";import"./Plus.es-DillMI7q.js";import"./Warning.es-BqR6fnFR.js";import"./X.es-CWyr8Is0.js";import"./cx-2dOUpm6k.js";import"./motion-BfkvTsWa.js";import"./FormField-MY80WSbo.js";import"./CheckCircle.es-Do2_eVPK.js";import"./XCircle.es-LiosX12q.js";import"./Tooltip-BGHg4suF.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";const Fe={title:"Components/MultiImageUpload",component:Q,tags:["autodocs"],decorators:[s=>i.jsx("div",{style:{padding:32,maxWidth:560},children:i.jsx(s,{})})],parameters:{docs:{description:{component:"Várias imagens (ou PDFs) sob um mesmo rótulo, em quadrados. **Clicar no quadrado troca** o arquivo e o **X exclui** (ou cancela o envio em andamento); no desktop, as duas ações têm tooltip. O último quadrado adiciona arquivos (seleção múltipla, arrastar e soltar). Com `maxFiles`, mostra o contador e o quadrado de adicionar some ao atingir o limite. Para um único arquivo, use `ImageUpload`."}}}},t=s=>`data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" fill="${encodeURIComponent(s)}"/><circle cx="32" cy="34" r="11" fill="%2394a3b8"/><path d="M0 96 36 54 60 78 78 60 96 80V96Z" fill="%2394a3b8"/></svg>`,n=[{id:"1",fileName:"produto-frente.jpg",previewUrl:t("#cbd5e1")},{id:"2",fileName:"produto-lateral.jpg",previewUrl:t("#e2e8f0")},{id:"3",fileName:"produto-verso.jpg",previewUrl:t("#d6d3d1")}];function w(s){const{initial:Y=n,...ee}=s,[oe,v]=b.useState(Y),d=b.useRef(new Map);b.useEffect(()=>()=>d.current.forEach(e=>window.clearInterval(e)),[]);const h=e=>{window.clearInterval(d.current.get(e)),d.current.set(e,window.setInterval(()=>{v(a=>a.map(o=>{if(o.id!==e)return o;const r=(o.progress??0)+10;return r>=100?(window.clearInterval(d.current.get(e)),{...o,progress:100,uploadStatus:"uploaded"}):{...o,progress:r}}))},200))},x=(e,a)=>({id:e,fileName:a.name,previewUrl:a.type.startsWith("image/")?URL.createObjectURL(a):void 0,uploadStatus:"uploading",progress:0});return i.jsx(Q,{label:"Fotos do produto",...ee,items:oe,onAdd:e=>e.forEach(a=>{const o=crypto.randomUUID();v(r=>[...r,x(o,a)]),h(o)}),onReplace:(e,a)=>{v(o=>o.map(r=>r.id===e?x(e,a):r)),h(e)},onRemove:e=>{window.clearInterval(d.current.get(e)),v(a=>a.filter(o=>o.id!==e))}})}const p={name:"Padrão (interativo)",render:()=>i.jsx(w,{})},m={name:"Vazio",render:()=>i.jsx(w,{initial:[],optional:!0})},l={name:"Com limite (cheio)",render:()=>i.jsx(w,{maxFiles:4,initial:[...n,{id:"4",fileName:"produto-detalhe.jpg",previewUrl:t("#cbd5e1")}]})},c={name:"Enviando e falha",args:{label:"Fotos do produto",items:[n[0],{id:"u",fileName:"produto-lateral.jpg",previewUrl:t("#e2e8f0"),uploadStatus:"uploading",progress:45},{id:"f",fileName:"produto-verso.jpg",previewUrl:t("#d6d3d1"),uploadStatus:"failed"}],onAdd:()=>{},onReplace:()=>{},onRemove:()=>{}}},u={name:"Imagens e PDF",render:()=>i.jsx(w,{label:"Comprovantes",accept:"image/png,image/jpeg,application/pdf",helperText:"JPG, PNG ou PDF",initial:[n[0],{id:"p",fileName:"nota-fiscal.pdf"}],labels:{replace:"Trocar arquivo",remove:"Remover arquivo",invalidType:"Envie JPG, PNG ou PDF"}})},g={name:"Com erro",args:{label:"Fotos do produto",items:n.slice(0,1),error:"Adicione pelo menos 2 fotos",onAdd:()=>{},onReplace:()=>{},onRemove:()=>{}}},f={name:"Desabilitado",args:{label:"Fotos do produto",items:n,disabled:!0,onAdd:()=>{},onReplace:()=>{},onRemove:()=>{}}};var F,P,j,R,U;p.parameters={...p.parameters,docs:{...(F=p.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Padrão (interativo)',
  render: () => <Live />
}`,...(j=(P=p.parameters)==null?void 0:P.docs)==null?void 0:j.source},description:{story:"Interativo: clique num quadrado para trocar, no X para excluir e em “Adicionar” para incluir mais.",...(U=(R=p.parameters)==null?void 0:R.docs)==null?void 0:U.description}}};var q,I,D,N,S;m.parameters={...m.parameters,docs:{...(q=m.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'Vazio',
  render: () => <Live initial={[]} optional />
}`,...(D=(I=m.parameters)==null?void 0:I.docs)==null?void 0:D.source},description:{story:"Campo vazio: só o quadrado de adicionar (aceita vários arquivos de uma vez).",...(S=(N=m.parameters)==null?void 0:N.docs)==null?void 0:S.description}}};var E,y,A,C,G;l.parameters={...l.parameters,docs:{...(E=l.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'Com limite (cheio)',
  render: () => <Live maxFiles={4} initial={[...seed, {
    id: '4',
    fileName: 'produto-detalhe.jpg',
    previewUrl: svg('#cbd5e1')
  }]} />
}`,...(A=(y=l.parameters)==null?void 0:y.docs)==null?void 0:A.source},description:{story:"Limite de arquivos: contador “4 de 4” e o quadrado de adicionar some ao atingir o limite.",...(G=(C=l.parameters)==null?void 0:C.docs)==null?void 0:G.description}}};var L,M,T,z,J;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'Enviando e falha',
  args: {
    label: 'Fotos do produto',
    items: [seed[0], {
      id: 'u',
      fileName: 'produto-lateral.jpg',
      previewUrl: svg('#e2e8f0'),
      uploadStatus: 'uploading',
      progress: 45
    }, {
      id: 'f',
      fileName: 'produto-verso.jpg',
      previewUrl: svg('#d6d3d1'),
      uploadStatus: 'failed'
    }],
    onAdd: () => undefined,
    onReplace: () => undefined,
    onRemove: () => undefined
  }
}`,...(T=(M=c.parameters)==null?void 0:M.docs)==null?void 0:T.source},description:{story:"Estados de envio: em andamento (barra; o X cancela) e falha (borda e selo “Falha”; clique para trocar).",...(J=(z=c.parameters)==null?void 0:z.docs)==null?void 0:J.description}}};var V,W,O,X,_;u.parameters={...u.parameters,docs:{...(V=u.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'Imagens e PDF',
  render: () => <Live label="Comprovantes" accept="image/png,image/jpeg,application/pdf" helperText="JPG, PNG ou PDF" initial={[seed[0], {
    id: 'p',
    fileName: 'nota-fiscal.pdf'
  }]} labels={{
    replace: 'Trocar arquivo',
    remove: 'Remover arquivo',
    invalidType: 'Envie JPG, PNG ou PDF'
  }} />
}`,...(O=(W=u.parameters)==null?void 0:W.docs)==null?void 0:O.source},description:{story:"Imagens e PDFs no mesmo campo: o PDF aparece com ícone no lugar da miniatura.",...(_=(X=u.parameters)==null?void 0:X.docs)==null?void 0:_.description}}};var k,Z,$;g.parameters={...g.parameters,docs:{...(k=g.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Com erro',
  args: {
    label: 'Fotos do produto',
    items: seed.slice(0, 1),
    error: 'Adicione pelo menos 2 fotos',
    onAdd: () => undefined,
    onReplace: () => undefined,
    onRemove: () => undefined
  }
}`,...($=(Z=g.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};var B,H,K;f.parameters={...f.parameters,docs:{...(B=f.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Desabilitado',
  args: {
    label: 'Fotos do produto',
    items: seed,
    disabled: true,
    onAdd: () => undefined,
    onReplace: () => undefined,
    onRemove: () => undefined
  }
}`,...(K=(H=f.parameters)==null?void 0:H.docs)==null?void 0:K.source}}};const Pe=["Default","Empty","MaxFiles","UploadStates","ImagesAndPdf","WithError","Disabled"];export{p as Default,f as Disabled,m as Empty,u as ImagesAndPdf,l as MaxFiles,c as UploadStates,g as WithError,Pe as __namedExportsOrder,Fe as default};
