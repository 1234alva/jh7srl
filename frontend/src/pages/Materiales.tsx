import React, { useState, useEffect } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';

interface Material {
  id: string;
  nombre: string;
  descripcion?: string;
  cantidad: number;
  tipo: string;
  cuadrilla?: { id: string; nombre: string };
}

const Materiales: React.FC = () => {
  const { user } = useAuth();
  const [materiales, setMateriales] = useState<Material[]>([]);
  const [form, setForm] = useState({
    nombre: '',
    descripcion: '',
    cantidad: 0,
    tipo: '',
    cuadrillaId: ''
  });
  const [loading, setLoading] = useState(false);
  const [cuadrillas, setCuadrillas] = useState<{ id: string; nombre: string }[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  
  useEffect(() => {
    fetchMateriales();
    fetchCuadrillas();
  }, []);

  
  const fetchMateriales = async () => {
    try {
      const res = await api.get('/materiales');
      setMateriales(res.data);
    } catch (error) {
      console.error('Error materiales:', error);
    }
  };

  const fetchCuadrillas = async () => {
    try {
      const res = await api.get('/cuadrillas');
      setCuadrillas(res.data);
    } catch (error) {
      console.error('Error cuadrillas:', error);
    }
  };

  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingId) {
        
        await api.put(`/materiales/${editingId}`, form);
      } else {
        
        await api.post('/materiales', form);
      }
      fetchMateriales();
      resetForm();
    } catch (error) {
      console.error('Error:', error);
      alert('Error al guardar material');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (material: Material) => {
    setForm({
      nombre: material.nombre,
      descripcion: material.descripcion || '',
      cantidad: material.cantidad,
      tipo: material.tipo,
      cuadrillaId: material.cuadrilla?.id || ''
    });
    setEditingId(material.id);
  };

  const handleDelete = async (id: string) => {
    if (confirm('¿Eliminar este material?')) {
      try {
        await api.delete(`/materiales/${id}`);
        fetchMateriales();
      } catch (error) {
        alert('Error al eliminar');
      }
    }
  };

  const resetForm = () => {
    setForm({ nombre: '', descripcion: '', cantidad: 0, tipo: '', cuadrillaId: '' });
    setEditingId(null);
  };

  
  const canEdit = ['ADMIN', 'ALMACEN'].includes(user?.role || '');

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-red-600 via-red-500 to-red-700 bg-clip-text text-transparent drop-shadow-lg">
          📦 Materiales FTTH
        </h1>
        <div className="text-sm text-gray-500">
          Total: {materiales.length} | Stock bajo: {materiales.filter(m => m.cantidad < 50).length}
        </div>
      </div>

      {/* FORM NUEVO/EDITAR */}
      {canEdit && (
        <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-red-100">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            {editingId ? '✏️ Editar' : '➕ Nuevo'} Material
          </h2>
          
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Nombre */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nombre del Material *
              </label>
              <input
                type="text"
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-500 focus:border-transparent transition-all"
                placeholder="Ej: Cable Drop FTTH"
                required
              />
            </div>

            {/* Cantidad */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Cantidad en Stock *
              </label>
              <input
                type="number"
                min="0"
                value={form.cantidad}
                onChange={(e) => setForm({ ...form, cantidad: parseInt(e.target.value) || 0 })}
                className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-500 focus:border-transparent transition-all"
                placeholder="0"
                required
              />
            </div>

            {/* Tipo */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Tipo</label>
              <select
                value={form.tipo}
                onChange={(e) => setForm({ ...form, tipo: e.target.value })}
                className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-500 focus:border-transparent transition-all"
                required
              >
                <option value="">Seleccionar tipo...</option>
                <option value="MATERIAL">Material</option>
                <option value="ROUTER">Router</option>
                <option value="IPTV">IPTV</option>
              </select>
            </div>

            {/* Cuadrilla */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Cuadrilla</label>
              <select
                value={form.cuadrillaId}
                onChange={(e) => setForm({ ...form, cuadrillaId: e.target.value })}
                className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-500 focus:border-transparent transition-all"
              >
                <option value="">General</option>
                {cuadrillas.map(cuad => (
                  <option key={cuad.id} value={cuad.id}>{cuad.nombre}</option>
                ))}
              </select>
            </div>

            {/* Descripción */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Descripción
              </label>
              <textarea
                value={form.descripcion}
                onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
                rows={3}
                className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-500 focus:border-transparent transition-all resize-vertical"
                placeholder="Detalles técnicos del material..."
              />
            </div>

            {/* BOTONES */}
            <div className="md:col-span-2 flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading || !form.nombre || form.cantidad === 0}
                className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-4 px-8 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl hover:from-green-600 hover:to-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:-translate-y-0.5"
              >
                {loading ? '⏳ Guardando...' : (editingId ? '💾 Actualizar' : '➕ Crear Material')}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-2xl font-bold hover:bg-gray-50 transition-all"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      {/* TABLA MATERIALES */}
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-red-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-red-50 to-red-100/50">
              <tr>
                <th className="px-8 py-6 text-left text-xl font-black text-gray-900 border-b-2 border-red-200">
                  Material
                </th>
                <th className="px-6 py-6 text-left text-xl font-black text-gray-900 border-b-2 border-red-200">
                  Stock
                </th>
                <th className="px-6 py-6 text-left text-xl font-black text-gray-900 border-b-2 border-red-200">
                  Tipo
                </th>
                <th className="px-6 py-6 text-left text-xl font-black text-gray-900 border-b-2 border-red-200">
                  Cuadrilla
                </th>
                <th className="px-6 py-6 text-left text-xl font-black text-gray-900 border-b-2 border-red-200">
                  Descripción
                </th>
                {canEdit && (
                  <th className="px-6 py-6 text-left text-xl font-black text-gray-900 border-b-2 border-red-200">
                    Acciones
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-red-50">
              {materiales.map((material) => (
                <tr 
                  key={material.id} 
                  className="hover:bg-gradient-to-r hover:from-red-50 hover:to-orange-50 transition-all duration-200"
                >
                  <td className="px-8 py-6 font-bold text-gray-900 text-lg">
                    {material.nombre}
                  </td>
                  <td className="px-6 py-6">
                    <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                      material.cantidad >= 100 ? 'bg-green-100 text-green-800 ring-2 ring-green-200' :
                      material.cantidad >= 50 ? 'bg-yellow-100 text-yellow-800 ring-2 ring-yellow-200' :
                      'bg-red-100 text-red-800 ring-2 ring-red-200 animate-pulse'
                    }`}>
                      {material.cantidad}
                    </span>
                  </td>
                  <td className="px-6 py-6">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                      {material.tipo}
                    </span>
                  </td>
                  <td className="px-6 py-6 text-gray-700 font-medium">
                    {material.cuadrilla?.nombre || 'General'}
                  </td>
                  <td className="px-6 py-6 text-gray-600 max-w-xs truncate">
                    {material.descripcion || '-'}
                  </td>
                  {canEdit && (
                    <td className="px-6 py-6">
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => handleEdit(material)}
                          className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-100 rounded-xl transition-all"
                          title="Editar"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDelete(material.id)}
                          className="p-2 text-red-600 hover:text-red-800 hover:bg-red-100 rounded-xl transition-all"
                          title="Eliminar"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* VACÍO STATE */}
        {materiales.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-2xl font-bold text-gray-500 mb-2">No hay materiales</h3>
            <p className="text-gray-400">Crea el primer material para comenzar</p>
          </div>
        )}
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-8 rounded-3xl text-center shadow-2xl">
          <div className="text-4xl font-black">{materiales.filter(m => m.cantidad >= 100).length}</div>
          <div className="text-lg opacity-90">Stock Alto</div>
        </div>
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white p-8 rounded-3xl text-center shadow-2xl">
          <div className="text-4xl font-black">{materiales.filter(m => m.cantidad < 50).length}</div>
          <div className="text-lg opacity-90">Stock Crítico</div>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-8 rounded-3xl text-center shadow-2xl">
          <div className="text-4xl font-black">{materiales.length}</div>
          <div className="text-lg opacity-90">Total Materiales</div>
        </div>
      </div>
    </div>
  );
};

export default Materiales;
