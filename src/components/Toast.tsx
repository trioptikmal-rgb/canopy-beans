import React, { useEffect } from 'react';
import { CheckCircle, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info';
  title: string;
  message?: string;
}

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full px-4 pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{ toast: ToastMessage; onDismiss: (id: string) => void }> = ({ toast, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  return (
    <div className="pointer-events-auto flex items-start gap-3 bg-[#4A443F] text-white p-4 rounded-[16px] shadow-xl border border-[#D4A373]/30 transition-all transform translate-y-0 animate-fade-in">
      {toast.type === 'success' ? (
        <CheckCircle className="w-5 h-5 text-[#D4A373] shrink-0 mt-0.5" />
      ) : (
        <Info className="w-5 h-5 text-[#D4A373] shrink-0 mt-0.5" />
      )}
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-sm leading-tight text-white">{toast.title}</h4>
        {toast.message && <p className="text-xs text-white/80 mt-1">{toast.message}</p>}
      </div>
      <button
        onClick={() => onDismiss(toast.id)}
        className="text-white/60 hover:text-white p-1 rounded-full transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
