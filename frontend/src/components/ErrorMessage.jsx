/**
 * Displays a prominent, accessible error banner. Used for API errors,
 * validation failures, and network failure states throughout the app.
 *
 * variant: "error" | "network" | "warning" — changes icon/color so the
 *          user gets a quick visual read on what kind of problem it is,
 *          not just that "something went wrong".
 */
const VARIANT_STYLES = {
  error: {
    wrapper: 'border-red-200 bg-red-50 text-red-800',
    icon: 'text-red-500',
  },
  network: {
    wrapper: 'border-amber-200 bg-amber-50 text-amber-800',
    icon: 'text-amber-500',
  },
  warning: {
    wrapper: 'border-amber-200 bg-amber-50 text-amber-800',
    icon: 'text-amber-500',
  },
};

const NetworkIcon = () => (
  <svg className="h-6 w-6 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.14 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"
    />
  </svg>
);

const WarningIcon = () => (
  <svg className="h-6 w-6 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
    />
  </svg>
);

const ICONS = {
  error: WarningIcon,
  network: NetworkIcon,
  warning: WarningIcon,
};

const ErrorMessage = ({ message, onRetry, variant = 'error', retryLabel = 'Try Again' }) => {
  if (!message) return null;

  const styles = VARIANT_STYLES[variant] || VARIANT_STYLES.error;
  const Icon = ICONS[variant] || ICONS.error;

  return (
    <div
      role="alert"
      className={`flex flex-col items-start gap-3 rounded-lg border px-4 py-4 sm:flex-row sm:items-center sm:justify-between ${styles.wrapper}`}
    >
      <div className="flex items-start gap-3">
        <span className={styles.icon}>
          <Icon />
        </span>
        <p className="text-sm font-medium">{message}</p>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="btn-secondary w-full shrink-0 sm:w-auto"
        >
          {retryLabel}
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
