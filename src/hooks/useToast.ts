import { useCallback, useState } from 'react';
import { ToastMessage, ToastVariant } from '../types/student';
import { generateId } from '../utils/format';

export function useToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (title: string, description?: string, variant: ToastVariant = 'success') => {
      const id = generateId();
      const next: ToastMessage = { id, title, description, variant };
      setToasts((prev) => [...prev.slice(-3), next]);

      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  return { toasts, showToast, dismissToast };
}
