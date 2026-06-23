import { useCallback, useEffect, useState } from 'react';
import * as grupoFixoService from '../services/grupoFixoService';
import { extrairMensagemErro } from '../services/api';

export function useGruposFixos(tipo) {
  const [grupos, setGrupos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const recarregar = useCallback(async () => {
    setCarregando(true);
    try {
      const dados = await grupoFixoService.listarGrupos(tipo);
      setGrupos(dados);
      setErro(null);
    } catch (e) {
      setErro(extrairMensagemErro(e));
    } finally {
      setCarregando(false);
    }
  }, [tipo]);

  useEffect(() => {
    recarregar();
  }, [recarregar]);

  return { grupos, carregando, erro, recarregar };
}
