import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import OfflineBanner from './components/OfflineBanner';
import ErrorBoundary from './components/ErrorBoundary';
import Home from './pages/Home';
import AddTool from './pages/AddTool';
import EditTool from './pages/EditTool';
import NotFound from './pages/NotFound';
import { ToolProvider, useToolContext } from './contexts/ToolContext.js';

/**
 * Restores scroll position to the top of the page on every route change,
 * matching the behavior users expect from a traditional multi-page site.
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
};

/**
 * Renders the global toast notification, reading state from ToolContext
 * so any page can trigger a toast via showToast().
 */
const GlobalToast = () => {
  const { toast, clearToast } = useToolContext();
  return <Toast toast={toast} onClose={clearToast} />;
};

/**
 * Root application component. Sets up routing, the persistent navbar,
 * global offline detection, a top-level error boundary, and the shared
 * ToolProvider context for the entire app.
 */
const App = () => {
  return (
    <ErrorBoundary>
      <ToolProvider>
        <div className="flex min-h-screen flex-col bg-slate-50">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to main content
          </a>
          <OfflineBanner />
          <Navbar />
          <ScrollToTop />
          <div id="main-content" className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/add" element={<AddTool />} />
              <Route path="/edit/:id" element={<EditTool />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
            <p>&copy; {new Date().getFullYear()} Tool Lending Library. Built with the MERN stack.</p>
          </footer>
          <GlobalToast />
        </div>
      </ToolProvider>
    </ErrorBoundary>
  );
};

export default App;
