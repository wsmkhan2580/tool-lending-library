import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import ToolForm from '../components/ToolForm';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import { useToolContext } from '../contexts/ToolContext.js';

/**
 * Page for editing an existing tool. Fetches the current tool data by
 * ID from the route params, then reuses ToolForm pre-populated with it.
 * Distinguishes "tool is loading" from "tool failed to load" from
 * "form is submitting" so the user always knows exactly what's pending.
 */
const EditTool = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getToolById, updateTool, showToast } = useToolContext();

  const [tool, setTool] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [loadErrorVariant, setLoadErrorVariant] = useState('error');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitErrorVariant, setSubmitErrorVariant] = useState('error');

  const loadTool = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const data = await getToolById(id);
      setTool(data);
    } catch (err) {
      setLoadError(err.message || 'Failed to load tool.');
      setLoadErrorVariant(err.variant || 'error');
    } finally {
      setLoading(false);
    }
  }, [id, getToolById]);

  useEffect(() => {
    let isMounted = true;

    (async () => {
      setLoading(true);
      setLoadError(null);
      try {
        const data = await getToolById(id);
        if (isMounted) setTool(data);
      } catch (err) {
        if (isMounted) {
          setLoadError(err.message || 'Failed to load tool.');
          setLoadErrorVariant(err.variant || 'error');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [id, getToolById]);

  const handleSubmit = async (payload) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await updateTool(id, payload);
      showToast('Tool updated successfully!', 'success');
      navigate('/');
      return true;
    } catch (err) {
      setSubmitError(err.message || 'Failed to update tool. Please try again.');
      setSubmitErrorVariant(err.variant || 'error');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-4">
        <Link to="/" className="text-sm font-medium text-slate-500 hover:text-blue-600">
          &larr; Back to Library
        </Link>
      </nav>

      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Edit Tool</h1>
      <p className="mt-2 text-sm text-slate-600 sm:text-base">
        Update the details for this tool listing.
      </p>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        {loading && <Loader label="Loading tool details..." size="lg" />}

        {!loading && loadError && (
          <div className="flex flex-col gap-4">
            <ErrorMessage message={loadError} variant={loadErrorVariant} onRetry={loadTool} />
            <Link to="/" className="btn-secondary self-start">
              Back to Home
            </Link>
          </div>
        )}

        {!loading && !loadError && tool && (
          <>
            {submitError && (
              <div className="mb-6">
                <ErrorMessage
                  message={submitError}
                  variant={submitErrorVariant}
                  onRetry={() => setSubmitError(null)}
                  retryLabel="Dismiss"
                />
              </div>
            )}
            <ToolForm
              initialData={tool}
              onSubmit={handleSubmit}
              submitLabel="Update Tool"
              isSubmitting={isSubmitting}
            />
          </>
        )}
      </div>
    </main>
  );
};

export default EditTool;
