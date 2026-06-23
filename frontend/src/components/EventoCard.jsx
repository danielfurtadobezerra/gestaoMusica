import { formatarData, isEventoEmBreve, isEventoPassado } from '../utils/dates';
import { corPorTipoEvento, corAvatar, iniciais } from '../utils/colors';

export default function EventoCard({ evento, onClick }) {
  const passado = isEventoPassado(evento.data);
  const emBreve = isEventoEmBreve(evento.data);
  const cor = corPorTipoEvento(evento.tipo);
  const semEscala = !evento.servosEscalados || evento.servosEscalados.length === 0;

  return (
    <button
      onClick={() => onClick?.(evento)}
      className={`w-full rounded-xl border bg-white p-4 text-left shadow-sm transition-opacity ${
        passado ? 'opacity-50' : ''
      } ${semEscala && emBreve ? 'border-red-300' : 'border-gray-200'}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-gray-900">{evento.nome}</p>
          <p className="text-xs text-gray-500">{formatarData(evento.data)}</p>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <span
            className="rounded-full px-2.5 py-0.5 text-xs font-medium"
            style={{ backgroundColor: cor.bg, color: cor.text }}
          >
            {evento.tipo}
          </span>
          {emBreve && !passado && (
            <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-medium text-orange-700">
              Em breve
            </span>
          )}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        {evento.servosEscalados?.length > 0 ? (
          <div className="flex -space-x-2">
            {evento.servosEscalados.slice(0, 5).map((servo) => (
              <div
                key={servo.id}
                title={servo.nome}
                className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-xs font-semibold text-white"
                style={{ backgroundColor: corAvatar(servo.nome) }}
              >
                {iniciais(servo.nome)}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs font-medium text-red-600">Nenhum servo escalado</p>
        )}
      </div>
    </button>
  );
}
