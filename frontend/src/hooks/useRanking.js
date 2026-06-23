import { useCallback, useEffect, useState } from 'react';
import * as rankingService from '../services/rankingService';
import { extrairMensagemErro } from '../services/api';

export function useRanking(periodoInicial = 'TUDO') {
  const [periodo, setPeriodo] = useState(periodoInicial);
  const [ranking, setRanking] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const recarregar = useCallback(async () => {
    setCarregando(true);
    try {
      const dados = await rankingService.buscarRanking(periodo);
      setRanking(dados);
      setErro(null);
    } catch (e) {
      setErro(extrairMensagemErro(e));
    } finally {
      setCarregando(false);
    }
  }, [periodo]);

  useEffect(() => {
    recarregar();
  }, [recarregar]);

  return { ranking, periodo, setPeriodo, carregando, erro, recarregar };
}
