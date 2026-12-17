/** Certificado digital no Admin: parceiros que aparecem no app (nome, logo, telefone, e-mail, link) e acessos feitos pelos links. */
import { FormEvent, useState } from 'react';
import { Certificate, Eye, PencilSimple, Plus } from '@phosphor-icons/react';
import { Avatar, Button, DatePicker, Dialog, Feedback, ImageUpload, Input, Tab, Toggle, useToast } from '../../../../index';
import { iconeSituacao } from '../IconesSituacao';
import type { DateRange } from '../../../../index';
import { PageHeader } from '../../Shell';
import { ACESSOS, PARCEIROS, Parceiro, data } from './mock';
import { AdminCtx, fluxo } from './tipos';
import { TabelaAdmin } from './TabelaAdmin';
import styles from './Admin.module.css';

export type EstadoCertificadoAdmin = 'padrao' | 'vazio' | 'carregando' | 'erro' | 'acessos' | 'acessos-sem-resultados';

type LinhaP = { id: string; logo: string; nome: string; telefone: string; email: string; link: string; status: 'ativo' | 'inativo' };
/** Igual ao app: situação em selo; ativar e inativar pela ação da linha, com confirmação. Inativo = some do app. */
const STATUS = { ativo: { label: 'Ativo', status: 'success' as const }, inativo: { label: 'Inativo', status: 'neutral' as const } };
type LinhaA = { id: string; data: string; parceiro: string; quantidade: number };

export function CertificadoAdmin({ ctx, estado = 'padrao' }: { ctx: AdminCtx; estado?: EstadoCertificadoAdmin }) {
  const [falhou, setFalhou] = useState(estado === 'erro');
  const [periodo, setPeriodo] = useState<DateRange>(estado === 'acessos-sem-resultados' ? { start: '2025-01-01', end: '2025-01-31' } : { start: '', end: '' });
  const toast = useToast();
  const [lista, setLista] = useState<Parceiro[]>(estado === 'vazio' ? [] : PARCEIROS);
  const [alvo, setAlvo] = useState<Parceiro | null>(null);
  const inativando = !!alvo?.ativo;
  const confirmar = () => {
    if (!alvo) return;
    setLista((x) => x.map((p) => (p.id === alvo.id ? { ...p, ativo: !inativando } : p)));
    toast.show({ type: 'success', message: inativando ? 'Parceiro inativado' : 'Parceiro ativado' });
    setAlvo(null);
  };
  const novo = <Button iconLeft={<Plus size={20} />} onClick={() => ctx.ir('admin-parceiro-novo')}>Novo parceiro</Button>;
  const nome = (id: string) => PARCEIROS.find((p) => p.id === id)?.nome ?? '';

  const acessos: LinhaA[] = ACESSOS.filter((a) => (!periodo.start || a.data >= periodo.start) && (!periodo.end || a.data <= periodo.end))
    .map((a, i) => ({ id: String(i), data: data(a.data), parceiro: nome(a.parceiroId), quantidade: a.quantidade }));
  const total = acessos.reduce((n, a) => n + a.quantidade, 0);

  const parceiros = (
    <TabelaAdmin<LinhaP>
      caption="Parceiros de certificado" loading={estado === 'carregando'} loadingRows={3}
      columns={[
        { key: 'nome', label: 'Parceiro', card: 'title', render: (_v, l) => <span className={styles.logoParceiro}><Avatar size="sm" name={l.nome} src={l.logo} /><span>{l.nome}</span></span> },
        { key: 'telefone', label: 'Telefone', card: 'full' },
        { key: 'email', label: 'E-mail', card: 'full' },
        { key: 'link', label: 'Link de contratação', card: 'full' },
        { key: 'status', label: 'Status', type: 'badge', statusMap: STATUS, card: 'subtitle' },
        {
          key: 'id', label: 'Ações', type: 'actions', actionItems: [
            { icon: <Eye size={16} />, label: 'Ver detalhes do parceiro', onClick: (l) => { fluxo.parceiroId = l.id; ctx.ir('admin-parceiro-detalhe'); } },
            { icon: <PencilSimple size={16} />, label: 'Editar parceiro', onClick: (l) => { fluxo.parceiroId = l.id; ctx.ir('admin-parceiro-editar'); } },
            { icon: (l) => iconeSituacao(l.status === 'ativo', 18), label: (l) => (l.status === 'ativo' ? 'Inativar parceiro' : 'Ativar parceiro'), onClick: (l) => setAlvo(lista.find((p) => p.id === l.id) ?? null) },
          ],
        },
      ]}
      rows={lista.map((p) => ({ id: p.id, logo: p.logo ?? '', nome: p.nome, telefone: p.telefone, email: p.email, link: p.link.replace(/^https?:\/\//, ''), status: p.ativo ? 'ativo' : 'inativo' }))}
      emptyVariant="no-records"
      empty={{ icon: <Certificate size={40} />, title: 'Nenhum parceiro cadastrado', description: 'Cadastre os parceiros que vendem o certificado A1 para aparecerem no app.', action: novo }}
    />
  );
  const acessosTab = (
    <div className={styles.bloco}>
      <DatePicker label="Período" mode="range" value={periodo} onChange={setPeriodo} />
      <p className={styles.apoio}>{total} {total === 1 ? 'acesso' : 'acessos'} no período</p>
      <TabelaAdmin<LinhaA>
        caption="Acessos pelos links dos parceiros"
        columns={[{ key: 'data', label: 'Data', card: 'title' }, { key: 'parceiro', label: 'Parceiro' }, { key: 'quantidade', label: 'Acessos' }]}
        rows={acessos} emptyVariant="no-results" onClearFilters={() => setPeriodo({ start: '', end: '' })}
      />
    </div>
  );

  return (
    <>
      <PageHeader titulo="Certificado digital" apoio="Parceiros de certificado A1 e acessos pelos links" acoes={estado === 'vazio' || falhou ? undefined : novo} />
      {falhou ? (
        <div className={`${styles.coluna} ${styles.larga}`}>
          <Feedback type="error" title="Não foi possível carregar os parceiros" message="Verifique sua conexão e tente de novo." />
          <Button variant="secondary" onClick={() => setFalhou(false)}>Tentar de novo</Button>
        </div>
      ) : estado === 'carregando' ? parceiros : (
        <Tab aria-label="Certificado digital" defaultIndex={estado.startsWith('acessos') ? 1 : 0} tabs={[{ label: 'Parceiros', content: parceiros }, { label: 'Acessos pelos links', content: acessosTab }]} />
      )}
      <Dialog
        open={!!alvo} onClose={() => setAlvo(null)} title={inativando ? 'Inativar parceiro?' : 'Ativar parceiro?'}
        actions={(
          <>
            <Button variant="secondary" onClick={() => setAlvo(null)}>Cancelar</Button>
            <Button variant={inativando ? 'destructive' : 'primary'} onClick={confirmar}>{inativando ? 'Inativar' : 'Ativar'}</Button>
          </>
        )}
      >
        {inativando
          ? 'Ele deixa de aparecer no app para os clientes contratarem. O cadastro e os acessos continuam guardados, e você pode reativá-lo quando quiser.'
          : `${alvo?.nome} volta a aparecer no app.`}
      </Dialog>
    </>
  );
}

export type EstadoParceiroForm = 'padrao' | 'erros' | 'erro-salvar';

export function ParceiroForm({ ctx, editar = false, estado = 'padrao' }: { ctx: AdminCtx; editar?: boolean; estado?: EstadoParceiroForm }) {
  const toast = useToast();
  const b = editar ? PARCEIROS.find((p) => p.id === fluxo.parceiroId) ?? PARCEIROS[0] : undefined;
  const [nome, setNome] = useState(estado === 'erros' ? '' : b?.nome ?? '');
  const [telefone, setTelefone] = useState(b?.telefone ?? '');
  const [email, setEmail] = useState(b?.email ?? '');
  const [link, setLink] = useState(estado === 'erros' ? 'certiazul' : b?.link ?? '');
  const [logo, setLogo] = useState<File | null>(null);
  const [ativo, setAtivo] = useState(b?.ativo ?? true);
  const [erros, setErros] = useState<Record<string, string>>(estado === 'erros' ? { nome: 'Informe o nome do parceiro.', link: 'Informe um link válido, começando com https://' } : {});
  const [falha, setFalha] = useState(estado === 'erro-salvar');
  const [salvando, setSalvando] = useState(false);

  const enviar = (ev: FormEvent) => {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (!nome.trim()) e.nome = 'Informe o nome do parceiro.';
    if (!/^https?:\/\/\S+\.\S+/.test(link)) e.link = 'Informe um link válido, começando com https://';
    setErros(e); setFalha(false);
    if (Object.keys(e).length) return;
    setSalvando(true);
    window.setTimeout(() => { setSalvando(false); toast.show({ type: 'success', title: editar ? 'Parceiro atualizado' : 'Parceiro cadastrado', message: 'A alteração já vale no app.' }); ctx.ir('admin-certificado'); }, 700);
  };

  return (
    <>
      <PageHeader titulo={editar ? 'Editar parceiro' : 'Novo parceiro'} />
      <form className={styles.coluna} onSubmit={enviar} noValidate>
        {falha && <Feedback type="error" title="Não foi possível salvar o parceiro" message="Tente de novo em instantes." />}
        <Input label="Nome do parceiro" value={nome} error={erros.nome} onChange={(e) => setNome(e.target.value)} />
        <ImageUpload label="Logo" optional accept="image/png,image/jpeg,image/svg+xml" fileName={logo?.name ?? (b ? 'logo.png' : undefined)} onChange={(f) => setLogo(f as File | null)} />
        <div className={styles.linha2}>
          <Input label="Telefone" mask="phone" value={telefone} onChange={(e) => setTelefone(e.target.value)} />
          <Input label="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <Input label="Link de contratação" placeholder="https://" value={link} error={erros.link} onChange={(e) => setLink(e.target.value)} />
        <Toggle label={ativo ? 'Parceiro ativo (aparece no app)' : 'Parceiro inativo (não aparece no app)'} checked={ativo} onChange={(e) => setAtivo(e.target.checked)} />
        <div className={styles.acoesDireita}>
          <Button type="button" variant="secondary" onClick={() => ctx.ir('admin-certificado')}>Cancelar</Button>
          <Button type="submit" loading={salvando} loadingLabel="Salvando">Salvar parceiro</Button>
        </div>
      </form>
    </>
  );
}
