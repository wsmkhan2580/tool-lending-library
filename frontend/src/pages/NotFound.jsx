import { Link } from 'react-router-dom';

/**
 * Catch-all 404 page shown when the user navigates to an unknown route.
 */
const NotFound = () => {
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="text-6xl font-bold text-blue-600">404</p>
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Page Not Found</h1>
      <p className="text-sm text-slate-600 sm:text-base">
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <Link to="/" className="btn-primary">
        Back to Home
      </Link>
    </main>
  );
};

export default NotFound;
