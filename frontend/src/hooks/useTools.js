import { useCallback, useEffect, useState } from 'react';
import { useToolContext } from '../contexts/ToolContext.js';

/**
 * Encapsulates the search/filter UI state for the tool list and wires it
 * up to the shared ToolContext. Keeping this logic in a dedicated hook
 * keeps the Home page component focused on rendering.
 */
const useTools = () => {
  const {
    tools,
    loading,
    error,
    errorVariant,
    fetchTools,
    retryFetch,
    deleteTool,
  } = useToolContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    fetchTools();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = useCallback(
    (e) => {
      e.preventDefault();
      fetchTools({
        search: searchTerm || undefined,
        category: category || undefined,
      });
    },
    [searchTerm, category, fetchTools]
  );

  const resetFilters = useCallback(() => {
    setSearchTerm('');
    setCategory('');
    fetchTools();
  }, [fetchTools]);

  return {
    tools,
    loading,
    error,
    errorVariant,
    searchTerm,
    setSearchTerm,
    category,
    setCategory,
    handleSearch,
    resetFilters,
    deleteTool,
    refetch: retryFetch,
  };
};

export default useTools;
