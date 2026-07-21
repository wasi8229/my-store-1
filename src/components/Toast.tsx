import { useEffect, useState } from 'react';
import { CheckCircle, Info, AlertTriangle, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

interface ToastMessage {
  id: number;
  message: string;
  type: ToastType;
}

const TOAST_EVENT = 'verdant-toast';
let toastCounter = 0;

/**
 * Call this anywhere in the app to show a nice toast notification
 * instead of the ugly browser alert() popup.
 *
 * Usage: showToast("Added to cart!") or showToast("Something went wrong", "error")
 */
export function showToast(message: string, type: ToastType = 'success') {
  const detail: ToastMessage = { id: ++toastCounter, message, type };
  window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail }));
}

const ICONS: Record<ToastType, React.ReactNode> = {
  success: <CheckCircle size={18} className="text-emerald-500 shrink-0" />,
  error: <AlertTriangle size={18} className="text-red-500 shrink-0" />,
  info: <Info size={18} className="text-amber-500 shrink-0" />,
};

const BORDER: Record<ToastType, string> = {
  success: 'border-emerald-500/30',
  error: 'border-red-500/30',
  info: 'border-amber-500/30',
};

/**
 * Mount this once near the root of the app (e.g. in App.tsx).
 * It listens for showToast() calls from anywhere and renders them
 * as stacked, auto-dismissing notifications in the corner of the screen.
 */
export default function ToastContainer() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    function handleToast(e: Event) {
      const detail = (e as CustomEvent<ToastMessage>).detail;
      setToasts((prev) => [...prev, detail]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== detail.id));
      }, 4000);
    }
    window.addEventListener(TOAST_EVENT, handleToast);
    return () => window.removeEventListener(TOAST_EVENT, handleToast);
  }, []);

  const dismiss = (id: number) => setToasts((prev) => prev.filter((t) => t.id !== id));

  return (
    <div className="fixed top-4 right-4 z-[99999] flex flex-col gap-2 max-w-[90vw] w-[360px] pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto flex items-start gap-2.5 bg-stone-950 text-stone-100 border ${BORDER[t.type]} shadow-2xl rounded-xl px-4 py-3 animate-fade-in`}
        >
          {ICONS[t.type]}
          <p className="text-xs leading-relaxed flex-1 break-words">{t.message}</p>
          <button
            onClick={() => dismiss(t.id)}
            className="text-stone-500 hover:text-stone-200 transition shrink-0"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
