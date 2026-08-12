import { useEffect } from 'react';

const TYPE_STYLES = {
  success: 'bg-slate-900',
  error: 'bg-red-600',
  info: 'bg-blue-600',
};

const ICONS = {
  success: (
    <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ),
  error: (
    <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  info: (
    <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
};

/**
 * A transient toast notification rendered at the bottom of the screen.
 * Auto-dismisses after 4 seconds and is announced to screen readers
 * via an assertive live region. Supports success/error/info variants,
 * each with a distinct color and icon so meaning doesn't rely on color
 * alone.
 */
const Toast = ({ toast, onClose }) => {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  const type = toast.type || 'success';
  const bgClass = TYPE_STYLES[type] || TYPE_STYLES.success;
  const icon = ICONS[type] || ICONS.success;

  return (
    <div
      className="fixed bottom-6 left-1/2 z-50 w-full max-w-sm -translate-x-1/2 px-4"
      role="status"
      aria-live="assertive"
    >
      <div className={`flex items-center gap-3 rounded-lg px-4 py-4 text-white shadow-lg ${bgClass}`}>
        {icon}
        <p className="flex-1 text-sm font-medium">{toast.message}</p>
        <button
          type="button"
          onClick={onClose}
          className="shrink-0 rounded-full p-1 text-white/80 hover:text-white"
          aria-label="Dismiss notification"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Toast;
