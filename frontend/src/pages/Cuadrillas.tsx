import React, { useState, useEffect } from "react";
import api from '../api';

const Cuadrillas = () => {
  const [cuadrillas, setCuadrillas] = useState<any[]>([]);
  const [nuevaCuadrilla, setNuevaCuadrilla] = useState('');
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [nombreEditado, setNombreEditado] = useState('');

  const cargarCuadrillas = async () => {
    const res = await api.get('/cuadrillas');
    setCuadrillas(res.data);
  };

  useEffect(() => {
    cargarCuadrillas();
  }, []);

  const crearCuadrilla = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await api.post('/cuadrillas', { nombre: nuevaCuadrilla });
    setNuevaCuadrilla('');
    setCuadrillas([...cuadrillas, res.data]);
  };

  const eliminarCuadrilla = async (id: string) => {
    await api.delete(`/cuadrillas/${id}`);
    setCuadrillas(cuadrillas.filter(c => c.id !== id));
  };

  const iniciarEdicion = (cuadrilla: any) => {
    setEditandoId(cuadrilla.id);
    setNombreEditado(cuadrilla.nombre);
  };

  const guardarEdicion = async (id: string) => {
    const res = await api.put(`/cuadrillas/${id}`, { nombre: nombreEditado });
    setCuadrillas(cuadrillas.map(c => c.id === id ? res.data : c));
    setEditandoId(null);
    setNombreEditado('');
  };

  return (
    <div>
      <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent mb-8">
        🚛 Gestión de Cuadrillas
      </h1>

      {/* Crear nueva cuadrilla */}
      <div className="bg-white p-8 rounded-3xl shadow-xl mb-8">
        <form onSubmit={crearCuadrilla} className="flex gap-4 max-w-md">
          <input
            type="text"
            placeholder="Nombre de cuadrilla (ej: Cuadrilla Norte)"
            value={nuevaCuadrilla}
            onChange={e => setNuevaCuadrilla(e.target.value)}
            className="flex-1 p-4 border rounded-xl focus:ring-4 focus:ring-red-500"
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-xl font-bold"
          >
            ➕ Crear
          </button>
        </form>
      </div>

      {/* Listado de cuadrillas */}
      <div className="grid gap-4">
        {cuadrillas.map((cuadrilla: any) => (
          <div
            key={cuadrilla.id}
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all flex justify-between items-center"
          >
            <div>
              {editandoId === cuadrilla.id ? (
                <input
                  type="text"
                  value={nombreEditado}
                  onChange={e => setNombreEditado(e.target.value)}
                  className="p-2 rounded text-black"
                />
              ) : (
                <h3 className="text-2xl font-bold">{cuadrilla.nombre}</h3>
              )}
              <p className="opacity-90">ID: {cuadrilla.id.slice(0, 8)}...</p>
            </div>

            <div className="flex gap-2">
              {editandoId === cuadrilla.id ? (
                <button
                  onClick={() => guardarEdicion(cuadrilla.id)}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold"
                >
                  💾 Guardar
                </button>
              ) : (
                <button
                  onClick={() => iniciarEdicion(cuadrilla)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg font-semibold"
                >
                  ✏️ Editar
                </button>
              )}
              <button
                onClick={() => eliminarCuadrilla(cuadrilla.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold"
              >
                🗑️ Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cuadrillas;
