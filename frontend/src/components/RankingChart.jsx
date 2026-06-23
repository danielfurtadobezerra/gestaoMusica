import { corAvatar, iniciais } from '../utils/colors';

export default function RankingChart({ ranking }) {
  const maximo = Math.max(...ranking.map((r) => r.totalServicos), 1);

  if (ranking.length === 0) {
    return <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">Nenhum dado para exibir neste período.</p>;
  }

  return (
    <div className="space-y-3">
      {ranking.map((item) => (
        <div key={item.servoId} className="flex items-center gap-3">
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white"
            style={{ backgroundColor: corAvatar(item.nome) }}
          >
            {iniciais(item.nome)}
          </div>
          <div className="flex-1">
            <div className="mb-1 flex justify-between text-sm">
              <span className="font-medium text-gray-900">{item.nome}</span>
              <span className="text-gray-500">{item.totalServicos}</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-gray-100">
              <div
                className="h-2.5 rounded-full bg-brand-600"
                style={{ width: `${Math.max((item.totalServicos / maximo) * 100, item.totalServicos > 0 ? 4 : 0)}%` }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
