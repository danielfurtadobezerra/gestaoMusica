import { Pencil, Trash2 } from 'lucide-react';
import { corPorFuncao, corAvatar, iniciais } from '../utils/colors';

function nivelParticipacao(total, media) {
  if (media <= 0) return 'baixo';
  if (total >= media * 1.5) return 'alto';
  if (total <= media * 0.5) return 'baixo';
  return 'medio';
}

const CORES_BARRA = {
  alto: 'bg-red-500',
  medio: 'bg-amber-500',
  baixo: 'bg-emerald-500',
};

export default function ServoCard({ servo, totalServicos = 0, mediaServicos = 0, isAdmin, onEditar, onRemover }) {
  const nivel = nivelParticipacao(totalServicos, mediaServicos);
  const porcentagem = mediaServicos > 0 ? Math.min(100, Math.round((totalServicos / (mediaServicos * 2)) * 100)) : 0;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white"
            style={{ backgroundColor: corAvatar(servo.nome) }}
          >
            {iniciais(servo.nome)}
          </div>
          <div>
            <p className="font-semibold text-gray-900">{servo.nome}</p>
            <p className="text-xs text-gray-500">{servo.disponibilidade?.join(' · ') || 'Sem disponibilidade definida'}</p>
          </div>
        </div>

        {isAdmin && (
          <div className="flex gap-1">
            <button onClick={() => onEditar?.(servo)} className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
              <Pencil size={16} />
            </button>
            <button onClick={() => onRemover?.(servo)} className="rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600">
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {servo.roles?.map((funcao) => {
          const cor = corPorFuncao(funcao);
          return (
            <span
              key={funcao}
              className="rounded-full px-2.5 py-0.5 text-xs font-medium"
              style={{ backgroundColor: cor.bg, color: cor.text }}
            >
              {funcao}
            </span>
          );
        })}
      </div>

      <div className="mt-4">
        <div className="mb-1 flex justify-between text-xs text-gray-500">
          <span>Participação</span>
          <span>{totalServicos} serviço{totalServicos === 1 ? '' : 's'}</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-gray-100">
          <div className={`h-1.5 rounded-full ${CORES_BARRA[nivel]}`} style={{ width: `${Math.max(porcentagem, 4)}%` }} />
        </div>
      </div>
    </div>
  );
}
