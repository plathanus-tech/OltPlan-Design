/**
 * Conteúdo do app cadastrado no Admin. Vem da especificação do APP (não do backlog do Admin):
 * perguntas frequentes do Assistente (pergunta, resposta, categoria) e textos de Termos e privacidade.
 */
import { FormEvent, useState } from 'react';
import { MagnifyingGlass, PencilSimple, Plus, Question } from '@phosphor-icons/react';
import { Button, Dialog, Dropdown, Feedback, Input, RichTextEditor, Tab, Textarea, useToast } from '../../../../index';
import { iconeSituacao } from '../IconesSituacao';
import { TEXTOS_LEGAIS } from '../textosLegais';
import { PageHeader } from '../../Shell';
import { CATEGORIAS_FAQ, CategoriaFaq, FAQ, USO_FAQ, UsoFaq } from './mock';
import { AdminCtx, fluxo } from './tipos';
import { TabelaAdmin } from './TabelaAdmin';
import styles from './Admin.module.css';

export type EstadoFaq = 'padrao' | 'vazio' | 'carregando' | 'erro';
type Linha = { id: string; pergunta: string; categoria: string; uso: string };
const POR_PAGINA = 10;
const OPCOES_USO = (Object.keys(USO_FAQ) as UsoFaq[]).map((u) => ({ label: USO_FAQ[u], value: u }));

export function Faq({ ctx, estado = 'padrao' }: { ctx: AdminCtx; estado?: EstadoFaq }) {
  const [falhou, setFalhou] = useState(estado === 'erro');
  const novo = <Button iconLeft={<Plus size={20} />} onClick={() => ctx.ir('admin-faq-novo')}>Nova pergunta</Button>;
  const [busca, setBusca] = useState('');
  const [uso, setUso] = useState('');
  const [cat, setCat] = useState('');
  const [pagina, setPagina] = useState(1);
  const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const todas = estado === 'vazio' ? [] : FAQ;
  const filtradas = todas.filter((f) => (!uso || f.usoEm === uso) && (!cat || f.categoria === cat) && (!busca.trim() || norm(f.pergunta).includes(norm(busca.trim()))));
  const rows: Linha[] = filtradas.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA).map((f) => ({ id: f.id, pergunta: f.pergunta, categoria: f.categoria, uso: USO_FAQ[f.usoEm] }));
  const limpar = () => { setBusca(''); setUso(''); setCat(''); setPagina(1); };
  return (
    <>
      <PageHeader titulo="Perguntas frequentes" apoio="Escolha se cada pergunta aparece no site e no Assistente ou só no Assistente" acoes={estado === 'vazio' || falhou ? undefined : novo} />
      {falhou ? (
        <div className={`${styles.coluna} ${styles.larga}`}>
          <Feedback type="error" title="Não foi possível carregar as perguntas" message="Verifique sua conexão e tente de novo." />
          <Button variant="secondary" onClick={() => setFalhou(false)}>Tentar de novo</Button>
        </div>
      ) : (
        <TabelaAdmin<Linha>
          caption="Perguntas frequentes" loading={estado === 'carregando'} loadingRows={4}
          columns={[
            { key: 'pergunta', label: 'Pergunta', card: 'title' },
            { key: 'categoria', label: 'Categoria' },
            { key: 'uso', label: 'Onde usar' },
            { key: 'id', label: 'Ações', type: 'actions', actionItems: [{ icon: <PencilSimple size={16} />, label: 'Editar pergunta', onClick: (l) => { fluxo.faqId = l.id; ctx.ir('admin-faq-editar'); } }] },
          ]}
          rows={rows} emptyVariant={estado === 'vazio' ? 'no-records' : 'no-results'} onClearFilters={limpar}
          empty={estado === 'vazio' ? { icon: <Question size={40} />, title: 'Nenhuma pergunta cadastrada', description: 'Cadastre perguntas e respostas para o Assistente e para o site', action: novo } : undefined}
          search={<Input type="search" aria-label="Buscar pergunta" placeholder="Buscar pergunta" iconLeft={<MagnifyingGlass size={20} />} value={busca} onChange={(e) => { setBusca(e.target.value); setPagina(1); }} />}
          filters={[
            {
              id: 'categoria', label: 'Categoria',
              control: (p) => <Dropdown {...p} aria-label="Categoria" value={cat} onChange={(v) => { setCat(String(v)); setPagina(1); }} options={[{ label: 'Todas', value: '' }, ...CATEGORIAS_FAQ.map((c) => ({ label: c.nome, value: c.nome }))]} />,
            },
            {
              id: 'uso', label: 'Onde usar',
              control: (p) => <Dropdown {...p} aria-label="Onde usar" value={uso} onChange={(v) => { setUso(String(v)); setPagina(1); }} options={[{ label: 'Todas', value: '' }, ...OPCOES_USO]} />,
            },
          ]}
          activeFilters={(uso ? 1 : 0) + (cat ? 1 : 0)}
          pagination={filtradas.length > POR_PAGINA ? { page: pagina, pageSize: POR_PAGINA, total: filtradas.length, onPageChange: setPagina } : undefined}
        />
      )}
    </>
  );
}

export function FaqForm({ ctx, editar = false, estado = 'padrao' }: { ctx: AdminCtx; editar?: boolean; estado?: 'padrao' | 'erros' }) {
  const toast = useToast();
  const b = editar ? FAQ.find((f) => f.id === fluxo.faqId) ?? FAQ[0] : undefined;
  const [pergunta, setPergunta] = useState(estado === 'erros' ? '' : b?.pergunta ?? '');
  const [resposta, setResposta] = useState(estado === 'erros' ? '' : b?.resposta ?? '');
  const [categoria, setCategoria] = useState(b?.categoria ?? '');
  const [usoEm, setUsoEm] = useState<string>(b?.usoEm ?? 'ambos');
  const [erros, setErros] = useState<Record<string, string>>(estado === 'erros' ? { pergunta: 'Informe a pergunta.', resposta: 'Informe a resposta.', categoria: 'Escolha a categoria.' } : {});
  const [salvando, setSalvando] = useState(false);
  const enviar = (ev: FormEvent) => {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (!pergunta.trim()) e.pergunta = 'Informe a pergunta.';
    if (!resposta.trim()) e.resposta = 'Informe a resposta.';
    if (!categoria) e.categoria = 'Escolha a categoria.';
    setErros(e);
    if (Object.keys(e).length) return;
    setSalvando(true);
    window.setTimeout(() => { setSalvando(false); toast.show({ type: 'success', title: editar ? 'Pergunta atualizada' : 'Pergunta cadastrada', message: 'A alteração já vale no app.' }); ctx.ir('admin-faq'); }, 700);
  };
  return (
    <>
      <PageHeader titulo={editar ? 'Editar pergunta' : 'Nova pergunta'} />
      <form className={styles.coluna} onSubmit={enviar} noValidate>
        <Input label="Pergunta" value={pergunta} error={erros.pergunta} onChange={(e) => setPergunta(e.target.value)} />
        <Textarea label="Resposta" value={resposta} error={erros.resposta} onChange={(e) => setResposta(e.target.value)} />
        <Dropdown label="Categoria" value={categoria} error={erros.categoria} onChange={(v) => setCategoria(String(v))} options={CATEGORIAS_FAQ.filter((c) => c.ativa || c.nome === b?.categoria).map((c) => ({ label: c.nome, value: c.nome }))} />
        <Dropdown label="Onde usar" helperText="O Assistente sempre usa a resposta. Em Site e Assistente, a pergunta também aparece em Perguntas frequentes" value={usoEm} onChange={(v) => setUsoEm(String(v))} options={OPCOES_USO} />
        <div className={styles.acoesDireita}>
          <Button type="button" variant="secondary" onClick={() => ctx.ir('admin-faq')}>Cancelar</Button>
          <Button type="submit" loading={salvando} loadingLabel="Salvando">Salvar pergunta</Button>
        </div>
      </form>
    </>
  );
}

export function TermosAdmin({ estado = 'padrao' }: { ctx?: AdminCtx; estado?: 'padrao' | 'erro-salvar' }) {
  const toast = useToast();
  const [termos, setTermos] = useState(TEXTOS_LEGAIS.termos);
  const [priv, setPriv] = useState(TEXTOS_LEGAIS.privacidade);
  const [erros, setErros] = useState<{ termos?: string; priv?: string }>({});
  const [salvando, setSalvando] = useState(false);
  const [falha, setFalha] = useState(estado === 'erro-salvar');
  const salvar = (ev: FormEvent) => {
    ev.preventDefault(); setFalha(false);
    const e = { termos: termos ? undefined : 'Escreva o texto dos termos de uso.', priv: priv ? undefined : 'Escreva o texto da política de privacidade.' };
    setErros(e);
    if (e.termos || e.priv) return;
    setSalvando(true);
    window.setTimeout(() => {
      // Guarda o HTML: ao reabrir (aqui ou no app) a formatação volta igual
      Object.assign(TEXTOS_LEGAIS, { termos, privacidade: priv, atualizado: new Date().toLocaleDateString('pt-BR') });
      setSalvando(false); toast.show({ type: 'success', title: 'Textos salvos', message: 'A alteração já vale no app.' });
    }, 700);
  };
  return (
    <>
      <PageHeader titulo="Termos e privacidade" apoio="Os textos legais que o app mostra aos clientes" />
      <form className={`${styles.coluna} ${styles.larga}`} onSubmit={salvar}>
        {falha && <Feedback type="error" title="Não foi possível salvar os textos" message="Tente de novo em instantes." />}
        <Tab aria-label="Textos legais" tabs={[
          { label: erros.termos ? 'Termos de uso (com erro)' : 'Termos de uso', content: <RichTextEditor label="Termos de uso" hideLabel value={termos} error={erros.termos} onChange={(v) => { setTermos(v); setErros((x) => ({ ...x, termos: undefined })); }} /> },
          { label: erros.priv ? 'Política de privacidade (com erro)' : 'Política de privacidade', content: <RichTextEditor label="Política de privacidade" hideLabel value={priv} error={erros.priv} onChange={(v) => { setPriv(v); setErros((x) => ({ ...x, priv: undefined })); }} /> },
        ]} />
        <div className={styles.acoesDireita}><Button type="submit" loading={salvando} loadingLabel="Salvando">Salvar textos</Button></div>
      </form>
    </>
  );
}

export type EstadoCategorias = 'padrao' | 'vazio' | 'carregando' | 'erro' | 'nova';
type LinhaCat = { id: string; nome: string; perguntas: number; status: 'ativa' | 'inativa' };
const STATUS_CAT = { ativa: { label: 'Ativa', status: 'success' as const }, inativa: { label: 'Inativa', status: 'neutral' as const } };

/** Categorias das perguntas frequentes (Parâmetros). Dá para criar uma categoria nova quando surgir outro assunto. */
export function CategoriasFaq({ estado = 'padrao' }: { ctx?: AdminCtx; estado?: EstadoCategorias }) {
  const toast = useToast();
  const [falhou, setFalhou] = useState(estado === 'erro');
  const [lista, setLista] = useState<CategoriaFaq[]>(estado === 'vazio' ? [] : [...CATEGORIAS_FAQ]);
  const [editando, setEditando] = useState<CategoriaFaq | 'nova' | null>(estado === 'nova' ? 'nova' : null);
  const [nome, setNome] = useState('');
  const [erro, setErro] = useState('');
  const [alvo, setAlvo] = useState<CategoriaFaq | null>(null);
  const inativando = !!alvo?.ativa;
  const sincronizar = (l: CategoriaFaq[]) => { setLista(l); CATEGORIAS_FAQ.splice(0, CATEGORIAS_FAQ.length, ...l); };

  const abrir = (c: CategoriaFaq | 'nova') => { setEditando(c); setNome(c === 'nova' ? '' : c.nome); setErro(''); };
  const salvar = (ev: FormEvent) => {
    ev.preventDefault();
    const n = nome.trim();
    if (!n) { setErro('Informe o nome da categoria.'); return; }
    if (lista.some((c) => c.nome.toLowerCase() === n.toLowerCase() && c !== editando)) { setErro('Já existe uma categoria com esse nome.'); return; }
    if (editando === 'nova') {
      sincronizar([...lista, { id: `g${Date.now()}`, nome: n, ativa: true }]);
      toast.show({ type: 'success', title: 'Categoria cadastrada', message: 'Ela já aparece ao cadastrar perguntas.' });
    } else if (editando) {
      FAQ.forEach((f) => { if (f.categoria === editando.nome) f.categoria = n; });
      sincronizar(lista.map((c) => (c.id === editando.id ? { ...c, nome: n } : c)));
      toast.show({ type: 'success', title: 'Categoria atualizada', message: 'A alteração já vale no app.' });
    }
    setEditando(null);
  };
  const confirmar = () => {
    if (!alvo) return;
    sincronizar(lista.map((c) => (c.id === alvo.id ? { ...c, ativa: !inativando } : c)));
    toast.show({ type: 'success', message: inativando ? 'Categoria inativada' : 'Categoria ativada' });
    setAlvo(null);
  };
  const nova = <Button iconLeft={<Plus size={20} />} onClick={() => abrir('nova')}>Nova categoria</Button>;
  const rows: LinhaCat[] = lista.map((c) => ({ id: c.id, nome: c.nome, perguntas: FAQ.filter((f) => f.categoria === c.nome).length, status: c.ativa ? 'ativa' : 'inativa' }));

  return (
    <>
      <PageHeader titulo="Categorias de perguntas" apoio="Agrupam as perguntas frequentes do Assistente" acoes={estado === 'vazio' || falhou ? undefined : nova} />
      {falhou ? (
        <div className={`${styles.coluna} ${styles.larga}`}>
          <Feedback type="error" title="Não foi possível carregar as categorias" message="Verifique sua conexão e tente de novo." />
          <Button variant="secondary" onClick={() => setFalhou(false)}>Tentar de novo</Button>
        </div>
      ) : (
        <TabelaAdmin<LinhaCat>
          caption="Categorias de perguntas" loading={estado === 'carregando'} loadingRows={4}
          columns={[
            { key: 'nome', label: 'Categoria', card: 'title' },
            { key: 'perguntas', label: 'Perguntas' },
            { key: 'status', label: 'Situação', type: 'badge', statusMap: STATUS_CAT },
            {
              key: 'id', label: 'Ações', type: 'actions', actionItems: [
                { icon: <PencilSimple size={16} />, label: 'Editar categoria', onClick: (l) => abrir(lista.find((c) => c.id === l.id)!) },
                { icon: (l) => iconeSituacao(l.status === 'ativa', 18), label: (l) => (l.status === 'ativa' ? 'Inativar categoria' : 'Ativar categoria'), onClick: (l) => setAlvo(lista.find((c) => c.id === l.id) ?? null) },
              ],
            },
          ]}
          rows={rows} emptyVariant="no-records"
          empty={{ icon: <Question size={40} />, title: 'Nenhuma categoria cadastrada', description: 'Cadastre categorias para organizar as perguntas frequentes.', action: nova }}
        />
      )}
      <Dialog
        open={!!editando} onClose={() => setEditando(null)} title={editando === 'nova' ? 'Nova categoria' : 'Editar categoria'}
        actions={(
          <>
            <Button variant="secondary" onClick={() => setEditando(null)}>Cancelar</Button>
            <Button type="submit" form="form-categoria">Salvar categoria</Button>
          </>
        )}
      >
        <form id="form-categoria" onSubmit={salvar} noValidate>
          <Input label="Nome da categoria" value={nome} error={erro} onChange={(e) => { setNome(e.target.value); setErro(''); }} />
        </form>
      </Dialog>
      <Dialog
        open={!!alvo} onClose={() => setAlvo(null)} title={inativando ? 'Inativar categoria?' : 'Ativar categoria?'}
        actions={(
          <>
            <Button variant="secondary" onClick={() => setAlvo(null)}>Cancelar</Button>
            <Button variant={inativando ? 'destructive' : 'primary'} onClick={confirmar}>{inativando ? 'Inativar' : 'Ativar'}</Button>
          </>
        )}
      >
        {inativando
          ? 'Ela deixa de aparecer ao cadastrar perguntas novas. As perguntas que já usam a categoria continuam como estão, e você pode reativá-la quando quiser.'
          : `${alvo?.nome} volta a aparecer ao cadastrar perguntas.`}
      </Dialog>
    </>
  );
}
