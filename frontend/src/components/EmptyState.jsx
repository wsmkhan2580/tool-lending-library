import { Link } from 'react-router-dom';

/**
 * Friendly "no data found" placeholder shown when the tool list is empty,
 * either because none exist yet or because a search returned no matches.
 */
const EmptyState = ({
  title = 'No tools found',
  description = 'Try adjusting your search or add a new tool to the library.',
  showAction = true,
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-slate-300 bg-white px-4 py-12 text-center">
      <svg
        className="h-12 w-12 text-slate-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
        />
      </svg>
      <div>
        <h3 className="text-base font-semibold text-slate-800">{title}</h3>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
      {showAction && (
        <Link to="/add" className="btn-primary">
          Add a Tool
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
