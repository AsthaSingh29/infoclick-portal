import React from 'react';
import { Sparkles, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 w-[calc(100vw-2.5rem)] max-w-sm pointer-events-none no-print"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const bgClass = {
          success: 'bg-emerald-300',
          error: 'bg-rose-300',
          warning: 'bg-amber-300',
          info: 'bg-cyan-300',
        }[toast.type];

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto animate-slide-in-right flex items-start gap-2.5 px-4 py-3 rounded-2xl border-2 border-[#0F172A] shadow-[4px_4px_0px_#0F172A] ${bgClass} text-[#0F172A]`}
          >
            <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-extrabold leading-snug">{toast.title}</p>
              {toast.message && (
                <p className="text-xs font-semibold text-[#0F172A]/80 mt-0.5 leading-relaxed">
                  {toast.message}
                </p>
              )}
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              className="p-0.5 rounded-lg border border-transparent hover:border-[#0F172A] hover:bg-white/60 transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
