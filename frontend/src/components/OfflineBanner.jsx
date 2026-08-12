import { useEffect, useState } from 'react';

/**
 * Listens to the browser's online/offline events and shows a fixed,
 * non-blocking banner at the top of the screen when connectivity is
 * lost. This catches the "you're offline" case proactively, before the
 * user even attempts an action that would otherwise fail silently.
 */
const OfflineBanner = () => {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [justReconnected, setJustReconnected] = useState(false);

  useEffect(() => {
    const handleOffline = () => {
      setIsOffline(true);
      setJustReconnected(false);
    };

    const handleOnline = () => {
      setIsOffline(false);
      setJustReconnected(true);
      // Hide the "back online" confirmation after a few seconds.
      setTimeout(() => setJustReconnected(false), 3000);
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  if (!isOffline && !justReconnected) return null;

  return (
    <div
      role="status"
      aria-live="assertive"
      className={`w-full px-4 py-2 text-center text-sm font-medium text-white ${
        isOffline ? 'bg-red-600' : 'bg-green-600'
      }`}
    >
      {isOffline
        ? "You're offline. Some features may not work until your connection is restored."
        : "You're back online."}
    </div>
  );
};

export default OfflineBanner;
