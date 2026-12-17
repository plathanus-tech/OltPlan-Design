/**
 * Alterar minha senha (Admin): mesma tela do app (senha atual, nova com força e critérios, confirmação).
 * SIMULAÇÃO: a senha atual de demonstração é a do Login.
 */
import { FormEvent, useEffect, useRef, useState } from 'react';
import { Eye, EyeSlash } from '@phosphor-icons/react';
import { Button, Feedback, Input, PasswordStrength, Stack, useToast } from '../../../../index';
import { PageHeader } from '../../Shell';
import { criteriosFaltando } from '../../../telas/acesso/AcessoTelas';
import { forcaSenha, regrasSenha } from '../../cadastroUtil';
import { SENHA_ADMIN } from './mock';
import type { AdminCtx } from './tipos';
import styles from './Admin.module.css';

export type EstadoSenhaAdmin = 'padrao' | 'erros' | 'senha-atual-incorreta' | 'erro-salvar' | 'sucesso';

function CampoSenha({ label, value, onChange, error, autoComplete, helperText }: {
  label: string; value: string; onChange: (v: string) => void; error?: string; autoComplete: string; helperText?: string;
}) {
  const [ver, setVer] = useState(false);
  return (
    <Input
      label={label} type={ver ? 'text' : 'password'} value={value} onChange={(e) => onChange(e.target.value)} error={error}
      autoComplete={autoComplete} helperText={helperText} required
      iconRight={ver ? <EyeSlash size={20} /> : <Eye size={20} />} onIconRightClick={() => setVer((v) => !v)}
      iconRightLabel={ver ? 'Ocultar senha' : 'Mostrar senha'} iconRightPressed={ver}
    />
  );
}

export function SenhaAdmin({ ctx, estado = 'padrao' }: { ctx: AdminCtx; estado?: EstadoSenhaAdmin }) {
  const { show } = useToast();
  const preenchido = estado !== 'padrao' && estado !== 'sucesso';
  const [atual, setAtual] = useState(preenchido ? 'SenhaAtual1' : '');
  const [nova, setNova] = useState(estado === 'erros' ? 'abc' : preenchido ? 'NovaSenha2026' : '');
  const [conf, setConf] = useState(estado === 'erros' ? 'abcd' : preenchido ? 'NovaSenha2026' : '');
  const [erros, setErros] = useState<Record<string, string>>(
    estado === 'erros' ? { atual: 'A senha atual está incorreta.', nova: 'Ainda falta: uma letra maiúscula e um número.', conf: 'As senhas não são iguais.' }
      : estado === 'senha-atual-incorreta' ? { atual: 'A senha atual está incorreta.' } : {},
  );
  const [salvando, setSalvando] = useState(false);
  const [aviso, setAviso] = useState<'ok' | 'erro' | null>(estado === 'sucesso' ? 'ok' : estado === 'erro-salvar' ? 'erro' : null);
  const titulo = useRef<HTMLDivElement>(null);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const todas = Object.values(regrasSenha(nova)).every(Boolean);

  const enviar = (ev: FormEvent) => {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (!atual) e.atual = 'Informe a senha atual.';
    else if (atual !== SENHA_ADMIN) e.atual = 'A senha atual está incorreta.';
    if (!todas) e.nova = criteriosFaltando(nova) || 'Informe a nova senha.';
    else if (nova === atual) e.nova = 'Escolha uma senha diferente da atual.';
    if (conf !== nova) e.conf = 'As senhas não são iguais.';
    setErros(e); setAviso(null);
    if (Object.keys(e).length) return;
    setSalvando(true);
    timer.current = window.setTimeout(() => {
      setSalvando(false); setAviso('ok'); setAtual(''); setNova(''); setConf('');
      show({ type: 'success', message: 'Senha alterada.' });
      titulo.current?.scrollIntoView?.({ block: 'start' });
    }, 900);
  };

  return (
    <>
      <div ref={titulo}><PageHeader titulo="Alterar senha" apoio="Use uma senha que só você conhece" /></div>
      <div className={styles.coluna}>
        {aviso === 'ok' && <Feedback type="success" title="Senha alterada" message="Na próxima vez que entrar, use a nova senha." />}
        {aviso === 'erro' && <Feedback type="error" title="Não foi possível alterar a senha" message="Sua senha continua a mesma. Tente de novo em instantes." />}
        <form onSubmit={enviar} noValidate>
          <Stack gap="lg">
            <Stack gap="md">
              <CampoSenha label="Senha atual" autoComplete="current-password" value={atual} onChange={setAtual} error={erros.atual} />
              <CampoSenha label="Nova senha" autoComplete="new-password" value={nova} onChange={setNova} error={erros.nova} helperText="Use 8 ou mais caracteres, com letra maiúscula, minúscula e número." />
              <PasswordStrength level={forcaSenha(nova)} />
              <CampoSenha label="Confirmar nova senha" autoComplete="new-password" value={conf} onChange={setConf} error={erros.conf} />
            </Stack>
            <div className={styles.acoesDireita}>
              <Button type="button" variant="ghost" onClick={() => ctx.ir('admin-dashboard')}>{aviso === 'ok' ? 'Voltar' : 'Cancelar'}</Button>
              <Button type="submit" loading={salvando}>Alterar senha</Button>
            </div>
          </Stack>
        </form>
      </div>
    </>
  );
}
