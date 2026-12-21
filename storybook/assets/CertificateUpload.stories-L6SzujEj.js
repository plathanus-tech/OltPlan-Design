import{j as u}from"./jsx-runtime-Cf8x2fCZ.js";import{C as T,a as k}from"./CertificateUpload-BrANMmWy.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./IconBase.es-DRzS8A8q.js";import"./Eye.es-Ec5jsPnv.js";import"./EyeSlash.es-DYyipqlS.js";import"./UploadSimple.es-EwtgEaNe.js";import"./cx-2dOUpm6k.js";import"./Badge-BZ48sNsP.js";import"./Button-DzZlp9nX.js";import"./Card-B1HYmPRn.js";import"./ImageUpload-BvsjjzIV.js";import"./ArrowClockwise.es-DN_-DA3Z.js";import"./ArrowsClockwise.es-CUeb0K45.js";import"./FilePdf.es-C_Uoww9C.js";import"./Image.es-D7oNfe_M.js";import"./Trash.es-BX01x0h0.js";import"./Warning.es-BqR6fnFR.js";import"./X.es-CWyr8Is0.js";import"./usePresence-BhcSto-_.js";import"./motion-BfkvTsWa.js";import"./FormField-MY80WSbo.js";import"./CheckCircle.es-Do2_eVPK.js";import"./XCircle.es-LiosX12q.js";import"./Spinner-B22UMRqo.js";import"./Tooltip-BGHg4suF.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./Input-BKXzQUM2.js";const Ae={title:"Components/CertificateUpload",component:T,tags:["autodocs"],decorators:[d=>u.jsx("div",{style:{width:400},children:u.jsx(d,{})})],parameters:{docs:{description:{component:"Certificado digital A1 (.pfx e .p12), reaproveitando o `ImageUpload` (arrastar e soltar, cartão do arquivo com formato e tamanho, remover e trocar). Sem certificado: título, subtítulo, upload e, depois de escolher o arquivo, o campo de senha (com mostrar/ocultar) e “Enviar certificado”. Com certificado: cartão compacto com o selo “Ativo”, o nome do arquivo e “Válido até DD/MM/AAAA”, e o botão “Substituir certificado”. A troca só vale depois que o novo arquivo é validado com a senha (`onSubmit` resolve); até lá o certificado atual segue ativo. Erros de validação: rejeite com `CertificateError(mensagem, 'file' | 'password')`. A senha nunca aparece no resumo do certificado cadastrado. Nesta demonstração, a senha “errada” é recusada e qualquer outra é aceita."}}}},e=(d,y,I)=>new Promise((O,P)=>{window.setTimeout(()=>{y==="errada"?P(new k("A senha não confere. Confira e tente de novo.","password")):O({fileName:I,validUntil:"2028-06-30"})},1500)}),m={fileName:"certificado_empresa.pfx",validUntil:"2027-03-14"},r={args:{onSubmit:e}},o={args:{onSubmit:e,defaultFile:{name:"certificado_empresa.pfx",size:4812}}},a={args:{onSubmit:e,defaultFile:{name:"certificado_empresa.pfx",size:4812},defaultValidating:!0}},t={args:{onSubmit:e,defaultFile:{name:"certificado_empresa.pfx",size:4812},defaultError:"A senha não confere. Confira e tente de novo."}},i={args:{onSubmit:e,defaultFile:{name:"certificado_empresa.pfx",size:4812},defaultErrorField:"file",defaultError:"Não conseguimos ler este arquivo. Envie um certificado A1 em .pfx ou .p12."}},n={args:{onSubmit:e,current:m}},s={args:{onSubmit:e,current:m,defaultReplacing:!0}},c={args:{onSubmit:e,current:m,defaultReplacing:!0,defaultFile:{name:"novo_certificado.p12",size:5120}}};var p,l,f;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    onSubmit: enviar
  }
}`,...(f=(l=r.parameters)==null?void 0:l.docs)==null?void 0:f.source}}};var v,g,S;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    onSubmit: enviar,
    defaultFile: {
      name: 'certificado_empresa.pfx',
      size: 4812
    }
  }
}`,...(S=(g=o.parameters)==null?void 0:g.docs)==null?void 0:S.source}}};var b,A,x;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    onSubmit: enviar,
    defaultFile: {
      name: 'certificado_empresa.pfx',
      size: 4812
    },
    defaultValidating: true
  }
}`,...(x=(A=a.parameters)==null?void 0:A.docs)==null?void 0:x.source}}};var E,C,q;t.parameters={...t.parameters,docs:{...(E=t.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    onSubmit: enviar,
    defaultFile: {
      name: 'certificado_empresa.pfx',
      size: 4812
    },
    defaultError: 'A senha não confere. Confira e tente de novo.'
  }
}`,...(q=(C=t.parameters)==null?void 0:C.docs)==null?void 0:q.source}}};var _,h,F;i.parameters={...i.parameters,docs:{...(_=i.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    onSubmit: enviar,
    defaultFile: {
      name: 'certificado_empresa.pfx',
      size: 4812
    },
    defaultErrorField: 'file',
    defaultError: 'Não conseguimos ler este arquivo. Envie um certificado A1 em .pfx ou .p12.'
  }
}`,...(F=(h=i.parameters)==null?void 0:h.docs)==null?void 0:F.source}}};var z,w,N;n.parameters={...n.parameters,docs:{...(z=n.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    onSubmit: enviar,
    current: atual
  }
}`,...(N=(w=n.parameters)==null?void 0:w.docs)==null?void 0:N.source}}};var j,R,U;s.parameters={...s.parameters,docs:{...(j=s.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    onSubmit: enviar,
    current: atual,
    defaultReplacing: true
  }
}`,...(U=(R=s.parameters)==null?void 0:R.docs)==null?void 0:U.source}}};var V,D,M;c.parameters={...c.parameters,docs:{...(V=c.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    onSubmit: enviar,
    current: atual,
    defaultReplacing: true,
    defaultFile: {
      name: 'novo_certificado.p12',
      size: 5120
    }
  }
}`,...(M=(D=c.parameters)==null?void 0:D.docs)==null?void 0:M.source}}};const xe=["SemCertificado","ArquivoSelecionado","Validando","ErroDeSenha","ErroNoArquivo","Cadastrado","Substituindo","SubstituindoComArquivo"];export{o as ArquivoSelecionado,n as Cadastrado,t as ErroDeSenha,i as ErroNoArquivo,r as SemCertificado,s as Substituindo,c as SubstituindoComArquivo,a as Validando,xe as __namedExportsOrder,Ae as default};
