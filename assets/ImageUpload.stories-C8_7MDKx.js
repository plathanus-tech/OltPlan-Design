import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as i}from"./index-G8LIXM5I.js";import{I as na}from"./ImageUpload-BfWG-WGI.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./ArrowClockwise.es-DN_-DA3Z.js";import"./IconBase.es-DRzS8A8q.js";import"./ArrowsClockwise.es-CUeb0K45.js";import"./FilePdf.es-C_Uoww9C.js";import"./Image.es-D7oNfe_M.js";import"./Trash.es-BX01x0h0.js";import"./Warning.es-BqR6fnFR.js";import"./X.es-CWyr8Is0.js";import"./cx-2dOUpm6k.js";import"./usePresence-BhcSto-_.js";import"./motion-BfkvTsWa.js";import"./FormField-MY80WSbo.js";import"./CheckCircle.es-Do2_eVPK.js";import"./XCircle.es-LiosX12q.js";import"./Spinner-B22UMRqo.js";import"./Tooltip-BGHg4suF.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";const ja={title:"Components/ImageUpload",component:na,tags:["autodocs"],decorators:[t=>e.jsx("div",{style:{width:360},children:e.jsx(t,{})})],parameters:{docs:{description:{component:'Upload de uma imagem, compacto. Vazio: área clicável (aceita arrastar e soltar) com ícone, “Adicionar foto” e o formato aceito. Com o arquivo: cartão com miniatura, nome, “Tamanho: 2,4 MB · status” e ações em ícone. Em envio (`uploadStatus="uploading"`): barra de progresso com porcentagem e X para cancelar; enviado: lixeira para remover; falha: tentar de novo e lixeira. A cor primária destaca só a ação e o progresso; fundo e borda são neutros. Compõe `FormField`. Não valida limite de tamanho a menos que `maxSizeBytes` seja informado.'}}}};function o(t){const{failAt:E,...ta}=t,[a,D]=i.useState(null),[ia,T]=i.useState("uploaded"),[j,N]=i.useState(0),U=i.useRef(),r=()=>window.clearInterval(U.current);i.useEffect(()=>r,[]);const F=(n=0)=>{r(),T("uploading"),N(n),U.current=window.setInterval(()=>{N(sa=>{const q=sa+8;return E!=null&&q>=E?(r(),T("failed"),E):q>=100?(r(),T("uploaded"),100):q})},250)};return e.jsx(na,{label:"Imagem do produto",optional:!0,...ta,fileName:a==null?void 0:a.name,previewUrl:a==null?void 0:a.url,fileSize:a==null?void 0:a.size,uploadStatus:ia,progress:j,secondsLeft:Math.max(1,Math.round((100-j)/8/4)),onCancel:()=>{r(),D(null)},onRetry:()=>F(0),onChange:n=>{if(r(),!n){D(null);return}D({name:n.name,url:URL.createObjectURL(n),size:n.size}),F()}})}const h={name:"Vazio (interativo)",render:()=>e.jsx(o,{})},s={name:"Dropzone (interativo)",render:()=>e.jsx(o,{variant:"dropzone",labels:{add:"Arraste a imagem até aqui",hint:"ou clique para escolher no seu dispositivo"}})},b={name:"Dropzone com erro",args:{label:"Imagem do produto",variant:"dropzone",error:"Envie uma imagem JPG ou PNG",labels:{add:"Arraste a imagem até aqui",hint:"ou clique para escolher no seu dispositivo"},onChange:()=>{}}},z='data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="%23cbd5e1"/><circle cx="22" cy="24" r="8" fill="%2394a3b8"/><path d="M0 64 24 36 40 52 52 40 64 54V64Z" fill="%2394a3b8"/></svg>',d={name:"Enviando",args:{label:"Imagem do produto",fileName:"produto-frente.jpg",previewUrl:z,fileSize:2.4*1024*1024,uploadStatus:"uploading",progress:56,secondsLeft:25,onCancel:()=>{},onChange:()=>{}}},m={name:"Enviado",args:{label:"Imagem do produto",fileName:"produto-frente.jpg",previewUrl:z,fileSize:14*1024*1024,uploadStatus:"uploaded",onChange:()=>{}}},l={name:"Falha no envio",args:{label:"Imagem do produto",fileName:"produto-frente.jpg",previewUrl:z,fileSize:1.8*1024*1024,uploadStatus:"failed",onRetry:()=>{},onChange:()=>{}}},p={name:"Envio com falha (interativo)",render:()=>e.jsx(o,{failAt:60})},S={name:"Carregando",args:{label:"Imagem do produto",optional:!0,loading:!0,onChange:()=>{}}},P={name:"Com imagem",args:{label:"Imagem do produto",optional:!0,fileName:"produto-frente.jpg",onChange:()=>{},previewUrl:'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="%23cbd5e1"/><circle cx="22" cy="24" r="8" fill="%2394a3b8"/><path d="M0 64 24 36 40 52 52 40 64 54V64Z" fill="%2394a3b8"/></svg>'}},x={name:"Arquivo sem miniatura",args:{label:"Imagem de capa",optional:!0,fileName:"capa.png",onChange:()=>{}}},C={name:"Com erro",args:{label:"Imagem do produto",optional:!0,error:"Envie uma imagem JPG ou PNG",onChange:()=>{}}},I={name:"Desabilitado",args:{label:"Imagem do produto",optional:!0,disabled:!0,onChange:()=>{}}},y={name:"Desabilitado com imagem",args:{label:"Imagem do produto",optional:!0,disabled:!0,fileName:"produto-frente.jpg",onChange:()=>{}}},w={name:"Dois lado a lado",decorators:[t=>e.jsx("div",{style:{width:720},children:e.jsx(t,{})})],render:()=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16},children:[e.jsx(o,{label:"Imagem do produto"}),e.jsx(o,{label:"Imagem de capa"})]})},c={name:"Textos personalizados",render:()=>e.jsx(o,{label:"Product image",helperText:"JPG or PNG, up to 2 MB",maxSizeBytes:2*1024*1024,labels:{add:"Add image",remove:"Remove",cancel:"Cancel upload",retry:"Try again",size:"Size",uploaded:"Uploaded",failed:"Upload failed",secondsLeft:"{n} sec left",loading:"Uploading image...",invalidType:"Upload a JPG or PNG image",tooLarge:"The image is larger than 2 MB"}})},u={name:"Trocar imagem",args:{label:"Imagem do produto",fileName:"produto-frente.jpg",previewUrl:z,fileSize:2.4*1024*1024,uploadStatus:"uploaded",replaceable:!0,onChange:()=>{}}},g={name:"Trocar imagem (interativo)",render:()=>e.jsx(o,{replaceable:!0})},v={name:"Trocar PDF (sem remover)",render:()=>e.jsx(o,{label:"Contrato assinado",optional:!1,accept:"application/pdf",helperText:"PDF",replaceable:!0,removable:!1,labels:{add:"Adicionar documento",replace:"Trocar documento",loading:"Enviando documento...",invalidType:"Envie um arquivo PDF",tooLarge:"O documento é maior que o tamanho permitido"}})},f={name:"Imagem ou PDF",args:{label:"Comprovante",fileName:"comprovante-maio.pdf",fileSize:380*1024,uploadStatus:"uploaded",accept:"image/png,image/jpeg,application/pdf",helperText:"JPG, PNG ou PDF",replaceable:!0,labels:{add:"Adicionar arquivo",replace:"Trocar arquivo",remove:"Remover arquivo",invalidType:"Envie JPG, PNG ou PDF"},onChange:()=>{}}};var L,G,R;h.parameters={...h.parameters,docs:{...(L=h.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'Vazio (interativo)',
  render: () => <Live />
}`,...(R=(G=h.parameters)==null?void 0:G.docs)==null?void 0:R.source}}};var A,J,V,W,B;s.parameters={...s.parameters,docs:{...(A=s.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Dropzone (interativo)',
  render: () => <Live variant="dropzone" labels={{
    add: 'Arraste a imagem até aqui',
    hint: 'ou clique para escolher no seu dispositivo'
  }} />
}`,...(V=(J=s.parameters)==null?void 0:J.docs)==null?void 0:V.source},description:{story:'`variant="dropzone"`: área grande para quando enviar o arquivo é a tarefa principal da tela. Passe o mouse ou arraste um arquivo para ver os estados.',...(B=(W=s.parameters)==null?void 0:W.docs)==null?void 0:B.description}}};var M,O,Z;b.parameters={...b.parameters,docs:{...(M=b.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Dropzone com erro',
  args: {
    label: 'Imagem do produto',
    variant: 'dropzone',
    error: 'Envie uma imagem JPG ou PNG',
    labels: {
      add: 'Arraste a imagem até aqui',
      hint: 'ou clique para escolher no seu dispositivo'
    },
    onChange: () => undefined
  }
}`,...(Z=(O=b.parameters)==null?void 0:O.docs)==null?void 0:Z.source}}};var X,_,k,H,K;d.parameters={...d.parameters,docs:{...(X=d.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'Enviando',
  args: {
    label: 'Imagem do produto',
    fileName: 'produto-frente.jpg',
    previewUrl: PREVIEW,
    fileSize: 2.4 * 1024 * 1024,
    uploadStatus: 'uploading',
    progress: 56,
    secondsLeft: 25,
    onCancel: () => undefined,
    onChange: () => undefined
  }
}`,...(k=(_=d.parameters)==null?void 0:_.docs)==null?void 0:k.source},description:{story:"Arquivo em envio: barra de progresso, porcentagem, tempo restante e X para cancelar.",...(K=(H=d.parameters)==null?void 0:H.docs)==null?void 0:K.description}}};var Q,Y,$,ee,ae;m.parameters={...m.parameters,docs:{...(Q=m.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  name: 'Enviado',
  args: {
    label: 'Imagem do produto',
    fileName: 'produto-frente.jpg',
    previewUrl: PREVIEW,
    fileSize: 14 * 1024 * 1024,
    uploadStatus: 'uploaded',
    onChange: () => undefined
  }
}`,...($=(Y=m.parameters)==null?void 0:Y.docs)==null?void 0:$.source},description:{story:"Envio concluído: “Enviado” e lixeira para remover.",...(ae=(ee=m.parameters)==null?void 0:ee.docs)==null?void 0:ae.description}}};var oe,re,ne,te,ie;l.parameters={...l.parameters,docs:{...(oe=l.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  name: 'Falha no envio',
  args: {
    label: 'Imagem do produto',
    fileName: 'produto-frente.jpg',
    previewUrl: PREVIEW,
    fileSize: 1.8 * 1024 * 1024,
    uploadStatus: 'failed',
    onRetry: () => undefined,
    onChange: () => undefined
  }
}`,...(ne=(re=l.parameters)==null?void 0:re.docs)==null?void 0:ne.source},description:{story:"Falha no envio: texto de erro, tentar de novo e lixeira.",...(ie=(te=l.parameters)==null?void 0:te.docs)==null?void 0:ie.description}}};var se,de,me,le,pe;p.parameters={...p.parameters,docs:{...(se=p.parameters)==null?void 0:se.docs,source:{originalSource:`{
  name: 'Envio com falha (interativo)',
  render: () => <Live failAt={60} />
}`,...(me=(de=p.parameters)==null?void 0:de.docs)==null?void 0:me.source},description:{story:"Simula o fluxo todo: escolha um arquivo e acompanhe o progresso.",...(pe=(le=p.parameters)==null?void 0:le.docs)==null?void 0:pe.description}}};var ce,ue,ge;S.parameters={...S.parameters,docs:{...(ce=S.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  name: 'Carregando',
  args: {
    label: 'Imagem do produto',
    optional: true,
    loading: true,
    onChange: () => undefined
  }
}`,...(ge=(ue=S.parameters)==null?void 0:ue.docs)==null?void 0:ge.source}}};var ve,fe,he;P.parameters={...P.parameters,docs:{...(ve=P.parameters)==null?void 0:ve.docs,source:{originalSource:`{
  name: 'Com imagem',
  args: {
    label: 'Imagem do produto',
    optional: true,
    fileName: 'produto-frente.jpg',
    onChange: () => undefined,
    previewUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="%23cbd5e1"/><circle cx="22" cy="24" r="8" fill="%2394a3b8"/><path d="M0 64 24 36 40 52 52 40 64 54V64Z" fill="%2394a3b8"/></svg>'
  }
}`,...(he=(fe=P.parameters)==null?void 0:fe.docs)==null?void 0:he.source}}};var be,Se,Pe;x.parameters={...x.parameters,docs:{...(be=x.parameters)==null?void 0:be.docs,source:{originalSource:`{
  name: 'Arquivo sem miniatura',
  args: {
    label: 'Imagem de capa',
    optional: true,
    fileName: 'capa.png',
    onChange: () => undefined
  }
}`,...(Pe=(Se=x.parameters)==null?void 0:Se.docs)==null?void 0:Pe.source}}};var xe,Ce,Ie;C.parameters={...C.parameters,docs:{...(xe=C.parameters)==null?void 0:xe.docs,source:{originalSource:`{
  name: 'Com erro',
  args: {
    label: 'Imagem do produto',
    optional: true,
    error: 'Envie uma imagem JPG ou PNG',
    onChange: () => undefined
  }
}`,...(Ie=(Ce=C.parameters)==null?void 0:Ce.docs)==null?void 0:Ie.source}}};var ye,we,ze;I.parameters={...I.parameters,docs:{...(ye=I.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  name: 'Desabilitado',
  args: {
    label: 'Imagem do produto',
    optional: true,
    disabled: true,
    onChange: () => undefined
  }
}`,...(ze=(we=I.parameters)==null?void 0:we.docs)==null?void 0:ze.source}}};var Ee,De,Te;y.parameters={...y.parameters,docs:{...(Ee=y.parameters)==null?void 0:Ee.docs,source:{originalSource:`{
  name: 'Desabilitado com imagem',
  args: {
    label: 'Imagem do produto',
    optional: true,
    disabled: true,
    fileName: 'produto-frente.jpg',
    onChange: () => undefined
  }
}`,...(Te=(De=y.parameters)==null?void 0:De.docs)==null?void 0:Te.source}}};var qe,je,Ne;w.parameters={...w.parameters,docs:{...(qe=w.parameters)==null?void 0:qe.docs,source:{originalSource:`{
  name: 'Dois lado a lado',
  decorators: [Story => <div style={{
    width: 720
  }}><Story /></div>],
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 16
  }}>\r
      <Live label="Imagem do produto" />\r
      <Live label="Imagem de capa" />\r
    </div>
}`,...(Ne=(je=w.parameters)==null?void 0:je.docs)==null?void 0:Ne.source}}};var Ue,Fe,Le,Ge,Re;c.parameters={...c.parameters,docs:{...(Ue=c.parameters)==null?void 0:Ue.docs,source:{originalSource:`{
  name: 'Textos personalizados',
  render: () => <Live label="Product image" helperText="JPG or PNG, up to 2 MB" maxSizeBytes={2 * 1024 * 1024} labels={{
    add: 'Add image',
    remove: 'Remove',
    cancel: 'Cancel upload',
    retry: 'Try again',
    size: 'Size',
    uploaded: 'Uploaded',
    failed: 'Upload failed',
    secondsLeft: '{n} sec left',
    loading: 'Uploading image...',
    invalidType: 'Upload a JPG or PNG image',
    tooLarge: 'The image is larger than 2 MB'
  }} />
}`,...(Le=(Fe=c.parameters)==null?void 0:Fe.docs)==null?void 0:Le.source},description:{story:"Textos sobrescritos via `labels` (i18n) e limite de tamanho validado pelo componente.",...(Re=(Ge=c.parameters)==null?void 0:Ge.docs)==null?void 0:Re.description}}};var Ae,Je,Ve,We,Be;u.parameters={...u.parameters,docs:{...(Ae=u.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  name: 'Trocar imagem',
  args: {
    label: 'Imagem do produto',
    fileName: 'produto-frente.jpg',
    previewUrl: PREVIEW,
    fileSize: 2.4 * 1024 * 1024,
    uploadStatus: 'uploaded',
    replaceable: true,
    onChange: () => undefined
  }
}`,...(Ve=(Je=u.parameters)==null?void 0:Je.docs)==null?void 0:Ve.source},description:{story:"`replaceable`: com o arquivo enviado, aparece “Trocar” (abre o seletor) ao lado da lixeira, e soltar um novo\r\narquivo sobre o cartão também troca. O novo arquivo passa pela mesma validação e chega em `onChange`.",...(Be=(We=u.parameters)==null?void 0:We.docs)==null?void 0:Be.description}}};var Me,Oe,Ze,Xe,_e;g.parameters={...g.parameters,docs:{...(Me=g.parameters)==null?void 0:Me.docs,source:{originalSource:`{
  name: 'Trocar imagem (interativo)',
  render: () => <Live replaceable />
}`,...(Ze=(Oe=g.parameters)==null?void 0:Oe.docs)==null?void 0:Ze.source},description:{story:"Fluxo completo com troca: escolha um arquivo, depois troque por outro sem remover antes.",...(_e=(Xe=g.parameters)==null?void 0:Xe.docs)==null?void 0:_e.description}}};var ke,He,Ke,Qe,Ye;v.parameters={...v.parameters,docs:{...(ke=v.parameters)==null?void 0:ke.docs,source:{originalSource:`{
  name: 'Trocar PDF (sem remover)',
  render: () => <Live label="Contrato assinado" optional={false} accept="application/pdf" helperText="PDF" replaceable removable={false} labels={{
    add: 'Adicionar documento',
    replace: 'Trocar documento',
    loading: 'Enviando documento...',
    invalidType: 'Envie um arquivo PDF',
    tooLarge: 'O documento é maior que o tamanho permitido'
  }} />
}`,...(Ke=(He=v.parameters)==null?void 0:He.docs)==null?void 0:Ke.source},description:{story:"Documento PDF obrigatório que só pode ser trocado (`removable={false}`): aceita PDF em `accept`, mostra o ícone\r\nde PDF no lugar da miniatura e textos próprios em `labels`.",...(Ye=(Qe=v.parameters)==null?void 0:Qe.docs)==null?void 0:Ye.description}}};var $e,ea,aa,oa,ra;f.parameters={...f.parameters,docs:{...($e=f.parameters)==null?void 0:$e.docs,source:{originalSource:`{
  name: 'Imagem ou PDF',
  args: {
    label: 'Comprovante',
    fileName: 'comprovante-maio.pdf',
    fileSize: 380 * 1024,
    uploadStatus: 'uploaded',
    accept: 'image/png,image/jpeg,application/pdf',
    helperText: 'JPG, PNG ou PDF',
    replaceable: true,
    labels: {
      add: 'Adicionar arquivo',
      replace: 'Trocar arquivo',
      remove: 'Remover arquivo',
      invalidType: 'Envie JPG, PNG ou PDF'
    },
    onChange: () => undefined
  }
}`,...(aa=(ea=f.parameters)==null?void 0:ea.docs)==null?void 0:aa.source},description:{story:"Imagem ou PDF no mesmo campo, com troca.",...(ra=(oa=f.parameters)==null?void 0:oa.docs)==null?void 0:ra.description}}};const Na=["Empty","Dropzone","DropzoneErro","Uploading","Uploaded","Failed","FailingUpload","Loading","WithImage","FileWithoutPreview","Error","Disabled","DisabledWithImage","TwoSideBySide","CustomLabels","Replaceable","ReplaceableLive","PdfReplaceOnly","ImageOrPdf"];export{c as CustomLabels,I as Disabled,y as DisabledWithImage,s as Dropzone,b as DropzoneErro,h as Empty,C as Error,l as Failed,p as FailingUpload,x as FileWithoutPreview,f as ImageOrPdf,S as Loading,v as PdfReplaceOnly,u as Replaceable,g as ReplaceableLive,w as TwoSideBySide,m as Uploaded,d as Uploading,P as WithImage,Na as __namedExportsOrder,ja as default};
