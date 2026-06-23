import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, CalendarDays, Trophy, LogOut, Music, HeartHandshake, Church } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const ITENS_NAV = [
  { to: '/', label: 'Painel', Icon: LayoutDashboard },
  { to: '/servos', label: 'Servos', Icon: Users },
  { to: '/eventos', label: 'Eventos', Icon: CalendarDays },
  { to: '/oracao', label: 'Oração', Icon: HeartHandshake },
  { to: '/missas', label: 'Missas', Icon: Church },
  { to: '/ranking', label: 'Ranking', Icon: Trophy },
];

export default function Layout({ children }) {
  const { usuario, sair } = useAuth();
  const navigate = useNavigate();

  async function handleSair() {
    await sair();
    navigate('/login');
  }

  return (
    <div className="min-h-screen bg-[#F7F8FA] pb-20 md:pb-0 md:flex">
      <aside className="hidden md:flex md:w-60 md:flex-col md:border-r md:border-gray-200 md:bg-white md:py-6">
        <div className="mb-8 flex items-center gap-2 px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
            <Music size={20} />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">Ministério de Música</p>
            <p className="text-xs text-gray-500">Face de Cristo</p>
          </div>
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-3">
          {ITENS_NAV.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'bg-brand-50 text-brand-700' : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto px-3">
          <div className="mb-2 px-3">
            <p className="truncate text-sm font-medium text-gray-900">{usuario?.nome}</p>
            <p className="truncate text-xs text-gray-500">{usuario?.role === 'ADMIN' ? 'Administrador' : 'Coordenador'}</p>
          </div>
          <button
            onClick={handleSair}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
          >
            <LogOut size={18} />
            Sair
          </button>
        </div>
      </aside>

      <header className="flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 md:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
            <Music size={16} />
          </div>
          <p className="text-sm font-semibold text-gray-900">Ministério de Música</p>
        </div>
        <button onClick={handleSair} className="text-gray-500">
          <LogOut size={20} />
        </button>
      </header>

      <main className="flex-1 px-4 py-5 md:px-8 md:py-8">{children}</main>

      <nav className="fixed bottom-0 left-0 right-0 z-40 flex border-t border-gray-200 bg-white md:hidden">
        {ITENS_NAV.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-1 py-2 text-xs font-medium ${
                isActive ? 'text-brand-700' : 'text-gray-500'
              }`
            }
          >
            <Icon size={20} />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
