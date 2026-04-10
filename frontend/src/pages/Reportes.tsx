import { useState, useEffect } from 'react';
import api from '../api';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend
} from 'recharts';

const Reportes = () => {
  const [reportes, setReportes] = useState({
    materialesCuadrilla: [],
    instalacionesMes: [],
    inventario: []
  });

  useEffect(() => {
    fetchReportes();
  }, []);

  const fetchReportes = async () => {
    try {
      const [matRes, instRes, invRes] = await Promise.all([
        api.get('/reportes/materiales-cuadrilla'),
        api.get('/reportes/instalaciones-mes'),
        api.get('/reportes/inventario-disponible')
      ]);
      
      setReportes({
        materialesCuadrilla: matRes.data,
        instalacionesMes: instRes.data,
        inventario: invRes.data
      });
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6'];

  return (
    <div>
      <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent mb-12">
        📊 Panel de Reportes JH7 FTTH
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Reporte Materiales por Cuadrilla */}
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">📦 Materiales por Cuadrilla</h2>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={reportes.materialesCuadrilla}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="cuadrilla" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="total" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Reporte Instalaciones por Mes */}
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">📈 Instalaciones Mensuales</h2>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={reportes.instalacionesMes}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="cantidad" stroke="#3b82f6" strokeWidth={4} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Inventario Disponible */}
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">📋 Inventario Disponible</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-red-50 to-red-100">
              <tr>
                <th className="px-8 py-4 text-left font-bold text-gray-900">Categoría</th>
                <th className="px-8 py-4 text-left font-bold text-gray-900">Cantidad</th>
                <th className="px-8 py-4 text-left font-bold text-gray-900">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {reportes.inventario.map((item: any, index: number) => (
                <tr key={index} className="hover:bg-red-50">
                  <td className="px-8 py-4 font-medium text-gray-900">{item.nombre}</td>
                  <td className="px-8 py-4 text-gray-700">{item.cantidad}</td>
                  <td className="px-8 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      item.estado === 'DISPONIBLE' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {item.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reportes;