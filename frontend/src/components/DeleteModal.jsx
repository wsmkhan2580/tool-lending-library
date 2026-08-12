import { useEffect, useRef } from 'react';
import ErrorMessage from './ErrorMessage';

/**
 * Accessible confirmation modal shown before permanently deleting a tool.
 * Traps focus on the confirm button when opened, closes on Escape (unless
 * a delete is actively in flight), and surfaces an inline error with a
 * retry option if the delete request fails — without losing the user's
 * place by closing the modal out from under them.
 */
const DeleteModal = ({ tool, onConfirm, onCancel, isDeleting, error }) => {
  const confirmButtonRef = useRef(null);

  useEffect(() => {
    if (tool) {
      confirmButtonRef.current?.focus();
    }
  }, [tool]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && tool && !isDeleting) {
        onCancel();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [tool, isDeleting, onCancel]);

  if (!tool) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      aria-describedby="delete-modal-description"
    >
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
        <h2 id="delete-modal-title" className="text-lg font-semibold text-slate-900">
          Delete &quot;{tool.name}&quot;?
        </h2>
        <p id="delete-modal-description" className="mt-2 text-sm text-slate-600">
          This action cannot be undone. This will permanently remove the tool from the lending
          library.
        </p>

        {error && (
          <div className="mt-4">
            <ErrorMessage message={error} />
          </div>
        )}

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="btn-secondary"
            disabled={isDeleting}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="btn-danger"
            disabled={isDeleting}
            ref={confirmButtonRef}
            aria-busy={isDeleting}
          >
            {isDeleting ? (
              <>
                <span
                  className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                  aria-hidden="true"
                />
                Deleting...
              </>
            ) : (
              'Delete Tool'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
