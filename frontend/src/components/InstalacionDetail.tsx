import React, { useState } from 'react';
import api from '../api'; 
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

interface Instalacion {
  id: string;
  direccion: string;
  cliente: string;
  estado: string;
  fotoURL?: string | string[];
  latitud?: number;
  longitud?: number;
  created_at: string;
}

interface Props {
  instalacion: Instalacion;
  onClose: () => void;
  onUpdated: () => void; 
  canDelete: boolean;    
}

const InstalacionDetail: React.FC<Props> = ({ instalacion, onClose, onUpdated, canDelete }) => {
  const [estado, setEstado] = useState(instalacion.estado);
  const [loading, setLoading] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  const handleEstadoChange = async () => {
    setLoading(true);
    try {
      await api.put(`/instalaciones/${instalacion.id}`, { estado }); 
      onUpdated();
      onClose();
    } catch (error) {
      console.error('Error al actualizar estado:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('¿Seguro que deseas eliminar esta instalación?')) return;
    setLoading(true);
    try {
      await api.delete(`/instalaciones/${instalacion.id}`); 
      onUpdated();
      onClose();
    } catch (error) {
      console.error('Error al eliminar instalación:', error);
    } finally {
      setLoading(false);
    }
  };

  const markerIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
  });

  const fotos = Array.isArray(instalacion.fotoURL)
    ? instalacion.fotoURL
    : instalacion.fotoURL
    ? [instalacion.fotoURL]
    : [];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-red-600 font-bold"
        >
          ✖
        </button>

        <h2 className="text-2xl font-bold mb-4">Detalle de Instalación</h2>

        {/* Galería de fotos */}
        {fotos.length > 0 && (
          <div className="mb-4 relative">
            <img
              src={fotos[currentPhotoIndex]}
              alt={`Foto ${currentPhotoIndex + 1}`}
              className="w-full max-h-[500px] object-contain rounded-xl cursor-pointer hover:opacity-90 transition"
              onClick={() => window.open(fotos[currentPhotoIndex], '_blank')}
            />
            <p className="text-sm text-gray-500 mt-2 text-center">
              📸 Foto {currentPhotoIndex + 1} de {fotos.length} — haz clic para ampliar
            </p>

            {fotos.length > 1 && (
              <div className="flex justify-between mt-2">
                <button
                  onClick={() =>
                    setCurrentPhotoIndex((prev) =>
                      prev === 0 ? fotos.length - 1 : prev - 1
                    )
                  }
                  className="bg-gray-200 px-3 py-1 rounded-lg hover:bg-gray-300"
                >
                  ◀ Anterior
                </button>
                <button
                  onClick={() =>
                    setCurrentPhotoIndex((prev) =>
                      prev === fotos.length - 1 ? 0 : prev + 1
                    )
                  }
                  className="bg-gray-200 px-3 py-1 rounded-lg hover:bg-gray-300"
                >
                  Siguiente ▶
                </button>
              </div>
            )}
          </div>
        )}

        <p><strong>Cliente:</strong> {instalacion.cliente}</p>
        <p><strong>Dirección:</strong> {instalacion.direccion}</p>
        <p><strong>Fecha:</strong> {new Date(instalacion.created_at).toLocaleString('es-BO')}</p>

        {instalacion.latitud && instalacion.longitud && (
          <div className="h-64 w-full rounded-xl overflow-hidden mb-4">
            <MapContainer
              center={[instalacion.latitud, instalacion.longitud]}
              zoom={16}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap contributors"
              />
              <Marker
                position={[instalacion.latitud, instalacion.longitud]}
                icon={markerIcon}
              >
                <Popup>
                  {instalacion.cliente} <br /> {instalacion.direccion}
                </Popup>
              </Marker>
            </MapContainer>
          </div>
        )}

        <div className="mt-4">
          <label className="block font-bold mb-2">Estado:</label>
          <select
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            className="p-2 border rounded-lg"
          >
            <option value="PENDIENTE">Pendiente</option>
            <option value="INSTALADA">Instalada</option>
            <option value="CANCELADA">Cancelada</option>
          </select>
        </div>

        <div className="flex justify-between mt-6">
          <button
            onClick={handleEstadoChange}
            disabled={loading}
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 px-6 rounded-lg font-bold shadow hover:shadow-xl transition-all"
          >
            {loading ? 'Actualizando...' : 'Guardar cambios'}
          </button>

          {canDelete && (
            <button
              onClick={handleDelete}
              disabled={loading}
              className="bg-gradient-to-r from-red-500 to-red-600 text-white py-2 px-6 rounded-lg font-bold shadow hover:shadow-xl transition-all"
            >
              {loading ? 'Eliminando...' : 'Eliminar'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default InstalacionDetail;
