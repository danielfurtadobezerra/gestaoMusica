import api from './api';

export async function listarEventos(params = {}) {
  const { data } = await api.get('/eventos', { params });
  return data;
}

export async function proximosEventos() {
  const { data } = await api.get('/eventos/proximos');
  return data;
}

export async function buscarEvento(id) {
  const { data } = await api.get(`/eventos/${id}`);
  return data;
}

export async function criarEvento(payload) {
  const { data } = await api.post('/eventos', payload);
  return data;
}

export async function editarEvento(id, payload) {
  const { data } = await api.put(`/eventos/${id}`, payload);
  return data;
}

export async function removerEvento(id) {
  await api.delete(`/eventos/${id}`);
}

export async function listarEscalas(eventoId) {
  const { data } = await api.get(`/eventos/${eventoId}/escalas`);
  return data;
}

export async function listarDisponiveis(eventoId) {
  const { data } = await api.get(`/eventos/${eventoId}/escalas/disponiveis`);
  return data;
}

export async function adicionarEscala(eventoId, servoId) {
  const { data } = await api.post(`/eventos/${eventoId}/escalas`, { servoId });
  return data;
}

export async function removerEscala(eventoId, servoId) {
  await api.delete(`/eventos/${eventoId}/escalas/${servoId}`);
}
