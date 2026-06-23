import api from './api';

export async function listarServos() {
  const { data } = await api.get('/servos');
  return data;
}

export async function buscarServo(id) {
  const { data } = await api.get(`/servos/${id}`);
  return data;
}

export async function historicoServo(id) {
  const { data } = await api.get(`/servos/${id}/historico`);
  return data;
}

export async function criarServo(payload) {
  const { data } = await api.post('/servos', payload);
  return data;
}

export async function editarServo(id, payload) {
  const { data } = await api.put(`/servos/${id}`, payload);
  return data;
}

export async function desativarServo(id) {
  await api.delete(`/servos/${id}`);
}
