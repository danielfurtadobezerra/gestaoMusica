import { useCallback, useEffect, useState } from 'react';
import { X, UserPlus, UserMinus, AlertTriangle } from 'lucide-react';
import { formatarDataExtensa, diaDaSemana } from '../utils/dates';
import { corPorTipoEvento, corAvatar, iniciais } from '../utils/colors';
import * as eventoService from '../services/eventoService';
import { extrairMensagemErro } from '../services/api';
import { useToast } from './Toast';

export default function ModalEscala({ aberto, evento, onFechar, onAtualizado, rankingPorServo = {} }) {
  const { mostrar } = useToast();
  const [escalados, setEscalados] = useState([]);
  const [disponiveis, setDisponiveis] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [processando, setProcessando] = useState(null);

  const carregar = useCallback(async () => {
    if (!evento) return;
    setCarregando(true);
    try {
      const [listaEscalas, listaDisponiveis] = await Promise.all([
        eventoService.listarEscalas(evento.id),
        eventoService.listarDisponiveis(evento.id),
      ]);
      setEscalados(listaEscalas);
      setDisponiveis(listaDisponiveis);
    } catch (e) {
      mostrar(extrairMensagemErro(e), 'erro');
    } finally {
      setCarregando(false);
    }
  }, [evento, mostrar]);

  useEffect(() => {
    if (aberto) carregar();
  }, [aberto, carregar]);

  if (!aberto || !evento) return null;

  const cor = corPorTipoEvento(evento.tipo);
  const mediaServicos =
    Object.values(rankingPorServo).length > 0
      ? Object.values(rankingPorServo).reduce((acc, v) => acc + v, 0) / Object.values(rankingPorServo).length
      : 0;

  async function adicionar(servo) {
    setProcessando(servo.id);
    try {
      await eventoService.adicionarEscala(evento.id, servo.id);
      mostrar(`${servo.nome} foi escalado(a) com sucesso`, 'sucesso');
      await carregar();
      onAtualizado?.();
    } catch (e) {
      mostrar(extrairMensagemErro(e), 'erro');
    } finally {
      setProcessando(null);
    }
  }

  async function remover(servo) {
    setProcessando(servo.id);
    try {
      await eventoService.removerEscala(evento.id, servo.id);
      mostrar(`${servo.nome} foi removido(a) da escala`, 'sucesso');
      await carregar();
      onAtualizado?.();
    } catch (e) {
      mostrar(extrairMensagemErro(e), 'erro');
    } finally {
      setProcessando(null);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white p-5 sm:rounded-2xl">
        <div className="mb-1 flex items-start justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">{evento.nome}</h2>
            <p className="text-sm text-gray-500">
              {formatarDataExtensa(evento.data)} · {diaDaSemana(evento.data)}
            </p>
          </div>
          <button onClick={onFechar} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        <span
          className="mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium"
          style={{ backgroundColor: cor.bg, color: cor.text }}
        >
          {evento.tipo}
        </span>

        {evento.observacoes && (
          <p className="mt-3 rounded-lg bg-gray-50 p-3 text-sm text-gray-600">{evento.observacoes}</p>
        )}

        <div className="mt-5">
          <h3 className="mb-2 text-sm font-semibold text-gray-700">Servos escalados</h3>
          {carregando ? (
            <p className="text-sm text-gray-400">Carregando...</p>
          ) : escalados.length === 0 ? (
            <p className="rounded-lg bg-gray-50 p-3 text-sm text-gray-500">Nenhum servo escalado ainda.</p>
          ) : (
            <ul className="space-y-2">
              {escalados.map(({ servo }) => (
                <li key={servo.id} className="flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-white"
                      style={{ backgroundColor: corAvatar(servo.nome) }}
                    >
                      {iniciais(servo.nome)}
                    </div>
                    <span className="text-sm font-medium text-gray-900">{servo.nome}</span>
                  </div>
                  <button
                    onClick={() => remover(servo)}
                    disabled={processando === servo.id}
                    className="rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                  >
                    <UserMinus size={16} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-5">
          <h3 className="mb-2 text-sm font-semibold text-gray-700">Adicionar servo</h3>
          {carregando ? (
            <p className="text-sm text-gray-400">Carregando...</p>
          ) : disponiveis.length === 0 ? (
            <p className="rounded-lg bg-gray-50 p-3 text-sm text-gray-500">Todos os servos já estão escalados neste evento.</p>
          ) : (
            <ul className="space-y-2">
              {disponiveis.map((servo) => {
                const totalServo = rankingPorServo[servo.id] || 0;
                const sobrecarregado = mediaServicos > 0 && totalServo >= mediaServicos * 1.5;
                const diaEvento = diaDaSemana(evento.data);
                const foraDaDisponibilidade =
                  servo.disponibilidade?.length > 0 && !servo.disponibilidade.includes(diaEvento);
                return (
                  <li key={servo.id} className="flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-white"
                        style={{ backgroundColor: corAvatar(servo.nome) }}
                      >
                        {iniciais(servo.nome)}
                      </div>
                      <div>
                        <span className="text-sm font-medium text-gray-900">{servo.nome}</span>
                        {sobrecarregado && (
                          <span className="ml-2 inline-flex items-center gap-1 text-xs font-medium text-amber-600">
                            <AlertTriangle size={12} /> Já escalado(a) com frequência
                          </span>
                        )}
                        {foraDaDisponibilidade && (
                          <span className="ml-2 inline-flex items-center gap-1 text-xs font-medium text-gray-400">
                            Fora da disponibilidade habitual ({diaEvento})
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => adicionar(servo)}
                      disabled={processando === servo.id}
                      className="rounded-md p-1.5 text-gray-400 hover:bg-brand-50 hover:text-brand-700 disabled:opacity-50"
                    >
                      <UserPlus size={16} />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
