/**
 * Busca de endereço por CEP, usada pelo `AddressFields`.
 *
 * Privacidade: `lookupViaCep` consulta o ViaCEP (viacep.com.br), serviço público e gratuito, direto do navegador.
 * O CEP e o IP da pessoa vão para esse serviço. Se o produto tiver backend, prefira consultar por ele e passar a
 * própria função em `AddressFields lookup`. Registre o ViaCEP na lista de terceiros do produto.
 */
import { onlyDigits } from './masks';

/** Endereço devolvido pela busca. `street`/`neighborhood` vêm vazios em CEP geral de cidade. */
export interface CepAddress {
  street: string;
  neighborhood: string;
  city: string;
  state: string;
}

/** Função de busca: devolve o endereço, `null` se o CEP não existe, ou lança erro se a consulta falhou. */
export type CepLookup = (cep: string, signal?: AbortSignal) => Promise<CepAddress | null>;

export const lookupViaCep: CepLookup = async (cep, signal) => {
  const digits = onlyDigits(cep);
  if (digits.length !== 8) return null;
  const res = await fetch(`https://viacep.com.br/ws/${digits}/json/`, { signal });
  if (res.status === 400) return null;
  if (!res.ok) throw new Error(`ViaCEP respondeu ${res.status}`);
  const data = (await res.json()) as {
    erro?: boolean | string; logradouro?: string; bairro?: string; localidade?: string; uf?: string;
  };
  if (data.erro) return null;
  return {
    street: data.logradouro ?? '',
    neighborhood: data.bairro ?? '',
    city: data.localidade ?? '',
    state: data.uf ?? '',
  };
};

/** Unidades federativas, para o seletor de UF (valor = sigla). */
export const BRAZIL_STATES: Array<{ value: string; label: string }> = [
  ['AC', 'Acre'], ['AL', 'Alagoas'], ['AP', 'Amapá'], ['AM', 'Amazonas'], ['BA', 'Bahia'], ['CE', 'Ceará'],
  ['DF', 'Distrito Federal'], ['ES', 'Espírito Santo'], ['GO', 'Goiás'], ['MA', 'Maranhão'], ['MT', 'Mato Grosso'],
  ['MS', 'Mato Grosso do Sul'], ['MG', 'Minas Gerais'], ['PA', 'Pará'], ['PB', 'Paraíba'], ['PR', 'Paraná'],
  ['PE', 'Pernambuco'], ['PI', 'Piauí'], ['RJ', 'Rio de Janeiro'], ['RN', 'Rio Grande do Norte'],
  ['RS', 'Rio Grande do Sul'], ['RO', 'Rondônia'], ['RR', 'Roraima'], ['SC', 'Santa Catarina'], ['SP', 'São Paulo'],
  ['SE', 'Sergipe'], ['TO', 'Tocantins'],
].map(([value, label]) => ({ value, label: `${value} – ${label}` }));
