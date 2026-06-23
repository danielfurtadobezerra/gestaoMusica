import { useMemo, useState } from 'react';
import { Plus, CalendarX, Eye, EyeOff } from 'lucide-react';
import { useEventos } from '../hooks/useEventos';
import { useRanking } from '../hooks/useRanking';
import { useToast } from '../components/Toast';
import EventoCard from '../components/EventoCard';
import ModalEvento from '../components/ModalEvento';
import ModalEscala from '../components/ModalEscala';
import * as eventoService from '../services/eventoService';
import { extrairMensagemErro } from '../services/api';
import { isEventoPassado, nomeMesAno } from '../utils/dates';

const TIPOS = ['Missa', 'Manhã Mariana', 'Retiro', 'Congresso', 'Evento Especial', 'São João', 'Natal'];

export default function Eventos() {
  const { eventos, carregando, recarregar } = useEventos();
  const { ranking } = useRanking('TUDO');
  const { mostrar } = useToast();

  const [filtroTipo, setFiltroTipo] = useState(null);
  const [mostrarPassados, setMostrarPassados] = useState(false);
  const [modalEventoAberto, setModalEventoAberto] = useState(false);
  const [eventoEditando, setEventoEditando] = useState(null);
  const [eventoEscalaSelecionado, setEventoEscalaSelecionado] = useState(null);

  const rankingPorServo = useMemo(() => {
    const mapa = {};
    ranking.forEach((r) => {
      mapa[r.servoId] = r.totalServicos;
    });
    return mapa;
  }, [ranking]);

  const eventosFiltrados = eventos
    .filter((e) => (filtroTipo ? e.tipo === filtroTipo : true))
    .filter((e) => (mostrarPassados ? true : !isEventoPassado(e.data)));

  const eventosPorMes = useMemo(() => {
    const grupos = {};
    eventosFiltrados.forEach((evento) => {
      const chave = evento.data.slice(0, 7);
      if (!grupos[chave]) grupos[chave] = [];
      grupos[chave].push(evento);
    });
    return Object.entries(grupos).sort(([a], [b]) => a.localeCompare(b));
  }, [eventosFiltrados]);

  function abrirNovo() {
    setEventoEditando(null);
    setModalEventoAberto(true);
  }

  async function salvarEvento(payload) {
    try {
      if (eventoEditando) {
        await eventoService.editarEvento(eventoEditando.id, payload);
        mostrar('Evento atualizado com sucesso', 'sucesso');
      } else {
        await eventoService.criarEvento(payload);
        mostrar('Evento criado com sucesso', 'sucesso');
      }
      setModalEventoAberto(false);
      await recarregar();
    } catch (e) {
      mostrar(extrairMensagemErro(e), 'erro');
    }
  }

  async function abrirEscala(evento) {
    const atualizado = await eventoService.buscarEvento(evento.id);
    setEventoEscalaSelecionado(atualizado);
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Eventos</h1>
          <p className="text-sm text-gray-500">Calendário do ministério de música</p>
        </div>
        <button
          onClick={abrirNovo}
          className="flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700"
        >
          <Plus size={16} />
          Evento
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFiltroTipo(null)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium ${
              filtroTipo === null ? 'bg-brand-600 text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            Todos
          </button>
          {TIPOS.map((tipo) => (
            <button
              key={tipo}
              onClick={() => setFiltroTipo(tipo)}
              className={`rounded-full px-3 py-1.5 text-sm font-medium ${
                filtroTipo === tipo ? 'bg-brand-600 text-white' : 'bg-gray-100 text-gray-600'
              }`}
            >
              {tipo}
            </button>
          ))}
        </div>

        <button
          onClick={() => setMostrarPassados((v) => !v)}
          className="flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-600"
        >
          {mostrarPassados ? <EyeOff size={16} /> : <Eye size={16} />}
          {mostrarPassados ? 'Ocultar passados' : 'Mostrar passados'}
        </button>
      </div>

      {carregando ? (
        <p className="text-sm text-gray-400">Carregando...</p>
      ) : eventosFiltrados.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-gray-300 p-10 text-center">
          <CalendarX size={28} className="text-gray-300" />
          <p className="text-sm text-gray-500">Nenhum evento encontrado para este filtro.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {eventosPorMes.map(([chave, lista]) => (
            <div key={chave}>
              <h2 className="mb-3 text-sm font-semibold text-gray-700">{nomeMesAno(`${chave}-01`)}</h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {lista.map((evento) => (
                  <EventoCard key={evento.id} evento={evento} onClick={abrirEscala} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <ModalEvento
        aberto={modalEventoAberto}
        eventoEditando={eventoEditando}
        onFechar={() => setModalEventoAberto(false)}
        onSalvar={salvarEvento}
      />

      <ModalEscala
        aberto={!!eventoEscalaSelecionado}
        evento={eventoEscalaSelecionado}
        rankingPorServo={rankingPorServo}
        onFechar={() => setEventoEscalaSelecionado(null)}
        onAtualizado={recarregar}
      />
    </div>
  );
}
