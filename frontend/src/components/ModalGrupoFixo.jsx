import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const DIAS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
const HORARIOS = ['08:00', '11:00', '18:30'];

export default function ModalGrupoFixo({ aberto, tipo, grupoEditando, onFechar, onSalvar }) {
  const [nome, setNome] = useState('');
  const [diaSemana, setDiaSemana] = useState(tipo === 'MISSA' ? 'Domingo' : DIAS[0]);
  const [horario, setHorario] = useState(HORARIOS[0]);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    if (aberto) {
      setNome(grupoEditando?.nome || '');
      setDiaSemana(grupoEditando?.diaSemana || (tipo === 'MISSA' ? 'Domingo' : DIAS[0]));
      setHorario(grupoEditando?.horario || HORARIOS[0]);
    }
  }, [aberto, grupoEditando, tipo]);

  if (!aberto) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!nome.trim()) return;
    setSalvando(true);
    try {
      await onSalvar({
        nome: nome.trim(),
        tipo,
        diaSemana: tipo === 'MISSA' ? 'Domingo' : diaSemana,
        horario: tipo === 'MISSA' ? horario : null,
      });
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center">
      <div className="w-full max-w-md rounded-t-2xl bg-white p-5 sm:rounded-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            {grupoEditando ? 'Editar' : 'Novo'} {tipo === 'MISSA' ? 'formação' : 'grupo de oração'}
          </h2>
          <button onClick={onFechar} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Nome</label>
            <input
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
              placeholder={tipo === 'MISSA' ? 'Ex: Formação 1' : 'Ex: Grupo de Oração de Terça'}
              required
            />
          </div>

          {tipo === 'MISSA' ? (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Horário da missa</label>
              <select
                value={horario}
                onChange={(e) => setHorario(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
              >
                {HORARIOS.map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Dia da semana</label>
              <select
                value={diaSemana}
                onChange={(e) => setDiaSemana(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
              >
                {DIAS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          )}

          <button
            type="submit"
            disabled={salvando}
            className="w-full rounded-lg bg-brand-600 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
          >
            {salvando ? 'Salvando...' : 'Salvar'}
          </button>
        </form>
      </div>
    </div>
  );
}
