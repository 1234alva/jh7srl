import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Materiales from './pages/Materiales';
import Equipos from './pages/Equipos';
import Instalaciones from './pages/Instalaciones';
import Reportes from './pages/Reportes';
import Usuarios from './pages/Usuarios';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Cuadrillas from './pages/Cuadrillas';

function App() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-white">
      <Routes>
        {/* Login */}
        <Route
          path="/login"
          element={!user ? <Login /> : <Navigate to="/dashboard" />}
        />

        {/* Redirección raíz */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Rutas protegidas dentro del Layout */}
        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="materiales" element={<Materiales />} />
          <Route path="equipos" element={<Equipos />} />
          <Route path="instalaciones" element={<Instalaciones />} />
          <Route path="reportes" element={<Reportes />} />
          {['ADMIN', 'ALMACEN'].includes(user?.role || '') && (
            <>
              <Route path="usuarios" element={<Usuarios />} />
              <Route path="cuadrillas" element={<Cuadrillas />} />
            </>
          )}
        </Route>
      </Routes>
    </div>
  );
}

export default App;
