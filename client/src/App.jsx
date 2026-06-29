import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import ProtectedRoute from './components/common/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import PublicPortfolio from './pages/PublicPortfolio';

export default function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public with navbar */}
            <Route
              path="/"
              element={<><Navbar /><Home /></>}
            />
            <Route
              path="/login"
              element={<><Navbar /><Login /></>}
            />
            <Route
              path="/register"
              element={<><Navbar /><Register /></>}
            />

            {/* Protected — dashboard */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Navbar />
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            {/* Public vanity URL — must be last (catch-all) */}
            <Route path="/:username" element={<PublicPortfolio />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </HelmetProvider>
  );
}
