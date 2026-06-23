const MESES = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

const DIAS_SEMANA = [
  'Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado',
];

function parseLocalDate(dataStr) {
  const [ano, mes, dia] = dataStr.split('-').map(Number);
  return new Date(ano, mes - 1, dia);
}

export function formatarData(dataStr) {
  const data = parseLocalDate(dataStr);
  return `${String(data.getDate()).padStart(2, '0')}/${String(data.getMonth() + 1).padStart(2, '0')}/${data.getFullYear()}`;
}

export function formatarDataExtensa(dataStr) {
  const data = parseLocalDate(dataStr);
  return `${data.getDate()} de ${MESES[data.getMonth()]} de ${data.getFullYear()}`;
}

export function nomeMesAno(dataStr) {
  const data = parseLocalDate(dataStr);
  const mes = MESES[data.getMonth()];
  return `${mes.charAt(0).toUpperCase()}${mes.slice(1)} de ${data.getFullYear()}`;
}

export function diaDaSemana(dataStr) {
  const data = parseLocalDate(dataStr);
  return DIAS_SEMANA[data.getDay()];
}

export function diasAteEvento(dataStr) {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const data = parseLocalDate(dataStr);
  return Math.round((data - hoje) / (1000 * 60 * 60 * 24));
}

export function isEventoPassado(dataStr) {
  return diasAteEvento(dataStr) < 0;
}

export function isEventoEmBreve(dataStr) {
  const dias = diasAteEvento(dataStr);
  return dias >= 0 && dias <= 7;
}
