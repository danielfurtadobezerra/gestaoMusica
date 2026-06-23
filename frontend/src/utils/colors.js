export const CORES_FUNCAO = {
  Voz: { bg: '#EEEDFE', text: '#534AB7' },
  Violão: { bg: '#E1F5EE', text: '#0F6E56' },
  Teclado: { bg: '#FAEEDA', text: '#854F0B' },
  Percussão: { bg: '#FAECE7', text: '#993C1D' },
  Coordenação: { bg: '#E6F1FB', text: '#185FA5' },
};

export const CORES_TIPO_EVENTO = {
  Missa: { bg: '#EEEDFE', text: '#534AB7' },
  'Manhã Mariana': { bg: '#FCE7F3', text: '#BE185D' },
  Retiro: { bg: '#FAECE7', text: '#993C1D' },
  Congresso: { bg: '#E6F1FB', text: '#185FA5' },
  'Evento Especial': { bg: '#FAEEDA', text: '#854F0B' },
  'São João': { bg: '#FAEEDA', text: '#854F0B' },
  Natal: { bg: '#E1F5EE', text: '#0F6E56' },
};

const PALETA_AVATAR = [
  '#0F6E56', '#534AB7', '#185FA5', '#993C1D', '#854F0B', '#BE185D', '#0E7490',
];

export function corPorFuncao(funcao) {
  return CORES_FUNCAO[funcao] || { bg: '#F1F1F1', text: '#444444' };
}

export function corPorTipoEvento(tipo) {
  return CORES_TIPO_EVENTO[tipo] || { bg: '#F1F1F1', text: '#444444' };
}

export function iniciais(nome) {
  return nome
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte.charAt(0).toUpperCase())
    .join('');
}

export function corAvatar(nome) {
  let hash = 0;
  for (let i = 0; i < nome.length; i += 1) {
    hash = (hash * 31 + nome.charCodeAt(i)) % PALETA_AVATAR.length;
  }
  return PALETA_AVATAR[Math.abs(hash) % PALETA_AVATAR.length];
}
