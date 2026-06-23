import api, { setAccessToken } from './api';

export async function login(email, senha) {
  const { data } = await api.post('/auth/login', { email, senha });
  setAccessToken(data.accessToken);
  return data.usuario;
}

export async function refresh() {
  const { data } = await api.post('/auth/refresh');
  setAccessToken(data.accessToken);
  return data.accessToken;
}

export async function logout() {
  setAccessToken(null);
  await api.post('/auth/logout');
}
