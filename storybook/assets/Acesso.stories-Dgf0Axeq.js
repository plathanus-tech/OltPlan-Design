import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{T as Pe}from"./Toast-54c8Uhl2.js";import{g as Oe}from"./navigate-CkEWVnz_.js";import{C as r,L as b,N as o,R as E}from"./AcessoTelas-CxB57EN3.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Feedback-D5KrcKMJ.js";import"./CheckCircle.es-Do2_eVPK.js";import"./IconBase.es-DRzS8A8q.js";import"./Info.es-BxlaLtEn.js";import"./Warning.es-BqR6fnFR.js";import"./X.es-CWyr8Is0.js";import"./XCircle.es-LiosX12q.js";import"./cx-2dOUpm6k.js";import"./motion-BfkvTsWa.js";import"./Eye.es-Ec5jsPnv.js";import"./EyeSlash.es-DYyipqlS.js";import"./PasswordRequirements-B6XvWR4C.js";import"./Badge-BZ48sNsP.js";import"./Button-DzZlp9nX.js";import"./Card-B1HYmPRn.js";import"./FormField-MY80WSbo.js";import"./Input-BKXzQUM2.js";import"./Stack-BAD_aKeo.js";import"./Logo-CWteMfxo.js";const ta={title:"Patterns/Telas/Acesso",decorators:[t=>e.jsx(Pe,{children:e.jsx(t,{})})],parameters:{layout:"fullscreen",docs:{description:{component:'Jornada de acesso que existe em quase todo produto: **login → recuperar senha → código de verificação → criar nova senha → login** (com o aviso "Senha alterada com sucesso"). Telas-modelo feitas só com componentes da Base: copie, ajuste textos e visual ao projeto e ligue `onNavigate` ao roteador do produto. Cada tela recebe `state` para abrir num estado específico.\n\n- **Segurança:** erro de login genérico (não revela se o e-mail existe); e-mail mascarado na tela do código, com a mesma mensagem exista ou não a conta; senha nunca visível por padrão.\n- **Código:** 6 caixas, colar preenche todas, setas e Backspace navegam; a primeira caixa tem `autoComplete="one-time-code"`. Contador de validade, reenvio após 30 s e validação automática quando o código correto é completado.\n- **Nova senha:** critérios atualizam enquanto a pessoa digita (ícone + texto, não só cor).\n- **Para testar:** senha `Senha@123` entra; código `111111` é o único aceito.\n\nNestas stories, a navegação entre telas usa o **Navegador de Protótipo** (seção Protótipo · Validação). No produto, isso é o roteador.'}}}},Te={login:"patterns-telas-acesso--login","login-senha-alterada":"patterns-telas-acesso--login-senha-alterada",recuperar:"patterns-telas-acesso--recuperar-senha",codigo:"patterns-telas-acesso--codigo-verificacao","nova-senha":"patterns-telas-acesso--nova-senha"},we="ds-prototipo-acesso-email",s=()=>{try{return sessionStorage.getItem(we)||void 0}catch{return}},Ie="ds-prototipo-acesso-veio-do-fluxo",Fe=()=>{try{return Date.now()-Number(sessionStorage.getItem(Ie)??0)<5e3}catch{return!1}},a=(t,n)=>{try{n!=null&&n.email&&sessionStorage.setItem(we,n.email),t==="login-senha-alterada"&&sessionStorage.setItem(Ie,String(Date.now()))}catch{}Oe(Te[t])},i={name:"Login",render:()=>e.jsx(b,{onNavigate:a})},c={name:"Login · campos obrigatórios",render:()=>e.jsx(b,{state:"obrigatorio",onNavigate:a})},d={name:"Login · e-mail ou senha incorretos",render:()=>e.jsx(b,{state:"invalido",onNavigate:a})},m={name:"Login · senha alterada",render:()=>e.jsx(b,{state:"senha-alterada",persistentNotice:!Fe(),onNavigate:a})},p={name:"Recuperar senha",render:()=>e.jsx(E,{onNavigate:a})},g={name:"Recuperar senha · campo obrigatório",render:()=>e.jsx(E,{state:"obrigatorio",onNavigate:a})},v={name:"Recuperar senha · e-mail inválido",render:()=>e.jsx(E,{state:"invalido",onNavigate:a})},l={name:"Recuperar senha · erro ao enviar",render:()=>e.jsx(E,{state:"erro-envio",onNavigate:a})},u={name:"Código de verificação",render:()=>e.jsx(r,{email:s(),onNavigate:a})},N={name:"Código · incorreto",render:()=>e.jsx(r,{state:"incorreto",email:s(),onNavigate:a})},S={name:"Código · expirado",render:()=>e.jsx(r,{state:"expirado",email:s(),onNavigate:a})},h={name:"Código · muitas tentativas",render:()=>e.jsx(r,{state:"tentativas",email:s(),onNavigate:a})},x={name:"Código · erro ao validar",render:()=>e.jsx(r,{state:"erro-validacao",email:s(),onNavigate:a})},C={name:"Criar nova senha",render:()=>e.jsx(o,{onNavigate:a})},R={name:"Nova senha · campos obrigatórios",render:()=>e.jsx(o,{state:"obrigatorio",onNavigate:a})},f={name:"Nova senha · critérios não atendidos",render:()=>e.jsx(o,{state:"criterios",onNavigate:a})},j={name:"Nova senha · senhas diferentes",render:()=>e.jsx(o,{state:"diferentes",onNavigate:a})},L={name:"Nova senha · erro ao salvar",render:()=>e.jsx(o,{state:"erro-salvar",onNavigate:a})};var w,I,P;i.parameters={...i.parameters,docs:{...(w=i.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Login',
  render: () => <LoginScreen onNavigate={nav} />
}`,...(P=(I=i.parameters)==null?void 0:I.docs)==null?void 0:P.source}}};var O,T,F;c.parameters={...c.parameters,docs:{...(O=c.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Login · campos obrigatórios',
  render: () => <LoginScreen state="obrigatorio" onNavigate={nav} />
}`,...(F=(T=c.parameters)==null?void 0:T.docs)==null?void 0:F.source}}};var y,V,_;d.parameters={...d.parameters,docs:{...(y=d.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Login · e-mail ou senha incorretos',
  render: () => <LoginScreen state="invalido" onNavigate={nav} />
}`,...(_=(V=d.parameters)==null?void 0:V.docs)==null?void 0:_.source}}};var q,A,D;m.parameters={...m.parameters,docs:{...(q=m.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'Login · senha alterada',
  render: () => <LoginScreen state="senha-alterada" persistentNotice={!cameFromFlow()} onNavigate={nav} />
}`,...(D=(A=m.parameters)==null?void 0:A.docs)==null?void 0:D.source}}};var Y,B,K;p.parameters={...p.parameters,docs:{...(Y=p.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  name: 'Recuperar senha',
  render: () => <RecoverScreen onNavigate={nav} />
}`,...(K=(B=p.parameters)==null?void 0:B.docs)==null?void 0:K.source}}};var M,k,z;g.parameters={...g.parameters,docs:{...(M=g.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Recuperar senha · campo obrigatório',
  render: () => <RecoverScreen state="obrigatorio" onNavigate={nav} />
}`,...(z=(k=g.parameters)==null?void 0:k.docs)==null?void 0:z.source}}};var J,W,G;v.parameters={...v.parameters,docs:{...(J=v.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: 'Recuperar senha · e-mail inválido',
  render: () => <RecoverScreen state="invalido" onNavigate={nav} />
}`,...(G=(W=v.parameters)==null?void 0:W.docs)==null?void 0:G.source}}};var H,Q,U;l.parameters={...l.parameters,docs:{...(H=l.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'Recuperar senha · erro ao enviar',
  render: () => <RecoverScreen state="erro-envio" onNavigate={nav} />
}`,...(U=(Q=l.parameters)==null?void 0:Q.docs)==null?void 0:U.source}}};var X,Z,$;u.parameters={...u.parameters,docs:{...(X=u.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'Código de verificação',
  render: () => <CodeScreen email={savedEmail()} onNavigate={nav} />
}`,...($=(Z=u.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};var ee,ae,re;N.parameters={...N.parameters,docs:{...(ee=N.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  name: 'Código · incorreto',
  render: () => <CodeScreen state="incorreto" email={savedEmail()} onNavigate={nav} />
}`,...(re=(ae=N.parameters)==null?void 0:ae.docs)==null?void 0:re.source}}};var oe,se,te;S.parameters={...S.parameters,docs:{...(oe=S.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  name: 'Código · expirado',
  render: () => <CodeScreen state="expirado" email={savedEmail()} onNavigate={nav} />
}`,...(te=(se=S.parameters)==null?void 0:se.docs)==null?void 0:te.source}}};var ne,ie,ce;h.parameters={...h.parameters,docs:{...(ne=h.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  name: 'Código · muitas tentativas',
  render: () => <CodeScreen state="tentativas" email={savedEmail()} onNavigate={nav} />
}`,...(ce=(ie=h.parameters)==null?void 0:ie.docs)==null?void 0:ce.source}}};var de,me,pe;x.parameters={...x.parameters,docs:{...(de=x.parameters)==null?void 0:de.docs,source:{originalSource:`{
  name: 'Código · erro ao validar',
  render: () => <CodeScreen state="erro-validacao" email={savedEmail()} onNavigate={nav} />
}`,...(pe=(me=x.parameters)==null?void 0:me.docs)==null?void 0:pe.source}}};var ge,ve,le;C.parameters={...C.parameters,docs:{...(ge=C.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  name: 'Criar nova senha',
  render: () => <NewPasswordScreen onNavigate={nav} />
}`,...(le=(ve=C.parameters)==null?void 0:ve.docs)==null?void 0:le.source}}};var ue,Ne,Se;R.parameters={...R.parameters,docs:{...(ue=R.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  name: 'Nova senha · campos obrigatórios',
  render: () => <NewPasswordScreen state="obrigatorio" onNavigate={nav} />
}`,...(Se=(Ne=R.parameters)==null?void 0:Ne.docs)==null?void 0:Se.source}}};var he,xe,Ce;f.parameters={...f.parameters,docs:{...(he=f.parameters)==null?void 0:he.docs,source:{originalSource:`{
  name: 'Nova senha · critérios não atendidos',
  render: () => <NewPasswordScreen state="criterios" onNavigate={nav} />
}`,...(Ce=(xe=f.parameters)==null?void 0:xe.docs)==null?void 0:Ce.source}}};var Re,fe,je;j.parameters={...j.parameters,docs:{...(Re=j.parameters)==null?void 0:Re.docs,source:{originalSource:`{
  name: 'Nova senha · senhas diferentes',
  render: () => <NewPasswordScreen state="diferentes" onNavigate={nav} />
}`,...(je=(fe=j.parameters)==null?void 0:fe.docs)==null?void 0:je.source}}};var Le,be,Ee;L.parameters={...L.parameters,docs:{...(Le=L.parameters)==null?void 0:Le.docs,source:{originalSource:`{
  name: 'Nova senha · erro ao salvar',
  render: () => <NewPasswordScreen state="erro-salvar" onNavigate={nav} />
}`,...(Ee=(be=L.parameters)==null?void 0:be.docs)==null?void 0:Ee.source}}};const na=["Login","LoginObrigatorio","LoginInvalido","LoginSenhaAlterada","RecuperarSenha","RecuperarObrigatorio","RecuperarInvalido","RecuperarErroEnvio","CodigoVerificacao","CodigoIncorreto","CodigoExpirado","CodigoTentativas","CodigoErroValidacao","NovaSenha","NovaSenhaObrigatorio","NovaSenhaCriterios","NovaSenhaDiferentes","NovaSenhaErroSalvar"];export{x as CodigoErroValidacao,S as CodigoExpirado,N as CodigoIncorreto,h as CodigoTentativas,u as CodigoVerificacao,i as Login,d as LoginInvalido,c as LoginObrigatorio,m as LoginSenhaAlterada,C as NovaSenha,f as NovaSenhaCriterios,j as NovaSenhaDiferentes,L as NovaSenhaErroSalvar,R as NovaSenhaObrigatorio,l as RecuperarErroEnvio,v as RecuperarInvalido,g as RecuperarObrigatorio,p as RecuperarSenha,na as __namedExportsOrder,ta as default};
