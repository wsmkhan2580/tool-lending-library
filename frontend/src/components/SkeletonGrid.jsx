/**
 * Renders a grid of pulsing skeleton cards that mimic the shape of the
 * real ToolCard grid. Shown while the initial tool list is loading so
 * the layout doesn't jump once real data arrives, and so the loading
 * state communicates *what* is loading, not just that something is.
 */
const SkeletonCard = () => (
  <div className="card flex animate-pulse flex-col gap-4 p-6" aria-hidden="true">
    <div className="flex items-start justify-between gap-2">
      <div className="h-5 w-2/3 rounded bg-slate-200" />
      <div className="h-5 w-16 rounded-full bg-slate-200" />
    </div>
    <div className="grid grid-cols-2 gap-2">
      <div className="h-3 w-3/4 rounded bg-slate-200" />
      <div className="h-3 w-3/4 rounded bg-slate-200" />
      <div className="col-span-2 h-3 w-1/2 rounded bg-slate-200" />
      <div className="col-span-2 h-3 w-1/3 rounded bg-slate-200" />
    </div>
    <div className="space-y-2">
      <div className="h-3 w-full rounded bg-slate-200" />
      <div className="h-3 w-full rounded bg-slate-200" />
      <div className="h-3 w-2/3 rounded bg-slate-200" />
    </div>
    <div className="mt-auto flex gap-2 pt-2">
      <div className="h-9 flex-1 rounded-lg bg-slate-200" />
      <div className="h-9 flex-1 rounded-lg bg-slate-200" />
    </div>
  </div>
);

const SkeletonGrid = ({ count = 8, label = 'Loading tools...' }) => {
  return (
    <div role="status" aria-live="polite" aria-label={label}>
      <span className="sr-only">{label}</span>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: count }).map((_, i) => (
          // eslint-disable-next-line react/no-array-index-key
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  );
};

export default SkeletonGrid;
