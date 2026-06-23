import { useMemo, useState } from 'react';
import { Plus, Church } from 'lucide-react';
import { useGruposFixos } from '../hooks/useGruposFixos';
import { useServos } from '../hooks/useServos';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../components/Toast';
import GrupoFixoCard from '../components/GrupoFixoCard';
import ModalGrupoFixo from '../components/ModalGrupoFixo';
import * as grupoFixoService from '../services/grupoFixoService';
import { extrairMensagemErro } from '../services/api';

const ORDEM_HORARIOS = ['08:00', '11:00', '18:30'];

export default function MissasDominicais() {
  const { grupos, carregando, recarregar } = useGruposFixos('MISSA');
  const { servos } = useServos();
  const { isAdmin } = useAuth();
  const { mostrar } = useToast();

  const [modalAberto, setModalAberto] = useState(false);
  const [grupoEditando, setGrupoEditando] = useState(null);
  const [confirmandoRemocao, setConfirmandoRemocao] = useState(null);

  const gruposPorHorario = useMemo(() => {
    const mapa = {};
    grupos.forEach((g) => {
      if (!mapa[g.horario]) mapa[g.horario] = [];
      mapa[g.horario].push(g);
    });
    const ordenados = ORDEM_HORARIOS.filter((h) => mapa[h]).map((h) => [h, mapa[h]]);
    const outros = Object.keys(mapa).filter((h) => !ORDEM_HORARIOS.includes(h));
    outros.forEach((h) => ordenados.push([h, mapa[h]]));
    return ordenados;
  }, [grupos]);

  function abrirNovo() {
    setGrupoEditando(null);
    setModalAberto(true);
  }

  function abrirEdicao(grupo) {
    setGrupoEditando(grupo);
    setModalAberto(true);
  }

  async function salvar(payload) {
    try {
      if (grupoEditando) {
        await grupoFixoService.editarGrupo(grupoEditando.id, payload);
        mostrar('Formação atualizada com sucesso', 'sucesso');
      } else {
        await grupoFixoService.criarGrupo(payload);
        mostrar('Formação criada com sucesso', 'sucesso');
      }
      setModalAberto(false);
      await recarregar();
    } catch (e) {
      mostrar(extrairMensagemErro(e), 'erro');
    }
  }

  async function confirmarRemocao() {
    try {
      await grupoFixoService.removerGrupo(confirmandoRemocao.id);
      mostrar('Formação removida com sucesso', 'sucesso');
      setConfirmandoRemocao(null);
      await recarregar();
    } catch (e) {
      mostrar(extrairMensagemErro(e), 'erro');
    }
  }

  async function adicionarMembro(grupoId, servoId) {
    try {
      await grupoFixoService.adicionarMembro(grupoId, servoId);
      mostrar('Servo adicionado à formação', 'sucesso');
      await recarregar();
    } catch (e) {
      mostrar(extrairMensagemErro(e), 'erro');
    }
  }

  async function removerMembro(grupoId, servoId) {
    try {
      await grupoFixoService.removerMembro(grupoId, servoId);
      mostrar('Servo removido da formação', 'sucesso');
      await recarregar();
    } catch (e) {
      mostrar(extrairMensagemErro(e), 'erro');
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Missas Dominicais</h1>
          <p className="text-sm text-gray-500">Formações fixas de cada horário, todo domingo</p>
        </div>
        {isAdmin && (
          <button
            onClick={abrirNovo}
            className="flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          >
            <Plus size={16} />
            Formação
          </button>
        )}
      </div>

      {carregando ? (
        <p className="text-sm text-gray-400">Carregando...</p>
      ) : gruposPorHorario.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-gray-300 p-10 text-center">
          <Church size={28} className="text-gray-300" />
          <p className="text-sm text-gray-500">Nenhuma formação cadastrada ainda.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {gruposPorHorario.map(([horario, lista]) => (
            <div key={horario}>
              <h2 className="mb-3 text-sm font-semibold text-gray-700">Missa das {horario}</h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {lista.map((grupo) => (
                  <GrupoFixoCard
                    key={grupo.id}
                    grupo={grupo}
                    servosDisponiveis={servos}
                    isAdmin={isAdmin}
                    onEditar={abrirEdicao}
                    onRemoverGrupo={setConfirmandoRemocao}
                    onAdicionarMembro={adicionarMembro}
                    onRemoverMembro={removerMembro}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <ModalGrupoFixo
        aberto={modalAberto}
        tipo="MISSA"
        grupoEditando={grupoEditando}
        onFechar={() => setModalAberto(false)}
        onSalvar={salvar}
      />

      {confirmandoRemocao && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-5">
            <h3 className="mb-2 text-base font-semibold text-gray-900">Remover formação</h3>
            <p className="mb-4 text-sm text-gray-600">
              Tem certeza que deseja remover <strong>{confirmandoRemocao.nome}</strong>?
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setConfirmandoRemocao(null)}
                className="flex-1 rounded-lg border border-gray-300 py-2 text-sm font-medium text-gray-700"
              >
                Cancelar
              </button>
              <button
                onClick={confirmarRemocao}
                className="flex-1 rounded-lg bg-red-600 py-2 text-sm font-semibold text-white hover:bg-red-700"
              >
                Remover
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
