import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import * as authService from '../services/authService';
import { setOnUnauthorized } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  const limparSessao = useCallback(() => {
    setUsuario(null);
  }, []);

  useEffect(() => {
    setOnUnauthorized(limparSessao);
  }, [limparSessao]);

  useEffect(() => {
    authService
      .refresh()
      .then(() => {
        // accessToken renovado, mas ainda não temos os dados do usuário em memória.
        // Como não há endpoint /me, mantemos a sessão pendente até um novo login
        // se a página for recarregada.
      })
      .catch(() => {})
      .finally(() => setCarregando(false));
  }, []);

  const entrar = useCallback(async (email, senha) => {
    const dadosUsuario = await authService.login(email, senha);
    setUsuario(dadosUsuario);
    return dadosUsuario;
  }, []);

  const sair = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      limparSessao();
    }
  }, [limparSessao]);

  const value = {
    usuario,
    carregando,
    autenticado: !!usuario,
    isAdmin: usuario?.role === 'ADMIN',
    entrar,
    sair,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
}
