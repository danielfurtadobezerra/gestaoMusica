import { useCallback, useEffect, useState } from 'react';
import * as eventoService from '../services/eventoService';
import { extrairMensagemErro } from '../services/api';

export function useEventos() {
  const [eventos, setEventos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const recarregar = useCallback(async () => {
    setCarregando(true);
    try {
      const dados = await eventoService.listarEventos();
      setEventos(dados);
      setErro(null);
    } catch (e) {
      setErro(extrairMensagemErro(e));
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    recarregar();
  }, [recarregar]);

  return { eventos, carregando, erro, recarregar };
}
