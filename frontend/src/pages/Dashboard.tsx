import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import api from '../api'; 
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalMateriales: 0,
    totalEquipos: 0,
    totalInstalaciones: 0,
    instalacionesMes: []
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [materialesRes, equiposRes, instalacionesRes, reportesRes] = await Promise.all([
        api.get('/materiales'),
        api.get('/equipos'),
        api.get('/instalaciones'),
        api.get('/reportes/instalaciones-mes')
      ]);
      
      setStats({
        totalMateriales: materialesRes.data.length,
        totalEquipos: equiposRes.data.length,
        totalInstalaciones: instalacionesRes.data.length,
        instalacionesMes: reportesRes.data
      });
    } catch (error) {
      console.error('Error cargando estadísticas:', error);
    }
  };

  const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6'];

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-gradient-to-br from-red-500 to-red-600 text-white p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300">
          <div className="text-3xl font-bold">{stats.totalMateriales}</div>
          <div className="text-lg opacity-90 mt-2">Materiales</div>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300">
          <div className="text-3xl font-bold">{stats.totalEquipos}</div>
          <div className="text-lg opacity-90 mt-2">ONTs Disponibles</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300">
          <div className="text-3xl font-bold">{stats.totalInstalaciones}</div>
          <div className="text-lg opacity-90 mt-2">Instalaciones</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300">
          <div className="text-3xl font-bold">{user?.role}</div>
          <div className="text-lg opacity-90 mt-2">Tu Rol</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Gráfico de Instalaciones por Mes */}
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">📈 Instalaciones por Mes</h2>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={stats.instalacionesMes}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="cantidad" stroke="#ef4444" strokeWidth={4} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Gráfico Pie Materiales por Tipo */}
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">📦 Materiales por Tipo</h2>
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={[
                  { name: 'FTTH Simple', value: 1200 },
                  { name: 'Telecable', value: 850 },
                ]}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
              >
                {[
                  { name: 'FTTH Simple', value: 1200 },
                  { name: 'Telecable', value: 850 },
                ].map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
