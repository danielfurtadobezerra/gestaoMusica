import { Pencil, Trash2, UserMinus } from 'lucide-react';
import { corAvatar, iniciais } from '../utils/colors';

export default function GrupoFixoCard({ grupo, servosDisponiveis, isAdmin, onEditar, onRemoverGrupo, onAdicionarMembro, onRemoverMembro }) {
  const idsmembros = grupo.membros.map((m) => m.id);
  const opcoes = servosDisponiveis.filter((s) => !idsmembros.includes(s.id));

  function handleSelecionar(e) {
    const servoId = e.target.value;
    if (servoId) {
      onAdicionarMembro(grupo.id, servoId);
    }
    e.target.value = '';
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-gray-900">{grupo.nome}</p>
          <p className="text-xs text-gray-500">
            {grupo.diaSemana}
            {grupo.horario ? ` · ${grupo.horario}` : ''}
          </p>
        </div>
        {isAdmin && (
          <div className="flex gap-1">
            <button onClick={() => onEditar(grupo)} className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
              <Pencil size={16} />
            </button>
            <button onClick={() => onRemoverGrupo(grupo)} className="rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600">
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>

      <div className="mt-3 space-y-2">
        {grupo.membros.length === 0 ? (
          <p className="rounded-lg bg-gray-50 p-2.5 text-sm text-gray-500">Nenhum servo neste grupo ainda.</p>
        ) : (
          grupo.membros.map((membro) => (
            <div key={membro.id} className="flex items-center justify-between rounded-lg border border-gray-200 px-2.5 py-1.5">
              <div className="flex items-center gap-2">
                <div
                  className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold text-white"
                  style={{ backgroundColor: corAvatar(membro.nome) }}
                >
                  {iniciais(membro.nome)}
                </div>
                <span className="text-sm font-medium text-gray-900">{membro.nome}</span>
              </div>
              <button
                onClick={() => onRemoverMembro(grupo.id, membro.id)}
                className="rounded-md p-1 text-gray-400 hover:bg-red-50 hover:text-red-600"
              >
                <UserMinus size={14} />
              </button>
            </div>
          ))
        )}
      </div>

      <select
        onChange={handleSelecionar}
        defaultValue=""
        className="mt-3 w-full rounded-lg border border-gray-300 px-2.5 py-2 text-sm text-gray-600 focus:border-brand-600 focus:outline-none"
      >
        <option value="" disabled>
          + Adicionar servo
        </option>
        {opcoes.map((servo) => (
          <option key={servo.id} value={servo.id}>
            {servo.nome}
          </option>
        ))}
      </select>
    </div>
  );
}
