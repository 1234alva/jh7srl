import { Outlet, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';

const Layout = () => {
  const { user, logout } = useAuth();
  const [cuadrillas, setCuadrillas] = useState([]);

  useEffect(() => {
    if (user?.cuadrillaId) {
      
    }
  }, [user]);

  const menuItems = [
    { path: '/dashboard', label: '📊 Dashboard', roles: ['ADMIN','ALMACEN','TECNICO','CALIDAD'] },
    { path: '/dashboard/materiales', label: '📦 Materiales', roles: ['ADMIN','ALMACEN','TECNICO'] },
    { path: '/dashboard/equipos', label: '🔧 Equipos ONT', roles: ['ADMIN','ALMACEN','TECNICO'] },
    { path: '/dashboard/instalaciones', label: '🏠 Instalaciones', roles: ['ADMIN','ALMACEN','TECNICO'] },
    { path: '/dashboard/reportes', label: '📈 Reportes', roles: ['ADMIN','ALMACEN','TECNICO','CALIDAD'] },
    { path: '/dashboard/usuarios', label: '👥 Gestión Usuarios', roles: ['ADMIN','ALMACEN'] },
    { path: '/dashboard/cuadrillas', label: '🚛 Cuadrillas', roles: ['ADMIN','ALMACEN'] },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <img src="/logos/entel-logo.png" alt="Entel" className="h-12" />
            <img src="/logos/jh7-logo.png" alt="JH7 SRL" className="h-10" />
            <h1 className="text-2xl font-bold">Inventario FTTH - JH7 SRL</h1>
          </div>
          <div className="flex items-center space-x-4">
            <span className="font-semibold">{user?.name}</span>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                user?.role === 'ADMIN'
                  ? 'bg-yellow-400 text-black'
                  : user?.role === 'ALMACEN'
                  ? 'bg-blue-400 text-white'
                  : user?.role === 'TECNICO'
                  ? 'bg-green-400 text-white'
                  : 'bg-purple-400 text-white'
              }`}
            >
              {user?.role}
            </span>
            <button
              onClick={logout}
              className="bg-primary-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-600 transition-all"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-xl border-r border-gray-200 h-screen overflow-y-auto">
          <nav className="mt-8">
            {menuItems
              .filter(item => item.roles.includes(user?.role || ''))
              .map(item => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center px-6 py-4 text-lg font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg'
                        : 'text-gray-700 hover:bg-primary-50 hover:text-primary-700 border-r-4 border-transparent hover:border-primary-500'
                    }`
                  }
                >
                  <span className="mr-4">{item.label}</span>
                </NavLink>
              ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
