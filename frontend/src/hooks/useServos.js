import { useCallback, useEffect, useState } from 'react';
import * as servoService from '../services/servoService';
import { extrairMensagemErro } from '../services/api';

export function useServos() {
  const [servos, setServos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const recarregar = useCallback(async () => {
    setCarregando(true);
    try {
      const dados = await servoService.listarServos();
      setServos(dados);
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

  return { servos, carregando, erro, recarregar };
}
