import { createContext, useCallback, useContext, useState } from 'react';
import { CheckCircle2, XCircle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

const ESTILOS = {
  sucesso: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-800', Icon: CheckCircle2, iconColor: 'text-emerald-600' },
  erro: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-800', Icon: XCircle, iconColor: 'text-red-600' },
  info: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', Icon: Info, iconColor: 'text-blue-600' },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const remover = useCallback((id) => {
    setToasts((atual) => atual.filter((t) => t.id !== id));
  }, []);

  const mostrar = useCallback((mensagem, tipo = 'sucesso') => {
    const id = Date.now() + Math.random();
    setToasts((atual) => [...atual, { id, mensagem, tipo }]);
    setTimeout(() => remover(id), 4000);
  }, [remover]);

  return (
    <ToastContext.Provider value={{ mostrar }}>
      {children}
      <div className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 flex flex-col gap-2 sm:w-96">
        {toasts.map((toast) => {
          const estilo = ESTILOS[toast.tipo] || ESTILOS.info;
          const { Icon } = estilo;
          return (
            <div
              key={toast.id}
              className={`flex items-start gap-2 rounded-lg border ${estilo.border} ${estilo.bg} px-4 py-3 shadow-md`}
            >
              <Icon size={20} className={`mt-0.5 shrink-0 ${estilo.iconColor}`} />
              <p className={`flex-1 text-sm ${estilo.text}`}>{toast.mensagem}</p>
              <button onClick={() => remover(toast.id)} className={estilo.text}>
                <X size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast deve ser usado dentro de um ToastProvider');
  }
  return context;
}
