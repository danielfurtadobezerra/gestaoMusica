import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, CalendarDays, AlertTriangle, UserX } from 'lucide-react';
import { useServos } from '../hooks/useServos';
import { useRanking } from '../hooks/useRanking';
import * as eventoService from '../services/eventoService';
import EventoCard from '../components/EventoCard';
import { formatarData, isEventoEmBreve } from '../utils/dates';
import { corAvatar, iniciais } from '../utils/colors';

function CardResumo({ Icon, label, valor, destaque }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className={`mb-2 flex h-9 w-9 items-center justify-center rounded-lg ${destaque ? 'bg-red-50 text-red-600' : 'bg-brand-50 text-brand-700'}`}>
        <Icon size={18} />
      </div>
      <p className="text-2xl font-semibold text-gray-900">{valor}</p>
      <p className="text-xs text-gray-500">{label}</p>
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { servos, carregando: carregandoServos } = useServos();
  const { ranking, carregando: carregandoRanking } = useRanking('TUDO');
  const [eventos, setEventos] = useState([]);
  const [carregandoEventos, setCarregandoEventos] = useState(true);

  useEffect(() => {
    eventoService
      .proximosEventos()
      .then(setEventos)
      .finally(() => setCarregandoEventos(false));
  }, []);

  const carregando = carregandoServos || carregandoRanking || carregandoEventos;

  const proximoEvento = eventos[0];
  const eventosSemEscala = eventos.filter((e) => !e.servosEscalados || e.servosEscalados.length === 0);
  const eventosUrgentes = eventosSemEscala.filter((e) => isEventoEmBreve(e.data));
  const servosSemServico = ranking.filter((r) => r.totalServicos === 0);

  const top3 = ranking.slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Painel</h1>
        <p className="text-sm text-gray-500">Visão geral do ministério de música</p>
      </div>

      {!carregando && eventosUrgentes.length > 0 && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
          <div className="mb-2 flex items-center gap-2 text-red-700">
            <AlertTriangle size={18} />
            <p className="text-sm font-semibold">Eventos próximos sem escala</p>
          </div>
          <ul className="space-y-1 text-sm text-red-700">
            {eventosUrgentes.map((e) => (
              <li key={e.id}>
                {e.nome} — {formatarData(e.data)}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <CardResumo Icon={Users} label="Servos ativos" valor={carregando ? '—' : servos.length} />
        <CardResumo
          Icon={CalendarDays}
          label="Próximo evento"
          valor={carregando ? '—' : proximoEvento ? formatarData(proximoEvento.data) : 'Nenhum'}
        />
        <CardResumo
          Icon={AlertTriangle}
          label="Eventos sem escala"
          valor={carregando ? '—' : eventosSemEscala.length}
          destaque={eventosSemEscala.length > 0}
        />
        <CardResumo
          Icon={UserX}
          label="Servos sem serviço"
          valor={carregando ? '—' : servosSemServico.length}
          destaque={servosSemServico.length > 0}
        />
      </div>

      <div>
        <h2 className="mb-3 text-sm font-semibold text-gray-700">Próximos eventos</h2>
        {carregando ? (
          <p className="text-sm text-gray-400">Carregando...</p>
        ) : eventos.length === 0 ? (
          <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">Nenhum evento nos próximos 30 dias.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {eventos.slice(0, 5).map((evento) => (
              <EventoCard key={evento.id} evento={evento} onClick={() => navigate('/eventos')} />
            ))}
          </div>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-sm font-semibold text-gray-700">Top 3 mais escalados</h2>
          {carregando ? (
            <p className="text-sm text-gray-400">Carregando...</p>
          ) : top3.length === 0 ? (
            <p className="text-sm text-gray-500">Sem dados.</p>
          ) : (
            <ul className="space-y-2">
              {top3.map((item) => (
                <li key={item.servoId} className="flex items-center gap-2.5">
                  <div
                    className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-white"
                    style={{ backgroundColor: corAvatar(item.nome) }}
                  >
                    {iniciais(item.nome)}
                  </div>
                  <span className="flex-1 text-sm font-medium text-gray-900">{item.nome}</span>
                  <span className="text-sm text-gray-500">{item.totalServicos}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-sm font-semibold text-gray-700">Ainda não serviram</h2>
          {carregando ? (
            <p className="text-sm text-gray-400">Carregando...</p>
          ) : servosSemServico.length === 0 ? (
            <p className="text-sm text-gray-500">Todos os servos já participaram de alguma escala.</p>
          ) : (
            <ul className="space-y-2">
              {servosSemServico.map((item) => (
                <li key={item.servoId} className="flex items-center gap-2.5">
                  <div
                    className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-white"
                    style={{ backgroundColor: corAvatar(item.nome) }}
                  >
                    {iniciais(item.nome)}
                  </div>
                  <span className="text-sm font-medium text-gray-900">{item.nome}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
