import { useState, useEffect } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';

interface Equipo {
  id: string;
  modelo: string;
  numero_serie: string;
  codigo_barra?: string;
  nombre?: string;
  codigo_repuesto?: string;
  estado: string;
  cuadrillaId?: string;
}

const Equipos = () => {
  const { user } = useAuth();

  const [equipos, setEquipos] = useState<Equipo[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [nuevoEquipo, setNuevoEquipo] = useState<Partial<Equipo>>({
    modelo: '',
    numero_serie: '',
    codigo_barra: '',
    estado: 'DISPONIBLE',
  });

  const canEdit = ['ADMIN', 'ALMACEN'].includes(user?.role || '');

  useEffect(() => {
    api.get<Equipo[]>('/equipos').then(res => setEquipos(res.data));
  }, []);

    console.log("Usuario en contexto:", user);

  const handleAddEquipo = async () => {
    try {
      const res = await api.post<Equipo>('/equipos', nuevoEquipo);
      setEquipos([...equipos, res.data]); 
      setShowModal(false);
      setNuevoEquipo({ modelo: '', numero_serie: '', codigo_barra: '', estado: 'DISPONIBLE' });
    } catch (err) {
      console.error('Error al añadir equipo', err);
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent mb-8">
        🔧 Gestión de Equipos ONT
      </h1>

      {/* Botón solo visible para ALMACEN */}
      {user?.role === 'ALMACEN' && (
        <button
          className="mb-6 bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-2 rounded-lg font-bold shadow hover:shadow-xl transition-all"
          onClick={() => setShowModal(true)}
        >
          ➕ Añadir Equipo
        </button>
      )}

      {/* Tabla de equipos */}
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-red-50 to-red-100">
              <tr>
                <th className="px-6 py-4 text-left font-bold text-gray-900">Modelo</th>
                <th className="px-6 py-4 text-left font-bold text-gray-900">N° Serie</th>
                <th className="px-6 py-4 text-left font-bold text-gray-900">Código Barra</th>
                <th className="px-6 py-4 text-left font-bold text-gray-900">Estado</th>
                {canEdit && <th className="px-6 py-4 text-left font-bold text-gray-900">Acciones</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {equipos.map((equipo) => (
                <tr key={equipo.id} className="hover:bg-red-50">
                  <td className="px-6 py-4 font-medium">{equipo.modelo}</td>
                  <td className="px-6 py-4">{equipo.numero_serie}</td>
                  <td className="px-6 py-4">{equipo.codigo_barra}</td>
                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        equipo.estado === 'DISPONIBLE'
                          ? 'bg-green-100 text-green-800'
                          : equipo.estado === 'ASIGNADO'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {equipo.estado}
                    </span>
                  </td>
                  {canEdit && (
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-900 p-2">✏️</button>
                        <button className="text-red-600 hover:text-red-900 p-2">🗑️</button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal para añadir equipo */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-xl shadow-lg p-6 w-96">
            <h2 className="text-xl font-bold mb-4">Añadir Nuevo Equipo</h2>
            <input
              type="text"
              placeholder="Modelo"
              className="w-full border rounded px-3 py-2 mb-3"
              value={nuevoEquipo.modelo || ''}
              onChange={e => setNuevoEquipo({ ...nuevoEquipo, modelo: e.target.value })}
            />
            <input
              type="text"
              placeholder="N° Serie"
              className="w-full border rounded px-3 py-2 mb-3"
              value={nuevoEquipo.numero_serie || ''}
              onChange={e => setNuevoEquipo({ ...nuevoEquipo, numero_serie: e.target.value })}
            />
            <input
              type="text"
              placeholder="Código Barra"
              className="w-full border rounded px-3 py-2 mb-3"
              value={nuevoEquipo.codigo_barra || ''}
              onChange={e => setNuevoEquipo({ ...nuevoEquipo, codigo_barra: e.target.value })}
            />
            <select
              className="w-full border rounded px-3 py-2 mb-3"
              value={nuevoEquipo.estado || 'DISPONIBLE'}
              onChange={e => setNuevoEquipo({ ...nuevoEquipo, estado: e.target.value })}
            >
              <option value="DISPONIBLE">DISPONIBLE</option>
              <option value="ASIGNADO">ASIGNADO</option>
              <option value="MANTENIMIENTO">MANTENIMIENTO</option>
            </select>

            <div className="flex justify-end space-x-3">
              <button
                className="px-4 py-2 bg-gray-300 rounded-lg"
                onClick={() => setShowModal(false)}
              >
                Cancelar
              </button>
              <button
                className="px-4 py-2 bg-red-600 text-white rounded-lg"
                onClick={handleAddEquipo}
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Equipos;
