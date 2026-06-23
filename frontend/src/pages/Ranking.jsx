import { useMemo } from 'react';
import { AlertTriangle, UserX } from 'lucide-react';
import { useRanking } from '../hooks/useRanking';
import RankingChart from '../components/RankingChart';
import { formatarData } from '../utils/dates';
import { corPorFuncao } from '../utils/colors';

const PERIODOS = [
  { valor: 'MES_ATUAL', label: 'Mês atual' },
  { valor: 'TRIMESTRE', label: 'Próximos 3 meses' },
  { valor: 'SEMESTRE', label: 'Semestre' },
  { valor: 'TUDO', label: 'Tudo' },
];

export default function Ranking() {
  const { ranking, periodo, setPeriodo, carregando } = useRanking('TUDO');

  const { media, desvio } = useMemo(() => {
    if (ranking.length === 0) return { media: 0, desvio: 0 };
    const valores = ranking.map((r) => r.totalServicos);
    const med = valores.reduce((a, b) => a + b, 0) / valores.length;
    const variancia = valores.reduce((a, v) => a + (v - med) ** 2, 0) / valores.length;
    return { media: med, desvio: Math.sqrt(variancia) };
  }, [ranking]);

  const semServico = ranking.filter((r) => r.totalServicos === 0);
  const sobrecarregados = ranking.filter((r) => r.totalServicos > media + 2 * desvio && r.totalServicos > 0);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Ranking</h1>
        <p className="text-sm text-gray-500">Distribuição de serviços entre os servos</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {PERIODOS.map((p) => (
          <button
            key={p.valor}
            onClick={() => setPeriodo(p.valor)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium ${
              periodo === p.valor ? 'bg-brand-600 text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        {carregando ? <p className="text-sm text-gray-400">Carregando...</p> : <RankingChart ranking={ranking} />}
      </div>

      {!carregando && semServico.length > 0 && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
          <div className="mb-2 flex items-center gap-2 text-red-700">
            <UserX size={18} />
            <p className="text-sm font-semibold">Atenção — sem serviço neste período</p>
          </div>
          <ul className="space-y-1 text-sm text-red-700">
            {semServico.map((s) => (
              <li key={s.servoId}>{s.nome}</li>
            ))}
          </ul>
        </div>
      )}

      {!carregando && sobrecarregados.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <div className="mb-2 flex items-center gap-2 text-amber-700">
            <AlertTriangle size={18} />
            <p className="text-sm font-semibold">Sobrecarregados</p>
          </div>
          <ul className="space-y-1 text-sm text-amber-700">
            {sobrecarregados.map((s) => (
              <li key={s.servoId}>
                {s.nome} — {s.totalServicos} serviços
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-left text-xs font-semibold uppercase text-gray-500">
              <th className="px-4 py-3">Servo</th>
              <th className="px-4 py-3">Funções</th>
              <th className="px-4 py-3">Nº serviços</th>
              <th className="px-4 py-3">Último serviço</th>
              <th className="px-4 py-3">Próximo serviço</th>
            </tr>
          </thead>
          <tbody>
            {ranking.map((item) => (
              <tr key={item.servoId} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-3 font-medium text-gray-900">{item.nome}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {item.roles.map((funcao) => {
                      const cor = corPorFuncao(funcao);
                      return (
                        <span
                          key={funcao}
                          className="rounded-full px-2 py-0.5 text-xs font-medium"
                          style={{ backgroundColor: cor.bg, color: cor.text }}
                        >
                          {funcao}
                        </span>
                      );
                    })}
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-700">{item.totalServicos}</td>
                <td className="px-4 py-3 text-gray-700">{item.ultimoServico ? formatarData(item.ultimoServico) : '—'}</td>
                <td className="px-4 py-3 text-gray-700">{item.proximoServico ? formatarData(item.proximoServico) : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!carregando && ranking.length === 0 && (
          <p className="p-6 text-center text-sm text-gray-500">Nenhum servo cadastrado.</p>
        )}
      </div>
    </div>
  );
}
