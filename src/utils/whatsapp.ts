import { Linking } from 'react-native';

import { registrarEntrega } from '../api/servicoProjetos';
import { somenteDigitos } from './formatacao';

export function mensagemEntrega(nomeCliente: string, linkDrive: string): string {
  return [
    `Olá, ${nomeCliente}!`,
    '',
    'Nós, da Ela Arquitetura, estamos muito felizes em informar que o seu projeto foi concluído. Você pode acessar os arquivos pelo link abaixo:',
    '',
    linkDrive,
    '',
    'Ficamos à disposição para qualquer dúvida.',
    '',
    'A Ela Arquitetura agradece a preferência e deseja um ótimo dia!',
  ].join('\n');
}

export function linkWhatsApp(telefone: string, mensagem: string): string {
  return `https://wa.me/${somenteDigitos(telefone)}?text=${encodeURIComponent(mensagem)}`;
}

export function entregarPeloWhatsApp(
  cliente: { nome: string; telefone: string },
  projeto: { id: string; linkDrive: string },
): Promise<void> {
  const url = linkWhatsApp(cliente.telefone, mensagemEntrega(cliente.nome, projeto.linkDrive));
  const abrir = Linking.openURL(url);
  registrarEntrega(projeto.id, projeto.linkDrive).catch(() => undefined);
  return abrir;
}
