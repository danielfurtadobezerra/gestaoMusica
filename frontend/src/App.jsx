import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { ToastProvider } from './components/Toast';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Servos from './pages/Servos';
import Eventos from './pages/Eventos';
import GruposOracao from './pages/GruposOracao';
import MissasDominicais from './pages/MissasDominicais';
import Ranking from './pages/Ranking';

function RotaProtegida({ children }) {
  const { autenticado, carregando } = useAuth();

  if (carregando) {
    return <div className="flex min-h-screen items-center justify-center text-sm text-gray-400">Carregando...</div>;
  }

  if (!autenticado) {
    return <Navigate to="/login" replace />;
  }

  return <Layout>{children}</Layout>;
}

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <RotaProtegida>
                <Dashboard />
              </RotaProtegida>
            }
          />
          <Route
            path="/servos"
            element={
              <RotaProtegida>
                <Servos />
              </RotaProtegida>
            }
          />
          <Route
            path="/eventos"
            element={
              <RotaProtegida>
                <Eventos />
              </RotaProtegida>
            }
          />
          <Route
            path="/oracao"
            element={
              <RotaProtegida>
                <GruposOracao />
              </RotaProtegida>
            }
          />
          <Route
            path="/missas"
            element={
              <RotaProtegida>
                <MissasDominicais />
              </RotaProtegida>
            }
          />
          <Route
            path="/ranking"
            element={
              <RotaProtegida>
                <Ranking />
              </RotaProtegida>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ToastProvider>
    </AuthProvider>
  );
}
