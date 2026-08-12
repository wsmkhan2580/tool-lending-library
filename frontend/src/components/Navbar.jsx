import { NavLink } from 'react-router-dom';

/**
 * Top-level site navigation. Uses semantic <nav> and NavLink so the
 * active route is styled distinctly and is announced via aria-current.
 */
const Navbar = () => {
  const linkClasses = ({ isActive }) =>
    `rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 ${
      isActive ? 'bg-blue-600 text-white' : 'text-slate-700 hover:bg-slate-100'
    }`;

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <NavLink to="/" className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <svg
            className="h-8 w-8 text-blue-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 4a4 4 0 100 8 4 4 0 000-8zM3 20a8 8 0 0116 0"
            />
          </svg>
          <span>Tool Lending Library</span>
        </NavLink>

        <ul className="flex items-center gap-2">
          <li>
            <NavLink to="/" className={linkClasses} end>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/add" className={linkClasses}>
              Add Tool
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
