import { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { useServos } from '../hooks/useServos';
import { useRanking } from '../hooks/useRanking';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../components/Toast';
import ServoCard from '../components/ServoCard';
import ModalServo from '../components/ModalServo';
import * as servoService from '../services/servoService';
import { extrairMensagemErro } from '../services/api';

const FUNCOES = ['Voz', 'Violão', 'Teclado', 'Percussão', 'Coordenação'];

export default function Servos() {
  const { servos, carregando, recarregar } = useServos();
  const { ranking } = useRanking('TUDO');
  const { isAdmin } = useAuth();
  const { mostrar } = useToast();

  const [filtroFuncao, setFiltroFuncao] = useState(null);
  const [modalAberto, setModalAberto] = useState(false);
  const [servoEditando, setServoEditando] = useState(null);
  const [confirmandoRemocao, setConfirmandoRemocao] = useState(null);

  const totalPorServo = useMemo(() => {
    const mapa = {};
    ranking.forEach((r) => {
      mapa[r.servoId] = r.totalServicos;
    });
    return mapa;
  }, [ranking]);

  const mediaServicos = useMemo(() => {
    if (ranking.length === 0) return 0;
    return ranking.reduce((acc, r) => acc + r.totalServicos, 0) / ranking.length;
  }, [ranking]);

  const servosFiltrados = filtroFuncao ? servos.filter((s) => s.roles.includes(filtroFuncao)) : servos;

  function abrirNovo() {
    setServoEditando(null);
    setModalAberto(true);
  }

  function abrirEdicao(servo) {
    setServoEditando(servo);
    setModalAberto(true);
  }

  async function salvar(payload) {
    try {
      if (servoEditando) {
        await servoService.editarServo(servoEditando.id, payload);
        mostrar('Servo atualizado com sucesso', 'sucesso');
      } else {
        await servoService.criarServo(payload);
        mostrar('Servo criado com sucesso', 'sucesso');
      }
      setModalAberto(false);
      await recarregar();
    } catch (e) {
      mostrar(extrairMensagemErro(e), 'erro');
    }
  }

  async function confirmarRemocao() {
    try {
      await servoService.desativarServo(confirmandoRemocao.id);
      mostrar('Servo removido com sucesso', 'sucesso');
      setConfirmandoRemocao(null);
      await recarregar();
    } catch (e) {
      mostrar(extrairMensagemErro(e), 'erro');
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Servos</h1>
          <p className="text-sm text-gray-500">Equipe do ministério de música</p>
        </div>
        {isAdmin && (
          <button
            onClick={abrirNovo}
            className="flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          >
            <Plus size={16} />
            Servo
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFiltroFuncao(null)}
          className={`rounded-full px-3 py-1.5 text-sm font-medium ${
            filtroFuncao === null ? 'bg-brand-600 text-white' : 'bg-gray-100 text-gray-600'
          }`}
        >
          Todas
        </button>
        {FUNCOES.map((funcao) => (
          <button
            key={funcao}
            onClick={() => setFiltroFuncao(funcao)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium ${
              filtroFuncao === funcao ? 'bg-brand-600 text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            {funcao}
          </button>
        ))}
      </div>

      {carregando ? (
        <p className="text-sm text-gray-400">Carregando...</p>
      ) : servosFiltrados.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-gray-300 p-10 text-center">
          <Search size={28} className="text-gray-300" />
          <p className="text-sm text-gray-500">
            {servos.length === 0
              ? 'Nenhum servo cadastrado ainda.'
              : 'Nenhum servo encontrado para esse filtro.'}
          </p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {servosFiltrados.map((servo) => (
            <ServoCard
              key={servo.id}
              servo={servo}
              totalServicos={totalPorServo[servo.id] || 0}
              mediaServicos={mediaServicos}
              isAdmin={isAdmin}
              onEditar={abrirEdicao}
              onRemover={setConfirmandoRemocao}
            />
          ))}
        </div>
      )}

      <ModalServo
        aberto={modalAberto}
        servoEditando={servoEditando}
        onFechar={() => setModalAberto(false)}
        onSalvar={salvar}
      />

      {confirmandoRemocao && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-5">
            <h3 className="mb-2 text-base font-semibold text-gray-900">Remover servo</h3>
            <p className="mb-4 text-sm text-gray-600">
              Tem certeza que deseja remover <strong>{confirmandoRemocao.nome}</strong>? O histórico de escalas será mantido.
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
