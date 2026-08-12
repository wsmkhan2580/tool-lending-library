import { Link } from 'react-router-dom';

/**
 * Displays a condition badge with a color that reflects severity, giving
 * a quick visual cue without relying on color alone (text is also shown).
 */
const conditionStyles = {
  New: 'bg-green-100 text-green-800',
  Excellent: 'bg-green-100 text-green-800',
  Good: 'bg-blue-100 text-blue-800',
  Fair: 'bg-amber-100 text-amber-800',
  'Needs Repair': 'bg-red-100 text-red-800',
};

/**
 * Renders a single tool as a card within the grid on the Home page.
 * Includes quick actions for editing and deleting the tool.
 */
const ToolCard = ({ tool, onDeleteClick }) => {
  const formattedDate = new Date(tool.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <article className="card flex flex-col gap-4 p-6" aria-labelledby={`tool-name-${tool._id}`}>
      <div className="flex items-start justify-between gap-2">
        <h3 id={`tool-name-${tool._id}`} className="text-lg font-semibold text-slate-900">
          {tool.name}
        </h3>
        <span
          className={`shrink-0 rounded-full px-2 py-1 text-xs font-semibold ${
            tool.availability ? 'bg-green-100 text-green-800' : 'bg-slate-200 text-slate-700'
          }`}
        >
          {tool.availability ? 'Available' : 'Unavailable'}
        </span>
      </div>

      <dl className="grid grid-cols-2 gap-2 text-sm text-slate-600">
        <div>
          <dt className="font-medium text-slate-500">Category</dt>
          <dd>{tool.category}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">Condition</dt>
          <dd>
            <span
              className={`rounded-full px-2 py-1 text-xs font-semibold ${
                conditionStyles[tool.condition] || 'bg-slate-100 text-slate-700'
              }`}
            >
              {tool.condition}
            </span>
          </dd>
        </div>
        <div className="col-span-2">
          <dt className="font-medium text-slate-500">Owner</dt>
          <dd>{tool.ownerName}</dd>
        </div>
        <div className="col-span-2">
          <dt className="font-medium text-slate-500">Added</dt>
          <dd>{formattedDate}</dd>
        </div>
      </dl>

      <p className="line-clamp-3 text-sm text-slate-600">{tool.description}</p>

      <div className="mt-auto flex flex-wrap gap-2 pt-2">
        <Link
          to={`/edit/${tool._id}`}
          className="btn-secondary flex-1"
          aria-label={`Edit ${tool.name}`}
        >
          Edit
        </Link>
        <button
          type="button"
          onClick={() => onDeleteClick(tool)}
          className="btn-danger flex-1"
          aria-label={`Delete ${tool.name}`}
        >
          Delete
        </button>
      </div>
    </article>
  );
};

export default ToolCard;
