/**
 * Accessible, reusable loading spinner with contextual text underneath.
 * Supports multiple sizes so it can be dropped into a full page, a
 * card, or inline next to a button without looking out of place.
 *
 * size: "sm" | "md" | "lg" — controls spinner diameter and text size
 * fullHeight: stretches to fill available vertical space (useful for
 *             page-level loading states so the layout doesn't jump)
 */
const SIZE_MAP = {
  sm: { spinner: 'h-6 w-6 border-2', text: 'text-xs' },
  md: { spinner: 'h-10 w-10 border-4', text: 'text-sm' },
  lg: { spinner: 'h-14 w-14 border-4', text: 'text-base' },
};

const Loader = ({ label = 'Loading, please wait...', size = 'md', fullHeight = false }) => {
  const sizing = SIZE_MAP[size] || SIZE_MAP.md;

  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 py-12 ${
        fullHeight ? 'min-h-[50vh]' : ''
      }`}
      role="status"
      aria-live="polite"
    >
      <div
        className={`animate-spin rounded-full border-slate-200 border-t-blue-600 ${sizing.spinner}`}
        aria-hidden="true"
      />
      <span className={`font-medium text-slate-600 ${sizing.text}`}>{label}</span>
      <span className="sr-only">{label}</span>
    </div>
  );
};

export default Loader;
