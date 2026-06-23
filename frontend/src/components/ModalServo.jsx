import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const FUNCOES = ['Voz', 'Violão', 'Teclado', 'Percussão', 'Coordenação'];
const DIAS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];

export default function ModalServo({ aberto, servoEditando, onFechar, onSalvar }) {
  const [nome, setNome] = useState('');
  const [roles, setRoles] = useState([]);
  const [disponibilidade, setDisponibilidade] = useState([]);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    if (aberto) {
      setNome(servoEditando?.nome || '');
      setRoles(servoEditando?.roles || []);
      setDisponibilidade(servoEditando?.disponibilidade || []);
    }
  }, [aberto, servoEditando]);

  if (!aberto) return null;

  function alternar(lista, setLista, valor) {
    setLista(lista.includes(valor) ? lista.filter((v) => v !== valor) : [...lista, valor]);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!nome.trim() || roles.length === 0) return;
    setSalvando(true);
    try {
      await onSalvar({ nome: nome.trim(), roles, disponibilidade });
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center">
      <div className="w-full max-w-md rounded-t-2xl bg-white p-5 sm:rounded-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">{servoEditando ? 'Editar servo' : 'Novo servo'}</h2>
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
              placeholder="Nome do servo"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Funções</label>
            <div className="flex flex-wrap gap-2">
              {FUNCOES.map((funcao) => (
                <button
                  type="button"
                  key={funcao}
                  onClick={() => alternar(roles, setRoles, funcao)}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                    roles.includes(funcao) ? 'bg-brand-600 text-white' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {funcao}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Disponibilidade</label>
            <div className="flex flex-wrap gap-2">
              {DIAS.map((dia) => (
                <button
                  type="button"
                  key={dia}
                  onClick={() => alternar(disponibilidade, setDisponibilidade, dia)}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                    disponibilidade.includes(dia) ? 'bg-brand-600 text-white' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {dia}
                </button>
              ))}
            </div>
          </div>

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
