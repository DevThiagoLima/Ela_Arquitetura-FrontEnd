export interface Funcionario {
  id: string;
  nome: string;
  email: string;
  telefone: string | null;
  dataNascimento: string | null;
  ativo: boolean;
}

export interface FuncionarioRequest {
  nome: string;
  email: string;
  telefone: string | null;
  dataNascimento: string | null;
}
