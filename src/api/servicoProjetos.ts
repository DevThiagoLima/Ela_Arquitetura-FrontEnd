import type { ChecklistItemAlterado, DadosProjetoRequest, EtapaDoChecklist, Projeto } from '../types/projeto';
import { api } from './cliente';

const PROJETOS_ENDPOINT = '/api/projetos';
const CHECKLIST_ENDPOINT = '/api/checklist';

export async function listarProjetosDoCliente(clienteId: string): Promise<Projeto[]> {
  const { data } = await api.get<Projeto[]>(PROJETOS_ENDPOINT, { params: { clienteId } });
  return data;
}

export async function criarProjeto(clienteId: string, dados: DadosProjetoRequest): Promise<Projeto> {
  const { data } = await api.post<Projeto>(PROJETOS_ENDPOINT, { clienteId, ...dados });
  return data;
}

export async function atualizarProjeto(projetoId: string, dados: DadosProjetoRequest): Promise<Projeto> {
  const { data } = await api.put<Projeto>(`${PROJETOS_ENDPOINT}/${projetoId}`, dados);
  return data;
}

export async function listarChecklistCompleta(projetoId: string): Promise<EtapaDoChecklist[]> {
  const { data } = await api.get<EtapaDoChecklist[]>(`${PROJETOS_ENDPOINT}/${projetoId}/checklist/completa`);
  return data;
}

export async function concluirItem(itemId: string): Promise<ChecklistItemAlterado> {
  const { data } = await api.patch<ChecklistItemAlterado>(`${CHECKLIST_ENDPOINT}/${itemId}/concluir`);
  return data;
}

export async function reabrirItem(itemId: string): Promise<ChecklistItemAlterado> {
  const { data } = await api.patch<ChecklistItemAlterado>(`${CHECKLIST_ENDPOINT}/${itemId}/reabrir`);
  return data;
}

export async function avancarEtapa(projetoId: string): Promise<Projeto> {
  const { data } = await api.patch<Projeto>(`${PROJETOS_ENDPOINT}/${projetoId}/avancar-etapa`);
  return data;
}

export async function definirLinkDrive(projetoId: string, linkDrive: string): Promise<Projeto> {
  const { data } = await api.put<Projeto>(`${PROJETOS_ENDPOINT}/${projetoId}/link-drive`, { linkDrive });
  return data;
}

export async function removerLinkDrive(projetoId: string): Promise<Projeto> {
  const { data } = await api.delete<Projeto>(`${PROJETOS_ENDPOINT}/${projetoId}/link-drive`);
  return data;
}

export async function concluirProjeto(projetoId: string): Promise<Projeto> {
  const { data } = await api.patch<Projeto>(`${PROJETOS_ENDPOINT}/${projetoId}/status`, { status: 'Concluido' });
  return data;
}

export async function reabrirProjeto(projetoId: string): Promise<Projeto> {
  const { data } = await api.patch<Projeto>(`${PROJETOS_ENDPOINT}/${projetoId}/status`, { status: 'EmAndamento' });
  return data;
}

export async function registrarEntrega(projetoId: string, linkDrive: string): Promise<void> {
  await api.post(`${PROJETOS_ENDPOINT}/${projetoId}/entrega`, { linkDrive, notificarWhatsApp: true });
}

export async function excluirProjeto(projetoId: string): Promise<void> {
  await api.delete(`${PROJETOS_ENDPOINT}/${projetoId}`);
}

export async function adicionarItem(projetoId: string, etapaId: string, descricao: string): Promise<void> {
  await api.post(`${PROJETOS_ENDPOINT}/${projetoId}/checklist`, { descricao, subEtapaId: null, etapaId });
}

export async function removerItem(itemId: string): Promise<ChecklistItemAlterado> {
  const { data } = await api.delete<ChecklistItemAlterado>(`${CHECKLIST_ENDPOINT}/${itemId}`);
  return data;
}
