/**
 * Minha empresa (RF101, MEI): dados vindos da Receita, logotipo e certificado digital A1 (RF1102).
 * CNPJ e razão social são só leitura; o resto é editável. A atualização pela Receita é sob demanda.
 */
import { FormEvent, useState } from 'react';
import { ArrowsClockwise } from '@phosphor-icons/react';
import {
  Address, AddressFields, Button, CertificateError, DatePicker, CertificateUpload, CertificateInfo, EMPTY_ADDRESS, Feedback, ImageUpload, Input, MultiSelect, Skeleton, SkeletonGroup, Stack,
  useToast,
} from '../../../../index';
import { PageHeader } from '../../Shell';
import { CNPJ_EXEMPLO } from '../../mock';
import type { RotaCtx } from '../tipos';
import { CERTIFICADO, ENDERECO_EMPRESA } from './mock';
import { ATIVIDADES_EMPRESA } from '../catalogoServicos';
import { CNAES_EXEMPLO } from '../../mock';

/** SIMULAÇÃO: atividades do CNPJ na Receita (no produto vêm da consulta do CNPJ). */
const RECEITA_ATIVIDADES = { primarias: ['7410-2/02'], secundarias: ['7420-0/01', '8599-6/04'] };
import { AjudaCertificado } from './AjudaCertificado';
import styles from './Gestao.module.css';

export type EstadoEmpresa = 'padrao' | 'erros' | 'carregando' | 'erro';
export type BuscaReceita = 'parado' | 'buscando' | 'ok' | 'falha';
export type EtapaCertificado = 'sem' | 'enviando' | 'valido' | 'erro-senha' | 'erro-arquivo' | 'substituindo' | 'substituindo-arquivo';

export interface EmpresaProps {
  ctx: RotaCtx;
  estado?: EstadoEmpresa;
  /** Situação inicial do botão "Atualizar dados com a Receita Federal". */
  receita?: BuscaReceita;
  /** Situação inicial do certificado digital A1. */
  certificado?: EtapaCertificado;
  /** Logotipo já enviado. */
  logo?: boolean;
}

export function Empresa({ ctx, estado = 'padrao', receita = 'parado', certificado = 'sem', logo = false }: EmpresaProps) {
  const { show } = useToast();
  const comErros = estado === 'erros';
  const [busca, setBusca] = useState<BuscaReceita>(receita);
  const [fantasia, setFantasia] = useState(CNPJ_EXEMPLO.nomeFantasia);
  const [inicio, setInicio] = useState(comErros ? '' : CNPJ_EXEMPLO.inicioAtividade);
  const [primarias, setPrimarias] = useState<string[]>(comErros ? [] : ATIVIDADES_EMPRESA.primarias);
  const [secundarias, setSecundarias] = useState<string[]>(ATIVIDADES_EMPRESA.secundarias);
  const [end, setEnd] = useState<Address>(comErros ? EMPTY_ADDRESS : { ...EMPTY_ADDRESS, ...ENDERECO_EMPRESA });
  const [logoArq, setLogoArq] = useState<{ nome: string; tamanho?: number } | null>(logo ? { nome: 'logo-marina-duarte.png', tamanho: 28400 } : null);
  const [erros, setErros] = useState<Record<string, string>>(comErros ? { inicio: 'Informe a data de início da atividade.', primarias: 'Escolha ao menos uma atividade primária.', endereco: 'Informe o CEP e o número do endereço da empresa.' } : {});
  const [salvando, setSalvando] = useState(false);

  if (estado === 'carregando') {
    return (
      <>
        <PageHeader titulo="Minha empresa" apoio="Os dados do seu MEI, o logotipo e o certificado digital" />
        <div className={styles.coluna}>
          <SkeletonGroup label="Carregando os dados da empresa">
            <div className={styles.esqueleto}>
              <Skeleton variant="rect" height="3rem" radius="md" />
              <Skeleton variant="rect" height="20rem" radius="md" />
              <Skeleton variant="rect" height="8rem" radius="md" />
            </div>
          </SkeletonGroup>
        </div>
      </>
    );
  }
  if (estado === 'erro') {
    return (
      <>
        <PageHeader titulo="Minha empresa" apoio="Os dados do seu MEI, o logotipo e o certificado digital" />
        <div className={styles.coluna}>
          <Feedback
            type="error" title="Não conseguimos carregar os dados da empresa" message="Confira sua conexão e tente de novo."
            link={{ label: 'Tentar de novo', onClick: () => ctx.ir('empresa') }}
          />
        </div>
      </>
    );
  }

  const atualizar = () => {
    setBusca('buscando');
    // SIMULAÇÃO: a Receita traz as atividades do CNPJ; o que a pessoa já adicionou continua, sem duplicar
    window.setTimeout(() => {
      setPrimarias((x) => [...new Set([...x, ...RECEITA_ATIVIDADES.primarias])]);
      setSecundarias((x) => [...new Set([...x, ...RECEITA_ATIVIDADES.secundarias])].filter((c) => !RECEITA_ATIVIDADES.primarias.includes(c)));
      setBusca('ok');
    }, 1500);
  };
  const salvar = (ev: FormEvent) => {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (!inicio) e.inicio = 'Informe a data de início da atividade.';
    if (!primarias.length) e.primarias = 'Escolha ao menos uma atividade primária.';
    if (!end.cep || !end.number) e.endereco = 'Informe o CEP e o número do endereço da empresa.';
    setErros(e);
    if (Object.keys(e).length) return;
    setSalvando(true);
    window.setTimeout(() => {
      ATIVIDADES_EMPRESA.primarias = primarias; ATIVIDADES_EMPRESA.secundarias = secundarias; // os serviços para nota seguem as atividades
      setSalvando(false); show({ type: 'success', message: 'Dados da empresa salvos.' });
    }, 900);
  };

  return (
    <>
      <PageHeader titulo="Minha empresa" apoio="Os dados do seu MEI, o logotipo e o certificado digital" />
      <form onSubmit={salvar} noValidate className={styles.formSecoes}>
        <section className={styles.secaoForm} aria-labelledby="sec-dados">
          <div className={styles.secaoTopo}>
            <h2 id="sec-dados" className={styles.secao}>Dados da empresa</h2>
            <p className={styles.apoioForm}>Vêm da Receita Federal. Você pode corrigir o que não for fixo</p>
          </div>
          <Stack gap="md">
            <div>
              <Button
                type="button" variant="ghost" size="sm" className={styles.linkEsqIcone} iconLeft={<ArrowsClockwise size={18} />} loading={busca === 'buscando'} loadingLabel="Buscando na Receita Federal"
                onClick={atualizar}
              >
                Atualizar dados com a Receita Federal
              </Button>
            </div>
            {busca === 'ok' && <Feedback type="success" title="Dados atualizados" message="Buscamos as informações mais recentes na Receita Federal. Confira os campos abaixo." dismissible onDismiss={() => setBusca('parado')} />}
            {busca === 'falha' && (
              <Feedback
                type="error" title="Não conseguimos falar com a Receita Federal"
                message="Seus dados continuam como estavam. Tente de novo em alguns minutos."
                link={{ label: 'Tentar de novo', onClick: atualizar }}
              />
            )}
            <Input label="CNPJ" mask="cnpj" readOnly value={CNPJ_EXEMPLO.cnpj} />
            <Input label="Razão social" readOnly value={CNPJ_EXEMPLO.razaoSocial} helperText="Vem da Receita Federal e não pode ser alterada." />
            <Input label="Nome fantasia" value={fantasia} onChange={(e) => setFantasia(e.target.value)} />
            <DatePicker label="Início de atividade" value={inicio} max={new Date().toISOString().slice(0, 10)} error={erros.inicio} onChange={(v) => { setInicio(v); setErros((x) => ({ ...x, inicio: '' })); }} />
            <MultiSelect
              label="Atividade primária" placeholder="Escolha uma ou mais" options={CNAES_EXEMPLO.filter((c) => !secundarias.includes(c.value))} value={primarias} error={erros.primarias}
              helperText="Vem da Receita Federal. Você pode adicionar ou tirar atividades"
              onChange={(v) => { setPrimarias(v); setErros((x) => ({ ...x, primarias: '' })); }}
            />
            <MultiSelect
              label="Atividades secundárias" optional placeholder="Escolha uma ou mais" options={CNAES_EXEMPLO.filter((c) => !primarias.includes(c.value))}
              value={secundarias} onChange={setSecundarias}
            />
          </Stack>
        </section>

        <section className={styles.secaoForm} aria-labelledby="sec-logo">
          <div className={styles.secaoTopo}>
            <h2 id="sec-logo" className={styles.secao}>Logotipo</h2>
            <p className={styles.apoioForm}>Seu logotipo aparecerá nos orçamentos e nas notas fiscais. O envio é opcional.</p>
          </div>
          <div className={styles.envioArquivo}>
          <ImageUpload
            label="Logotipo" hideLabel labels={{ add: 'Adicionar logotipo' }} fileName={logoArq?.nome} fileSize={logoArq?.tamanho} replaceable
            previewUrl={undefined}
            helperText="JPG ou PNG"
            onChange={(f) => setLogoArq(f ? { nome: f.name, tamanho: f.size } : null)}
          />
          </div>
        </section>

        <section className={styles.secaoForm} aria-labelledby="sec-end">
          <div className={styles.secaoTopo}>
            <h2 id="sec-end" className={styles.secao}>Endereço da empresa</h2>
          </div>
          <AddressFields streetType value={end} onChange={setEnd} errors={erros.endereco ? { cep: erros.endereco } : undefined} />
        </section>

        <div className={styles.secaoForm}>
          <CertificadoA1 inicial={certificado} onContratar={() => ctx.ir('certificado')} />
          {/* A ajuda fica junto do certificado, não sob o subtítulo da página */}
          <AjudaCertificado ctx={ctx} rotaAtual="empresa" rotuloVoltar="Voltar para Minha empresa" />
        </div>

        <div className={styles.acoesFim}>
          <Button type="submit" loading={salvando} loadingLabel="Salvando">Salvar alterações</Button>
        </div>
      </form>
    </>
  );
}

/* ------------------------------------------------------------ Certificado A1 */

export function CertificadoA1({ inicial = 'sem', onContratar, onValido, semTitulo = false, grande = false }: {
  /** Área de envio grande (página Certificado digital). */ grande?: boolean;
  inicial?: EtapaCertificado; onContratar?: () => void; onValido?: () => void; /** O título e o subtítulo já aparecem em outro lugar (ex.: modal). */ semTitulo?: boolean;
}) {
  const { show } = useToast();
  const comCertificado = inicial === 'valido' || inicial === 'substituindo' || inicial === 'substituindo-arquivo';
  const [cadastrado, setCadastrado] = useState(comCertificado);
  // Simulação do protótipo: o servidor valida o arquivo e a senha. Aqui, a senha "errada" falha; qualquer outra vale.
  const enviar = (_arquivo: File | null, senha: string, nome: string) => new Promise<CertificateInfo>((resolve, reject) => {
    window.setTimeout(() => {
      if (senha === 'errada') reject(new CertificateError('A senha não confere. Confira e tente de novo.', 'password'));
      else resolve({ fileName: nome, validUntil: '2028-06-30' });
    }, 1500);
  });
  const arquivoInicial = { name: CERTIFICADO.arquivo, size: CERTIFICADO.tamanho };
  return (
    <div className={styles.certificado}>
      <CertificateUpload
        current={comCertificado ? { fileName: CERTIFICADO.arquivo, validUntil: CERTIFICADO.validade } : undefined}
        onSubmit={enviar}
        onRegistered={() => { setCadastrado(true); onValido?.(); show({ type: 'success', message: 'Certificado digital cadastrado.' }); }}
        hideHeading={semTitulo}
        dropzone={grande}
        defaultFile={inicial === 'erro-senha' || inicial === 'enviando' || inicial === 'erro-arquivo' ? arquivoInicial : inicial === 'substituindo-arquivo' ? { name: 'novo_certificado.p12', size: 5120 } : undefined}
        defaultReplacing={inicial === 'substituindo' || inicial === 'substituindo-arquivo'}
        defaultError={inicial === 'erro-senha' ? 'A senha não confere. Confira e tente de novo.' : inicial === 'erro-arquivo' ? 'Não conseguimos ler este arquivo. Envie um certificado A1 em .pfx ou .p12.' : undefined}
        defaultErrorField={inicial === 'erro-arquivo' ? 'file' : 'password'}
        defaultValidating={inicial === 'enviando'}
      />
      {!cadastrado && onContratar && (
        <p className={styles.semCertificado}>
          <span>Precisa de um certificado?</span>
          <Button type="button" variant="ghost" size="sm" className={styles.linkEsq} onClick={onContratar}>Conheça nossos parceiros</Button>
        </p>
      )}
    </div>
  );
}
