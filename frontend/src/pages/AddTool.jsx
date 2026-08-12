import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import ToolForm from '../components/ToolForm';
import ErrorMessage from '../components/ErrorMessage';
import { useToolContext } from '../contexts/ToolContext.js';

/**
 * Page for creating a new tool listing. Delegates form rendering and
 * validation to the shared ToolForm component.
 */
const AddTool = () => {
  const { createTool, showToast } = useToolContext();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [errorVariant, setErrorVariant] = useState('error');

  const handleSubmit = async (payload) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await createTool(payload);
      showToast('Tool added successfully!', 'success');
      navigate('/');
      return true;
    } catch (err) {
      setSubmitError(err.message || 'Failed to create tool. Please try again.');
      setErrorVariant(err.variant || 'error');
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

      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Add a New Tool</h1>
      <p className="mt-2 text-sm text-slate-600 sm:text-base">
        Share a tool with your community by filling out the details below.
      </p>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        {submitError && (
          <div className="mb-6">
            <ErrorMessage
              message={submitError}
              variant={errorVariant}
              onRetry={() => setSubmitError(null)}
              retryLabel="Dismiss"
            />
          </div>
        )}
        <ToolForm onSubmit={handleSubmit} submitLabel="Add Tool" isSubmitting={isSubmitting} />
      </div>
    </main>
  );
};

export default AddTool;
