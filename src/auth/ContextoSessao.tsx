import { createContext, useContext } from 'react';

type ValorSessao = {
  nome: string;
  sair: () => Promise<void>;
};

const ContextoSessao = createContext<ValorSessao | null>(null);

export const ProvedorSessao = ContextoSessao.Provider;

export function useSessao(): ValorSessao | null {
  return useContext(ContextoSessao);
}
