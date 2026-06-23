import api from './api';

export async function listarGrupos(tipo) {
  const { data } = await api.get('/grupos-fixos', { params: { tipo } });
  return data;
}

export async function buscarGrupo(id) {
  const { data } = await api.get(`/grupos-fixos/${id}`);
  return data;
}

export async function criarGrupo(payload) {
  const { data } = await api.post('/grupos-fixos', payload);
  return data;
}

export async function editarGrupo(id, payload) {
  const { data } = await api.put(`/grupos-fixos/${id}`, payload);
  return data;
}

export async function removerGrupo(id) {
  await api.delete(`/grupos-fixos/${id}`);
}

export async function adicionarMembro(grupoId, servoId) {
  const { data } = await api.post(`/grupos-fixos/${grupoId}/membros`, { servoId });
  return data;
}

export async function removerMembro(grupoId, servoId) {
  const { data } = await api.delete(`/grupos-fixos/${grupoId}/membros/${servoId}`);
  return data;
}
