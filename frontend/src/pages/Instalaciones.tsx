import { useState, useEffect } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import InstalacionDetail from '../components/InstalacionDetail';

interface Instalacion {
  id: string;
  direccion: string;
  cliente: string;
  estado: string;
  fotos?: string[];
  latitud?: number;
  longitud?: number;
  created_at: string;
}

const Instalaciones = () => {
  const { user, loading } = useAuth(); 
  const [instalaciones, setInstalaciones] = useState<Instalacion[]>([]);
  const [form, setForm] = useState({
    direccion: '',
    cliente: '',
    estado: 'PENDIENTE',
    latitud: '',
    longitud: ''
  });
  const [files, setFiles] = useState<File[]>([]);
  const [loadingForm, setLoadingForm] = useState(false); 
  const [selectedInstalacion, setSelectedInstalacion] = useState<Instalacion | null>(null);

  useEffect(() => {
    fetchInstalaciones();
  }, []);

  const fetchInstalaciones = async () => {
    try {
      const res = await api.get('/instalaciones');
      setInstalaciones(res.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingForm(true);

    const formData = new FormData();
    formData.append('direccion', form.direccion);
    formData.append('cliente', form.cliente);
    formData.append('estado', form.estado);
    if (form.latitud) formData.append('latitud', form.latitud);
    if (form.longitud) formData.append('longitud', form.longitud);

    files.forEach((file) => {
      formData.append('fotos', file);
    });

    try {
      await api.post('/instalaciones', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      fetchInstalaciones();
      setForm({ direccion: '', cliente: '', estado: 'PENDIENTE', latitud: '', longitud: '' });
      setFiles([]);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoadingForm(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-red-600"></div>
          <p className="mt-4 text-lg font-semibold text-gray-700">
            Cargando usuario...
          </p>
        </div>
      </div>
    );
  }

  const role = user?.role || '';
  const canEdit = ['ADMIN', 'ALMACEN', 'TECNICO'].includes(role?.toUpperCase());

  
  console.log('Rol actual:', role);
  console.log('Puede editar:', canEdit);

  return (
    <div>
      <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent mb-8">
        🏠 Gestión de Instalaciones
      </h1>

      {/* Mensaje de depuración en la interfaz */}
      <div className="mb-4 text-sm text-gray-500">
        Rol actual: {role} | Puede editar: {String(canEdit)}
      </div>

      {canEdit && (
        <div className="bg-white p-8 rounded-3xl shadow-xl mb-8 border border-gray-100">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Dirección completa"
              value={form.direccion}
              onChange={(e) => setForm({ ...form, direccion: e.target.value })}
              required
              className="p-4 border rounded-xl"
            />
            <input
              type="text"
              placeholder="Nombre del cliente"
              value={form.cliente}
              onChange={(e) => setForm({ ...form, cliente: e.target.value })}
              required
              className="p-4 border rounded-xl"
            />
            <select
              value={form.estado}
              onChange={(e) => setForm({ ...form, estado: e.target.value })}
              className="p-4 border rounded-xl"
            >
              <option value="PENDIENTE">Pendiente</option>
              <option value="INSTALADA">Instalada</option>
              <option value="CANCELADA">Cancelada</option>
            </select>

            <input
              type="number"
              step="0.000001"
              placeholder="Latitud"
              value={form.latitud}
              onChange={(e) => setForm({ ...form, latitud: e.target.value })}
              className="p-4 border rounded-xl"
            />
            <input
              type="number"
              step="0.000001"
              placeholder="Longitud"
              value={form.longitud}
              onChange={(e) => setForm({ ...form, longitud: e.target.value })}
              className="p-4 border rounded-xl"
            />

            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => setFiles(Array.from(e.target.files || []))}
              className="p-4 border rounded-xl"
            />

            <button
              type="submit"
              disabled={loadingForm}
              className="md:col-span-2 bg-gradient-to-r from-green-500 to-green-600 text-white py-4 px-8 rounded-xl font-bold flex items-center justify-center"
            >
              {loadingForm ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-3"></div>
                  Subiendo fotos...
                </div>
              ) : (
                '🏠 Registrar Instalación'
              )}
            </button>
          </form>
        </div>
      )}

      {/* Tarjetas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {instalaciones.map((instalacion) => (
          <div
            key={instalacion.id}
            onClick={() => setSelectedInstalacion(instalacion)}
            className="cursor-pointer bg-white rounded-2xl shadow-xl overflow-hidden border hover:shadow-2xl transition-all"
          >
            <div
              className={`px-6 py-4 font-bold text-lg ${
                instalacion.estado === 'INSTALADA'
                  ? 'bg-green-100 text-green-800'
                  : instalacion.estado === 'PENDIENTE'
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-red-100 text-red-800'
              }`}
            >
              {instalacion.estado}
            </div>

            {instalacion.fotos && instalacion.fotos.length > 0 && (
              <img
                src={instalacion.fotos[0]}
                alt="Foto instalación"
                className="w-full h-48 object-cover"
              />
            )}

            <div className="p-6">
              <h3 className="font-bold text-xl mb-2">{instalacion.cliente}</h3>
              <p className="text-gray-600 mb-4">{instalacion.direccion}</p>
              {instalacion.latitud && instalacion.longitud && (
                <p className="text-sm text-gray-500">
                  Ubicación: {instalacion.latitud}, {instalacion.longitud}
                </p>
              )}
              <p className="text-sm text-gray-500">
                {new Date(instalacion.created_at).toLocaleDateString('es-BO')}
              </p>
            </div>
          </div>
        ))}
      </div>

      {selectedInstalacion && (
        <InstalacionDetail
          instalacion={selectedInstalacion}
          onClose={() => setSelectedInstalacion(null)}
          onUpdated={fetchInstalaciones}
          canDelete={user?.role?.toUpperCase() === 'ADMIN'}
        />
      )}
    </div>
  );
};

export default Instalaciones;
