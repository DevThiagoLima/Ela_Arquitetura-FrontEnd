import axios from 'axios';

import type { EnderecoViaCep } from '../types/cep';

const viaCep = axios.create({
  baseURL: 'https://viacep.com.br/ws',
  timeout: 10000,
});

export async function buscarEnderecoPorCep(cep: string): Promise<string | null> {
  const { data } = await viaCep.get<EnderecoViaCep>(`/${cep}/json/`);
  if (data.erro) {
    return null;
  }

  const partes = [data.logradouro, data.bairro, `${data.localidade} - ${data.uf}`, data.cep];
  return partes.filter(Boolean).join(', ');
}
