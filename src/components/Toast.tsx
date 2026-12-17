import React from 'react';
import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { useEasp } from '../context/EaspContext';

export const Toast: React.FC = () => {
  const { toast, dismissToast } = useEasp();
  if (!toast) return null;

  const toneStyles = {
    success: 'bg-surface-container-lowest border-secondary text-on-surface',
    info: 'bg-surface-container-lowest border-tertiary text-on-surface',
    warning: 'bg-warning-container border-warning text-on-warning-container',
  }[toast.tone];

  const Icon =
    toast.tone === 'success'
      ? CheckCircle2
      : toast.tone === 'warning'
      ? AlertTriangle
      : Info;

  const iconColor =
    toast.tone === 'success'
      ? 'text-secondary'
      : toast.tone === 'warning'
      ? 'text-on-warning-container'
      : 'text-tertiary';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-5 right-5 z-50 max-w-md rounded-md border-l-4 border shadow-xl px-4 py-3 flex items-start gap-3 transition-all duration-surface-enter ${toneStyles}`}
    >
      <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${iconColor}`} />
      <div className="flex-1 min-w-0">
        <p className="font-label text-label-lg leading-snug">{toast.title}</p>
        {toast.description && (
          <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
            {toast.description}
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Fechar notificação"
        className="text-on-surface-variant hover:text-on-surface p-0.5"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
