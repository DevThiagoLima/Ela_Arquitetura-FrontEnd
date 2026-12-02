import type { NavigatorScreenParams } from '@react-navigation/native';

import type { Cliente } from '../types/cliente';
import type { Funcionario } from '../types/funcionario';
import type { Projeto } from '../types/projeto';

export type AbasParamList = {
  Funcionarios: undefined;
  Clientes: undefined;
  Concluidos: undefined;
};

export type RootStackParamList = {
  Abas: NavigatorScreenParams<AbasParamList>;
  FormularioFuncionario: { funcionario: Funcionario } | undefined;
  InformacoesFuncionario: { funcionarioId: string };
  ExclusaoFuncionario: { funcionarioId: string };
  CadastroCliente: { cliente: Cliente } | undefined;
  Checklist: { clienteId: string; projetoId?: string };
  FormularioProjeto: { clienteId: string; nomeCliente: string; projeto?: Projeto };
};