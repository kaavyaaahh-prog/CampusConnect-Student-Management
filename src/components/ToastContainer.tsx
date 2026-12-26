import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { ToastMessage } from '../types/student';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed right-4 bottom-4 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:right-6 sm:bottom-6 sm:px-0"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const tone =
          toast.variant === 'error'
            ? { color: 'var(--danger)', icon: AlertCircle }
            : toast.variant === 'warning'
              ? { color: 'var(--warning)', icon: AlertTriangle }
              : toast.variant === 'info'
                ? { color: 'var(--accent)', icon: Info }
                : { color: 'var(--success)', icon: CheckCircle2 };
        const Icon = tone.icon;

        return (
          <div
            key={toast.id}
            role="status"
            className="animate-toast-in pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-color)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <Icon className="mt-0.5 h-4 w-4 shrink-0" style={{ color: tone.color }} />
            <div className="min-w-0 flex-1">
              <p
                className="text-sm font-semibold leading-snug"
                style={{ color: 'var(--text-primary)' }}
              >
                {toast.title}
              </p>
              {toast.description && (
                <p
                  className="mt-0.5 text-xs leading-relaxed"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="cursor-pointer rounded p-1 transition-colors"
              style={{ color: 'var(--text-muted)' }}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
