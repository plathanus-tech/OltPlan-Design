/**
 * PDF do orçamento (o arquivo que a pessoa baixa e o cliente recebe). Simula uma folha A4.
 * A marca em destaque é a de quem emite (logotipo enviado em Empresa); sem logotipo, entra o nome.
 * O OltPlan aparece só discretamente no rodapé. A cor de apoio é o azul-marinho do OltPlan.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import iconeOltplan from '../../../../assets/brand/op-icone.svg';
import logoExemplo from '../../../../assets/exemplo/logo-marina-duarte.svg';
import { CLIENTES, EMITENTE, Orcamento, brl, data, documentoExibido, nomeCliente, totalLinha, valorDe } from './mock';
import styles from './OrcamentoPdf.module.css';

export function OrcamentoPdf({ o, comLogo = true }: { o: Orcamento; /** O emitente enviou o logotipo em Empresa. */ comLogo?: boolean }) {
  const cliente = CLIENTES.find((c) => c.id === o.clienteId);
  const end = cliente?.endereco;
  return (
    <article className={styles.folha} data-pdf-folha="" aria-label={`PDF do orçamento ${o.numero}`}>
      <header className={styles.topo}>
        <div className={styles.marca}>
          {comLogo
            ? <img className={styles.logo} src={logoExemplo} alt={EMITENTE.nome} />
            : <p className={styles.nomeEmitente}>{EMITENTE.nome}</p>}
        </div>
        <div className={styles.identificacao}>
          <p className={styles.rotulo}>Orçamento</p>
          <p className={styles.numero}>Nº {o.numero}</p>
        </div>
      </header>

      <dl className={styles.datas}>
        <div><dt>Emissão</dt><dd>{data(o.emissao)}</dd></div>
        <div><dt>Válido até</dt><dd>{data(o.validade)}</dd></div>
      </dl>

      <div className={styles.partes}>
        <section>
          <h2 className={styles.parteTitulo}>De</h2>
          <p className={styles.parteNome}>{EMITENTE.nome}</p>
          <p className={styles.parteLinha}>CNPJ {EMITENTE.cnpj}</p>
          <p className={styles.parteLinha}>{EMITENTE.email}</p>
          <p className={styles.parteLinha}>{EMITENTE.telefone}</p>
        </section>
        <section>
          <h2 className={styles.parteTitulo}>Para</h2>
          <p className={styles.parteNome}>{cliente ? nomeCliente(cliente) : o.cliente}</p>
          {cliente && <p className={styles.parteLinha}>{cliente.tipo === 'PJ' ? 'CNPJ' : 'CPF'} {documentoExibido(cliente)}</p>}
          {o.email && <p className={styles.parteLinha}>{o.email}</p>}
          {end?.city && <p className={styles.parteLinha}>{end.street}, {end.number} · {end.city}/{end.state}</p>}
        </section>
      </div>

      <table className={styles.tabela}>
        <thead>
          <tr><th scope="col">Serviço</th><th scope="col" className={styles.num}>Qtd.</th><th scope="col" className={styles.num}>Valor unitário</th><th scope="col" className={styles.num}>Total</th></tr>
        </thead>
        <tbody>
          {o.linhas.map((l, i) => (
            <tr key={i}>
              <td>
                <span className={styles.servico}>{l.nome}</span>
                {l.detalhes && <span className={styles.detalhes}>{l.detalhes}</span>}
              </td>
              <td className={styles.num}>{l.qtd}</td>
              <td className={styles.num}>{brl(l.valor)}</td>
              <td className={styles.num}>{brl(totalLinha(l))}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={styles.total}>
        <span>Total do orçamento</span>
        <strong>{brl(valorDe(o))}</strong>
      </div>

      {o.link && (
        <section className={styles.aprovacao}>
          <h2 className={styles.parteTitulo}>Como aprovar</h2>
          <p className={styles.parteLinha}>Acesse o link abaixo para aprovar ou recusar este orçamento até {data(o.validade)}</p>
          <p className={styles.link}>{o.link}</p>
        </section>
      )}

      <footer className={styles.rodape}>
        <span className={styles.geradoCom}>Gerado com <img src={iconeOltplan} alt="" className={styles.iconeOltplan} /> OltPlan</span>
        <span>Página 1 de 1</span>
      </footer>
    </article>
  );
}

/**
 * Gera o PDF de verdade no protótipo: abre a folha numa janela só dela e chama a impressão do navegador
 * (escolha “Salvar como PDF”). O nome sugerido do arquivo é o título da janela. No produto o PDF vem do servidor.
 */
export function baixarPdf(o: Orcamento, comLogo = true) {
  const numero = o.numero;
  const folha = renderToStaticMarkup(<OrcamentoPdf o={o} comLogo={comLogo} />);
  const janela = window.open('', '_blank', 'width=900,height=1100');
  if (!janela) return false;
  const estilos = [...document.querySelectorAll('style, link[rel="stylesheet"]')]
    .map((n) => (n instanceof HTMLLinkElement ? `<link rel="stylesheet" href="${n.href}">` : n.outerHTML))
    .join('\n');
  janela.document.open();
  janela.document.write(`<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><base href="${location.href}">
<title>orcamento-${numero}</title>${estilos}
<style>
  @page { size: A4; margin: 0; }
  html, body { margin: 0; background: var(--color-bg-surface); }
  body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  [data-pdf-folha] { box-shadow: none; max-width: none; width: 210mm; height: 297mm; aspect-ratio: auto; margin: 0; }
</style></head><body>${folha}</body></html>`);
  janela.document.close();
  const imprimir = () => {
    janela.focus();
    janela.addEventListener('afterprint', () => janela.close());
    janela.print();
  };
  // Espera fontes e imagens (logotipo) antes de imprimir
  janela.addEventListener('load', () => { void janela.document.fonts.ready.then(() => window.setTimeout(imprimir, 150)); });
  return true;
}
