export interface Cliente {
  id: string;
  nome: string;
  telefone: string;
  email: string | null;
  endereco: string | null;
  cpf: string | null;
  pontoReferencia: string | null;
  dataCadastro: string;
  ativo: boolean;
  quantidadeProjetos: number;
}

export interface AtualizarClienteRequest {
  nome: string;
  telefone: string;
  email: string | null;
  endereco: string | null;
  cpf: string | null;
  pontoReferencia: string | null;
}

export interface CadastroClienteRequest extends Omit<AtualizarClienteRequest, 'pontoReferencia'> {
  enderecoObra: string | null;
}

export interface ProjetoConcluido {
  id: string;
  titulo: string;
  linkDrive: string | null;
  dataConclusao: string | null;
  responsavel: string | null;
}

export interface ClienteConcluido {
  id: string;
  nome: string;
  telefone: string;
  projetos: ProjetoConcluido[];
}
