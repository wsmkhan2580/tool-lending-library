import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import api from '../api/axios';

const ToolContext = createContext(undefined);

/**
 * Logs a simulated analytics event to the console. Centralized here so
 * every CRUD/search/view action produces a consistent telemetry line.
 */
const logAnalyticsEvent = (action) => {
  // eslint-disable-next-line no-console
  console.log(`[Analytics] User interacted with Feature Complete CRUD${action ? ` (${action})` : ''}`);
};

/**
 * Provides tool data and CRUD operations to the entire component tree.
 * Centralizing this logic in Context avoids prop drilling and keeps
 * page/components focused purely on presentation.
 *
 * Loading state is split into two flags on purpose:
 *   - `loading`      : the initial/refetch of the whole tool list (drives
 *                       the full skeleton grid on the Home page)
 *   - `actionPending`: a create/update/delete in flight (drives spinners
 *                       on individual buttons without blocking the page)
 * Collapsing these into one flag would make every button spin whenever
 * the list refetches, and vice versa — this keeps loading feedback
 * scoped to whatever the user is actually waiting on.
 */
export const ToolProvider = ({ children }) => {
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(false);
  const [actionPending, setActionPending] = useState(false);
  const [error, setError] = useState(null);
  const [errorVariant, setErrorVariant] = useState('error');
  const [toast, setToast] = useState(null);
  const lastFetchParamsRef = useRef({});

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  const clearToast = useCallback(() => setToast(null), []);

  const fetchTools = useCallback(async (params = {}) => {
    lastFetchParamsRef.current = params;
    setLoading(true);
    setError(null);
    logAnalyticsEvent('search/view');
    try {
      const response = await api.get('/tools', { params });
      setTools(response.data.data);
    } catch (err) {
      setError(err.message || 'Failed to load tools');
      setErrorVariant(err.variant || 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  /** Re-runs the most recent fetch (used by "Try Again" buttons). */
  const retryFetch = useCallback(() => {
    fetchTools(lastFetchParamsRef.current);
  }, [fetchTools]);

  const getToolById = useCallback(async (id) => {
    logAnalyticsEvent('view-details');
    const response = await api.get(`/tools/${id}`);
    return response.data.data;
  }, []);

  const createTool = useCallback(async (toolData) => {
    setActionPending(true);
    logAnalyticsEvent('create');
    try {
      const response = await api.post('/tools', toolData);
      setTools((prev) => [response.data.data, ...prev]);
      return response.data.data;
    } finally {
      setActionPending(false);
    }
  }, []);

  const updateTool = useCallback(async (id, toolData) => {
    setActionPending(true);
    logAnalyticsEvent('update');
    try {
      const response = await api.put(`/tools/${id}`, toolData);
      setTools((prev) => prev.map((tool) => (tool._id === id ? response.data.data : tool)));
      return response.data.data;
    } finally {
      setActionPending(false);
    }
  }, []);

  const deleteTool = useCallback(async (id) => {
    setActionPending(true);
    logAnalyticsEvent('delete');
    try {
      await api.delete(`/tools/${id}`);
      setTools((prev) => prev.filter((tool) => tool._id !== id));
    } finally {
      setActionPending(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      tools,
      loading,
      actionPending,
      error,
      errorVariant,
      toast,
      showToast,
      clearToast,
      fetchTools,
      retryFetch,
      getToolById,
      createTool,
      updateTool,
      deleteTool,
    }),
    [
      tools,
      loading,
      actionPending,
      error,
      errorVariant,
      toast,
      showToast,
      clearToast,
      fetchTools,
      retryFetch,
      getToolById,
      createTool,
      updateTool,
      deleteTool,
    ]
  );

  return <ToolContext.Provider value={value}>{children}</ToolContext.Provider>;
};

/**
 * Hook for consuming the ToolContext. Throws a clear error if used
 * outside of a ToolProvider to fail fast during development.
 */
export const useToolContext = () => {
  const context = useContext(ToolContext);
  if (context === undefined) {
    throw new Error('useToolContext must be used within a ToolProvider');
  }
  return context;
};
