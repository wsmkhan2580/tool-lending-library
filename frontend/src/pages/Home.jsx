import { useState } from 'react';
import useTools from '../hooks/useTools';
import { useToolContext } from '../contexts/ToolContext.js';
import ToolCard from '../components/ToolCard';
import DeleteModal from '../components/DeleteModal';
import SkeletonGrid from '../components/SkeletonGrid';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

const CATEGORY_OPTIONS = [
  'Power Tools',
  'Hand Tools',
  'Gardening',
  'Automotive',
  'Woodworking',
  'Painting',
  'Cleaning',
  'Electrical',
  'Plumbing',
  'Other',
];

/**
 * The landing page of the application. Displays a searchable, filterable
 * grid of tools with full CRUD entry points (add via nav, edit/delete
 * via each card).
 */
const Home = () => {
  const {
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
    refetch,
  } = useTools();
  const { showToast } = useToolContext();

  const [toolPendingDelete, setToolPendingDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  const handleDeleteClick = (tool) => {
    setDeleteError(null);
    setToolPendingDelete(tool);
  };

  const handleCancelDelete = () => {
    if (isDeleting) return; // don't allow closing mid-delete
    setToolPendingDelete(null);
    setDeleteError(null);
  };

  const handleConfirmDelete = async () => {
    if (!toolPendingDelete) return;
    setIsDeleting(true);
    setDeleteError(null);
    try {
      await deleteTool(toolPendingDelete._id);
      showToast(`"${toolPendingDelete.name}" was deleted successfully.`, 'success');
      setToolPendingDelete(null);
    } catch (err) {
      // Keep the modal open and surface the error inline so the user can
      // retry immediately instead of losing their place.
      setDeleteError(err.message || 'Failed to delete tool. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    setIsSearching(true);
    try {
      await handleSearch(e);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Browse the Library</h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Find tools shared by your community, or add one of your own to lend out.
        </p>
      </div>

      <form
        onSubmit={handleSearchSubmit}
        className="mb-8 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-end"
        role="search"
        aria-label="Search tools"
      >
        <div className="flex-1">
          <label htmlFor="search" className="form-label">
            Search
          </label>
          <input
            id="search"
            type="search"
            className="form-input"
            placeholder="Search by name, description, or owner"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="sm:w-56">
          <label htmlFor="filter-category" className="form-label">
            Category
          </label>
          <select
            id="filter-category"
            className="form-input"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {CATEGORY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-2">
          <button type="submit" className="btn-primary" disabled={isSearching}>
            {isSearching ? (
              <>
                <span
                  className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                  aria-hidden="true"
                />
                Searching...
              </>
            ) : (
              'Search'
            )}
          </button>
          <button type="button" onClick={resetFilters} className="btn-secondary" disabled={isSearching}>
            Reset
          </button>
        </div>
      </form>

      {loading && <SkeletonGrid label="Loading tools from the library..." />}

      {!loading && error && (
        <ErrorMessage message={error} variant={errorVariant} onRetry={refetch} />
      )}

      {!loading && !error && tools.length === 0 && <EmptyState />}

      {!loading && !error && tools.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {tools.map((tool) => (
            <ToolCard key={tool._id} tool={tool} onDeleteClick={handleDeleteClick} />
          ))}
        </div>
      )}

      <DeleteModal
        tool={toolPendingDelete}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        isDeleting={isDeleting}
        error={deleteError}
      />
    </main>
  );
};

export default Home;
