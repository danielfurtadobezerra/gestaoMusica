import api from './api';

export async function buscarRanking(periodo = 'TUDO') {
  const { data } = await api.get('/ranking', { params: { periodo } });
  return data;
}
