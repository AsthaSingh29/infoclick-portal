import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: 'warning' | 'danger' | 'primary';
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  tone = 'warning',
  onConfirm,
  onCancel,
}) => {
  if (!open) return null;

  const btnStyle =
    tone === 'danger'
      ? 'bg-rose-500 text-white'
      : tone === 'warning'
      ? 'bg-amber-400 text-[#0F172A]'
      : 'bg-[#2563EB] text-white';

  const iconWrap =
    tone === 'danger'
      ? 'bg-rose-500 text-white'
      : tone === 'warning'
      ? 'bg-yellow-300 text-[#0F172A]'
      : 'bg-cyan-300 text-[#0F172A]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/45 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div className="neo-card rounded-3xl w-full max-w-md p-6 bg-white">
        <div className="flex items-start justify-between gap-3">
          <div
            className={`w-12 h-12 rounded-2xl border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] flex items-center justify-center shrink-0 ${iconWrap}`}
          >
            <AlertTriangle className="w-6 h-6" />
          </div>
          <button
            onClick={onCancel}
            className="p-1.5 rounded-xl border-2 border-[#0F172A] bg-slate-100 hover:bg-slate-200 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <h3 className="mt-4 font-display text-xl font-bold text-[#0F172A]">{title}</h3>
        <p className="mt-1.5 text-sm font-medium text-slate-600 leading-relaxed">{description}</p>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            onClick={onCancel}
            className="neo-btn px-4 py-2 text-sm font-extrabold text-[#0F172A] bg-white rounded-xl"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            className={`neo-btn px-4 py-2 text-sm font-extrabold rounded-xl ${btnStyle}`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
