import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
  Navigate,
} from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import InteractiveCursor from './components/InteractiveCursor';
import HomePage from './pages/HomePage';
import SubmitPage from './pages/SubmitPage';
import ReceivePage from './pages/RecievePage';
import LoginPage from './pages/LoginPage';
import { isAuthenticated } from './service/auth.service';

function ProtectedRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
}

function Header() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="mb-8 flex items-center justify-between border-b border-slate-800/80 pb-5">
      <div>
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-white hover:text-cyan-400 transition-colors"
        >
          Classroom Complaint{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
            Desk
          </span>
        </Link>
        <p className="text-xs text-slate-400 mt-0.5">
          Local network issue reporting system
        </p>
      </div>

      {!isHome && location.pathname !== '/admin' && (
        <Link
          to="/"
          className="rounded-lg border border-slate-700 bg-slate-900/80 px-3.5 py-1.5 text-sm font-medium text-slate-300 hover:border-cyan-500/50 hover:text-white transition-all"
        >
          ← Back Home
        </Link>
      )}
    </header>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/submit" element={<SubmitPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <ReceivePage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <BrowserRouter>
      <InteractiveCursor />
      <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 selection:bg-cyan-500/30 selection:text-cyan-200">
        <div className="mx-auto max-w-3xl">
          <Header />
          <AnimatedRoutes />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;